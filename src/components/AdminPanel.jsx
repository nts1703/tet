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
  Image as ImageIcon,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';

let headToolsPromise;
async function loadHeadTools() {
  if (!headToolsPromise) headToolsPromise = (async () => {
    const { FilesetResolver, ImageSegmenter, FaceLandmarker } = await import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');
    const vision = await FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
    const [segmenter, landmarker] = await Promise.all([
      ImageSegmenter.createFromOptions(vision, {
        baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite', delegate: 'CPU' },
        runningMode: 'IMAGE', outputCategoryMask: true, outputConfidenceMasks: false,
      }),
      FaceLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task', delegate: 'CPU' },
        runningMode: 'IMAGE', numFaces: 1,
      }),
    ]);
    return { segmenter, landmarker };
  })();
  return headToolsPromise;
}

function FaceImageControl({ image, onChange }) {
  const [source, setSource] = useState(null);
  const [cropScale, setCropScale] = useState(1);
  const [cropY, setCropY] = useState(0);
  const [status, setStatus] = useState('Chọn ảnh, sau đó tách đầu/tóc hoặc căn crop thủ công.');

  const drawCrop = (imageElement, scale = cropScale, yOffset = cropY, crop = null) => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const side = crop?.side || Math.min(imageElement.naturalWidth, imageElement.naturalHeight) / scale;
    const cx = crop?.x ?? imageElement.naturalWidth / 2;
    const cy = crop?.y ?? imageElement.naturalHeight / 2 + yOffset * side;
    ctx.clearRect(0, 0, 256, 256);
    ctx.drawImage(imageElement, cx - side / 2, cy - side / 2, side, side, 0, 0, 256, 256);
    return { canvas, ctx, crop: { x: cx - side / 2, y: cy - side / 2, side } };
  };

  const saveManualCrop = () => {
    if (!source) return;
    const { canvas } = drawCrop(source);
    onChange(canvas.toDataURL('image/webp', 0.9));
    setStatus('Đã crop ảnh vuông. Ảnh này vẫn còn nền nếu chưa tách tự động.');
  };

  const extractHead = async () => {
    if (!source) return;
    setStatus('Đang tải MediaPipe và tách đầu/tóc…');
    try {
      const { segmenter, landmarker } = await loadHeadTools();
      const result = landmarker.detect(source);
      const landmarks = result.faceLandmarks?.[0];
      let crop = null;
      let chinY = source.naturalHeight * 0.72;
      let chinPadding = source.naturalHeight * 0.005;
      if (landmarks) {
        const w = source.naturalWidth;
        const h = source.naturalHeight;
        const faceWidth = Math.abs(landmarks[454].x - landmarks[234].x) * w;
        const faceHeight = Math.abs(landmarks[152].y - landmarks[10].y) * h;
        chinY = landmarks[152].y * h;
        chinPadding = faceHeight * 0.015;
        // Close square around hairline, cheeks and chin; avoid shoulders/body.
        const side = Math.max(faceWidth * 1.4, faceHeight * 1.3);
        crop = { x: landmarks[1].x * w, y: ((landmarks[10].y + landmarks[152].y) / 2) * h - faceHeight * 0.06, side };
      }
      const initial = drawCrop(source, 1, 0, crop);
      const segmented = segmenter.segment(source);
      const mask = segmented.categoryMask;
      const categories = mask.getAsUint8Array();
      const pixels = initial.ctx.getImageData(0, 0, 256, 256);
      const w = source.naturalWidth;
      const h = source.naturalHeight;
      for (let py = 0; py < 256; py++) {
        for (let px = 0; px < 256; px++) {
          const sourceX = initial.crop.x + ((px + 0.5) / 256) * initial.crop.side;
          const sourceY = initial.crop.y + ((py + 0.5) / 256) * initial.crop.side;
          const maskX = Math.max(0, Math.min(mask.width - 1, Math.floor(sourceX / w * mask.width)));
          const maskY = Math.max(0, Math.min(mask.height - 1, Math.floor(sourceY / h * mask.height)));
          const category = categories[maskY * mask.width + maskX];
          const keep = category === 1 || category === 3 || category === 5 || (category === 2 && sourceY <= chinY + chinPadding);
          if (!keep || sourceX < 0 || sourceY < 0 || sourceX >= w || sourceY >= h) pixels.data[(py * 256 + px) * 4 + 3] = 0;
        }
      }
      initial.ctx.putImageData(pixels, 0, 0);
      onChange(initial.canvas.toDataURL('image/webp', 0.92));
      segmented.close?.();
      setStatus('Đã tách và crop tóc, mặt, tai. Có thể tinh chỉnh kích thước và độ cao ở bên dưới.');
    } catch (error) {
      console.error(error);
      setStatus('Không tải được model AI. Dùng crop thủ công hoặc thử lại khi có Internet.');
    }
  };

  const readImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { setStatus('Ảnh cần nhỏ hơn 8 MB.'); return; }
    const imageElement = new window.Image();
    const objectUrl = URL.createObjectURL(file);
    imageElement.onload = () => { setSource(imageElement); setStatus('Đã tải ảnh. Chọn tách đầu/tóc hoặc điều chỉnh crop thủ công.'); URL.revokeObjectURL(objectUrl); };
    imageElement.onerror = () => { setStatus('Không đọc được ảnh này.'); URL.revokeObjectURL(objectUrl); };
    imageElement.src = objectUrl;
    event.target.value = '';
  };

  return <div className="space-y-2">
    <div className="flex flex-wrap items-center gap-2">
      <label className="px-3 py-2 rounded-xl bg-amber-100 text-amber-950 text-xs font-semibold cursor-pointer">{source ? 'Đổi ảnh nguồn' : 'Chọn ảnh'}<input type="file" accept="image/*" onChange={readImage} className="hidden" /></label>
      <button type="button" onClick={extractHead} disabled={!source} className="px-3 py-2 rounded-xl bg-amber-700 text-white text-xs font-semibold disabled:opacity-40">Tách đầu & tóc tự động</button>
      <button type="button" onClick={saveManualCrop} disabled={!source} className="px-3 py-2 rounded-xl bg-stone-200 text-stone-800 text-xs font-semibold disabled:opacity-40">Crop thủ công</button>
      {image && <button type="button" onClick={() => onChange(null)} className="px-2 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs">Gỡ ảnh</button>}
    </div>
    {source && <>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-stone-600">Zoom crop {cropScale.toFixed(2)}×<input type="range" min="0.6" max="2.2" step="0.05" value={cropScale} onChange={(event) => setCropScale(Number(event.target.value))} className="block w-full accent-amber-600" /></label>
        <label className="text-xs text-stone-600">Căn crop dọc {cropY.toFixed(2)}<input type="range" min="-0.5" max="0.5" step="0.02" value={cropY} onChange={(event) => setCropY(Number(event.target.value))} className="block w-full accent-amber-600" /></label>
      </div>
      <p className="text-[11px] text-stone-500">{status}</p>
    </>}
    {!source && <p className="text-[11px] text-stone-500">{status}</p>}
    {image && <img src={image} alt="Xem trước đầu đã crop" className="w-28 h-28 object-contain rounded-lg bg-[repeating-conic-gradient(#ddd_0%_25%,#fff_0%_50%)] bg-[length:12px_12px] border border-stone-200" />}
  </div>;
}

