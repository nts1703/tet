import { INITIAL_FORTUNES, INITIAL_ROOMS, INITIAL_SETTINGS, INITIAL_USERS } from '../data/seedData';
import { isSupabaseConfigured, supabase, supabaseAuth } from './supabaseClient';

const getLocalRoles = () => {
  try { return JSON.parse(localStorage.getItem('temple-user-roles') || '{}'); } catch { return {}; }
};
const setLocalRole = (id, role) => {
  const map = getLocalRoles();
  map[id] = role;
  localStorage.setItem('temple-user-roles', JSON.stringify(map));
};
const getLocalPlaySessions = () => {
  try { return JSON.parse(localStorage.getItem('temple-play-sessions') || '{}'); } catch { return {}; }
};
const setLocalPlaySession = (id, patch) => {
  const map = getLocalPlaySessions();
  map[id] = { ...(map[id] || {}), ...patch };
  localStorage.setItem('temple-play-sessions', JSON.stringify(map));
};
const getLocalAdminPin = () => localStorage.getItem('temple-admin-pin') || INITIAL_SETTINGS.adminPassword;
const getLocalUsers = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('temple-users') || 'null');
    return Array.isArray(saved) ? saved : INITIAL_USERS;
  } catch { return INITIAL_USERS; }
};
const saveLocalUsers = (users) => localStorage.setItem('temple-users', JSON.stringify(users));
const updateLocalUser = (id, patch) => saveLocalUsers(getLocalUsers().map((user) => user.id === id ? { ...user, ...patch } : user));

const settingsFromRow = (row) => row ? {
  registrationMode: row.registration_mode,
  lixiWeights: row.lixi_weights,
  adminPassword: row.admin_password || getLocalAdminPin(),
} : { ...INITIAL_SETTINGS, adminPassword: getLocalAdminPin() };
const roomFromRow = (row) => ({ id: row.id, code: row.code, name: row.name, desc: row.desc, x: row.x, z: row.z, width: row.width, depth: row.depth, wallHeight: row.wall_height, elevation: row.elevation, isGrandHall: row.is_grand_hall, active: row.is_active, sortOrder: row.sort_order });
const fortuneFromRow = (row) => ({ id: row.id, title: row.title, category: row.category, content: row.content, weight: row.weight, active: row.is_active });
const userFromRow = (row, fortunesReceived = []) => {
  const localRoles = getLocalRoles();
  const localPlay = getLocalPlaySessions()[row.id] || {};
  return {
    id: row.id,
    phone: row.phone,
    username: row.username || '',
    authUserId: row.auth_user_id || null,
    characterName: row.character_name || '',
    avatarStyle: row.avatar_style || 'monk_gold',
    role: row.role || localRoles[row.id] || 'player',
    isPreloaded: row.is_preloaded,
    approvalStatus: row.approval_status,
    isProfileCompleted: row.is_profile_completed,
    completedRooms: row.completed_rooms || [],
    fortunesReceived,
    hasClaimedLixi: row.has_claimed_lixi,
    lixiAmount: row.lixi_amount || 0,
    lastEnteredAt: row.last_entered_at || localPlay.lastEnteredAt || null,
    lastExitedAt: row.last_exited_at || localPlay.lastExitedAt || null,
    totalPlaySeconds: Number(row.total_play_seconds ?? localPlay.totalPlaySeconds ?? 0),
  };
};
const studioFromRow = (row) => row ? { statues: row.statues || [], trees: row.trees || [], decorations: row.decorations || [], skyMode: row.sky_mode || {} } : null;
const syncListeners = new Set();
let pendingSyncRetry = null;
let syncState = isSupabaseConfigured
  ? { mode: 'checking', message: 'Đang kiểm tra kết nối máy chủ…' }
  : { mode: 'local', message: 'Đang chạy bản cục bộ. Dữ liệu không đồng bộ giữa các thiết bị.' };
