import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  XCircle,
  UserPlus,
  Sparkles,
  Gift,
  Building2,
  ShieldCheck,
  X,
  Trash2,
  Plus,
} from 'lucide-react';

export default function AdminPanel({
  onClose,
  settings,
  onUpdateSettings,
  users,
  onAddPreloadedUser,
  onApproveUser,
  onRejectUser,
  onDeleteUser,
  rooms,
  onAddRoom,
  onToggleRoom,
  fortunes,
  onAddFortune,
  onDeleteFortune,
}) {
  const [tab, setTab] = useState('users');
  const [newPhone, setNewPhone] = useState('');
  const [roomName, setRoomName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [roomDesc, setRoomDesc] = useState('');
  const [fortuneTitle, setFortuneTitle] = useState('');
  const [fortuneCat, setFortuneCat] = useState('Tài lộc');
  const [fortuneContent, setFortuneContent] = useState('');

  const handleAddPhone = (e) => {
    e.preventDefault();
    const clean = newPhone.trim();
    if (!clean) return;
    onAddPreloadedUser(clean);
    setNewPhone('');
  };

  const handleAddRoom = (e) => {
    e.preventDefault();
    if (!roomName.trim()) return;
    const code = (roomCode.trim() || `room_${Date.now()}`).toLowerCase().replace(/\s+/g, '_');
    const idx = rooms.length;
    onAddRoom({
      id: `r_${Date.now()}`,
      code,
      name: roomName.trim(),
      desc: roomDesc.trim() || 'Thắp hương & cầu an.',
      x: idx % 2 === 0 ? -16 : 16,
      z: 14 - Math.floor(idx / 2) * 14,
      width: 11,
      depth: 10,
      wallHeight: 4.8,
      active: true,
    });
    setRoomName('');
    setRoomCode('');
    setRoomDesc('');
  };

  const handleAddFortune = (e) => {
    e.preventDefault();
    if (!fortuneTitle.trim() || !fortuneContent.trim()) return;
    onAddFortune({
      id: `f_${Date.now()}`,
      title: fortuneTitle.trim(),
      category: fortuneCat,
      content: fortuneContent.trim(),
      weight: 15,
      active: true,
    });
    setFortuneTitle('');
    setFortuneContent('');
  };

  const totalLixiPaid = users.reduce((sum, u) => sum + (u.hasClaimedLixi ? u.lixiAmount : 0), 0);

  return (
    <div className="fixed inset-0 z-[100] bg-stone-950/65 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-auto">
      <div className="w-full max-w-4xl h-[92vh] sm:h-[86vh] bg-[#FAF6EE] rounded-t-[28px] sm:rounded-[28px] shadow-2xl border border-amber-900/15 flex flex-col overflow-hidden">
        <div className="px-5 py-4 bg-white/90 border-b border-stone-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[14px] bg-amber-500/15 text-amber-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-stone-900 text-base">Quản Trị Chùa Xuân 3D</h2>
              <p className="text-xs text-stone-500">
                {users.length} người chơi • Đã phát lì xì: {totalLixiPaid.toLocaleString('vi-VN')}đ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-[14px] bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-amber-50/80 border-b border-amber-200/60 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-amber-950">Chế độ đăng ký tài khoản mới:</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onUpdateSettings({ ...settings, registrationMode: 'manual_approval' })}
              className={`px-3.5 py-1.5 rounded-[14px] text-xs font-semibold transition cursor-pointer ${
                settings.registrationMode === 'manual_approval'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-stone-200'
              }`}
            >
              Admin duyệt thủ công
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ ...settings, registrationMode: 'auto_approve' })}
              className={`px-3.5 py-1.5 rounded-[14px] text-xs font-semibold transition cursor-pointer ${
                settings.registrationMode === 'auto_approve'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-stone-200'
              }`}
            >
              Tự động duyệt
            </button>
          </div>
        </div>

        <div className="px-5 pt-3 pb-2 flex gap-2 overflow-x-auto bg-white/60 border-b border-stone-200/70">
          {[
            { id: 'users', label: 'Người chơi & Duyệt', icon: Users },
            { id: 'fortunes', label: 'Kho quẻ', icon: Sparkles },
            { id: 'rooms', label: 'Gian phòng', icon: Building2 },
            { id: 'lixi', label: 'Tỷ lệ lì xì', icon: Gift },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[16px] text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tab === 'users' && (
            <>
              <form onSubmit={handleAddPhone} className="flex gap-2">
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="Cài sẵn SĐT bạn bè (VD: 0938111222)..."
                  className="flex-1 px-4 py-2.5 rounded-[16px] bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-[16px] bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  Thêm SĐT
                </button>
              </form>

              <div className="space-y-2.5">
                {users.map((u) => (
                  <div
                    key={u.id}
                    className="p-3.5 rounded-[20px] bg-white border border-stone-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm text-stone-900">{u.phone}</span>
                        <span className="text-xs text-stone-600">
                          • {u.characterName || 'Chưa đặt tên nhân vật'}
                        </span>
                        {u.isPreloaded && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 text-blue-700">
                            Cài sẵn
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                            u.approvalStatus === 'approved'
                              ? 'bg-emerald-50 text-emerald-700'
                              : u.approvalStatus === 'rejected'
                              ? 'bg-rose-50 text-rose-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {u.approvalStatus === 'approved'
                            ? 'Đã duyệt'
                            : u.approvalStatus === 'rejected'
                            ? 'Từ chối'
                            : 'Chờ duyệt'}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">
                        Đã cúng: {u.completedRooms.length}/{rooms.filter((r) => r.active).length} phòng • Quẻ đã nhận:{' '}
                        {u.fortunesReceived.length} • Lì xì:{' '}
                        {u.hasClaimedLixi ? `${u.lixiAmount.toLocaleString('vi-VN')}đ` : 'Chưa rút'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      {u.approvalStatus !== 'approved' && (
                        <button
                          type="button"
                          onClick={() => onApproveUser(u.id)}
                          className="px-3 py-1.5 rounded-[14px] bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Duyệt
                        </button>
                      )}
                      {u.approvalStatus !== 'rejected' && (
                        <button
                          type="button"
                          onClick={() => onRejectUser(u.id)}
                          className="px-3 py-1.5 rounded-[14px] bg-amber-100 text-amber-900 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Từ chối
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteUser(u.id)}
                        className="p-2 rounded-[14px] bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                        title="Xóa"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'fortunes' && (
            <>
              <form onSubmit={handleAddFortune} className="p-4 rounded-[20px] bg-white border border-stone-200/80 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={fortuneTitle}
                    onChange={(e) => setFortuneTitle(e.target.value)}
                    placeholder="Tên quẻ (VD: Lộc Đầy Nhà)..."
                    className="px-3.5 py-2 rounded-[14px] bg-stone-50 border border-stone-200 text-sm"
                  />
                  <select
                    value={fortuneCat}
                    onChange={(e) => setFortuneCat(e.target.value)}
                    className="px-3.5 py-2 rounded-[14px] bg-stone-50 border border-stone-200 text-sm"
                  >
                    <option value="Tài lộc">Tài lộc</option>
                    <option value="Công danh">Công danh</option>
                    <option value="Bình an">Bình an</option>
                    <option value="Nhắc nhở">Nhắc nhở</option>
                    <option value="Định hướng">Định hướng</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={fortuneContent}
                  onChange={(e) => setFortuneContent(e.target.value)}
                  placeholder="Nội dung dự đoán năm tới..."
                  className="w-full px-3.5 py-2 rounded-[14px] bg-stone-50 border border-stone-200 text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-[14px] bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Thêm câu quẻ
                </button>
              </form>

              <div className="space-y-2.5">
                {fortunes.map((f) => (
                  <div key={f.id} className="p-3.5 rounded-[20px] bg-white border border-stone-200/80 flex justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-stone-900">{f.title}</span>
                        <span className="px-2 py-0.5 rounded-full text-[11px] bg-amber-50 text-amber-800 font-medium">
                          {f.category}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 mt-1">{f.content}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteFortune(f.id)}
                      className="self-start p-2 rounded-[14px] bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'rooms' && (
            <>
              <form onSubmit={handleAddRoom} className="p-4 rounded-[20px] bg-white border border-stone-200/80 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    placeholder="Tên gian phòng (VD: Điện Địa Tạng)..."
                    className="px-3.5 py-2 rounded-[14px] bg-stone-50 border border-stone-200 text-sm"
                  />
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="Mã phòng (tùy chọn)..."
                    className="px-3.5 py-2 rounded-[14px] bg-stone-50 border border-stone-200 text-sm"
                  />
                </div>
                <input
                  type="text"
                  value={roomDesc}
                  onChange={(e) => setRoomDesc(e.target.value)}
                  placeholder="Nhiệm vụ cúng bái / mô tả phòng..."
                  className="w-full px-3.5 py-2 rounded-[14px] bg-stone-50 border border-stone-200 text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-[14px] bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Thêm gian phòng
                </button>
              </form>

              <div className="space-y-2.5">
                {rooms.map((r) => (
                  <div
                    key={r.id}
                    className="p-3.5 rounded-[20px] bg-white border border-stone-200/80 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-sm text-stone-900">{r.name}</p>
                      <p className="text-xs text-stone-500">{r.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleRoom(r.id)}
                      className={`px-3.5 py-1.5 rounded-[14px] text-xs font-semibold cursor-pointer ${
                        r.active ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {r.active ? 'Đang mở' : 'Đã ẩn'}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'lixi' && (
            <div className="p-4 rounded-[20px] bg-white border border-stone-200/80 space-y-3">
              <p className="text-xs text-stone-600">
                Điều chỉnh trọng số xác suất các mệnh giá lì xì (5k – 100k).
              </p>
              {settings.lixiWeights.map((item, idx) => (
                <div key={item.amount} className="flex items-center justify-between gap-4 py-1.5 border-b border-stone-100 last:border-none">
                  <span className="font-semibold text-sm text-stone-900 w-24">
                    {item.amount.toLocaleString('vi-VN')}đ
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    value={item.weight}
                    onChange={(e) => {
                      const next = [...settings.lixiWeights];
                      next[idx] = { ...next[idx], weight: Number(e.target.value) };
                      onUpdateSettings({ ...settings, lixiWeights: next });
                    }}
                    className="flex-1 accent-amber-600"
                  />
                  <span className="text-xs font-semibold text-amber-800 w-12 text-right">{item.weight}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
