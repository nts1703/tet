import React, { useMemo, useRef, useState } from 'react';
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
import IOSJoystick from './components/IOSJoystick';
import AdminPanel from './components/AdminPanel';
import { INITIAL_FORTUNES, INITIAL_ROOMS, INITIAL_SETTINGS, INITIAL_USERS } from './data/seedData';

const AVATAR_OPTIONS = [
  { id: 'monk_gold', label: 'Tiểu Sư Vàng', badge: 'bg-amber-500' },
  { id: 'youth_red', label: 'Đạo Hữu Đỏ', badge: 'bg-rose-600' },
  { id: 'youth_lotus', label: 'Đạo Hữu Sen', badge: 'bg-pink-500' },
];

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
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [fortunes, setFortunes] = useState(INITIAL_FORTUNES);
  const [users, setUsers] = useState(INITIAL_USERS);

  const [currentUserId, setCurrentUserId] = useState(null);
  const [phoneInput, setPhoneInput] = useState('');
  const [charNameInput, setCharNameInput] = useState('');
  const [charAvatarInput, setCharAvatarInput] = useState('monk_gold');

  const [bannerMsg, setBannerMsg] = useState('');
  const [nearRoom, setNearRoom] = useState(null);
  const [insideRoom, setInsideRoom] = useState(null);
  const [prayPulse, setPrayPulse] = useState(0);
  const [pendingFortuneRoom, setPendingFortuneRoom] = useState(null);
  const [drawnFortune, setDrawnFortune] = useState(null);
  const [lixiResult, setLixiResult] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showBag, setShowBag] = useState(false);

  const moveVecRef = useRef({ x: 0, y: 0 });

  const notify = (msg) => {
    setBannerMsg(msg);
    setTimeout(() => {
      setBannerMsg((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const activeRooms = useMemo(() => rooms.filter((r) => r.active), [rooms]);
  const currentUser = useMemo(() => users.find((u) => u.id === currentUserId) || null, [users, currentUserId]);

  const handleLogin = (e) => {
    e.preventDefault();
    const phone = phoneInput.trim();
    if (!phone) return;

    const existing = users.find((u) => u.phone === phone);
    if (existing) {
      if (existing.approvalStatus === 'pending') {
        notify('Số điện thoại đang chờ Admin duyệt.');
        return;
      }
      if (existing.approvalStatus === 'rejected') {
        notify('Tài khoản chưa được duyệt vào chùa.');
        return;
      }
      setCurrentUserId(existing.id);
      setCharNameInput(existing.characterName || '');
      setCharAvatarInput(existing.avatarStyle || 'monk_gold');
      notify(`Chào mừng ${existing.characterName || existing.phone} trở lại chùa!`);
      return;
    }

    const isAuto = settings.registrationMode === 'auto_approve';
    const newUser = {
      id: `u_${Date.now()}`,
      phone,
      characterName: '',
      avatarStyle: 'monk_gold',
      isPreloaded: false,
      approvalStatus: isAuto ? 'approved' : 'pending',
      isProfileCompleted: false,
      completedRooms: [],
      fortunesReceived: [],
      hasClaimedLixi: false,
      lixiAmount: 0,
    };
    setUsers((prev) => [...prev, newUser]);

    if (isAuto) {
      setCurrentUserId(newUser.id);
      notify('Tạo tài khoản thành công! Hãy cấu hình nhân vật.');
    } else {
      notify('Đã gửi yêu cầu vào hàng chờ Admin duyệt.');
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!currentUser || !charNameInput.trim()) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, characterName: charNameInput.trim(), avatarStyle: charAvatarInput, isProfileCompleted: true }
          : u
      )
    );
    notify('Đã lưu nhân vật! Bắt đầu đi lễ chùa nào.');
  };

  const handlePray = () => {
    const target = nearRoom;
    if (!target || !currentUser) return;
    setPrayPulse((n) => n + 1);
    notify(`Đang vái lạy & thắp hương tại ${target.name}...`);

    if (!currentUser.completedRooms.includes(target.id)) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id ? { ...u, completedRooms: [...u.completedRooms, target.id] } : u
        )
      );
    }

    setTimeout(() => {
      setPendingFortuneRoom(target);
    }, 2400);
  };

  const handleDrawFortune = () => {
    if (!pendingFortuneRoom || !currentUser) return;
    const picked = pickWeighted(fortunes);
    const entry = {
      roomId: pendingFortuneRoom.id,
      roomName: pendingFortuneRoom.name,
      title: picked.title,
      content: picked.content,
    };
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              fortunesReceived: [...u.fortunesReceived.filter((x) => x.roomId !== pendingFortuneRoom.id), entry],
            }
          : u
      )
    );
    setPendingFortuneRoom(null);
    setDrawnFortune(entry);
  };

  const allRoomsCompleted =
    currentUser && activeRooms.length > 0 && activeRooms.every((r) => currentUser.completedRooms.includes(r.id));

  const handleClaimLixi = () => {
    if (!currentUser) return;
    if (currentUser.hasClaimedLixi) {
      setLixiResult(currentUser.lixiAmount);
      return;
    }
    const prize = pickWeighted(settings.lixiWeights).amount;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, hasClaimedLixi: true, lixiAmount: prize } : u
      )
    );
    setLixiResult(prize);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-stone-950 font-sans">
      <Temple3DScene
        rooms={rooms}
        completedRooms={currentUser?.completedRooms || []}
        avatarStyle={currentUser?.avatarStyle || charAvatarInput}
        moveVecRef={moveVecRef}
        onNearRoomChange={setNearRoom}
        onInsideRoomChange={setInsideRoom}
        prayPulse={prayPulse}
        isGameplayActive={Boolean(
          currentUser &&
            currentUser.isProfileCompleted &&
            !showAdmin &&
            !pendingFortuneRoom &&
            !drawnFortune &&
            lixiResult === null &&
            !showBag
        )}
      />

      {/* Top Bar */}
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
            onClick={() => setShowAdmin(true)}
            className="ios-glass px-3.5 py-2 rounded-[18px] shadow-lg border border-white/60 text-xs font-semibold text-stone-900 flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
          >
            <Settings className="w-4 h-4 text-rose-700" />
            <span>Admin</span>
          </button>
          {currentUser && (
            <button
              type="button"
              onClick={() => {
                setCurrentUserId(null);
                setPhoneInput('');
              }}
              className="ios-glass p-2 rounded-[18px] shadow-lg border border-white/60 text-stone-700 active:scale-95 transition cursor-pointer"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* iOS Toast Notification */}
      {bannerMsg && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-sm ios-dark-glass text-white px-4 py-2.5 rounded-[20px] shadow-2xl border border-white/15 text-xs font-medium text-center pointer-events-none">
          {bannerMsg}
        </div>
      )}

      {/* Login Modal */}
      {!currentUser && !showAdmin && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/35 backdrop-blur-[3px]">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-sm ios-glass p-6 rounded-[28px] shadow-2xl border border-white/70 space-y-4 pointer-events-auto"
          >
            <div className="text-center space-y-1">
              <h1 className="text-xl font-bold text-stone-900">Vào Chùa Lễ Xuân</h1>
              <p className="text-xs text-stone-600">
                Nhập số điện thoại đã cài sẵn hoặc đăng ký ({settings.registrationMode === 'auto_approve' ? 'Tự động duyệt' : 'Admin duyệt'})
              </p>
            </div>
            <input
              type="tel"
              required
              autoFocus
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="Nhập số điện thoại (VD: 0901234567)"
              className="w-full px-4 py-3 rounded-[18px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-[18px] bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm shadow-lg active:scale-[0.98] transition cursor-pointer"
            >
              Tiếp tục
            </button>
          </form>
        </div>
      )}

      {/* Character Setup Modal */}
      {currentUser && !currentUser.isProfileCompleted && !showAdmin && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[3px]">
          <form
            onSubmit={handleSaveProfile}
            className="w-full max-w-sm ios-glass p-6 rounded-[28px] shadow-2xl border border-white/70 space-y-4 pointer-events-auto"
          >
            <div className="flex items-center gap-2 text-amber-800">
              <UserCheck className="w-5 h-5" />
              <h2 className="text-lg font-bold text-stone-900">Cấu Hình Nhân Vật</h2>
            </div>
            <input
              type="text"
              required
              maxLength={24}
              value={charNameInput}
              onChange={(e) => setCharNameInput(e.target.value)}
              placeholder="Đặt tên nhân vật của bạn..."
              className="w-full px-4 py-3 rounded-[18px] bg-white border border-stone-200 text-sm text-stone-900 select-text focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <div className="grid grid-cols-3 gap-2">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  type="button"
                  key={av.id}
                  onClick={() => setCharAvatarInput(av.id)}
                  className={`p-2.5 rounded-[18px] border text-center transition cursor-pointer ${
                    charAvatarInput === av.id
                      ? 'bg-amber-100 border-amber-500 shadow-sm'
                      : 'bg-white/75 border-stone-200'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full mx-auto mb-1 ${av.badge}`} />
                  <span className="text-[11px] font-semibold text-stone-800 block">{av.label}</span>
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-[18px] bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm shadow-lg active:scale-[0.98] transition cursor-pointer"
            >
              Vào Chùa
            </button>
          </form>
        </div>
      )}

      {/* Bottom Controls for Player */}
      {currentUser && currentUser.isProfileCompleted && !showAdmin && (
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

            {nearRoom ? (
              <button
                type="button"
                onClick={handlePray}
                className="px-5 py-3.5 rounded-[22px] bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs sm:text-sm shadow-2xl border border-amber-200 flex items-center gap-2 active:scale-95 transition cursor-pointer"
              >
                <Flame className="w-4 h-4" />
                <span>Thắp Hương • {nearRoom.name}</span>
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
          <div className="w-full max-w-xs ios-glass p-6 rounded-[28px] shadow-2xl border border-white/70 text-center space-y-4">
            <Sparkles className="w-10 h-10 text-amber-600 mx-auto" />
            <div>
              <h3 className="font-bold text-lg text-stone-900">Hộp Gieo Quẻ</h3>
              <p className="text-xs text-stone-600 mt-1">{pendingFortuneRoom.name}</p>
            </div>
            <button
              type="button"
              onClick={handleDrawFortune}
              className="w-full py-3 rounded-[18px] bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm shadow-lg active:scale-95 transition cursor-pointer"
            >
              Xóc & Rút Quẻ
            </button>
          </div>
        </div>
      )}

      {/* Drawn Fortune Result */}
      {drawnFortune && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
          <div className="w-full max-w-sm ios-glass p-6 rounded-[28px] shadow-2xl border border-amber-300 space-y-3">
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
              onClick={() => setDrawnFortune(null)}
              className="w-full py-2.5 rounded-[18px] bg-stone-900 text-white font-semibold text-sm mt-2 cursor-pointer"
            >
              Cất Quẻ
            </button>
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
        <AdminPanel
          onClose={() => setShowAdmin(false)}
          settings={settings}
          onUpdateSettings={setSettings}
          users={users}
          onAddPreloadedUser={(phone) => {
            if (users.some((u) => u.phone === phone)) {
              notify('SĐT này đã tồn tại.');
              return;
            }
            setUsers((prev) => [
              ...prev,
              {
                id: `u_${Date.now()}`,
                phone,
                characterName: '',
                avatarStyle: 'monk_gold',
                isPreloaded: true,
                approvalStatus: 'approved',
                isProfileCompleted: false,
                completedRooms: [],
                fortunesReceived: [],
                hasClaimedLixi: false,
                lixiAmount: 0,
              },
            ]);
            notify(`Đã cài sẵn SĐT ${phone}`);
          }}
          onApproveUser={(id) =>
            setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, approvalStatus: 'approved' } : u)))
          }
          onRejectUser={(id) =>
            setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, approvalStatus: 'rejected' } : u)))
          }
          onDeleteUser={(id) => setUsers((prev) => prev.filter((u) => u.id !== id))}
          rooms={rooms}
          onAddRoom={(room) => setRooms((prev) => [...prev, room])}
          onToggleRoom={(id) =>
            setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)))
          }
          fortunes={fortunes}
          onAddFortune={(f) => setFortunes((prev) => [...prev, f])}
          onDeleteFortune={(id) => setFortunes((prev) => prev.filter((f) => f.id !== id))}
        />
      )}
    </div>
  );
}