const publishSyncState = (next) => {
  syncState = next;
  syncListeners.forEach((listener) => listener(syncState));
};
export const getSyncState = () => syncState;
export const subscribeSyncState = (listener) => {
  syncListeners.add(listener);
  return () => syncListeners.delete(listener);
};
export async function retryLastSync() {
  if (!pendingSyncRetry) return false;
  const retry = pendingSyncRetry;
  pendingSyncRetry = null;
  try {
    await retry();
    publishSyncState({ mode: 'online', message: 'Đã đồng bộ lại với máy chủ.' });
    return true;
  } catch (error) {
    pendingSyncRetry = retry;
    logFallback('Thử đồng bộ lại thất bại', error);
    return false;
  }
}
const logFallback = (label, error, retry) => {
  if (retry) pendingSyncRetry = retry;
  console.warn(`[Supabase] ${label}; using local seed/fallback data.`, error?.message || error);
  publishSyncState({ mode: 'error', retryable: Boolean(pendingSyncRetry), message: `Chưa lưu được lên máy chủ: ${label}. Dữ liệu đang hiển thị có thể chỉ nằm trên thiết bị này.` });
};
const requireClient = () => { if (!isSupabaseConfigured) throw new Error('Supabase env is not configured'); return supabase; };
const requireAuthClient = () => { if (!isSupabaseConfigured) throw new Error('Supabase env is not configured'); return supabaseAuth; };

