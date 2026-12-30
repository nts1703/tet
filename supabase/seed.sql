insert into public.app_settings(id, registration_mode, lixi_weights) values
(1, 'manual_approval', '[{"amount":5000,"weight":45},{"amount":10000,"weight":30},{"amount":20000,"weight":15},{"amount":50000,"weight":7},{"amount":100000,"weight":3}]'::jsonb)
on conflict (id) do nothing;

insert into public.rooms(id,code,name,"desc",x,z,width,depth,wall_height,elevation,is_grand_hall,is_active,sort_order) values
('r1','tam_quan','Điện Tam Quan & Hộ Pháp','Bước qua bậc thềm vào gian tiền đường thắp hương cầu bình an.',16.5,20,11,9,4.6,0,false,true,1),
('r2','chinh_dien','Đại Hùng Bảo Điện (Chính Điện)','Tòa chính điện bề thế trên nền bậc đá cao, trần vì kèo gỗ cổ kính & tượng Tam Thế Phật, Quan Âm Bồ Tát.',0,-24,24,16,7.4,1.5,true,true,2),
('r3','bao_thap','Điện Bảo Tháp & Địa Tạng','Gian thờ cạnh bảo tháp 7 tầng, cầu phúc đức gia đạo.',-17.5,4,11,11,4.8,0,false,true,3),
('r4','dien_tai_loc','Điện Quan Âm & Tài Lộc','Gian thờ bên hữu cầu công danh, sự nghiệp & tài lộc hanh thông.',17.5,1,11,11,4.8,0,false,true,4)
on conflict do nothing;

insert into public.fortunes(id,title,category,content,weight,is_active) values
('f1','Đại Cát Vượng Tài','Tài lộc','Năm mới tiền vào như nước, làm ăn hanh thông, biết giữ lộc thì cuối năm có nhà có xe.',15,true),
('f2','Quý Nhân Phù Trợ','Công danh','Gặp thời cơ bứt phá, có người nâng đỡ đúng lúc. Nên tập trung một mục tiêu cốt lõi.',20,true),
('f3','Bình An Như Ý','Bình an','Tâm an vạn sự an, gia đạo thuận hòa, sức khỏe dồi dào suốt bốn mùa.',25,true),
('f4','Cẩn Trọng Chi Tiêu','Nhắc nhở','Có lộc nhưng dễ vung tay quá trán đầu năm; lập quỹ tiết kiệm sớm để tránh tiêu hoang.',20,true),
('f5','Kiên Trì Hái Quả','Định hướng','Những nỗ lực âm thầm thời gian qua sắp tới ngày thu hoạch, đừng bỏ cuộc giữa chừng.',20,true),
('f6','Thoát Ế Thành Công','Tình duyên','Ra đường nhớ chải tóc gọn gàng, năm nay duyên tới bất ngờ không kịp trở tay đâu nhé!',15,true),
('f7','Ngủ Ngon Không Lo Deadline','Bình an','Công việc trôi chảy bất ngờ, sếp khen, đồng nghiệp quý, tối về kê cao gối ngủ ngon.',15,true),
('f8','Ví Dày Bất Ngờ','Tài lộc','Tiền cũ chưa tiêu hết tiền mới đã gõ cửa, nhớ đừng cho bạn thân vay lúc nửa đêm.',15,true),
('f9','Cười Nhiều Trẻ Lâu','Sức khỏe','Năm nay bớt cau có, bớt thức khuya lướt điện thoại; ăn no ngủ kỹ tự khắc phúc lộc đầy nhà.',15,true),
('f10','Ăn Mãi Không Béo','Hài hước','Bánh chưng, thịt kho tàu cứ ăn thoải mái, lộc đầu năm giúp dáng vẫn thon gọn như hoa.',15,true),
('f11','Trúng Mánh Đầu Xuân','Tài lộc','Bốc thăm hay chơi mini-game đầu năm đều có duyên trúng thưởng, nhớ chia lộc cho người bên cạnh.',12,true),
('f12','Bình Tĩnh Trước Drama','Nhắc nhở','Gặp chuyện ồn ào cứ mỉm cười cho qua, giữ tâm thanh tịnh tự khắc gặp toàn điều lành.',15,true),
('f13','Đi Xa Gặp May','Xuất hành','Năm nay có nhiều chuyến đi đáng nhớ, đi đến đâu cũng gặp người tốt và cảnh đẹp.',15,true),
('f14','Thăng Tiến Vù Vù','Công danh','Ý tưởng táo bạo của bạn sắp được công nhận, chuẩn bị tinh thần nhận thưởng lớn nhé.',15,true),
('f15','Gia Đạo Rộn Tiếng Cười','Gia đình','Người thân hòa thuận, sum vầy ấm áp, mọi hiểu lầm cũ đều hóa giải nhẹ nhàng.',18,true)
on conflict do nothing;

insert into public.users(id,phone,character_name,avatar_style,is_preloaded,approval_status,is_profile_completed,completed_rooms,has_claimed_lixi,lixi_amount) values
('u1','0901234567','Minh Khôi','monk_gold',true,'approved',true,'["r1"]'::jsonb,false,0),
('u2','0912345678','','youth_red',true,'approved',false,'[]'::jsonb,false,0),
('u3','0987654321','Lan Anh','youth_lotus',false,'pending',true,'[]'::jsonb,false,0)
on conflict do nothing;

insert into public.user_room_fortunes(user_id,room_id,room_code,room_name,title,category,content) values
('u1','r1','tam_quan','Điện Tam Quan & Hộ Pháp','Bình An Như Ý','Bình an','Tâm an vạn sự an, gia đạo thuận hòa, sức khỏe dồi dào suốt bốn mùa.')
on conflict (user_id,room_code) do nothing;

insert into public.temple_studio_config(id,statues,trees,decorations,sky_mode) values
(1,'[]'::jsonb,'[]'::jsonb,'[]'::jsonb,'{"hour":9,"sunlight":0.85}'::jsonb)
on conflict (id) do nothing;
