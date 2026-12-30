import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Flame,
  Sparkles,
  Gift,
  Settings,
  ScrollText,
  LogOut,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import Temple3DScene from './components/Temple3DScene';
import CharacterPreview3D from './components/CharacterPreview3D';
import IOSJoystick from './components/IOSJoystick';
import AdminPanel from './components/AdminPanel';
import { INITIAL_FORTUNES, INITIAL_ROOMS, INITIAL_SETTINGS, INITIAL_USERS } from './data/seedData';
import { isSupabaseConfigured } from './lib/supabaseClient';
import { adminAddPreloadedUser, adminDeleteFortune, adminDeleteRoom, adminDeleteUser, adminDeleteUserFortunes, adminDeleteUserLixi, adminListUsers, adminSaveFortune, adminSaveRoom, adminSaveSettings, adminSaveStudio, adminSetApproval, adminSetUserLixi, adminSetUserRole, changeCurrentUserPassword, claimLixi, completeUserProfile, createUserPassword, drawRoomFortune, fetchInitialGameData, findLoginAccount, getSyncState, loginWithPassword, recordPlayEnd, recordPlayStart, retryLastSync, signOutCurrentUser, subscribeSyncState } from './lib/templeApi';

const AVATAR_OPTIONS = [
  { id: 'monk_gold', label: 'Vàng Nghệ', badge: 'bg-amber-500' },
  { id: 'youth_red', label: 'Đỏ Son', badge: 'bg-rose-600' },
  { id: 'youth_lotus', label: 'Hồng Sen', badge: 'bg-pink-500' },
  { id: 'monk_blue', label: 'Xanh Lam', badge: 'bg-blue-600' },
  { id: 'monk_brown', label: 'Nâu Sồng', badge: 'bg-amber-900' },
  { id: 'jade_green', label: 'Ngọc Bích', badge: 'bg-emerald-600' },
  { id: 'royal_purple', label: 'Tím Huế', badge: 'bg-violet-600' },
  { id: 'cloud_white', label: 'Trắng Bạc', badge: 'bg-stone-200 border border-stone-400' },
];
const HAIR_STYLES = [
  { id: 'short', label: 'Nam · Tóc ngắn tự nhiên' },
  { id: 'parted', label: 'Nam · Rẽ ngôi 7/3' },
  { id: 'shaved', label: 'Nam · Đầu trọc (Không tóc)' },
  { id: 'undercut', label: 'Nam · Undercut vuốt cao' },
  { id: 'long', label: 'Nữ · Tóc dài thướt tha' },
  { id: 'ponytail', label: 'Nữ · Buộc đuôi ngựa' },
  { id: 'bun', label: 'Nữ · Tóc búi trâm cài' },
  { id: 'bob', label: 'Nữ · Tóc Bob ngang vai' },
];
const OUTFIT_STYLES = [
  { id: 'custom', label: 'Phối đồ tự do (Áo & Quần)' },
  { id: 'robe', label: 'Set Áo lam đi lễ' },
  { id: 'soldier', label: 'Set Bộ đội' },
  { id: 'police', label: 'Set Công an' },
  { id: 'doctor', label: 'Set Bác sĩ / Quân y' },
  { id: 'firefighter', label: 'Set Phòng cháy chữa cháy' },
  { id: 'prisoner', label: 'Set Tù nhân' },
  { id: 'tribal', label: 'Set Thổ dân' },
  { id: 'student', label: 'Set Học sinh khăn quàng đỏ' },
];
const TOP_COLOR_PALETTE = [
  { hex: '#d97706', label: 'Vàng' },
  { hex: '#dc2626', label: 'Đỏ' },
  { hex: '#2563eb', label: 'Xanh dương' },
  { hex: '#059669', label: 'Xanh lá' },
  { hex: '#7c3aed', label: 'Tím' },
  { hex: '#ec4899', label: 'Hồng' },
  { hex: '#f8fafc', label: 'Trắng' },
  { hex: '#18181b', label: 'Đen' },
];
const BOTTOM_COLOR_PALETTE = [
  { hex: '#1f2937', label: 'Đen than' },
  { hex: '#1e3a8a', label: 'Xanh jean' },
  { hex: '#78350f', label: 'Nâu đất' },
  { hex: '#3f6212', label: 'Rêu' },
  { hex: '#475569', label: 'Xám ghi' },
  { hex: '#991b1b', label: 'Đỏ đô' },
  { hex: '#e7e5e4', label: 'Kem' },
];
const EYE_STYLES = [
  { id: 'two_lid', label: 'Mắt 2 mí' },
  { id: 'monolid', label: 'Mắt 1 mí' },
  { id: 'dove', label: 'Mắt bồ câu' },
  { id: 'squint', label: 'Mắt híp' },
  { id: 'anime', label: 'Mắt long lanh anime' },
  { id: 'laugh', label: 'Mắt cười' },
  { id: 'cry', label: 'Mắt khóc' },
  { id: 'cross', label: 'Mắt lé' },
];
const MOUTH_STYLES = [
  { id: 'smile', label: 'Mồm cười mỉm' },
  { id: 'grin', label: 'Mồm cười nhe răng' },
  { id: 'pout', label: 'Mồm mếu' },
  { id: 'tongue', label: 'Mồm thè lưỡi' },
  { id: 'drool', label: 'Mồm chảy dớt' },
  { id: 'gap_tooth', label: 'Mồm mất răng' },
  { id: 'thick_lips', label: 'Mồm môi tều' },
];
const decodeAvatarStyle = (value = 'monk_gold') => {
  const [
    base = 'monk_gold',
    hair = 'short',
    outfit = 'robe',
    topColor = '#d97706',
    bottomColor = '#1f2937',
    eyeStyle = 'two_lid',
    mouthStyle = 'smile',
  ] = value.split('|');
  return { base, hair, outfit, topColor, bottomColor, eyeStyle, mouthStyle };
};
const encodeAvatarStyle = (
  base,
  hair,
  outfit,
  topColor = '#d97706',
  bottomColor = '#1f2937',
  eyeStyle = 'two_lid',
  mouthStyle = 'smile'
) => `${base}|${hair}|${outfit}|${topColor}|${bottomColor}|${eyeStyle}|${mouthStyle}`;
const CELEBRATION_KINDS = ['fireworks', 'balloons', 'confetti'];
const EMPTY_ROOMS = [];
function CelebrationEffect({ effect }) {
  if (!effect) return null;
  const icons = effect.kind === 'balloons' ? ['🎈', '🎈', '✨', '🎊'] : effect.kind === 'confetti' ? ['🎊', '🎉', '✨', '🌸'] : ['🎆', '✨', '🎇', '💫'];
  return <div key={effect.id} className={`celebration-layer celebration-${effect.kind}`} aria-hidden="true">
    {Array.from({ length: effect.duration > 5000 ? 56 : 34 }, (_, index) => <span key={index} className="celebration-particle" style={{ left: `${(index * 37 + 11) % 100}%`, animationDelay: `${(index % 14) * 0.11}s`, animationDuration: `${effect.duration / 1000 * (0.58 + (index % 7) * 0.06)}s`, fontSize: `${18 + (index % 5) * 6}px` }}>{icons[index % icons.length]}</span>)}
  </div>;
}

function pickWeighted(items) {
  const active = items.filter((i) => (i.active !== undefined ? i.active : true) && i.weight > 0);
  if (!active.length) return items[0];
  const total = active.reduce((sum, i) => sum + i.weight, 0);
  let r = Math.random() * total;
  for (const item of active) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return active[active.length - 1];
}