export async function fetchInitialGameData() {
  if (!isSupabaseConfigured) {
    publishSyncState({ mode: 'local', message: 'Đang chạy bản cục bộ. Dữ liệu không đồng bộ giữa các thiết bị.' });
    return { settings: INITIAL_SETTINGS, rooms: INITIAL_ROOMS, fortunes: INITIAL_FORTUNES, studio: null };
  }
  try {
    const [settingsRes, roomsRes, fortunesRes, studioRes] = await Promise.all([
      supabase.from('app_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('rooms').select('*').order('sort_order'),
      supabase.from('fortunes').select('*'),
      supabase.from('temple_studio_config').select('*').eq('id', 1).maybeSingle(),
    ]);
    for (const res of [settingsRes, roomsRes, fortunesRes, studioRes]) if (res.error) throw res.error;
    publishSyncState({ mode: 'online', message: 'Đã kết nối máy chủ.' });
    return {
      settings: settingsFromRow(settingsRes.data),
      rooms: roomsRes.data?.length ? roomsRes.data.map(roomFromRow) : INITIAL_ROOMS,
      fortunes: fortunesRes.data?.length ? fortunesRes.data.map(fortuneFromRow) : INITIAL_FORTUNES,
      studio: studioFromRow(studioRes.data),
    };
  } catch (error) {
    logFallback('Initial fetch failed', error);
    return { settings: INITIAL_SETTINGS, rooms: INITIAL_ROOMS, fortunes: INITIAL_FORTUNES, studio: null };
  }
}

async function getUserWithFortunes(row) {
  const { data, error } = await requireClient().from('user_room_fortunes').select('*').eq('user_id', row.id).order('created_at');
  if (error) throw error;
  return userFromRow(row, (data || []).map((f) => ({ roomId: f.room_id, roomCode: f.room_code, roomName: f.room_name, title: f.title, category: f.category, content: f.content })));
}

const isPhoneIdentifier = (value) => /^\+?[0-9][0-9\s()-]{5,20}$/.test(value.trim());
const authEmailForPhone = (phone) => `account-${btoa(phone.trim()).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')}@accounts.example.com`;
const authPasswordForPhone = async (phone, password) => {
  const bytes = new TextEncoder().encode(`temple-login-v1:${phone.trim()}:${password}`);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const encoded = btoa(String.fromCharCode(...digest)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  return `temple-v1-${encoded}`;
};

export async function findLoginAccount(identifier) {
  const clean = identifier.trim();
  if (!isSupabaseConfigured) return { offline: true, isPhone: isPhoneIdentifier(clean), user: getLocalUsers().find((u) => u.phone === clean || u.username?.toLowerCase() === clean.toLowerCase()) || null };
  try {
    const client = requireClient();
    const byPhone = await client.from('users').select('*').eq('phone', clean).maybeSingle();
    if (byPhone.error) throw byPhone.error;
    const byUsername = byPhone.data ? { data: null, error: null } : await client.from('users').select('*').eq('username', clean.toLowerCase()).maybeSingle();
    if (byUsername.error) throw byUsername.error;
    const data = byPhone.data || byUsername.data;
    return { isPhone: isPhoneIdentifier(clean), user: data ? await getUserWithFortunes(data) : null };
  } catch (error) {
    logFallback('Account lookup failed', error);
    return { offline: true, isPhone: isPhoneIdentifier(clean), user: null };
  }
}

export async function loginWithPassword(user, password) {
  if (!isSupabaseConfigured) return { error: 'Đăng nhập bằng mật khẩu cần kết nối Supabase.' };
  try {
    const client = requireClient();
    const authClient = requireAuthClient();
    const authPassword = await authPasswordForPhone(user.phone, password);
    const { data, error } = await authClient.auth.signInWithPassword({ email: authEmailForPhone(user.phone), password: authPassword });
    if (error) return { error: 'Tên đăng nhập/số điện thoại hoặc mật khẩu chưa đúng.' };
    if (user.authUserId && data.user.id !== user.authUserId) {
      await authClient.auth.signOut();
      return { error: 'Tài khoản chưa liên kết đúng, hãy liên hệ quản trị viên.' };
    }
    const { data: row, error: rowError } = await client.from('users').select('*').eq('id', user.id).single();
    if (rowError) throw rowError;
    return { user: await getUserWithFortunes(row) };
  } catch (error) {
    logFallback('Password login failed', error);
    return { error: error.message || 'Không thể đăng nhập lúc này.' };
  }
}

export async function createUserPassword({ phone, username, password, existingUser, registrationMode = INITIAL_SETTINGS.registrationMode }) {
  if (!isSupabaseConfigured) return { error: 'Tạo mật khẩu cần kết nối Supabase.' };
  try {
    const client = requireClient();
    const authClient = requireAuthClient();
    const cleanPhone = phone.trim();
    const cleanUsername = cleanPhone.toLowerCase();
    const { data: duplicate, error: duplicateError } = await client.from('users').select('id').eq('username', cleanUsername).maybeSingle();
    if (duplicateError) throw duplicateError;
    if (duplicate && duplicate.id !== existingUser?.id) return { error: 'Tên đăng nhập này đã được sử dụng.' };
    const authPassword = await authPasswordForPhone(cleanPhone, password);
    const authEmail = authEmailForPhone(cleanPhone);
    const { data: sessionData } = await authClient.auth.getSession();
    let authUser = sessionData.session?.user?.email === authEmail ? sessionData.session.user : null;
    if (!authUser) {
      const { data: authData, error: authError } = await authClient.auth.signUp({ email: authEmail, password: authPassword });
      if (authError && /already registered|already exists/i.test(authError.message || '')) {
        const { data: loginData, error: loginError } = await authClient.auth.signInWithPassword({ email: authEmail, password: authPassword });
        if (loginError) return { error: loginError.message };
        authUser = loginData.user;
      } else if (authError) return { error: authError.message };
      else {
        authUser = authData.user;
        if (!authData.session || !authUser) return { error: 'Tắt xác nhận email trong Supabase → Authentication → Providers → Email, rồi thử lại.' };
      }
    }
    const payload = { phone: cleanPhone, username: cleanUsername, auth_user_id: authUser.id };
    const saved = existingUser
      ? await client.from('users').update(payload).eq('id', existingUser.id).select('*').single()
      : await client.from('users').insert({ ...payload, approval_status: registrationMode === 'auto_approve' ? 'approved' : 'pending' }).select('*').single();
    if (saved.error) throw saved.error;
    return { user: await getUserWithFortunes(saved.data), isNew: !existingUser };
  } catch (error) {
    logFallback('Password setup failed', error);
    return { error: error.message || 'Không thể tạo mật khẩu lúc này.' };
  }
}

export async function changeCurrentUserPassword(phone, password) {
  if (!isSupabaseConfigured) return { error: 'Đổi mật khẩu cần kết nối Supabase.' };
  const authPassword = await authPasswordForPhone(phone, password);
  const { error } = await requireAuthClient().auth.updateUser({ password: authPassword });
  return error ? { error: error.message } : { ok: true };
}

export async function signOutCurrentUser() {
  if (isSupabaseConfigured) await requireAuthClient().auth.signOut();
}

export async function completeUserProfile(userId, { characterName, avatarStyle }) {
  if (!isSupabaseConfigured) {
    updateLocalUser(userId, { characterName, avatarStyle, isProfileCompleted: true });
    return { id: userId, characterName, avatarStyle, isProfileCompleted: true };
  }
  try {
    const { data, error } = await requireClient().from('users').update({ character_name: characterName, avatar_style: avatarStyle, is_profile_completed: true }).eq('id', userId).select('*').single();
    if (error) throw error;
    publishSyncState({ mode: 'online', message: 'Đã kết nối máy chủ.' });
    return userFromRow(data);
  } catch (error) {
    logFallback('Profile update failed', error, async () => {
      const { error: retryError } = await requireClient().from('users').update({ character_name: characterName, avatar_style: avatarStyle, is_profile_completed: true }).eq('id', userId);
      if (retryError) throw retryError;
    });
    return { id: userId, characterName, avatarStyle, isProfileCompleted: true, offline: true };
  }
}

export async function drawRoomFortune(userId, room, fortunes = INITIAL_FORTUNES) {
  if (!isSupabaseConfigured) {
    const user = getLocalUsers().find((item) => item.id === userId);
    const prior = user?.fortunesReceived?.find((item) => item.roomCode === room.code);
    if (prior) return prior;
    const picked = weightedPick(fortunes);
    const entry = { roomId: room.id, roomCode: room.code, roomName: room.name, title: picked.title, category: picked.category, content: picked.content };
    updateLocalUser(userId, { completedRooms: [...new Set([...(user?.completedRooms || []), room.id])], fortunesReceived: [...(user?.fortunesReceived || []), entry] });
    return entry;
  }
  try {
    const client = requireClient();
    const prior = await client.from('user_room_fortunes').select('*').eq('user_id', userId).eq('room_code', room.code).maybeSingle();
    if (prior.error) throw prior.error;
    if (prior.data) return { roomId: prior.data.room_id, roomCode: room.code, roomName: prior.data.room_name, title: prior.data.title, category: prior.data.category, content: prior.data.content };
    const entry = weightedPick(fortunes);
    const saved = await client.from('user_room_fortunes').insert({ user_id: userId, room_id: room.id, room_code: room.code, room_name: room.name, title: entry.title, category: entry.category, content: entry.content }).select().single();
    if (saved.error && saved.error.code !== '23505') throw saved.error;
    if (saved.error) {
      const retry = await client.from('user_room_fortunes').select('*').eq('user_id', userId).eq('room_code', room.code).single();
      if (retry.error) throw retry.error;
      return { roomId: retry.data.room_id, roomCode: room.code, roomName: retry.data.room_name, title: retry.data.title, category: retry.data.category, content: retry.data.content };
    }
    const user = await client.from('users').select('completed_rooms').eq('id', userId).single();
    if (!user.error) await client.from('users').update({ completed_rooms: [...new Set([...(user.data.completed_rooms || []), room.id])] }).eq('id', userId);
    publishSyncState({ mode: 'online', message: 'Đã kết nối máy chủ.' });
    return { roomId: room.id, roomCode: room.code, roomName: room.name, title: entry.title, category: entry.category, content: entry.content };
  } catch (error) {
    const picked = weightedPick(fortunes);
    logFallback('Fortune draw failed', error, async () => {
      const { error: retryError } = await requireClient().from('user_room_fortunes').upsert({ user_id: userId, room_id: room.id, room_code: room.code, room_name: room.name, title: picked.title, category: picked.category, content: picked.content }, { onConflict: 'user_id,room_code' });
      if (retryError) throw retryError;
    });
    return { roomId: room.id, roomCode: room.code, roomName: room.name, title: picked.title, category: picked.category, content: picked.content, offline: true };
  }
}

export async function claimLixi(userId, settings = INITIAL_SETTINGS) {
  if (!isSupabaseConfigured) {
    const user = getLocalUsers().find((item) => item.id === userId);
    if (user?.hasClaimedLixi) return user.lixiAmount || 0;
    const amount = weightedPick(settings.lixiWeights).amount;
    updateLocalUser(userId, { hasClaimedLixi: true, lixiAmount: amount });
    return amount;
  }
  const amount = weightedPick(settings.lixiWeights).amount;
  try {
    const client = requireClient();
    const result = await client.rpc('claim_lixi_once', { target_user_id: userId, prize_amount: amount });
    if (result.error) throw result.error;
    publishSyncState({ mode: 'online', message: 'Đã kết nối máy chủ.' });
    return Number(result.data);
  } catch (error) {
    logFallback('Atomic lixi claim failed', error);
    return null;
  }
}

function weightedPick(items = []) {
  const active = items.filter((item) => (item.active !== false) && Number(item.weight) > 0);
  if (!active.length) return items[0] || { amount: 0, weight: 1 };
  const total = active.reduce((sum, item) => sum + Number(item.weight), 0);
  let value = Math.random() * total;
  for (const item of active) { value -= Number(item.weight); if (value <= 0) return item; }
  return active[active.length - 1];
}

export async function adminListUsers() {
  if (!isSupabaseConfigured) return getLocalUsers();
  try {
    const { data, error } = await requireClient().from('users').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return await Promise.all((data || []).map(getUserWithFortunes));
  } catch (error) { logFallback('Admin users fetch failed', error); return INITIAL_USERS; }
}
export async function adminSetApproval(id, status) {
  if (!isSupabaseConfigured) { updateLocalUser(id, { approvalStatus: status }); return; }
  try { const { error } = await requireClient().from('users').update({ approval_status: status }).eq('id', id); if (error) throw error; } catch (e) { logFallback('Approval update failed', e); }
}
export async function recordPlayStart(userId, enteredAt) {
  setLocalPlaySession(userId, { lastEnteredAt: enteredAt });
  try {
    const { error } = await requireClient().from('users').update({ last_entered_at: enteredAt }).eq('id', userId);
    if (error) throw error;
  } catch (e) { logFallback('Play start update failed (saved locally)', e); }
}

export async function recordPlayEnd(userId, exitedAt, totalPlaySeconds) {
  setLocalPlaySession(userId, { lastExitedAt: exitedAt, totalPlaySeconds });
  try {
    const { error } = await requireClient().from('users').update({ last_exited_at: exitedAt, total_play_seconds: totalPlaySeconds }).eq('id', userId);
    if (error) throw error;
  } catch (e) { logFallback('Play end update failed (saved locally)', e); }
}

export async function adminSetUserRole(id, role) {
  if (!isSupabaseConfigured) { updateLocalUser(id, { role }); setLocalRole(id, role); return; }
  setLocalRole(id, role);
  try {
    const { error } = await requireClient().from('users').update({ role }).eq('id', id);
    if (error) throw error;
  } catch (e) { logFallback('Role update failed (saved locally)', e); }
}
export async function adminAddPreloadedUser(phone, role = 'player') {
  if (!isSupabaseConfigured) {
    const user = { id: `local_${Date.now()}`, phone, role, isPreloaded: true, approvalStatus: 'approved', isProfileCompleted: false, completedRooms: [], fortunesReceived: [], hasClaimedLixi: false, lixiAmount: 0 };
    saveLocalUsers([...getLocalUsers(), user]);
    return user;
  }
  try {
    const payload = { phone, is_preloaded: true, approval_status: 'approved' };
    if (role !== 'player') payload.role = role;
    const { data, error } = await requireClient().from('users').insert(payload).select().single();
    if (error) throw error;
    setLocalRole(data.id, role);
    return userFromRow({ ...data, role });
  }
  catch (e) {
    logFallback('Preloaded user insert failed', e);
    const id = `local_${Date.now()}`;
    setLocalRole(id, role);
    return { id, phone, role, isPreloaded: true, approvalStatus: 'approved', isProfileCompleted: false, completedRooms: [], fortunesReceived: [], hasClaimedLixi: false, lixiAmount: 0 };
  }
}
export async function adminDeleteUser(id) {
  if (!isSupabaseConfigured) { saveLocalUsers(getLocalUsers().filter((user) => user.id !== id)); return; }
  try { const { error } = await requireClient().from('users').delete().eq('id', id); if (error) throw error; } catch (e) { logFallback('User delete failed', e); }
}
export async function adminSetUserLixi(id, amount) {
  if (!isSupabaseConfigured) {
    const value = Math.max(0, Math.floor(Number(amount) || 0));
    updateLocalUser(id, { hasClaimedLixi: true, lixiAmount: value });
    return getLocalUsers().find((user) => user.id === id) || null;
  }
  try {
    const value = Math.max(0, Math.floor(Number(amount) || 0));
    const { data, error } = await requireClient().from('users').update({ has_claimed_lixi: true, lixi_amount: value, updated_at: new Date().toISOString() }).eq('id', id).select().single();
    if (error) throw error;
    return userFromRow(data);
  } catch (error) { logFallback('Admin lixi assignment failed', error); return null; }
}
export async function adminDeleteUserLixi(id) {
  if (!isSupabaseConfigured) {
    updateLocalUser(id, { hasClaimedLixi: false, lixiAmount: 0 });
    return getLocalUsers().find((user) => user.id === id) || null;
  }
  try {
    const { data, error } = await requireClient().from('users').update({ has_claimed_lixi: false, lixi_amount: 0, updated_at: new Date().toISOString() }).eq('id', id).select().single();
    if (error) throw error;
    return userFromRow(data);
  } catch (error) { logFallback('Admin lixi revocation failed', error); return null; }
}
export async function adminDeleteUserFortunes(id) {
  if (!isSupabaseConfigured) {
    updateLocalUser(id, { fortunesReceived: [] });
    return getLocalUsers().find((user) => user.id === id) || null;
  }
  try {
    const client = requireClient();
    const { error: deleteError } = await client.from('user_room_fortunes').delete().eq('user_id', id);
    if (deleteError) throw deleteError;
    const { data, error } = await client.from('users').select('*').eq('id', id).single();
    if (error) throw error;
    return await getUserWithFortunes(data);
  } catch (error) { logFallback('Admin fortune deletion failed', error); return null; }
}
export async function adminSaveSettings(settings) {
  if (!isSupabaseConfigured) return;
  try {
    const { error } = await requireClient().from('app_settings').upsert({
      id: 1,
      registration_mode: settings.registrationMode,
      lixi_weights: settings.lixiWeights,
      admin_password: settings.adminPassword || getLocalAdminPin(),
    });
    if (error) throw error;
  } catch (e) {
    logFallback('Settings save with admin password failed, retrying base columns', e);
    try {
      await requireClient().from('app_settings').upsert({ id: 1, registration_mode: settings.registrationMode, lixi_weights: settings.lixiWeights });
    } catch {}
  }
}
export async function adminSaveRoom(room) { if (!isSupabaseConfigured) return; try { const { error } = await requireClient().from('rooms').upsert({ id: room.id, code: room.code, name: room.name, desc: room.desc, x: room.x, z: room.z, width: room.width, depth: room.depth, wall_height: room.wallHeight, elevation: room.elevation || 0, is_grand_hall: Boolean(room.isGrandHall), is_active: room.active !== false, sort_order: room.sortOrder || 0 }); if (error) throw error; } catch (e) { logFallback('Room save failed', e); } }
export async function adminDeleteRoom(id) { if (!isSupabaseConfigured) return; try { const { error } = await requireClient().from('rooms').delete().eq('id', id); if (error) throw error; } catch (e) { logFallback('Room delete failed', e); } }
export async function adminSaveFortune(fortune) { if (!isSupabaseConfigured) return; try { const { error } = await requireClient().from('fortunes').upsert({ id: fortune.id, title: fortune.title, category: fortune.category, content: fortune.content, weight: fortune.weight, is_active: fortune.active !== false }); if (error) throw error; } catch (e) { logFallback('Fortune save failed', e); } }
export async function adminDeleteFortune(id) { if (!isSupabaseConfigured) return; try { const { error } = await requireClient().from('fortunes').delete().eq('id', id); if (error) throw error; } catch (e) { logFallback('Fortune delete failed', e); } }
export async function adminSaveStudio(studio) { if (!isSupabaseConfigured) return; try { const { error } = await requireClient().from('temple_studio_config').upsert({ id: 1, statues: studio.statues || [], trees: studio.trees || [], decorations: studio.decorations || [], sky_mode: studio.skyMode || {} }); if (error) throw error; } catch (e) { logFallback('Studio save failed', e); } }