export default function AdminPanel({
  onClose,
  settings,
  onUpdateSettings,
  users,
  onAddPreloadedUser,
  onApproveUser,
  onRejectUser,
  onDeleteUser,
  onSetUserLixi = () => {},
  onDeleteUserLixi = () => {},
  onDeleteUserFortunes = () => {},
  rooms,
  onAddRoom,
  onToggleRoom,
  fortunes,
  onAddFortune,
  onUpdateFortune = () => {},
  onDeleteFortune,
  sky = { hour: 9, sunlight: 0.85 },
  onUpdateSky = () => {},
  onUpdateRoom = () => {},
  placedObjects = [],
  onUpdateObject = () => {},
  onAddObject = () => {},
  onDeleteObject = () => {},
  placementType = null,
  onSelectPlacementType = () => {},
  statueFaces = {},
  onUpdateStatueFace = () => {},
  statueFaceSettings = {},
  onUpdateStatueFaceSettings = () => {},
  onSetUserRole = () => {},
  onAddAdminPhone = () => {},
  onChangeAdminPassword = () => {},
  onSceneEditorToggle = () => {},
}) {
  const [tab, setTab] = useState('users');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showMapPreview, setShowMapPreview] = useState(false);
  const [newAdminPhone, setNewAdminPhone] = useState('');
  const [oldPinInput, setOldPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [pinMsg, setPinMsg] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [roomName, setRoomName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [roomDesc, setRoomDesc] = useState('');
  const [fortuneTitle, setFortuneTitle] = useState('');
  const [fortuneCat, setFortuneCat] = useState('Tài lộc');
  const [fortuneContent, setFortuneContent] = useState('');
  const [lixiDraft, setLixiDraft] = useState({});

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
  const isMapOverlay = tab === 'scene' && showMapPreview;

  const selectTab = (nextTab) => {
    setTab(nextTab);
    const useMap = nextTab === 'scene';
    setShowMapPreview(useMap);
    onSceneEditorToggle(useMap);
  };

  return (
    <div
      className={
        isMapOverlay
          ? `fixed inset-y-0 right-0 z-[100] ${isCollapsed ? 'w-14' : 'w-[min(88vw,28rem)]'} pointer-events-none transition-[width] duration-200`
          : 'fixed inset-0 z-[100] bg-gradient-to-br from-[#FFF9EE] via-[#FAF3E6] to-[#F3E7D3] flex flex-col overflow-hidden'
      }
    >
      <div
        className={
          isMapOverlay
            ? 'w-full h-full bg-[#FAF6EE]/95 backdrop-blur-md rounded-l-[24px] shadow-2xl border-l border-amber-900/15 flex flex-col overflow-hidden pointer-events-auto'
            : 'w-full h-full flex flex-col overflow-hidden'
        }
      >
        <div className="px-4 sm:px-8 py-4 bg-white/90 border-b border-stone-200/80 flex items-center justify-between shrink-0">
          {!isCollapsed && <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[14px] bg-amber-500/15 text-amber-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-stone-900 text-base sm:text-lg">Trang Quản Trị Chùa Xuân 3D</h2>
              <p className="text-xs text-stone-500">
                {users.length} tài khoản • {users.filter((u) => u.role === 'admin').length} Admin • Đã phát lì xì: {totalLixiPaid.toLocaleString('vi-VN')}đ
              </p>
            </div>
          </div>}
          <div className="flex items-center gap-1.5">
          {isMapOverlay && (
            <button type="button" onClick={() => setIsCollapsed((value) => !value)} className="w-9 h-9 rounded-[14px] bg-amber-100 text-amber-900 flex items-center justify-center cursor-pointer" aria-label={isCollapsed ? 'Mở bảng quản trị' : 'Thu gọn bảng quản trị'}>
              {isCollapsed ? <PanelRightOpen className="w-4 h-4" /> : <PanelRightClose className="w-4 h-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => { onSceneEditorToggle(false); onClose(); }}
            className="px-3 py-2 rounded-[14px] bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
            {!isCollapsed && <span className="hidden sm:inline">Thoát Admin</span>}
          </button>
          </div>
        </div>

        {!isCollapsed && <>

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

        <div className="px-4 sm:px-8 pt-3 pb-2 flex gap-2 overflow-x-auto bg-white/60 border-b border-stone-200/70 shrink-0">
          {[
            { id: 'users', label: 'Người chơi & Duyệt', icon: Users },
            { id: 'admins', label: 'Admin & Mật khẩu', icon: ShieldCheck },
            { id: 'fortunes', label: 'Kho quẻ', icon: Sparkles },
            { id: 'rooms', label: 'Gian phòng', icon: Building2 },
            { id: 'scene', label: 'Vật thể 3D', icon: Building2 },
            { id: 'faces', label: 'Mặt tượng', icon: ImageIcon },
            { id: 'sky', label: 'Bầu trời', icon: Sparkles },
            { id: 'lixi', label: 'Tỷ lệ lì xì', icon: Gift },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => selectTab(item.id)}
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

        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-4 max-w-5xl w-full mx-auto">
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
                        {u.username && <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 text-xs">@{u.username}</span>}
                        <span title="Supabase Auth không cho admin đọc lại mật khẩu gốc." className={`px-2 py-0.5 rounded-full text-xs ${u.authUserId ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}>Mật khẩu: {u.authUserId ? '••••••' : 'Chưa đặt'}</span>
                        <span className="text-xs text-stone-600">
                          • {u.characterName || 'Chưa đặt tên nhân vật'}
                        </span>
                        {u.role === 'admin' && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">
                            Admin
                          </span>
                        )}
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
                      <p className="text-[11px] text-stone-600 mt-1">
                        Vào game: <span className="font-semibold">{u.lastEnteredAt ? new Date(u.lastEnteredAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit', day: '2-digit', month: '2-digit' }) : 'Chưa vào'}</span>
                        {' • '}Thoát ra: <span className="font-semibold">{u.lastEnteredAt && (!u.lastExitedAt || new Date(u.lastEnteredAt) > new Date(u.lastExitedAt)) ? 'Đang trong game' : u.lastExitedAt ? new Date(u.lastExitedAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit', day: '2-digit', month: '2-digit' }) : '—'}</span>
                        {' • '}Tổng chơi: <span className="font-semibold text-amber-800">{(() => {
                          const s = Math.max(0, Number(u.totalPlaySeconds || 0));
                          const h = Math.floor(s / 3600);
                          const m = Math.floor((s % 3600) / 60);
                          const sec = s % 60;
                          return h > 0 ? `${h}g ${m}p ${sec}s` : m > 0 ? `${m}p ${sec}s` : `${sec}s`;
                        })()}</span>
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <label className="text-xs text-stone-600">Số tiền lì xì
                          <input type="number" min="0" step="1000" value={lixiDraft[u.id] ?? (u.hasClaimedLixi ? u.lixiAmount : '')} onChange={(e) => setLixiDraft((prev) => ({ ...prev, [u.id]: e.target.value }))} className="ml-2 w-28 px-2 py-1 rounded-lg border border-stone-200" />
                        </label>
                        <button type="button" onClick={() => { const amount = Number(lixiDraft[u.id] ?? u.lixiAmount); if (Number.isFinite(amount) && amount >= 0) { onSetUserLixi(u.id, amount); setLixiDraft((prev) => { const next = { ...prev }; delete next[u.id]; return next; }); } }} className="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-semibold">Gán lì xì</button>
                        {u.hasClaimedLixi && u.lixiAmount > 0 && <button type="button" onClick={() => { onDeleteUserLixi(u.id); setLixiDraft((prev) => { const next = { ...prev }; delete next[u.id]; return next; }); }} className="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold">Xóa lì xì</button>}
                        {(u.fortunesReceived?.length || 0) > 0 && <button type="button" onClick={() => onDeleteUserFortunes(u.id)} className="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold">Xóa quẻ</button>}
                      </div>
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

          {tab === 'admins' && (
            <div className="space-y-5">
              {/* Change Admin Password */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const currentPin = settings.adminPassword || 'admin1234';
                  if (oldPinInput !== currentPin) {
                    setPinMsg('Mật khẩu hiện tại không đúng.');
                    return;
                  }
                  if (newPinInput.trim().length < 4) {
                    setPinMsg('Mật khẩu mới cần ít nhất 4 ký tự.');
                    return;
                  }
                  if (newPinInput !== confirmPinInput) {
                    setPinMsg('Xác nhận mật khẩu mới chưa khớp.');
                    return;
                  }
                  onChangeAdminPassword(newPinInput.trim());
                  setOldPinInput('');
                  setNewPinInput('');
                  setConfirmPinInput('');
                  setPinMsg('Đã đổi mật khẩu Admin thành công!');
                }}
                className="p-5 rounded-[22px] bg-white border border-stone-200/80 shadow-sm space-y-3"
              >
                <h3 className="font-bold text-sm text-stone-900">Đổi mật khẩu quản trị</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="password"
                    required
                    value={oldPinInput}
                    onChange={(e) => setOldPinInput(e.target.value)}
                    placeholder="Mật khẩu hiện tại"
                    className="px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm"
                  />
                  <input
                    type="password"
                    required
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                    placeholder="Mật khẩu mới (>= 4 ký tự)"
                    className="px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm"
                  />
                  <input
                    type="password"
                    required
                    value={confirmPinInput}
                    onChange={(e) => setConfirmPinInput(e.target.value)}
                    placeholder="Nhập lại mật khẩu mới"
                    className="px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm"
                  />
                </div>
                {pinMsg && <p className="text-xs font-semibold text-amber-800">{pinMsg}</p>}
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold cursor-pointer">
                  Lưu mật khẩu mới
                </button>
              </form>

              {/* Add new Admin by phone */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const clean = newAdminPhone.trim();
                  if (!clean) return;
                  onAddAdminPhone(clean);
                  setNewAdminPhone('');
                }}
                className="p-5 rounded-[22px] bg-white border border-stone-200/80 shadow-sm space-y-3"
              >
                <h3 className="font-bold text-sm text-stone-900">Thêm tài khoản Admin mới</h3>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={newAdminPhone}
                    onChange={(e) => setNewAdminPhone(e.target.value)}
                    placeholder="Nhập SĐT để cấp quyền Admin..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm"
                  />
                  <button type="submit" className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer">
                    + Thêm Admin
                  </button>
                </div>
              </form>

              {/* Current Admins */}
              <div className="p-5 rounded-[22px] bg-white border border-stone-200/80 shadow-sm space-y-2.5">
                <h3 className="font-bold text-sm text-stone-900">Danh sách Admin hiện tại ({users.filter((u) => u.role === 'admin').length})</h3>
                {users.filter((u) => u.role === 'admin').length === 0 ? (
                  <p className="text-xs text-stone-500">Chưa có tài khoản nào được gán vai trò Admin.</p>
                ) : (
                  users.filter((u) => u.role === 'admin').map((u) => (
                    <div key={u.id} className="p-3 rounded-2xl bg-rose-50/70 border border-rose-200/70 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-sm text-stone-900">{u.phone}</span>
                        <span className="text-xs text-stone-600 ml-2">• {u.characterName || 'Chưa đặt tên'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSetUserRole(u.id, 'player')}
                        className="px-3 py-1.5 rounded-xl bg-white border border-rose-300 text-rose-700 hover:bg-rose-100 text-xs font-semibold cursor-pointer"
                      >
                        Hạ xuống người chơi
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Promote existing players to Admin */}
              <div className="p-5 rounded-[22px] bg-white border border-stone-200/80 shadow-sm space-y-2.5">
                <h3 className="font-bold text-sm text-stone-900">Cấp quyền Admin từ danh sách người chơi</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {users.filter((u) => u.role !== 'admin').map((u) => (
                    <div key={u.id} className="p-3 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-sm text-stone-900">{u.phone}</span>
                        <span className="text-xs text-stone-600 ml-2">• {u.characterName || 'Chưa đặt tên'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSetUserRole(u.id, 'admin')}
                        className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Thăng làm Admin
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
                    <button type="button" onClick={() => onUpdateFortune({ ...f, active: !f.active })} className={`self-start px-2 py-1 rounded-lg text-[11px] ${f.active ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-500'}`}>{f.active ? 'Đang bật' : 'Đang tắt'}</button>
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
                      <div className="flex gap-2 mt-2 items-center text-xs text-stone-600">
                        <label>X <input type="number" value={r.x} onChange={(e) => onUpdateRoom(r.id, { x: Number(e.target.value) })} className="w-20 ml-1 p-1 rounded border" /></label>
                        <label>Z <input type="number" value={r.z} onChange={(e) => onUpdateRoom(r.id, { z: Number(e.target.value) })} className="w-20 ml-1 p-1 rounded border" /></label>
                      </div>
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

          {tab === 'sky' && (
            <section className="p-5 rounded-[20px] bg-white border border-stone-200 space-y-5">
              <div>
                <div className="flex justify-between text-sm font-semibold"><span>Giờ trong ngày</span><span>{String(sky.hour).padStart(2, '0')}:00</span></div>
                <input aria-label="Giờ trong ngày" type="range" min="0" max="23" step="1" value={sky.hour} onChange={(e) => onUpdateSky({ ...sky, hour: Number(e.target.value) })} className="w-full accent-amber-600" />
                <p className="text-xs text-stone-500">Bầu trời đổi sáng tối theo giờ; ban đêm có trăng và sao.</p>
              </div>
              <div>
                <div className="flex justify-between text-sm font-semibold"><span>Cường độ nắng</span><span>{Math.round(sky.sunlight * 100)}%</span></div>
                <input aria-label="Cường độ nắng" type="range" min="0" max="1.5" step="0.05" value={sky.sunlight} onChange={(e) => onUpdateSky({ ...sky, sunlight: Number(e.target.value) })} className="w-full accent-amber-600" />
              </div>
              <button type="button" onClick={() => onUpdateSky({ hour: 9, sunlight: 0.85 })} className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 text-sm font-semibold">Đặt trời sáng mặc định</button>
            </section>
          )}

          {tab === 'scene' && (
            <section className="space-y-3">
              <p className="p-3 rounded-xl bg-amber-50 text-xs text-amber-950">Chọn loại vật thể, rồi chạm vào vị trí trên bản đồ để đặt. Kéo vật thể để di chuyển; có thể tinh chỉnh X/Y/Z bên dưới.</p>
              <div className="flex flex-wrap gap-2">
                {[['statue','Tượng Phật'],['bodhisattva','Bồ Tát'],['child','Hồng Hài Nhi'],['peach','Cây đào'],['apricot','Cây mai'],['lantern','Đèn lồng'],['hy','Tranh chữ Hỷ'],['led','Đèn LED']].map(([type,label]) => <button type="button" key={type} onClick={() => onSelectPlacementType(placementType === type ? null : type)} className={`px-3 py-2 rounded-xl text-xs font-semibold ${placementType === type ? 'bg-amber-700 text-white' : 'bg-amber-100 text-amber-950'}`}>{placementType === type ? `Chạm map: ${label}` : `+ ${label}`}</button>)}
              </div>
              {placedObjects.map((item) => <div key={item.id} className="p-3 rounded-2xl bg-white border border-stone-200 flex flex-wrap items-center gap-2">
                <span className="min-w-32 flex-1 text-sm font-semibold">{item.name}</span>
                {['x','y','z'].map((axis) => <label key={axis} className="text-xs text-stone-500">{axis.toUpperCase()}<input type="number" step="0.25" value={item[axis]} onChange={(e) => onUpdateObject(item.id, { [axis]: Number(e.target.value) })} className="ml-1 w-20 p-1.5 rounded-lg border border-stone-200" /></label>)}
                <button type="button" onClick={() => onDeleteObject(item.id)} className="p-2 rounded-lg bg-rose-50 text-rose-700" aria-label="Xóa vật thể">×</button>
              </div>)}
            </section>
          )}

          {tab === 'faces' && (
            <section className="space-y-3">
              <p className="p-3 rounded-xl bg-amber-50 text-xs text-amber-950">Chọn ảnh rồi bấm “Tách đầu & tóc tự động” để crop nền trong suốt giống demo. Nếu model không tải được, căn ảnh bằng crop thủ công. Sau đó chọn phủ lên đầu hoặc thay đầu tượng.</p>
              {[
                ['chinh_dien:center', 'Chính điện · Tượng Phật ở giữa'],
                ['chinh_dien:left', 'Chính điện · Tượng Phật bên trái'],
                ['chinh_dien:right', 'Chính điện · Tượng Phật bên phải'],
                ['chinh_dien:guanyin', 'Chính điện · Quan Âm Bồ Tát'],
                ['chinh_dien:hhn', 'Chính điện · Hồng Hài Nhi'],
                ...rooms.filter((room) => room.code !== 'chinh_dien').flatMap((room) => room.code === 'dien_tai_loc'
                  ? [[`${room.id}:guanyin`, `${room.name} · Quan Âm`], [`${room.id}:hhn`, `${room.name} · Hồng Hài Nhi`]]
                  : [[`${room.id}:main`, `${room.name} · Tượng chính`]])
              ].map(([id, name]) => {
                const config = { scale: 1, offsetY: 0.04, mode: 'overlay', ...(statueFaceSettings[id] || {}) };
                return <div key={id} className="p-3 rounded-2xl bg-white border border-stone-200 space-y-2">
                  <span className="block text-sm font-semibold text-stone-800">{name}</span>
                  <FaceImageControl image={statueFaces[id]} onChange={(faceImage) => onUpdateStatueFace(id, faceImage)} />
                  <div className="flex gap-2">
                    {[['overlay', 'Phủ ảnh lên đầu'], ['replace', 'Thay đầu tượng']].map(([mode, label]) => <button key={mode} type="button" onClick={() => onUpdateStatueFaceSettings(id, { mode })} className={`flex-1 py-2 rounded-lg text-xs font-semibold ${config.mode === mode ? 'bg-amber-700 text-white' : 'bg-stone-100 text-stone-700'}`}>{label}</button>)}
                  </div>
                  <label className="block text-xs text-stone-600">Kích thước ảnh: {config.scale.toFixed(2)}×
                    <input aria-label={`Kích thước ${name}`} type="range" min="0.6" max="1.6" step="0.05" value={config.scale} onChange={(event) => onUpdateStatueFaceSettings(id, { scale: Number(event.target.value) })} className="mt-1 w-full accent-amber-600" />
                  </label>
                  <label className="block text-xs text-stone-600">Độ cao Y: {config.offsetY.toFixed(2)}
                    <input aria-label={`Độ cao ${name}`} type="range" min="-0.3" max="0.4" step="0.02" value={config.offsetY} onChange={(event) => onUpdateStatueFaceSettings(id, { offsetY: Number(event.target.value) })} className="mt-1 w-full accent-amber-600" />
                  </label>
                  <button type="button" onClick={() => onUpdateStatueFaceSettings(id, { scale: 1, offsetY: 0.04, mode: 'overlay' })} className="text-xs text-amber-800 underline">Đặt lại căn chỉnh</button>
                </div>;
              })}
            </section>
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
        </>}
      </div>
    </div>
  );
}