export default function App() {
  const [settings, setSettings] = useState(() => JSON.parse(localStorage.getItem('temple-settings') || 'null') || INITIAL_SETTINGS);
  const [rooms, setRooms] = useState(() => JSON.parse(localStorage.getItem('temple-rooms') || 'null') || INITIAL_ROOMS);
  const [fortunes, setFortunes] = useState(() => JSON.parse(localStorage.getItem('temple-fortunes') || 'null') || INITIAL_FORTUNES);
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('temple-users') || 'null') || INITIAL_USERS);
  const [studioLoaded, setStudioLoaded] = useState(false);

  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem('temple-current-user-id'));
  const [isEnteredGame, setIsEnteredGame] = useState(() => localStorage.getItem('temple-session-entered-game') === 'true');
  const [lobbyTab, setLobbyTab] = useState('config');
  const [phoneInput, setPhoneInput] = useState('');
  const [loginStep, setLoginStep] = useState('identifier');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginPasswordConfirm, setLoginPasswordConfirm] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [loginPendingUser, setLoginPendingUser] = useState(null);
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [changedPassword, setChangedPassword] = useState('');
  const [changedPasswordConfirm, setChangedPasswordConfirm] = useState('');
  const [pendingApprovalPhone, setPendingApprovalPhone] = useState('');
  const [charNameInput, setCharNameInput] = useState('');
  const [charAvatarInput, setCharAvatarInput] = useState('monk_gold');
  const [charHairInput, setCharHairInput] = useState('short');
  const [charOutfitInput, setCharOutfitInput] = useState('robe');
  const [charTopColorInput, setCharTopColorInput] = useState('#d97706');
  const [charBottomColorInput, setCharBottomColorInput] = useState('#1f2937');
  const [charEyeInput, setCharEyeInput] = useState('two_lid');
  const [charMouthInput, setCharMouthInput] = useState('smile');
  const [focusFacePreview, setFocusFacePreview] = useState(false);

  const [bannerMsg, setBannerMsg] = useState('');
  const [syncState, setSyncState] = useState(getSyncState);
  const [syncRetrying, setSyncRetrying] = useState(false);
  const [nearRoom, setNearRoom] = useState(null);
  const [insideRoom, setInsideRoom] = useState(null);
  const [nearPlayer, setNearPlayer] = useState(null);
  const [throwRequest, setThrowRequest] = useState(null);
  const [prayPulse, setPrayPulse] = useState(0);
  const [pendingFortuneRoom, setPendingFortuneRoom] = useState(null);
  const [drawnFortune, setDrawnFortune] = useState(null);
  const [fortunePhase, setFortunePhase] = useState('idle');
  const [fortunePreview, setFortunePreview] = useState(null);
  const fortuneDrawingRef = useRef(false);
  const [lixiResult, setLixiResult] = useState(null);
  const [celebration, setCelebration] = useState(null);
  const celebrationTimerRef = useRef(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminSceneOverlay, setAdminSceneOverlay] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [lixiBroadcastEvent, setLixiBroadcastEvent] = useState(null);
  const [otherLixiNotice, setOtherLixiNotice] = useState(null);
  const [placementType, setPlacementType] = useState(null);
  const [sky, setSky] = useState(() => JSON.parse(localStorage.getItem('temple-sky') || 'null') || { hour: 9, sunlight: 0.85 });
  const [statueFaces, setStatueFaces] = useState(() => JSON.parse(localStorage.getItem('temple-statue-faces') || 'null') || {});
  const [statueFaceSettings, setStatueFaceSettings] = useState(() => JSON.parse(localStorage.getItem('temple-statue-face-settings') || 'null') || {});
  const [placedObjects, setPlacedObjects] = useState(() => JSON.parse(localStorage.getItem('temple-objects') || 'null') || [
    { id: 'statue-main', name: 'Tượng Phật chính điện', type: 'statue', x: 0, y: 3.2, z: -28 },
    { id: 'statue-bodhisattva', name: 'Tượng Bồ Tát', type: 'bodhisattva', x: 4, y: 2.5, z: -28 },
    { id: 'statue-child', name: 'Tượng Hồng Hài Nhi', type: 'child', x: -4, y: 1.6, z: -28 },
    { id: 'tree-peach', name: 'Cây đào', type: 'peach', x: -8, y: 0, z: 16 },
    { id: 'tree-apricot', name: 'Cây mai', type: 'apricot', x: 8, y: 0, z: 16 },
  ]);
  const [showBag, setShowBag] = useState(false);

  const moveVecRef = useRef({ x: 0, y: 0 });
  const playStartAtRef = useRef(null);
  const triggerCelebration = (duration) => {
    if (celebrationTimerRef.current) clearTimeout(celebrationTimerRef.current);
    setCelebration({ kind: CELEBRATION_KINDS[Math.floor(Math.random() * CELEBRATION_KINDS.length)], duration, id: Date.now() });
    celebrationTimerRef.current = setTimeout(() => setCelebration(null), duration);
  };
  const updatePlacedObject = useCallback((id, patch) => {
    setPlacedObjects((prev) => prev.map((item) => item.id === id ? { ...item, ...patch } : item));
  }, []);
  const placeObjectOnMap = useCallback((type, x, y, z) => {
    const names = { statue: 'Tượng Phật', bodhisattva: 'Tượng Bồ Tát', child: 'Tượng Hồng Hài Nhi', peach: 'Cây đào', apricot: 'Cây mai', lantern: 'Đèn lồng', hy: 'Tranh chữ Hỷ', led: 'Đèn LED' };
    setPlacedObjects((prev) => [...prev, { id: `obj_${Date.now()}`, type, name: names[type] || 'Vật thể', x, y, z }]);
    setPlacementType(null);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('temple-settings', JSON.stringify(settings));
      localStorage.setItem('temple-rooms', JSON.stringify(rooms));
      localStorage.setItem('temple-fortunes', JSON.stringify(fortunes));
      localStorage.setItem('temple-users', JSON.stringify(users));
      localStorage.setItem('temple-sky', JSON.stringify(sky));
      localStorage.setItem('temple-objects', JSON.stringify(placedObjects));
      localStorage.setItem('temple-statue-faces', JSON.stringify(statueFaces));
      localStorage.setItem('temple-statue-face-settings', JSON.stringify(statueFaceSettings));
    }, 350);
    return () => clearTimeout(timer);
  }, [settings, rooms, fortunes, users, sky, placedObjects, statueFaces, statueFaceSettings]);

  useEffect(() => {
    if (currentUserId) localStorage.setItem('temple-current-user-id', currentUserId);
    else localStorage.removeItem('temple-current-user-id');
    if (currentUserId && isEnteredGame) localStorage.setItem('temple-session-entered-game', 'true');
    else localStorage.removeItem('temple-session-entered-game');
  }, [currentUserId, isEnteredGame]);

  useEffect(() => {
    setPlacedObjects((items) => {
      const cleaned = items.filter((item) => !['statue-main', 'statue-bodhisattva', 'statue-child'].includes(item.id));
      return cleaned.length === items.length ? items : cleaned;
    });
  }, []);

  useEffect(() => {
    return subscribeSyncState(setSyncState);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setStudioLoaded(true);
      return undefined;
    }
    let active = true;
    fetchInitialGameData().then((data) => {
      if (!active) return;
      setSettings(data.settings);
      setRooms(data.rooms);
      setFortunes(data.fortunes);
      if (data.studio) {
        if (data.studio.skyMode && Object.keys(data.studio.skyMode).length) setSky(data.studio.skyMode);
        const cloudObjects = [...(data.studio.statues || []), ...(data.studio.trees || []), ...(data.studio.decorations || [])];
        if (cloudObjects.length) setPlacedObjects(cloudObjects);
      }
      setStudioLoaded(true);
    });
    return () => { active = false; };
  }, []);

  const notify = (msg) => {
    setBannerMsg(msg);
    setTimeout(() => {
      setBannerMsg((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const activeRooms = useMemo(() => rooms.filter((r) => r.active), [rooms]);
  const currentUser = useMemo(() => users.find((u) => u.id === currentUserId) || null, [users, currentUserId]);

  useEffect(() => {
    if (!isSupabaseConfigured || !currentUser || currentUser.authUserId) return;
    setPhoneInput(currentUser.phone || '');
    setLoginStep('identifier');
    setIsEnteredGame(false);
    setCurrentUserId(null);
  }, [currentUser, isSupabaseConfigured]);

  useEffect(() => {
    if (!currentUser || isEnteredGame) return;
    setCharNameInput(currentUser.characterName || '');
    const appearance = decodeAvatarStyle(currentUser.avatarStyle);
    setCharAvatarInput(appearance.base);
    setCharHairInput(appearance.hair);
    setCharOutfitInput(appearance.outfit);
    setCharTopColorInput(appearance.topColor);
    setCharBottomColorInput(appearance.bottomColor);
    setCharEyeInput(appearance.eyeStyle);
    setCharMouthInput(appearance.mouthStyle);
  }, [currentUser, isEnteredGame]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (loginStep === 'identifier') {
      if (!phoneInput.trim()) return;
      setAuthBusy(true);
      const found = await findLoginAccount(phoneInput.trim());
      setAuthBusy(false);
      if (found.offline) { setAuthError('Đăng nhập cần kết nối Supabase.'); return; }
      if (!found.user && !found.isPhone) { setAuthError('Không tìm thấy tên đăng nhập. Hãy dùng số điện thoại để tạo tài khoản.'); return; }
      setLoginPendingUser(found.user);
      setUsernameInput(found.user?.username || '');
      setLoginPassword('');
      setLoginPasswordConfirm('');
      setLoginStep(found.user?.authUserId ? 'password' : 'setup');
      return;
    }
    if (loginStep === 'setup') {
      const phone = loginPendingUser?.phone || phoneInput.trim();
      if (loginPassword.length < 8) { setAuthError('Mật khẩu cần ít nhất 8 ký tự.'); return; }
      if (loginPassword !== loginPasswordConfirm) { setAuthError('Hai ô mật khẩu chưa khớp nhau.'); return; }
      const username = usernameInput.trim().toLowerCase();
      if (!/^[a-z0-9._-]{3,24}$/.test(username)) { setAuthError('Tên đăng nhập dùng 3–24 ký tự: chữ không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang.'); return; }
      setAuthBusy(true);
      const created = await createUserPassword({ phone, username, password: loginPassword, existingUser: loginPendingUser, registrationMode: settings.registrationMode });
      setAuthBusy(false);
      if (created.error) { setAuthError(created.error); return; }
      await finishUserLogin(created.user, created.isNew);
      return;
    }
    if (!loginPassword) { setAuthError('Nhập mật khẩu để tiếp tục.'); return; }
    setAuthBusy(true);
    const result = await loginWithPassword(loginPendingUser, loginPassword);
    setAuthBusy(false);
    if (result.error) { setAuthError(result.error); return; }
    await finishUserLogin(result.user, false);
  };

  const finishUserLogin = async (user, isNew) => {
    setLoginStep('identifier');
    setLoginPendingUser(null);
    setLoginPassword('');
    setUsers((prev) => {
      const next = [...prev.filter((item) => item.id !== user.id), user];
      localStorage.setItem('temple-users', JSON.stringify(next));
      return next;
    });
    if (user.approvalStatus === 'pending') { setPendingApprovalPhone(user.phone); return; }
    if (user.approvalStatus === 'rejected') { notify('Tài khoản chưa được duyệt vào chùa.'); return; }
    setCurrentUserId(user.id);
    setIsEnteredGame(false);
    setLobbyTab('config');
    setCharNameInput(user.characterName || '');
    const appearance = decodeAvatarStyle(user.avatarStyle);
    setCharAvatarInput(appearance.base);
    setCharHairInput(appearance.hair);
    setCharOutfitInput(appearance.outfit);
    setCharTopColorInput(appearance.topColor);
    setCharBottomColorInput(appearance.bottomColor);
    setCharEyeInput(appearance.eyeStyle);
    setCharMouthInput(appearance.mouthStyle);
    setFocusFacePreview(false);
    notify(isNew ? 'Tài khoản đã tạo. Hãy cấu hình nhân vật.' : `Chào mừng ${user.characterName || user.username || user.phone}!`);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (changedPassword.length < 8) { notify('Mật khẩu cần ít nhất 8 ký tự.'); return; }
    if (changedPassword !== changedPasswordConfirm) { notify('Hai ô mật khẩu chưa khớp nhau.'); return; }
    const result = await changeCurrentUserPassword(changedPassword);
    if (result.error) { notify(result.error); return; }
    setChangedPassword('');
    setChangedPasswordConfirm('');
    setShowPasswordChange(false);
    notify('Đã đổi mật khẩu.');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!currentUser || !charNameInput.trim()) return;
    const avatarStyle = encodeAvatarStyle(
      charAvatarInput,
      charHairInput,
      charOutfitInput,
      charTopColorInput,
      charBottomColorInput,
      charEyeInput,
      charMouthInput
    );
    const nowIso = new Date().toISOString();
    playStartAtRef.current = Date.now();
    const savedProfile = await completeUserProfile(currentUser.id, { characterName: charNameInput.trim(), avatarStyle });
    recordPlayStart(currentUser.id, nowIso);
    setUsers((prev) => prev.map((u) => u.id === currentUser.id ? { ...u, characterName: charNameInput.trim(), avatarStyle, isProfileCompleted: true, lastEnteredAt: nowIso } : u));
    setIsEnteredGame(true);
    notify(savedProfile.offline ? 'Đang vào game cục bộ; hồ sơ chưa được xác nhận trên máy chủ.' : 'Đã lưu nhân vật. Bắt đầu đi lễ chùa nào.');
  };

  const endPlaySession = useCallback(() => {
    if (!playStartAtRef.current || !currentUser) return;
    const added = Math.max(0, Math.round((Date.now() - playStartAtRef.current) / 1000));
    playStartAtRef.current = null;
    const exitedAt = new Date().toISOString();
    const nextTotal = (currentUser.totalPlaySeconds || 0) + added;
    recordPlayEnd(currentUser.id, exitedAt, nextTotal);
    setUsers((prev) => prev.map((u) => u.id === currentUser.id ? { ...u, lastExitedAt: exitedAt, totalPlaySeconds: nextTotal } : u));
  }, [currentUser]);

  useEffect(() => {
    const onUnload = () => endPlaySession();
    window.addEventListener('pagehide', onUnload);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      window.removeEventListener('pagehide', onUnload);
      window.removeEventListener('beforeunload', onUnload);
    };
  }, [endPlaySession]);

  const handlePray = () => {
    const target = nearRoom;
    if (!target || !currentUser) return;
    setPrayPulse((n) => n + 1);
    notify(`Đang vái lạy & thắp hương tại ${target.name}...`);

    setTimeout(() => {
      setPendingFortuneRoom(target);
    }, 2400);
  };

  const handleThrowPlayer = useCallback(() => {
    if (!nearPlayer) return;
    setThrowRequest((prev) => ({ targetId: nearPlayer.id, seq: (prev?.seq || 0) + 1 }));
  }, [nearPlayer]);

  useEffect(() => {
    const onShortcut = (event) => {
      if (!currentUser || showAdmin || pendingFortuneRoom || drawnFortune) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      const key = event.key.toLowerCase();
      if (key === 'e' && nearRoom) {
        event.preventDefault();
        handlePray();
      } else if (key === 'n' && nearPlayer) {
        event.preventDefault();
        handleThrowPlayer();
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [currentUser, nearRoom, nearPlayer, showAdmin, pendingFortuneRoom, drawnFortune, handleThrowPlayer]);

  useEffect(() => {
    if (!showAdmin || !adminUnlocked) return;
    adminListUsers().then(setUsers);
  }, [showAdmin, adminUnlocked]);

  useEffect(() => {
    if (!studioLoaded || !isSupabaseConfigured) return;
    const timer = setTimeout(() => {
      adminSaveStudio({
        statues: placedObjects.filter((item) => ['statue','bodhisattva','child'].includes(item.type)),
        trees: placedObjects.filter((item) => ['peach','apricot'].includes(item.type)),
        decorations: placedObjects.filter((item) => !['statue','bodhisattva','child','peach','apricot'].includes(item.type)),
        skyMode: sky,
      });
    }, 450);
    return () => clearTimeout(timer);
  }, [studioLoaded, placedObjects, sky]);

  const handleDrawFortune = async () => {
    if (!pendingFortuneRoom || !currentUser || fortuneDrawingRef.current) return;
    fortuneDrawingRef.current = true;
    const room = pendingFortuneRoom;
    setFortunePhase('shake');
    const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    await pause(1350);
    const entry = await drawRoomFortune(currentUser.id, room, fortunes);
    setFortunePreview(entry);
    setFortunePhase('pop');
    await pause(700);
    setFortunePhase('expand');
    await pause(900);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              completedRooms: [...new Set([...u.completedRooms, room.id])],
              fortunesReceived: [...u.fortunesReceived.filter((x) => x.roomCode !== entry.roomCode && x.roomId !== entry.roomId), entry],
            }
          : u
      )
    );
    setPendingFortuneRoom(null);
    setDrawnFortune(entry);
    setFortunePhase('result');
    fortuneDrawingRef.current = false;
    if (entry.offline) notify('Quẻ đã hiện nhưng chưa lưu được lên máy chủ.');
  };

  const allRoomsCompleted =
    currentUser && activeRooms.length > 0 && activeRooms.every((r) => currentUser.completedRooms.includes(r.id));

  const handleClaimLixi = async () => {
    if (!currentUser) return;
    const prize = await claimLixi(currentUser.id, settings);
    if (prize === null) {
      notify('Chưa xác nhận được lì xì từ máy chủ. Hãy thử lại khi kết nối ổn định.');
      return;
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, hasClaimedLixi: true, lixiAmount: prize } : u
      )
    );
    setLixiResult(prize);
    setLixiBroadcastEvent({
      id: currentUser.id,
      name: currentUser.characterName || currentUser.phone || 'Người chơi',
      amount: prize,
      at: Date.now(),
    });
    triggerCelebration(10000);
  };

  const isLobbyPage = Boolean(currentUser && !isEnteredGame && !showAdmin);
  const isFullAdminPage = Boolean(showAdmin && adminUnlocked && !adminSceneOverlay);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-stone-950 font-sans">
      <CelebrationEffect effect={celebration} />
      {!isLobbyPage && !isFullAdminPage && (
        <Temple3DScene
          rooms={rooms}
          completedRooms={currentUser?.completedRooms || EMPTY_ROOMS}
          avatarStyle={currentUser?.avatarStyle || encodeAvatarStyle(charAvatarInput, charHairInput, charOutfitInput, charTopColorInput, charBottomColorInput, charEyeInput, charMouthInput)}
          currentPlayerId={currentUser?.id || 'guest'}
          currentPlayerName={currentUser?.characterName || 'Người chơi'}
          isPlayerOnline={Boolean(currentUser && isEnteredGame)}
          moveVecRef={moveVecRef}
          onNearRoomChange={setNearRoom}
          onInsideRoomChange={setInsideRoom}
          throwRequest={throwRequest}
          onNearPlayerChange={setNearPlayer}
          prayPulse={prayPulse}
          sky={sky}
          placedObjects={placedObjects}
          statueFaces={statueFaces}
          statueFaceSettings={statueFaceSettings}
          isAdminEditing={showAdmin && adminUnlocked}
          placementType={placementType}
          onUpdateObject={updatePlacedObject}
          onMapPlace={placeObjectOnMap}
          lixiBroadcastEvent={lixiBroadcastEvent}
          onLixiBroadcast={(payload) => {
            setOtherLixiNotice(payload);
            window.clearTimeout(window.__otherLixiTimer);
            window.__otherLixiTimer = window.setTimeout(() => setOtherLixiNotice(null), 5000);
          }}
          isGameplayActive={Boolean(
            currentUser &&
              isEnteredGame &&
              !showAdmin &&
              !pendingFortuneRoom &&
              !drawnFortune &&
              lixiResult === null &&
              !showBag
          )}
        />
      )}

      {/* Top Bar (shown on Login & 3D Game pages) */}
      {!isLobbyPage && (
        <div className="fixed top-3 left-3 right-3 z-50 flex items-center justify-between gap-2 pointer-events-none">
        <div className="ios-glass px-3.5 py-2 rounded-[20px] shadow-lg border border-white/60 pointer-events-auto flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-xs font-semibold text-stone-900">
            {currentUser
              ? `${currentUser.characterName || currentUser.phone} • ${
                  insideRoom ? `Bên trong ${insideRoom.name}` : `${currentUser.completedRooms.length}/${activeRooms.length} gian`
                }`
              : 'Chùa Xuân 3D'}
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {currentUser && (
            <button
              type="button"
              onClick={() => setShowBag(true)}
              className="ios-glass px-3 py-2 rounded-[18px] shadow-lg border border-white/60 text-xs font-semibold text-stone-800 flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
            >
              <ScrollText className="w-4 h-4 text-amber-700" />
              <span>Quẻ ({currentUser.fortunesReceived.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => { setShowAdmin(true); setAdminUnlocked(false); setAdminPin(''); }}
            className="ios-glass px-3.5 py-2 rounded-[18px] shadow-lg border border-white/60 text-xs font-semibold text-stone-900 flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
          >
            <Settings className="w-4 h-4 text-rose-700" />
            <span>Admin</span>
          </button>
          {currentUser && (
            <button
              type="button"
              onClick={() => {
                endPlaySession();
                setIsEnteredGame(false);
                setLobbyTab('config');
                setShowBag(false);
                setDrawnFortune(null);
                setPendingFortuneRoom(null);
                setLixiResult(null);
              }}
              className="ios-glass px-3 py-2 rounded-[18px] shadow-lg border border-white/60 text-xs font-semibold text-stone-700 flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
              title="Thoát game về chỉnh sửa nhân vật"
              aria-label="Thoát game về chỉnh sửa nhân vật"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Thoát game</span>
            </button>
          )}
        </div>
      </div>
      )}

      {/* iOS Toast Notification */}
      {bannerMsg && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-sm ios-dark-glass text-white px-4 py-2.5 rounded-[20px] shadow-2xl border border-white/15 text-xs font-medium text-center pointer-events-none">
          {bannerMsg}
        </div>
      )}

      {/* Real-time Lixi Notification for Other Players (top-right below Admin) */}
      {otherLixiNotice && (
        <div className="fixed top-14 right-3 z-40 max-w-[260px] rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 text-white px-3.5 py-2.5 shadow-xl border border-amber-200/60 text-xs font-semibold animate-modal-in pointer-events-none">
          🧧 <span className="font-bold">{otherLixiNotice.name}</span> vừa mở lì xì nhận được{' '}
          <span className="font-extrabold text-amber-200">
            {Number(otherLixiNotice.amount || 0).toLocaleString('vi-VN')}đ
          </span>
          !
        </div>
      )}

      {syncState.mode !== 'online' && (
        <div role="status" aria-live="polite" className="fixed top-[4.5rem] left-1/2 -translate-x-1/2 z-[55] w-[min(92vw,30rem)] rounded-2xl border border-amber-200/70 bg-stone-950/85 px-3 py-2 text-center text-[11px] font-medium leading-relaxed text-amber-50 shadow-xl backdrop-blur-md">
          {syncState.message}
          {syncState.retryable && <button type="button" disabled={syncRetrying} onClick={async () => {
            setSyncRetrying(true);
            const ok = await retryLastSync();
            setSyncRetrying(false);
            notify(ok ? 'Đã thử đồng bộ lại thao tác.' : 'Chưa đồng bộ được. Hãy kiểm tra mạng rồi thử lại.');
          }} className="ml-2 underline underline-offset-2 disabled:opacity-60">{syncRetrying ? 'Đang thử…' : 'Thử đồng bộ lại'}</button>}
        </div>
      )}

      {/* Login Modal */}
      {currentUser && showPasswordChange && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
          <form onSubmit={handleChangePassword} className="w-full max-w-sm ios-glass p-6 rounded-[28px] shadow-2xl border border-white/70 space-y-3">
            <h2 className="text-lg font-bold text-stone-900">Đổi mật khẩu</h2>
            <input type="password" required minLength={8} autoComplete="new-password" value={changedPassword} onChange={(e) => setChangedPassword(e.target.value)} placeholder="Mật khẩu mới (ít nhất 8 ký tự)" className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-sm" />
            <input type="password" required minLength={8} autoComplete="new-password" value={changedPasswordConfirm} onChange={(e) => setChangedPasswordConfirm(e.target.value)} placeholder="Nhập lại mật khẩu mới" className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-sm" />
            <div className="flex gap-2"><button type="button" onClick={() => setShowPasswordChange(false)} className="flex-1 py-2.5 rounded-xl bg-stone-200 text-stone-800 text-sm font-semibold">Hủy</button><button type="submit" className="flex-1 py-2.5 rounded-xl bg-amber-600 text-white text-sm font-semibold">Lưu mật khẩu</button></div>
          </form>
        </div>
      )}

      {/* Login Modal */}
      {!currentUser && !showAdmin && !pendingApprovalPhone && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/35 backdrop-blur-[3px]">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-sm max-h-[90vh] overflow-y-auto ios-glass p-6 rounded-[28px] shadow-2xl border border-white/70 space-y-4 pointer-events-auto"
          >
            <div className="text-center space-y-1">
              <h1 className="text-xl font-bold text-stone-900">Vào Chùa Lễ Xuân</h1>
              <p className="text-xs text-stone-600">
                {loginStep === 'identifier' ? 'Đăng nhập bằng số điện thoại hoặc tên đăng nhập.' : loginStep === 'setup' ? 'Tài khoản này cần tạo mật khẩu và tên đăng nhập.' : 'Nhập mật khẩu để đăng nhập.'}
              </p>
            </div>
            {loginStep === 'identifier' && <input type="text" inputMode="text" autoCapitalize="none" autoCorrect="off" required autoFocus value={phoneInput} onChange={(e) => setPhoneInput(e.target.value)} placeholder="Số điện thoại hoặc tên đăng nhập" className="w-full px-4 py-3 rounded-[18px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500" />}
            {loginStep === 'setup' && <>
              <input type="text" required autoCapitalize="none" autoCorrect="off" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} placeholder="Tên đăng nhập (3–24 ký tự)" className="w-full px-4 py-3 rounded-[18px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500" />
              <input type="password" required minLength={8} autoComplete="new-password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Tạo mật khẩu (ít nhất 8 ký tự)" className="w-full px-4 py-3 rounded-[18px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500" />
              <input type="password" required minLength={8} autoComplete="new-password" value={loginPasswordConfirm} onChange={(e) => setLoginPasswordConfirm(e.target.value)} placeholder="Nhập lại mật khẩu" className="w-full px-4 py-3 rounded-[18px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </>}
            {loginStep === 'password' && <input type="password" required autoFocus autoComplete="current-password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Mật khẩu" className="w-full px-4 py-3 rounded-[18px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500" />}
            {authError && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-left text-xs text-rose-700">{authError}</p>}
            <button type="submit" disabled={authBusy} className="w-full py-3 rounded-[18px] bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-semibold text-sm shadow-lg active:scale-[0.98] transition cursor-pointer">
              {authBusy ? 'Đang xử lý…' : loginStep === 'identifier' ? 'Tiếp tục' : loginStep === 'setup' ? 'Tạo mật khẩu & đăng nhập' : 'Đăng nhập'}
            </button>
            {loginStep !== 'identifier' && <button type="button" onClick={() => { setLoginStep('identifier'); setLoginPendingUser(null); setLoginPassword(''); setAuthError(''); }} className="w-full py-1 text-xs text-stone-600">Quay lại</button>}\n            <div className="rounded-2xl bg-amber-50/90 border border-amber-200/80 p-3 text-left text-[11px] text-stone-700 space-y-1">
              <p className="font-bold text-amber-900">📜 Thể lệ &amp; Hướng dẫn nhanh</p>
              <p>• <b>Bước 1:</b> Nhập SĐT để tạo nhân vật &amp; chọn trang phục.</p>
              <p>• <b>Bước 2:</b> Di chuyển vào các gian thờ, bấm <b>Thắp hương</b> &amp; <b>Gieo quẻ</b>.</p>
              <p>• <b>Bước 3:</b> Hoàn thành hết các gian để mở <b>Lì xì đầu năm</b>!</p>
            </div>
          </form>
        </div>
      )}

      {!currentUser && !showAdmin && pendingApprovalPhone && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-sm ios-glass p-6 rounded-[28px] shadow-2xl text-center space-y-3">
            <h2 className="text-lg font-bold text-stone-900">Đang chờ Admin duyệt</h2>
            <p className="text-sm text-stone-700">Số điện thoại {pendingApprovalPhone} đã được gửi. Bạn có thể thử đăng nhập lại sau khi được duyệt.</p>
            <button type="button" onClick={() => setPendingApprovalPhone('')} className="w-full py-3 rounded-xl bg-amber-600 text-white font-semibold">Đóng</button>
          </div>
        </div>
      )}

      {/* Dedicated Full-Screen Pre-Game Page (separate page after login) */}
      {isLobbyPage && (
        <div className="fixed inset-0 z-30 flex flex-col bg-gradient-to-br from-[#FFF9EE] via-[#FDEBD3] to-[#FAD8C7] text-stone-900 overflow-hidden animate-modal-in">
          {/* Decorative Ambient Glows */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber-300/35 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-rose-300/30 blur-3xl" />

          {/* Page Header */}
          <header className="relative z-10 shrink-0 px-4 sm:px-8 py-3.5 bg-white/75 backdrop-blur-md border-b border-amber-900/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-rose-600 text-white flex items-center justify-center shadow-md animate-gentle-float">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-extrabold text-stone-900 leading-tight">Chùa Xuân 3D • Sảnh Du Xuân</h1>
                <p className="text-xs text-stone-600">SĐT: <span className="font-semibold text-stone-800">{currentUser.phone}</span> • Đã lễ {currentUser.completedRooms.length}/{activeRooms.length} gian</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setShowPasswordChange(true)} className="px-3 py-2 rounded-2xl bg-white/90 hover:bg-white border border-stone-200/80 shadow-sm text-xs font-semibold text-stone-700 active:scale-95 transition cursor-pointer">Đổi mật khẩu</button>
              <button
                type="button"
                onClick={() => { setShowAdmin(true); setAdminUnlocked(false); setAdminPin(''); }}
                className="px-3 py-2 rounded-2xl bg-white/90 hover:bg-white border border-stone-200/80 shadow-sm text-xs font-semibold text-stone-800 flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
              >
                <Settings className="w-4 h-4 text-rose-700" />
                <span className="hidden sm:inline">Admin</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  void signOutCurrentUser();
                  setCurrentUserId(null);
                  setIsEnteredGame(false);
                  setPhoneInput('');
                  setLoginStep('identifier');
                  setLoginPassword('');
                }}
                className="px-3 py-2 rounded-2xl bg-white/90 hover:bg-white border border-stone-200/80 shadow-sm text-xs font-semibold text-stone-700 flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
                title="Đăng xuất"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Đăng xuất</span>
              </button>
            </div>
          </header>

          {/* Mobile Tab Switcher */}
          <div className="relative z-10 md:hidden px-4 pt-3">
            <div className="relative grid grid-cols-2 p-1 rounded-[18px] bg-stone-200/80 border border-stone-300/60">
              <div
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-[14px] bg-white shadow-sm transition-transform duration-300 ease-out ${
                  lobbyTab === 'results' ? 'translate-x-[calc(100%+4px)]' : 'translate-x-0'
                }`}
              />
              <button
                type="button"
                onClick={() => setLobbyTab('config')}
                className={`relative z-10 py-2.5 rounded-[14px] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  lobbyTab === 'config' ? 'text-stone-900' : 'text-stone-600'
                }`}
              >
                <UserCheck className="w-4 h-4 text-amber-600" />
                <span>Cấu Hình Nhân Vật</span>
              </button>
              <button
                type="button"
                onClick={() => setLobbyTab('results')}
                className={`relative z-10 py-2.5 rounded-[14px] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  lobbyTab === 'results' ? 'text-stone-900' : 'text-stone-600'
                }`}
              >
                <ScrollText className="w-4 h-4 text-rose-600" />
                <span>Sớ Lộc Đầu Năm ({currentUser.fortunesReceived.length})</span>
              </button>
            </div>
          </div>

          {/* Main Full-Page Body */}
          <form onSubmit={handleSaveProfile} className="relative z-10 flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-4 sm:py-6">
              <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* Left Column: Character Configuration */}
                <section
                  className={`md:col-span-6 bg-white/85 backdrop-blur-md rounded-[28px] p-5 sm:p-6 shadow-xl border border-white/90 space-y-4 animate-tab-in ${
                    lobbyTab === 'config' ? 'block' : 'hidden md:block'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-stone-200/70 pb-3">
                    <div className="flex items-center gap-2 text-amber-800">
                      <UserCheck className="w-5 h-5" />
                      <h2 className="text-base sm:text-lg font-bold text-stone-900">Cấu Hình Nhân Vật</h2>
                    </div>
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                      Tùy chỉnh diện mạo
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-5">
                      <CharacterPreview3D
                        avatarStyle={encodeAvatarStyle(charAvatarInput, charHairInput, charOutfitInput, charTopColorInput, charBottomColorInput, charEyeInput, charMouthInput)}
                        focusFace={focusFacePreview}
                      />
                    </div>

                    <div className="sm:col-span-7 space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1.5">Tên hiển thị trong chùa</label>
                        <input
                          type="text"
                          required
                          maxLength={24}
                          value={charNameInput}
                          onFocus={() => setFocusFacePreview(false)}
                          onChange={(e) => setCharNameInput(e.target.value)}
                          placeholder="Đặt tên nhân vật của bạn..."
                          className="w-full px-4 py-3 rounded-[16px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
                        />
                      </div>

                      {charOutfitInput === 'robe' && (
                        <div className="animate-tab-in">
                          <label className="block text-xs font-semibold text-stone-700 mb-1.5">Màu dáng nhân vật</label>
                          <div className="grid grid-cols-4 gap-1.5">
                            {AVATAR_OPTIONS.map((av) => (
                              <button
                                type="button"
                                key={av.id}
                                onClick={() => { setCharAvatarInput(av.id); setFocusFacePreview(false); }}
                                className={`p-2 rounded-[14px] border text-center transition-all duration-200 cursor-pointer active:scale-95 ${
                                  charAvatarInput === av.id
                                    ? 'bg-amber-100/90 border-amber-500 shadow-sm scale-[1.02]'
                                    : 'bg-white border-stone-200 hover:border-amber-300'
                                }`}
                              >
                                <div className={`w-5 h-5 rounded-full mx-auto mb-1 shadow-inner ${av.badge}`} />
                                <span className="text-[10px] font-semibold text-stone-800 block leading-tight truncate">{av.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 rounded-[16px] bg-rose-50/70 border border-rose-200/70">
                        <label className="text-xs font-semibold text-stone-700">Kiểu mắt
                          <select
                            value={charEyeInput}
                            onFocus={() => setFocusFacePreview(true)}
                            onChange={(e) => { setCharEyeInput(e.target.value); setFocusFacePreview(true); }}
                            className="mt-1 w-full px-3 py-2 rounded-[12px] bg-white border border-stone-200 text-sm text-stone-900 shadow-sm"
                          >
                            {EYE_STYLES.map((style) => <option key={style.id} value={style.id}>{style.label}</option>)}
                          </select>
                        </label>
                        <label className="text-xs font-semibold text-stone-700">Kiểu mồm
                          <select
                            value={charMouthInput}
                            onFocus={() => setFocusFacePreview(true)}
                            onChange={(e) => { setCharMouthInput(e.target.value); setFocusFacePreview(true); }}
                            className="mt-1 w-full px-3 py-2 rounded-[12px] bg-white border border-stone-200 text-sm text-stone-900 shadow-sm"
                          >
                            {MOUTH_STYLES.map((style) => <option key={style.id} value={style.id}>{style.label}</option>)}
                          </select>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5">
                        <label className="text-xs font-semibold text-stone-700">Kiểu tóc
                          <select
                            value={charHairInput}
                            onFocus={() => setFocusFacePreview(true)}
                            onChange={(e) => { setCharHairInput(e.target.value); setFocusFacePreview(true); }}
                            className="mt-1 w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-stone-200 text-sm text-stone-900 shadow-sm"
                          >
                            {HAIR_STYLES.map((style) => <option key={style.id} value={style.id}>{style.label}</option>)}
                          </select>
                        </label>
                        <label className="text-xs font-semibold text-stone-700">Trang phục / Set đồ
                          <select
                            value={charOutfitInput}
                            onFocus={() => setFocusFacePreview(false)}
                            onChange={(e) => { setCharOutfitInput(e.target.value); setFocusFacePreview(false); }}
                            className="mt-1 w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-stone-200 text-sm text-stone-900 shadow-sm"
                          >
                            {OUTFIT_STYLES.map((style) => <option key={style.id} value={style.id}>{style.label}</option>)}
                          </select>
                        </label>
                      </div>

                      {charOutfitInput === 'custom' && (
                        <div className="p-3 rounded-[16px] bg-amber-50/80 border border-amber-200/70 space-y-2.5 animate-tab-in">
                          <div>
                            <span className="block text-[11px] font-semibold text-stone-700 mb-1.5">Màu Áo</span>
                            <div className="flex flex-wrap gap-1.5">
                              {TOP_COLOR_PALETTE.map((c) => (
                                <button
                                  type="button"
                                  key={c.hex}
                                  title={c.label}
                                  onClick={() => { setCharTopColorInput(c.hex); setFocusFacePreview(false); }}
                                  style={{ backgroundColor: c.hex }}
                                  className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                                    charTopColorInput === c.hex ? 'ring-2 ring-amber-500 ring-offset-1 scale-110 border-white' : 'border-stone-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="block text-[11px] font-semibold text-stone-700 mb-1.5">Màu Quần</span>
                            <div className="flex flex-wrap gap-1.5">
                              {BOTTOM_COLOR_PALETTE.map((c) => (
                                <button
                                  type="button"
                                  key={c.hex}
                                  title={c.label}
                                  onClick={() => { setCharBottomColorInput(c.hex); setFocusFacePreview(false); }}
                                  style={{ backgroundColor: c.hex }}
                                  className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                                    charBottomColorInput === c.hex ? 'ring-2 ring-amber-500 ring-offset-1 scale-110 border-white' : 'border-stone-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                {/* Right Column: Sớ Lộc Đầu Năm (Fortunes & Lì Xì Results) */}
                <section
                  className={`md:col-span-6 bg-white/85 backdrop-blur-md rounded-[28px] p-5 sm:p-6 shadow-xl border border-white/90 space-y-4 animate-tab-in ${
                    lobbyTab === 'results' ? 'block' : 'hidden md:block'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-stone-200/70 pb-3">
                    <div className="flex items-center gap-2 text-rose-700">
                      <ScrollText className="w-5 h-5" />
                      <h2 className="text-base sm:text-lg font-bold text-stone-900">Sớ Lộc Đầu Năm</h2>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                      {currentUser.completedRooms.length}/{activeRooms.length} gian
                    </span>
                  </div>

                  {/* Lì xì summary card */}
                  <div className={`p-4 rounded-[22px] border shadow-sm transition-all ${
                    currentUser.hasClaimedLixi && currentUser.lixiAmount > 0
                      ? 'bg-gradient-to-br from-rose-600 to-rose-800 text-white border-amber-300/70'
                      : 'bg-amber-50/90 text-stone-800 border-amber-200/80'
                  }`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          currentUser.hasClaimedLixi && currentUser.lixiAmount > 0 ? 'bg-amber-400/20 text-amber-300' : 'bg-amber-200/70 text-amber-800'
                        }`}>
                          <Gift className="w-6 h-6" />
                        </div>
                        <div>
                          <p className={`text-[11px] font-semibold uppercase tracking-wider ${
                            currentUser.hasClaimedLixi && currentUser.lixiAmount > 0 ? 'text-amber-200' : 'text-amber-800'
                          }`}>Lì Xì Khai Xuân</p>
                          <p className="text-lg sm:text-xl font-extrabold">
                            {currentUser.hasClaimedLixi && currentUser.lixiAmount > 0
                              ? `${currentUser.lixiAmount.toLocaleString('vi-VN')}đ`
                              : 'Chưa mở lộc đầu năm'}
                          </p>
                        </div>
                      </div>
                      {(!currentUser.hasClaimedLixi || currentUser.lixiAmount === 0) && (
                        <span className="text-[11px] font-medium text-amber-900 bg-white/90 px-3 py-1.5 rounded-full border border-amber-200">
                          {currentUser.completedRooms.length}/{activeRooms.length} gian
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Fortunes list */}
                  <div className="space-y-2.5 max-h-[42vh] overflow-y-auto pr-1">
                    <p className="text-xs font-semibold text-stone-600 uppercase tracking-wide">
                      Quẻ Đã Gieo ({currentUser.fortunesReceived.length})
                    </p>
                    {currentUser.fortunesReceived.length === 0 ? (
                      <div className="p-6 rounded-[20px] bg-stone-50/90 border border-dashed border-stone-300 text-center space-y-1.5">
                        <p className="text-xs font-semibold text-stone-700">Chưa có quẻ nào được gieo</p>
                        <p className="text-[11px] text-stone-500">Bấm Vào Game và đi thắp hương ở các gian điện để thỉnh quẻ đầu năm.</p>
                      </div>
                    ) : (
                      currentUser.fortunesReceived.map((item, idx) => (
                        <div
                          key={item.roomId || idx}
                          className="p-3.5 rounded-[20px] bg-white border border-amber-200/80 shadow-sm space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-amber-800">{item.roomName}</span>
                            {item.category && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-semibold">
                                {item.category}
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-bold text-stone-900">{item.title}</p>
                          <p className="text-xs text-stone-600 leading-relaxed">{item.content}</p>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              </div>
            </div>

            {/* Bottom Prominent Animated CTA */}
            <div className="shrink-0 px-4 sm:px-8 py-4 bg-white/80 backdrop-blur-md border-t border-amber-900/10">
              <div className="max-w-md mx-auto space-y-2">
                {lobbyTab === 'results' && !charNameInput.trim() && (
                  <p className="text-[11px] text-rose-600 font-medium text-center">Vui lòng nhập tên nhân vật ở tab Cấu Hình trước khi vào game.</p>
                )}
                <button
                  type="submit"
                  onClick={() => {
                    if (!charNameInput.trim()) setLobbyTab('config');
                  }}
                  className="relative overflow-hidden w-full py-4 rounded-[22px] bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 hover:from-amber-400 hover:via-orange-500 hover:to-rose-500 text-white font-extrabold text-base sm:text-lg tracking-wide shadow-[0_12px_32px_rgba(245,158,11,0.48)] border border-amber-200/80 active:scale-[0.97] transition-all cursor-pointer flex items-center justify-center gap-2.5"
                >
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-cta-shimmer" />
                  <Sparkles className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Vào Game</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Bottom Controls for Player */}
      {currentUser && isEnteredGame && !showAdmin && (
        <div className="fixed bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-3 pointer-events-none">
          <div className="pointer-events-auto">
            <IOSJoystick moveVecRef={moveVecRef} />
          </div>

          <div className="flex flex-col items-end gap-2.5 pointer-events-auto">
            {allRoomsCompleted && (
              <button
                type="button"
                onClick={handleClaimLixi}
                className="px-4 py-3 rounded-[20px] bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs sm:text-sm shadow-xl flex items-center gap-2 active:scale-95 transition cursor-pointer"
              >
                <Gift className="w-4 h-4" />
                <span>{currentUser.hasClaimedLixi ? 'Xem Lì Xì' : 'Nhận Lì Xì'}</span>
              </button>
            )}

            {nearPlayer && (
              <button
                type="button"
                onClick={handleThrowPlayer}
                className="px-5 py-3 rounded-[22px] bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm shadow-2xl border border-orange-200 flex items-center gap-2 active:scale-95 transition cursor-pointer"
              >
                <span>Ném (N) • {nearPlayer.name}</span>
              </button>
            )}

            {nearRoom ? (
              <button
                type="button"
                onClick={handlePray}
                className="px-5 py-3.5 rounded-[22px] bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs sm:text-sm shadow-2xl border border-amber-200 flex items-center gap-2 active:scale-95 transition cursor-pointer"
              >
                <Flame className="w-4 h-4" />
                <span>Thắp Hương (E) • {nearRoom.name}</span>
              </button>
            ) : insideRoom ? (
              <div className="ios-dark-glass text-white/95 px-4 py-2.5 rounded-[20px] text-xs font-medium border border-amber-400/35">
                Tiến lại bàn thờ bên trong {insideRoom.name} để thắp hương
              </div>
            ) : (
              <div className="ios-dark-glass text-white/90 px-4 py-2.5 rounded-[20px] text-xs font-medium border border-white/15">
                Đi qua cửa vào bên trong các gian điện để thắp hương
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fortune Draw Prompt */}
      {pendingFortuneRoom && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
          <div className={`fortune-draw-panel w-full max-w-xs ios-glass p-6 rounded-[28px] shadow-2xl border border-white/70 text-center space-y-4 ${fortunePhase}`}>
            <div className={`fortune-tube-stage ${fortunePhase}`} aria-hidden="true">
              <div className="fortune-tube"><i /><i /><i /><i /><i /></div>
              <div className="fortune-flying-slip" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-stone-900">Hộp Gieo Quẻ</h3>
              <p className="text-xs text-stone-600 mt-1">{pendingFortuneRoom.name}</p>
            </div>
            {fortunePhase === 'expand' && fortunePreview && <div className="fortune-preview-card"><strong>{fortunePreview.title}</strong><span>{fortunePreview.content}</span></div>}
            <button
              type="button"
              onClick={handleDrawFortune}
              disabled={fortunePhase !== 'idle'}
              className="w-full py-3 rounded-[18px] bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-semibold text-sm shadow-lg active:scale-95 transition cursor-pointer"
            >
              Xóc & Rút Quẻ
            </button>
          </div>
        </div>
      )}

      {/* Drawn Fortune Result */}
      {drawnFortune && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
          <div className="fortune-result-wrap">
            <div className="fortune-firework-burst burst-one" aria-hidden="true" /><div className="fortune-firework-burst burst-two" aria-hidden="true" /><div className="fortune-firework-burst burst-three" aria-hidden="true" />
          <div className="fortune-result-card w-full max-w-sm ios-glass p-6 rounded-[28px] shadow-2xl border border-amber-300 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                {drawnFortune.category}
              </span>
              <span className="text-xs text-stone-500">{drawnFortune.roomName}</span>
            </div>
            <h3 className="text-xl font-bold text-stone-900">{drawnFortune.title}</h3>
            <p className="text-sm text-stone-700 leading-relaxed">{drawnFortune.content}</p>
            <button
              type="button"
              onClick={() => { setDrawnFortune(null); setFortunePreview(null); setFortunePhase('idle'); }}
              className="w-full py-2.5 rounded-[18px] bg-stone-900 text-white font-semibold text-sm mt-2 cursor-pointer"
            >
              Cất Quẻ
            </button>
          </div>
          </div>
        </div>
      )}

      {/* Li Xi Modal */}
      {lixiResult !== null && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-xs bg-gradient-to-b from-rose-600 to-rose-800 text-white p-6 rounded-[28px] shadow-2xl border border-amber-300/60 text-center space-y-3">
            <Gift className="w-11 h-11 text-amber-300 mx-auto" />
            <p className="text-xs uppercase tracking-wider text-amber-200 font-semibold">Lì Xì Khai Xuân</p>
            <p className="text-3xl font-extrabold text-amber-300">{lixiResult.toLocaleString('vi-VN')}đ</p>
            <button
              type="button"
              onClick={() => setLixiResult(null)}
              className="w-full py-2.5 rounded-[18px] bg-amber-400 text-stone-950 font-bold text-sm cursor-pointer"
            >
              Nhận Lộc
            </button>
          </div>
        </div>
      )}

      {/* Received Fortunes Drawer */}
      {showBag && currentUser && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/45 backdrop-blur-sm">
          <div className="w-full max-w-md max-h-[80vh] ios-glass rounded-t-[28px] sm:rounded-[28px] p-5 shadow-2xl border border-white/70 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200/70">
              <h3 className="font-bold text-stone-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Quẻ Đã Nhận ({currentUser.fortunesReceived.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowBag(false)}
                className="px-3 py-1 rounded-[14px] bg-stone-200/80 text-xs font-semibold text-stone-800 cursor-pointer"
              >
                Đóng
              </button>
            </div>
            <div className="overflow-y-auto py-3 space-y-2.5">
              {currentUser.fortunesReceived.length === 0 ? (
                <p className="text-xs text-stone-500 text-center py-8">Chưa có quẻ nào được rút.</p>
              ) : (
                currentUser.fortunesReceived.map((item) => (
                  <div key={item.roomId} className="p-3.5 rounded-[20px] bg-white/85 border border-stone-200/70">
                    <p className="text-xs text-amber-800 font-semibold">{item.roomName}</p>
                    <p className="text-sm font-bold text-stone-900 mt-0.5">{item.title}</p>
                    <p className="text-xs text-stone-700 mt-1">{item.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin Panel */}
      {showAdmin && (
        adminUnlocked ? <AdminPanel
          onClose={() => { setShowAdmin(false); setAdminSceneOverlay(false); }}
          onSceneEditorToggle={setAdminSceneOverlay}
          sky={sky}
          onUpdateSky={setSky}
          placedObjects={placedObjects}
          onUpdateObject={(id, patch) => setPlacedObjects((prev) => prev.map((item) => item.id === id ? { ...item, ...patch } : item))}
          onAddObject={(type) => setPlacedObjects((prev) => [...prev, { id: `obj_${Date.now()}`, type, name: type === 'lantern' ? 'Đèn lồng' : type === 'hy' ? 'Tranh chữ Hỷ' : type === 'led' ? 'Đèn LED' : 'Tượng mới', x: 0, y: 1, z: 0 }])}
          onDeleteObject={(id) => setPlacedObjects((prev) => prev.filter((item) => item.id !== id))}
          placementType={placementType}
          onSelectPlacementType={setPlacementType}
          statueFaces={statueFaces}
          onUpdateStatueFace={(id, data) => setStatueFaces((prev) => ({ ...prev, [id]: data }))}
          statueFaceSettings={statueFaceSettings}
          onUpdateStatueFaceSettings={(id, patch) => setStatueFaceSettings((prev) => ({ ...prev, [id]: { scale: 1, offsetY: 0.04, ...prev[id], ...patch } }))}
          settings={settings}
          onUpdateSettings={(next) => { setSettings(next); adminSaveSettings(next); }}
          users={users}
          onSetUserRole={(id, role) => {
            setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
            adminSetUserRole(id, role);
            notify(role === 'admin' ? 'Đã cấp quyền Admin.' : 'Đã hạ xuống tài khoản người chơi.');
          }}
          onAddAdminPhone={(phone) => {
            const existing = users.find((u) => u.phone === phone);
            if (existing) {
              setUsers((prev) => prev.map((u) => (u.id === existing.id ? { ...u, role: 'admin', approvalStatus: 'approved' } : u)));
              adminSetUserRole(existing.id, 'admin');
              adminSetApproval(existing.id, 'approved');
              notify(`Đã cấp quyền Admin cho SĐT ${phone}`);
              return;
            }
            adminAddPreloadedUser(phone, 'admin').then((user) => {
              setUsers((prev) => [...prev, user]);
              notify(`Đã thêm tài khoản Admin ${phone}`);
            });
          }}
          onChangeAdminPassword={(newPassword) => {
            const next = { ...settings, adminPassword: newPassword };
            setSettings(next);
            adminSaveSettings(next);
            notify('Đã cập nhật mật khẩu quản trị mới.');
          }}
          onAddPreloadedUser={(phone) => {
            if (users.some((u) => u.phone === phone)) {
              notify('SĐT này đã tồn tại.');
              return;
            }
            adminAddPreloadedUser(phone).then((user) => { setUsers((prev) => [...prev, user]); notify(`Đã cài sẵn SĐT ${phone}`); });
          }}
          onApproveUser={(id) => { setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, approvalStatus: 'approved' } : u))); adminSetApproval(id, 'approved'); }}
          onRejectUser={(id) => { setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, approvalStatus: 'rejected' } : u))); adminSetApproval(id, 'rejected'); }}
          onDeleteUser={(id) => { setUsers((prev) => prev.filter((u) => u.id !== id)); adminDeleteUser(id); }}
          onSetUserLixi={(id, amount) => {
            setUsers((prev) => prev.map((u) => u.id === id ? { ...u, hasClaimedLixi: true, lixiAmount: amount } : u));
            adminSetUserLixi(id, amount).then((updated) => {
              if (updated) setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
            });
          }}
          onDeleteUserLixi={(id) => {
            setUsers((prev) => prev.map((u) => u.id === id ? { ...u, hasClaimedLixi: false, lixiAmount: 0 } : u));
            adminDeleteUserLixi(id).then((updated) => {
              if (updated) setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
            });
          }}
          onDeleteUserFortunes={(id) => {
            setUsers((prev) => prev.map((u) => u.id === id ? { ...u, fortunesReceived: [] } : u));
            adminDeleteUserFortunes(id).then((updated) => {
              if (updated) setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
            });
          }}
          rooms={rooms}
          onAddRoom={(room) => { const next = { ...room, sortOrder: rooms.length }; setRooms((prev) => [...prev, next]); adminSaveRoom(next); }}
          onUpdateRoom={(id, patch) => { const next = rooms.find((r) => r.id === id); if (!next) return; const updated = { ...next, ...patch }; setRooms((prev) => prev.map((r) => r.id === id ? updated : r)); adminSaveRoom(updated); }}
          onToggleRoom={(id) => { const next = rooms.find((r) => r.id === id); if (!next) return; const updated = { ...next, active: !next.active }; setRooms((prev) => prev.map((r) => r.id === id ? updated : r)); adminSaveRoom(updated); }}
          fortunes={fortunes}
          onAddFortune={(f) => { setFortunes((prev) => [...prev, f]); adminSaveFortune(f); }}
          onUpdateFortune={(f) => { setFortunes((prev) => prev.map((item) => item.id === f.id ? f : item)); adminSaveFortune(f); }}
          onDeleteFortune={(id) => { setFortunes((prev) => prev.filter((f) => f.id !== id)); adminDeleteFortune(id); }}
        /> : <div className="fixed inset-0 z-[100] bg-stone-950/75 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const validPin = settings.adminPassword || 'admin1234';
              if (adminPin === validPin) {
                setAdminUnlocked(true);
                setAdminSceneOverlay(false);
              } else {
                notify('Mã quản trị không chính xác.');
              }
            }}
            className="w-full max-w-sm bg-[#FAF6EE] rounded-3xl p-6 space-y-4 shadow-2xl"
          >
            <h2 className="text-lg font-bold text-stone-900">Đăng nhập quản trị</h2>
            <p className="text-xs text-stone-600">Nhập mật khẩu quản trị để mở trang quản trị.</p>
            <input autoFocus type="password" value={adminPin} onChange={(e) => setAdminPin(e.target.value)} placeholder="Mật khẩu quản trị" className="w-full px-4 py-3 rounded-xl border border-stone-300" />
            <div className="flex gap-2"><button className="flex-1 py-3 rounded-xl bg-amber-600 text-white font-semibold cursor-pointer">Vào Admin</button><button type="button" onClick={() => setShowAdmin(false)} className="px-4 rounded-xl bg-stone-200 cursor-pointer">Đóng</button></div>
          </form>
        </div>
      )}
    </div>
  );
}
