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
('f5','Kiên Trì Hái Quả','Định hướng','Những nỗ lực âm thầm thời gian qua sắp tới ngày thu hoạch, đừng bỏ cuộc giữa chừng.',20,true)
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
