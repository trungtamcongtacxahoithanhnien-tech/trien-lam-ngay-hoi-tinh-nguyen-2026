# BÀN GIAO – TRIỂN LÃM ONLINE NGÀY HỘI TÌNH NGUYỆN 2026

**Chương trình:** Ngày hội Quốc tế những người tình nguyện lần thứ 15 và Liên hoan Câu lạc bộ, đội, nhóm toàn thành năm 2026.
**Thời gian, địa điểm:** Thứ Bảy 05/12/2026, Nhà văn hóa Thanh niên Bà Rịa - Vũng Tàu (160 Hạ Long, Vũng Tàu, TP. Hồ Chí Minh).
**Bàn giao lúc:** 02/12/2026, 15:00. Bản trang đang chạy: commit `b001f46` trở về sau. Máy chủ Apps Script: Phiên bản 8.

Tài liệu này đủ để một phiên Claude mới (hoặc người khác) làm tiếp mà không cần đọc lại cuộc trò chuyện cũ.

---

## 1. Các đường link

| Việc | Địa chỉ | Ghi chú |
|---|---|---|
| **Trang triển lãm** | https://trungtamcongtacxahoithanhnien-tech.github.io/trien-lam-ngay-hoi-tinh-nguyen-2026/ | Công khai. Gửi cho mọi người |
| **TV trình chiếu** | `…/?tv=1` | Chiếu cả trang; mục Sắc màu Thành phố thay bằng khung mã QR + tường ảnh + video hướng dẫn. TV không chụp, không in (mục 3.6) |
| Màn hình trình chiếu riêng | `…/man-hinh.html` | Chỉ chiếu tường ảnh + mã QR, không có các mục khác |
| **Quầy in tại quầy triển lãm (cộng tác viên)** | `…/may-in.html` | Laptop nối máy in: nhập mã in của khách hoặc chọn ảnh trên tường để in (mục 3.8). Link cũ `?in=1` tự chuyển sang đây |
| Chụp ảnh bằng điện thoại | `…/#truc-tiep` | Mã QR trên TV mở đúng chỗ này |
| **Trang gỡ nhanh (quản trị)** | `…/quan-tri.html` | Lần đầu nhập **mã quản trị** (ghi trong tài liệu bàn giao ở Project, **không ghi ở đây vì repo công khai**), trình duyệt sẽ nhớ. Chỉ đưa cho người trực |
| Repo mã nguồn | https://github.com/trungtamcongtacxahoithanhnien-tech/trien-lam-ngay-hoi-tinh-nguyen-2026 | GitHub Pages lấy từ nhánh `main`, thư mục gốc |
| Máy chủ (Apps Script) | https://script.google.com/u/2/home/projects/1StMzIPA8Reb0oGDrOoQXqaenfgH9KZYyvcfrn3IW10u7V2dKmpZV2iUx/edit | Tài khoản **trungtamcongtacxahoithanhnien@gmail.com** (trên Chrome máy ynq-pc là tài khoản thứ 3, `/u/2/`) |
| Thư mục ảnh khách gửi | https://drive.google.com/drive/folders/1QwPodr-z1peo8eftFhPAqK5ZLaDYwo8y | Drive của trung tâm |
| Sheet nhật ký | https://docs.google.com/spreadsheets/d/1aTKdMlOEuESEjXFlHsOAjlzo_F-kLy-IExUeNra2zmk | Trang tính chính + `LoiNhan` + `Tim` |
| Kho ảnh 39 CLB (nguồn) | https://drive.google.com/drive/folders/1JqDjah4G4Q7WsduA1k7hO9nbAtJmF7lv → thư mục "CLB - Đội - Nhóm" | Được chia sẻ cho ynhatquang37@gmail.com |
| Bản xem thử (artifact) | https://claude.ai/artifact/XnkqW71guX1CvMNffS8LCh | Bản cũ, **không còn cập nhật**. Dùng link GitHub |

Sau mỗi lần sửa, GitHub Pages cần khoảng 1 phút để lên bản mới, trình duyệt có thể giữ bản cũ tới 10 phút. Nhấn **Ctrl+Shift+R** để tải lại hẳn.

---

## 2. Việc còn dang dở

1. **Gỡ các ảnh thử trên tường** ("TEST", "Test", "Kiểm thử Gemini"…) trước 05/12 ở trang gỡ nhanh. Lời nhắn của chúng đang bay trên ảnh nền đầu trang.
2. **Nội dung giới thiệu CLB P.A.S.T Vì bình yên Thành phố** do Claude tự viết vì Drive không có thông tin. Cần câu giới thiệu thật. Sửa trong mảng `GROUPS` của `index.html`.
3. **Mô tả 8 CLB** (trừ Đội CTXH và YSSC) do Claude viết từ ảnh, chưa ai duyệt.
4. **28 thư mục CLB trên Drive đang trống.** Khi có ảnh mới: làm theo mục 5.2.
5. **Bản đồ ảnh:** 143 ảnh ghim ở TP. Hồ Chí Minh là **giả định** (các CLB này không ghi nơi chụp). 51 ảnh chưa có ghim (G9 trao quà miền Trung - Bắc, một số chương trình an sinh, 17 ảnh YSSC). Ảnh lắp đèn ở Champasak (Lào) nằm ngoài khung bản đồ.
6. **Ô đồng ý khi gửi ảnh** chưa nói rằng ảnh được máy (Gemini) kiểm tra tự động. Gemini bản miễn phí có thể dùng dữ liệu gửi lên để cải thiện sản phẩm — cân nhắc thêm một câu vào ô đồng ý.
7. **"Thành phố tôi yêu" có tặng quà khi hoàn thành không** — chưa xác nhận, nên chưa ghi lên trang.
8. **Dọn tài khoản cá nhân ynhatquang37@gmail.com:** dự án Apps Script thừa `1D7vR8lXrsPSc5ee-Rq3efPyLw6CRau8P-6MLhvzF-KjyX4UFav6yC2XM`, thư mục Drive và Sheet nhật ký cũ.
9. **Đổi tên dự án Apps Script** (đang là "Dự án không có tiêu đề").
10. File tạm `J:\Download\anh-clb-trien-lam.zip` (198 MB) trên máy ynq-pc có thể xoá.

---

## 3. Trang triển lãm gồm những gì

Thứ tự từ trên xuống. Thanh menu: cụm logo (có chữ THÀNH PHỐ HỒ CHÍ MINH màu trắng) + "Triển lãm online 2026", rồi Hành trình · Phòng ảnh · Sắc màu Thành phố · CLB, đội nhóm · Minigame · Sắp tới.

### 3.1 Đầu trang
- 10 ảnh nền chạy luân phiên (đổi 03/12 sang ảnh nhiều cảm xúc: trao quà, nụ cười người dân, thiếu nhi) (`img/hero/`, danh sách ở `hero.json`), cụm logo + chữ chương trình + dòng thời gian, địa điểm, địa chỉ.
- Lớp phủ tối đã làm nhẹ để thấy ảnh nền (CSS `.hScrim`).
- **Lời nhắn bay ngang:** lấy lời nhắn (không lấy ảnh) của các ảnh đã lên tường, bay phía sau cụm logo. Lời nhắn mới có màu cam. Tạm dừng khi cuộn khỏi đầu trang. CSS `.bay`, JS `napBay / thaBay / chayBay`.
- Thông điệp 3 vế: "Mỗi khoảnh khắc – Một dấu chân. Mỗi hành trình – Một trái tim. Mỗi tình nguyện viên – Một sắc màu tươi đẹp của Thành phố." Mỗi vế mở đầu một mục (`.ve`).
- Ô thông tin: Thời gian, Địa điểm (đã bỏ dòng Đơn vị tổ chức theo yêu cầu).

### 3.2 Hành trình tình nguyện 2026 (vế "Mỗi hành trình – Một trái tim")
11 mốc trong mảng `STEPS` (mở rộng 03/12 thành hành trình chung của tuổi trẻ Thành phố): 6 mốc của Đội CTXH (mô tả mở đầu bằng "Đội CTXH:") và 5 mốc đọc từ ảnh `tn-hcm` — Chuyến xe mùa xuân (Tháng 2), Tháng Thanh niên (Tháng 3), Ngày Chủ nhật xanh lần 166 (Tháng 5), Ra quân Mùa hè tình nguyện (Đầu hè), Ngày hội của những người tình nguyện 2026 (Tháng 8). Các mốc mới chỉ ghi tháng vì ảnh không ghi ngày — có ngày chính xác thì sửa `t`. Bấm mốc thì bản đồ Google nhúng chuyển tới nơi đó (`at`, khoá trong `PLACES`) và hiện ảnh có chú thích khớp regex `m`. Mốc mặc định: `let step=7` (Mùa hè xanh).

### 3.3 Phòng ảnh (vế "Mỗi khoảnh khắc – Một dấu chân")
**428 ảnh, 16 phòng**, ba cách xem: Giao diện phòng / Bản đồ ảnh / Lưới. Nút thả tim là trái tim SVG.

**Thả tim không giới hạn (04/12):** vì có màn cảm ứng đặt công khai, mỗi lần bấm là +1 tim, không giới hạn số lần, không tính theo máy, không bỏ tim được. Nút tim có ở Giao diện phòng, dạng lưới và trong khung phóng to ảnh (nên ảnh mở từ Bản đồ ảnh cũng thả tim được). Trang gom các lần bấm liên tiếp, 1,2 giây sau gửi một lần qua hàm `themTim(anh, n)` (n ≤ 50), máy chủ ghi một dòng `uid = +` vào trang `Tim`, cột `cac_anh` lặp mã ảnh n lần; `dsTim` đếm như cũ. Máy chủ đã có `themTim` từ phiên bản 9; nếu sau này triển khai nhầm bản cũ, trang tự gọi `thaTim` với mã máy mới cho từng tim. Gửi lỗi thì giữ lại và gửi lại sau 5 giây.

| Phòng (`g`) | Ảnh |
|---|---|
| Nhóm G9 - Vì nụ cười trẻ thơ (`g9`) | 79 |
| Đội TNV Nghệ sĩ TP.HCM (`tnv-nghe-si`) | 42 |
| CLB Huấn luyện Nghiệp vụ và Kỹ năng công tác Hội (`huan-luyen`) | 32 |
| CLB Sài Gòn Xanh (`sai-gon-xanh`) | 28 |
| Đội Công tác xã hội Thanh niên Thành phố (`doi-ctxh`) | 21 |
| Nhóm Thiện nguyện Bếp Hoa Từ Tâm (`bep-hoa-tu-tam`) | 19 |
| YSSC (`yssc`) | 17 |
| CLB Xung kích Bình Dương (`xung-kich-bd`) | 11 |
| Nhóm Tình nguyện xanh (`tinh-nguyen-xanh`) | 10 |
| Tổng đoàn Sao Bắc Đẩu (`sao-bac-dau`) | 7 |
| CLB P.A.S.T Vì bình yên Thành phố (`past`) | 1 |
| CLB Truyền thông MYSC (`mysc`) | 21 |
| Đội Công viên không rác (`cong-vien-khong-rac`) | 4 |
| Tình nguyện TP. Hồ Chí Minh (`tn-hcm`) | 72 |
| Tình nguyện Bà Rịa - Vũng Tàu (`tn-brvt`) | 44 |
| Tình nguyện Bình Dương (`tn-bd`) | 20 |

Toàn bộ ảnh có trong thư mục Drive "CLB - Đội - Nhóm" đã được đưa lên (02/12).

**Ba phòng `tn-*` (thêm 03/12):** lọc từ 4 thư mục còn lại của cùng kho Drive (TP. Hồ Chí Minh, TP. HỒ CHÍ MINH KHI HỢP NHẤT, BR-VT, Bình Dương, Phần 3; khoảng 1.260 ảnh làm sách ảnh Đại hội Hội LHTN TP). Đã bỏ 211 ảnh trùng giữa các thư mục và 3 ảnh trùng với triển lãm (dHash). Chỉ giữ ảnh hoạt động tình nguyện (trao quà, dọn vệ sinh, trồng cây, bàn giao công trình, hiến máu, thăm gia đình chính sách...); bỏ ảnh hội nghị, đại hội, lễ trao thưởng, ảnh chụp chung tại hội trường. Chú thích (`c`, `d`) đọc từ băng rôn, phông nền trong ảnh (134/136 ảnh). Ghim theo nơi chụp đọc được: `hcm`, `vt`, `bd` và các khoá mới `ntg` (Nha Trang), `cd` (Côn Đảo, dời vào mép khung), `lg` (Đồn BP Lò Gò), `pk` (Pleiku, dời vào mép khung). Ảnh chụp ở Sơn La, Cao Bằng, biên giới Việt - Lào, hành trình du khảo và các ảnh không rõ nơi chụp thì bỏ ghim. Mô tả 3 phòng trong `GROUPS` do Claude viết, cần người duyệt.

**Hai phòng `mysc`, `cong-vien-khong-rac` (thêm 04/12):** từ thư mục OneDrive "CẬP NHẬT WEB TRIỂN LÃM/TRIỂN LÃM CLB ĐỘI NHÓM". Chú thích đọc từ phông nền và tên file; ảnh "Giai điệu tháng 4" ghim `tt`, ảnh 14/8 ghim `hcm`, còn lại không ghim. Đơn vị chủ quản và mô tả 2 phòng do Claude viết, cần người duyệt. 

**Mục "Sắp tới" (`#sap-toi`, thêm 04/12):** giới thiệu Xuân Biên giới 2027, nhãn "Sắp diễn ra" (chưa chốt ngày, nơi theo ý người dùng). Hai nút: "Ủng hộ, đồng hành" → https://trungtamcongtacxahoithanhnien-tech.github.io/cham-lo-tet-2027/ và "Theo dõi fanpage" → https://www.facebook.com/TTCTXHTPHCM. Dải ảnh "Nhìn lại Xuân Biên giới 2026" lấy 42 ảnh từ thư mục OneDrive "GIỚI THIỆU CHƯƠNG TRÌNH SẮP TỚI" (62 ảnh, bỏ 4 ảnh trùng và các ảnh gần giống), lưu riêng ở `sap-toi.json` + `img/xbg/`, không tính vào Phòng ảnh. Khi chốt ngày, nơi: sửa nhãn `.stBadge` và đoạn mô tả trong `index.html`.

**Giữ từ ghép trên một dòng:** `giu-tu.js` (dùng chung 4 trang) nối các từ ghép, địa danh, số đi kèm đơn vị bằng dấu cách không ngắt. Thấy chữ nào còn bị tách dòng thì thêm vào danh sách `TU` trong file đó.

`photos.json`: mỗi ảnh `{g, f, t, w, h, c?, d?, n?}`
- `f` ảnh lớn `img/f/` (rộng tối đa 1800 px), `t` ảnh nhỏ `img/t/` (640 px).
- `c` chú thích, `d` dòng phụ (ngày, nơi).
- `n` khoá nơi chụp cho **Bản đồ ảnh**, trùng khoá trong `PLACES`: `hcm, lb, vt, dr, ta, tt, hl, vl, ag, kh, nt, tn, dl, ld, kr, bl`. Ảnh Đội CTXH được ghim theo `STEPS` (khớp chữ trong `c/d`), không dùng `n`.
- Trang tải `photos.json` với `cache:'no-cache'` nên sửa xong là người xem thấy ngay.

Địa điểm đã kiểm chứng bằng băng rôn trong ảnh: cầu G9 số 36/38/39/40 (Vĩnh Long), lễ chào cờ mốc 314 Hà Tiên và mốc 301 Giang Thành (An Giang), Nghĩa trang liệt sĩ Bảo Lộc, Cam Ranh, camera an ninh biên giới Vĩnh Hưng (Long An cũ → Tây Ninh), đèn năng lượng Thuận Nam (Ninh Thuận cũ → Khánh Hòa), "Về vùng lũ" Xuân Lộc (Đắk Lắk), "Tết yêu thương" La Dạ (Lâm Đồng), mốc 69 Hoa Lư, Kratie (Campuchia), Trung tâm Huấn luyện Vùng 2 Hải quân (ghim Vũng Tàu), Trường Sa (ghim Cam Ranh).

Bản đồ vẽ từ `map.json` (khung kinh độ 104.8–109.2, vĩ độ 9.4–13.4). Nơi ngoài khung phải dời vào sát mép.

### 3.4 Sắc màu Thành phố (vế "Mỗi tình nguyện viên – Một sắc màu…") — mục `#truc-tiep`
Đổi tên từ "Ảnh trực tiếp". Gộp khung check-in với tường ảnh.
1. Bấm **Chụp hoặc chọn ảnh** → ảnh tự ghép vào khung 1080×1350 (`drawCI()`): cụm logo trên cùng, chữ chương trình, ảnh, nhãn #TôiLàTìnhNguyệnViên, bảng xanh dưới cùng có tên, dòng "Mỗi tình nguyện viên – Một sắc màu tươi đẹp của Thành phố", ngày và nơi.
2. Điền tên, lời nhắn, tick đồng ý → **Gửi lên tường ảnh** hoặc **Lưu về máy**; điện thoại có thêm **In ảnh** (hiện mã in, mời qua quầy); máy quầy in trực tiếp.
3. Thẻ **"Đang xem trên TV hoặc máy chiếu?"** có mã QR (chỉ hiện trên màn hình lớn).
4. Tường ảnh tự làm mới 15 giây (8 giây ở chế độ TV), mỗi ảnh có nút **Báo ảnh**. Nút **Trình chiếu toàn màn hình** mở `man-hinh.html` phủ lên trang, chạm để quay lại.

**Căn ảnh, lọc màu, hashtag, nhãn dán (thêm 03/12):** chọn ảnh xong hiện bảng `#ciChinh`. Ảnh mặc định *vừa khung* (thấy trọn ảnh, phần trống lót bằng chính ảnh làm mờ); kéo trong vùng ảnh để chọn phần giữ, thanh trượt/“Lấp đầy”/hai ngón để phóng to (`CN`, `kepAnh`). 5 bộ lọc tính từng điểm ảnh (`LOC`, `locMau`) để chạy cả trên iPhone. Hashtag chọn trong `TAGS` hoặc tự viết (`lamTag`: chỉ chữ/số, tối đa 26 ký tự, chặn từ bậy, số điện thoại, link). 9 nhãn dán vẽ bằng mã (`STK`, không dùng emoji của máy), kéo/phóng/xoay bằng chấm tròn ở góc hoặc hai ngón, bấm × để xóa, chỉ đặt trong vùng ảnh, tối đa 12. Khung chọn là lớp HTML `#cvLop` đè lên canvas nên ảnh xuất ra/gửi/in không dính khung chọn. Chỉ vùng ảnh chặn cuộn trang trên điện thoại.

### 3.5 CLB, đội nhóm · Minigame
Thẻ giới thiệu từ mảng `GROUPS` (bấm mở đúng phòng ảnh).
Mục Minigame (`#minigame`, trên menu là "Minigame", trước đây là "Đố vui"): cột trái có hai thẻ chọn game (iframe của game thứ hai chỉ tải khi bấm thẻ), cột phải là đố vui.
- Game **Bay cùng Tình nguyện** (`minigame.html`, nhúng bằng iframe `minigame.html?embed=1`; mở riêng toàn màn hình bằng `minigame.html`). Chim xanh bay qua mây và 7 công trình Thành phố (Landmark 81, Bitexco, Chợ Bến Thành, Bưu điện, Cầu Ba Son, Nhà hát, Dinh Độc Lập), nhặt tim; 6 chặng mỗi 10 điểm. Nền trời trong màn chơi là tường ảnh triển lãm (40 ảnh ngẫu nhiên từ `photos.json`, trôi chậm phía sau công trình, phủ màu trời theo chặng); nền trang phía sau khung game cũng là tường ảnh. Kỷ lục lưu trong localStorage của từng máy, không có bảng xếp hạng chung. Iframe tự báo chiều cao qua postMessage (`minigameH`).
- Game **Xếp tháp quà** (`thap-qua.html`, nhúng `thap-qua.html?embed=1`): hộp quà chạy qua lại, chạm để thả, phần lệch bị cắt rơi; thả khớp 3 lần liền hộp nở rộng; mốc 0/10/20/30/40/50 hộp như game bay. Nền trời là tường ảnh triển lãm, kỷ lục lưu localStorage (khóa `tq_`).
- Đố vui 6 câu, không có quà.

Đã bỏ theo yêu cầu: mục **Lịch Ngày hội**, mục **Lời nhắn** riêng. Nút In ảnh cũ (in ngay trên máy đang xem) đã bỏ; thay bằng luồng in ở máy quầy (mục 3.8).

### 3.6 Chế độ quầy `?tv=1`
- Mã QR nổi ở góc phải trên mọi mục.
- Có ảnh mới lên tường → thông báo kèm hình ở góc trái 9 giây.
- (Đã bỏ 03/12) Không còn tự trình chiếu khi không ai chạm; muốn trình chiếu thì bấm nút “Trình chiếu toàn màn hình”.
- Cách đặt: mở `…/?tv=1` trên trình duyệt của TV / máy nối máy chiếu, bấm toàn màn hình (F11). Cần Wi-Fi ổn định.
- Mục Sắc màu Thành phố trên TV nhúng `man-hinh.html?khung=1` (mã QR, 4 bước có bước in, tường ảnh). Trong khung này chỉ chạy lặp video `vid/huong-dan.mp4` (tắt tiếng); ảnh người dùng gửi hiện ở tường ảnh bên dưới như trang thường. Màn hình trình chiếu toàn màn hình (`man-hinh.html` thường) vẫn xen video sau mỗi 4 ảnh (hằng `MOI_VIDEO`); tường trống thì video chạy liên tục. Chạm vào khung để xem toàn màn hình.

### 3.7 Trang gỡ nhanh `quan-tri.html`
Các mục: **Bị báo** (nhấp nháy đỏ khi có ảnh bị báo, mở trang là vào thẳng) · Đang chờ · Trên tường · Đã gỡ. Nút: Cho lên tường / Gỡ / Giữ lại (đưa số lượt báo về 0). Tự làm mới 20 giây.


**Trang quản trị gộp (03/12):** `quan-tri.html` giờ có 2 khu chuyển bằng nút ở đầu trang: **Duyệt ảnh** (gỡ nhanh như cũ, nút có số ảnh cần xem: bị báo + đang chờ) và **Quầy in ảnh** (nhúng `may-in.html?nhung=1`, ẩn đầu trang riêng của quầy in). Thêm `#in` vào link để mở thẳng khu quầy in; trang nhớ khu đang mở. `may-in.html` vẫn dùng riêng được. Đã sửa lỗi số đếm trên nút bị lặp “(0) (0)”.

### 3.8 In ảnh (làm lại 02/12 tối theo yêu cầu)
- **20g10: bản in trở lại như bản đầu tiên** — nền trắng, ảnh 94 × 117,5 mm giữa tờ 10 × 15 cm, giờ gửi chữ xanh đậm dưới ảnh, góc phải (bỏ kiểu kéo giãn mép khung). Không cần bật in không viền.
- **20g05:** ảnh "Thiên Hương & Phương Vy" vẫn báo "Đã in đủ" vì lúc in bị chậm các lần bấm vẫn bị đếm. `nhanThem` giờ mở lại **đúng 1 lượt** cho ảnh khớp tên, chạy một lần mỗi máy (localStorage `tl_mo_lai_20h05`).
- **05/12 20g: chống treo khi in.** Tải ảnh để in có hạn 20 giây (quá thì báo "Mạng chậm… bấm In lại"), chờ phông tối đa 1,5 giây; trước khi gọi `window.print()` đóng mọi hộp thoại đang mở và dừng video để bản xem trước mở nhanh; nút in luôn trả về trạng thái cũ dù lỗi. Lưu ý: Chrome mở bằng `--kiosk-printing` thì KHÔNG hiện hộp thoại — in thẳng ra máy in mặc định.
- **05/12 19g58: Thiên Hương và Phương Vy được thêm lượt** — 20g01 nâng `THEM_SO = 2` (tối đa 4 lượt cho ảnh "Thiên Hương & Phương Vy"). Cách làm: `THEM_TEN` trong `in-anh.js` — ảnh trên tường có tên chứa "thiên hương" hoặc "phương vy" (không phân biệt hoa thường) được cộng `THEM_SO` lượt; áp dụng cả màn tự in lẫn `may-in.html`. Ai trùng tên cũng được cộng.
- **05/12 19g55: mở thêm 1 lượt → `SO_LUOT = 2`** (mỗi ảnh in tối đa 2 lần, mỗi lần 1 tấm). Điện thoại vẫn chỉ cấp mã cho 1 ảnh/máy. Ảnh đã in 1 lần trước đó còn 1 lượt.
- **05/12 18g55: thử khung 2:3 rồi trả lại khung cũ 1080 × 1350 (4:5) theo yêu cầu.** Bản in 10 × 15 vẫn là ảnh tràn ngang 100 × 125 mm + hai dải trên/dưới lấy màu mép khung.
- **Chốt 05/12 18g40: khổ in 10 × 15 cm (100 × 150 mm, 4 × 6 inch)**. Từ 18g50: ảnh **tràn ngang 100 × 125 mm**, hai dải trên/dưới (12,5 mm) kéo giãn từ mép trên/mép dưới của khung nên không còn màu trắng; giờ gửi chữ trắng ở dải dưới, góc phải. Máy in phải bật **in không viền (Borderless)** trong driver Canon G1010 và Chrome để lề **Không có**, nếu không máy vẫn chừa viền trắng của riêng nó.
- **05/12 18g: giấy sắp hết → mỗi ảnh in 1 tấm** (`SO_LUOT = 1` trong `in-anh.js`). Điện thoại chỉ cấp mã in cho **ảnh đầu tiên** của máy đó (localStorage `tl_ma_in`); ảnh sau hiện "Mỗi người chỉ in 1 ảnh" kèm mã cũ. Trên máy tự in, ảnh đã in không còn nút "cho in thêm" (chỉ `may-in.html` của người trực còn nút này). Ô tự in và hộp mã in có dòng cam "⚠️ Giấy in sắp hết: mỗi người chỉ in 1 ảnh, mỗi ảnh 1 tấm". Muốn mở lại nhiều lượt: sửa `SO_LUOT`, bỏ đoạn kiểm `tl_ma_in` trong `moiQuaQuay`.
- **05/12 chiều: người trải nghiệm TỰ IN ngay trên trang chính.** Máy nối máy in (Canon G1010) ở quầy triển lãm mở **một lần** link `…/?in=1` → máy đó nhớ chế độ tự in (localStorage `tl_may_in`), địa chỉ tự đổi về `#truc-tiep`; tắt bằng `…/?in=0`. Khi bật: chụp/chọn ảnh xong có nút **In ảnh (còn n lượt)**; góc phải dưới có ô cam **"Tự in ảnh tại đây"** để khách tự gõ mã in của ảnh gửi từ điện thoại; mỗi ảnh trên tường có nút In. Chữ trên điện thoại/TV đổi thành "đến máy in ảnh ở quầy triển lãm, nhập mã để tự in". Nên chạy Chrome với `--kiosk-printing` để bấm In là in luôn (không hiện hộp thoại). `may-in.html` vẫn dùng được cho người trực.
- Ô "Tự in ảnh tại đây" có **mã QR** (cùng mã với khung quét ở mục check-in) để khách quét, chụp bằng điện thoại; nút **Ẩn** thu ô lại thành nút "🖨️ Tự in ảnh · Quét mã", bấm để hiện lại; trạng thái nhớ theo máy (`tl_qi_an`).
- Màn cảm ứng không tự hiện bàn phím → ô có **bàn phím nhập mã riêng** (0–9, A–F vì mã in là 4 ký tự cuối của mã ảnh dạng hex, nút ⌫ Xóa); gõ đủ 4 ký tự tự tìm ảnh. Ô nhập đặt `inputmode="none"` nên không bật bàn phím hệ thống, bàn phím rời vẫn gõ được. Ô Tên/Lời nhắn của khung check-in vẫn cần bàn phím cảm ứng của Windows (Cài đặt → Nhập liệu → Bàn phím cảm ứng → Luôn hiện).
- Ô tự in có **video hướng dẫn tham gia** (`vid/huong-dan.mp4`, tắt tiếng, tự lặp) ở đầu ô; chạm vào mở video lớn có tiếng và nút Đóng. Trên màn ≥ 900 px, trang chừa lề phải 330 px để ô không che form check-in (bỏ lề khi ô thu nhỏ).
- **Chốt 05/12 (7g): in ảnh tại QUẦY TRIỂN LÃM** (máy in đặt ở quầy triển lãm, không in ở trạm check-in). Chữ hướng dẫn: nút điện thoại **"Lấy mã in ảnh"** (hiện sau khi gửi ảnh, kèm dòng nhắc cam "mang mã in đến quầy triển lãm"); hộp mã in "Mời bạn đến quầy triển lãm để in ảnh"; TV bước 4 "mang mã đến quầy triển lãm"; `may-in.html` tiêu đề "In ảnh tại quầy triển lãm"; nút ở `quan-tri.html` là "In ảnh (quầy triển lãm)".
- **Từ 03/12: ba link tách riêng.** TV `?tv=1` chỉ trình chiếu. Người dùng chụp và gửi ảnh trên điện thoại, bấm In ảnh để lấy mã. Cộng tác viên in tại `may-in.html` (laptop nối máy in). Các dòng dưới về "máy quầy" nay áp dụng cho `may-in.html`.
- **Chụp tại máy quầy:** chụp/chọn ảnh xong bấm **In ảnh (còn n lượt)** là mở hộp thoại in ngay (in thẳng nếu Chrome chạy với `--kiosk-printing`), không cần gửi lên tường.
- **Chụp bằng điện thoại:** gửi lên tường như thường. Bấm **In ảnh** trên điện thoại chỉ hiện thông báo mời qua quầy kèm **mã in 4 ký tự** (4 ký tự cuối của mã ảnh, viết hoa). Ảnh của chính mình trên tường cũng có nút In ảnh để xem lại mã.
- Tại máy quầy: gõ mã vào ô **"In ảnh chụp bằng điện thoại"** ở góc dưới bên trái (hoặc chạm nút In ảnh trên từng ảnh của tường) → hộp xem ảnh → **In ảnh**. Nhiều ảnh trùng mã thì cho chọn theo hình. Ảnh đang chờ duyệt chưa in được.
- **Phôi in (chốt 03/12):** mỗi lần in **1 ảnh check-in nguyên khung, 94 × 117,5 mm**, đặt giữa **phôi 10 × 15,5 cm** (đặt dọc, 100 × 155 mm). Góc phải dưới, trong lề trắng ngay dưới ảnh, in giờ:phút ngày/tháng/năm khách gửi ảnh (trường `t` của `tuongAnh`; không có thì lấy lúc in). Dựng bằng canvas 300 dpi trong `in-anh.js` (`InAnh.dungPhoi`, hằng `PHOI_W/H`, `ANH_W/H`), in bằng `@page{size:100mm 155mm;margin:0}`.
- Trang quầy in có mục **Khổ giấy in**: "Phôi 10 × 15,5 cm" (mặc định) hoặc "Tờ A4 dọc" (ảnh ở góc trên trái, có vạch cắt — dự phòng khi máy in không nhận khổ nhỏ). Nút **Xem phôi mẫu** và **In thử (không trừ lượt)**. Khổ chọn được nhớ trong `localStorage` `tl_kho`.
- Cài máy in: khai báo khổ tuỳ chỉnh **100 × 155 mm** trong trình điều khiển máy in (Windows: Printing Preferences → Paper Size → Custom/User Defined), đặt phôi dọc vào khay (khay tay / khay sau nếu có), kéo thanh chặn sát mép. Chrome: Khổ giấy đúng khổ đó, Lề: Không, Tỷ lệ: Mặc định/100%, bật Đồ hoạ nền.
- **Mỗi ảnh in tối đa 5 lần** (ảnh nhóm), đếm trên máy quầy (`localStorage` `tl_so_in`). Hết lượt có nút **"Người trực: cho in thêm 1 lần"**. Có hai máy quầy thì mỗi máy đếm riêng.
- Không còn hàng chờ in trên máy chủ. Mã nguồn: `in-anh.js` (`window.InAnh`, hằng `SO_LUOT = 5`).
---

## 4. Máy chủ Apps Script

Chỉ làm máy chủ dữ liệu, **không phục vụ trang HTML nào cho người dùng** (`Live.html`, `Admin.html` trong dự án là đồ cũ, không dùng).

- Code: `Mã.gs`. **Bản sao khớp từng ký tự** (đã đối chiếu mã băm SHA-256 ngày 02/12) nằm ở `apps-script-Code.gs` trong repo.
- Triển khai: Ứng dụng web, thực thi bằng tài khoản trung tâm, quyền truy cập "Bất kỳ ai". **Phiên bản 9** (04/12, thêm `themTim`). ID triển khai `AKfycbwCHfCjOiaS3DdBzN3bG23Cal9cFqfmF2NM49rOyqEpyK9aaP3KYvDzaIMn7nGYAgaMHg` — hằng `LIVE` trong `index.html`, `quan-tri.html`, `man-hinh.html`.
- Thuộc tính tập lệnh (Cài đặt dự án → Thuộc tính tập lệnh): `FOLDER`, `SHEET`, `KEY` (mã quản trị), `GEMINI_KEY`, `GEMINI_MODEL`, `VISION_KEY` (không dùng được vì cần bật thanh toán). **Không chép giá trị key vào tài liệu hay repo.**

### API
`GET …/exec?p=api&fn=<tên>&…` → JSON `{"ok":true,"d":…}` (thêm `&cb=` để nhận JSONP).

| fn | Tham số | Việc |
|---|---|---|
| `tuongAnh` | — | ảnh đã lên tường (mới nhất trước, tối đa 240, nhớ đệm 15 giây) |
| `baoAnh` | `id` | báo ảnh; đủ **2** lượt (`NGUONG_BAO`) thì ảnh tự ẩn về Đang chờ |
| `dsTim` / `thaTim` | `uid` / `uid, anh, bat` | lượt tim |
| `dsLoiNhan` / `guiLoiNhan` | — / `uid, name, text` | sổ lời nhắn (trang không còn dùng) |
| `dsQuanTri` | `k` | toàn bộ ảnh kèm trạng thái, số lượt báo |
| `anhQuanTri` | `k, id` | xem ảnh chưa công khai |
| `datTrangThai` | `k, id, st` | `da_duyet` / `tu_choi` / `cho_duyet`; `da_duyet` đưa số lượt báo về 0 |

`POST …/exec` nhận ảnh: `anh` (dataURL), `ten`, `loi`, `dongY=1`, `src`, `kieu=json` (trả JSON; không có thì trả trang nhỏ báo kết quả bằng postMessage).

### Lọc
1. **Lọc chữ** tên và lời nhắn (từ cấm kể cả viết tắt `dm, vl, clgt, cmm`, link, số điện thoại, email…), chặn ngay.
2. **Lọc ảnh bằng Gemini** (AI Studio, miễn phí, không cần thanh toán; tự chọn model `gemini-flash-lite-latest`): `dat` → lên tường **ngay**, `cho` → Đang chờ, `chan` → không lưu. Đã thử: ảnh thường lên ngay, ảnh căn cước bị chặn.
3. **Người xem báo ảnh.**

---

## 5. Cách làm các việc thường gặp

### 5.1 Sửa trang
Sửa file trong repo → `git commit` → `git push origin main`. Đợi ~1 phút. Kiểm tra JS trước khi đẩy:
```bash
python3 -c "import re;s=open('index.html',encoding='utf-8').read();open('/tmp/c.js','w').write('\n;\n'.join(re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,re.S)))" && node --check /tmp/c.js
```

### 5.2 Thêm ảnh mới từ Drive
1. Mở thư mục Drive bằng Chrome (tài khoản được chia sẻ). Trong tab Drive, `fetch('/drive/u/0/folders/<id>')` rồi đọc `_DRIVE_ivd` để liệt kê file (id, tên, mime, cỡ).
2. Tải ảnh thu nhỏ qua `fetch('/thumbnail?id=<id>&sz=w1800')`, gom thành 1 file zip ngay trong trình duyệt rồi tải về `J:\Download` (thư mục đã nối với Claude). **Phải hỏi người dùng trước khi tải.**
3. `device_stage_files` đưa zip vào máy làm việc → nén `img/f` 1800 px (chất lượng 82) và `img/t` 640 px (78) → thêm vào `photos.json`.
4. Lọc trùng bằng dHash so với `img/f/*` (ngưỡng khoảng cách ≤ 40).
5. Gắn `n` nếu đọc được nơi chụp; thêm khoá mới vào `PLACES` và `MAPLBL` khi cần.
6. Đơn vị mới: thêm dòng vào `GROUPS` (`id` trùng `g`).

### 5.3 Sửa code máy chủ Apps Script
Trình soạn thảo có `window.monaco`. `monaco.editor.getModels()[0]` là `Mã.gs`. Đưa code vào bằng base64 trong biến `window` (**đừng chuyển trang giữa chừng**, biến sẽ mất), `setValue`, Ctrl+S, **so số ký tự** trước và sau.
Rồi **Triển khai → Quản lý các tùy chọn triển khai → bút chì → Phiên bản: Phiên bản mới → Triển khai**. Xác nhận số phiên bản trong hộp thoại. Không triển khai mới thì bản chạy vẫn là code cũ.
Hàm muốn chạy tay trong trình soạn thảo **không được kết thúc bằng `_`**.
Đọc code ra ngoài: công cụ trình duyệt chặn văn bản có `? & = %`, phải thay các ký tự này trước khi in ra, hoặc so khác biệt với `apps-script-Code.gs` rồi đối chiếu mã băm.

---

## 6. Những bẫy đã gặp

- **Chrome đăng nhập nhiều tài khoản Google** chèn `/u/N/` vào mọi yêu cầu có cookie tới `script.google.com` → hỏng. Cách chữa: gọi máy chủ bằng `fetch(…, {credentials:'omit'})`, JSONP chỉ để dự phòng.
- **JavaScript trong trang HTML do Apps Script phục vụ không chạy** → đã chuyển hết giao diện sang GitHub Pages.
- **Cloud Vision bắt bật thanh toán** (403) → chuyển sang Gemini.
- Trình duyệt giữ bản cũ của trang → Ctrl+Shift+R.
- `check_repo_access` có thể báo không được push nhưng `git push` vẫn chạy.
- Tài khoản Chrome trên máy ynq-pc: `/u/0/` = ynhatquang37@gmail.com (cá nhân), `/u/2/` = tài khoản trung tâm. **Mọi thứ của máy chủ dùng tài khoản trung tâm.**
- Không bao giờ nhập thông tin thanh toán hay chấp nhận điều khoản thay người dùng.

---

## 7. Để phiên Claude mới làm tiếp

1. Mở phiên mới, gắn repo `trungtamcongtacxahoithanhnien-tech/trien-lam-ngay-hoi-tinh-nguyen-2026` (cần quyền push) và Project "Y NHẬT QUANG".
2. Bảo Claude đọc `BAN_GIAO.md` trong repo (hoặc tài liệu này trong Project) trước khi làm.
3. Nếu cần sửa máy chủ hoặc Drive: nối Chrome trên máy ynq-pc (Claude in Chrome), đăng nhập sẵn tài khoản trung tâm.
4. Nếu cần lấy ảnh từ máy: mở cuộc trò chuyện trong ứng dụng Claude trên máy tính, thêm thư mục `J:\Download`.

### Âm thanh (thêm 04/12)
- `am-thanh.js` (dùng ở `index.html` và `man-hinh.html`): tiếng bấm tạo bằng Web Audio, không dùng file nhạc nên không vướng bản quyền. Thả tim "ting", chuyển ảnh "vút", chọn phòng/mốc "tách", chụp ảnh check-in tiếng màn trập, đố vui đúng/sai, hoàn thành đố vui có tiếng vỗ tay, gửi ảnh lên tường có tiếng chuông.
- **Nghe kể chuyện:** nút "Nghe giới thiệu" ở biển tên mỗi phòng (Giao diện phòng) và thẻ CLB; bấm vào mốc nào ở Hành trình là tự thuyết minh mốc đó (nút "Nghe lại mốc này" để dừng hoặc nghe lại). Phát file thu sẵn bằng ElevenLabs (giọng "Thảo - Sweet Southern Female", mô hình Eleven v4, tài khoản ElevenLabs của người dùng): `am/phong-<id phòng>.mp3` (16 file) và `am/moc-01.mp3` … `am/moc-11.mp3` theo thứ tự `STEPS`. Lời kể 11 mốc là lời dẫn chuyện ấm áp do Claude viết (không đọc y chữ trên màn hình), lưu trong mảng `KE_MOC` của `index.html`; Phòng ảnh và thẻ CLB có lời kể riêng cho giọng máy (`KE_PHONG`, `KE_CLB` trong `index.html`, sửa thoải mái không cần tạo file); máy không có giọng tiếng Việt thì phát file ElevenLabs `am/phong-*.mp3` (đọc theo mô tả). Lời đọc viết đầy đủ chữ (Thành phố Hồ Chí Minh, Công tác xã hội, ngày 3 đến 4 tháng 1…). Thiếu file hoặc lỗi thì đọc bằng giọng máy nếu máy có giọng tiếng Việt. **Thêm phòng hoặc sửa mô tả/mốc thì phải tạo lại file mp3 tương ứng.**
- Nút loa trên thanh menu bật/tắt toàn bộ âm thanh (nhớ theo máy).
- **Màn TV:** (vẫn dùng giọng máy vì tên, lời nhắn thay đổi liên tục; nên chạy bằng Microsoft Edge để có giọng "HoaiMy") khi có ảnh mới lên tường thì rung chuông và đọc "Sắc màu mới vừa lên tường. [Tên] gửi lời nhắn: …". Trình duyệt chỉ cho phát tiếng sau một lần bấm, nên màn TV hiện dòng cam "Bấm vào màn hình một lần để bật âm thanh". Khi đã bật âm thanh, màn TV không tự tải lại sau 30 phút nữa (tải lại sẽ khoá tiếng); muốn cập nhật bản mới thì F5 rồi bấm lại một lần.

### Ảnh "Cùng chủ đề" ở Hành trình (thêm 04/12)
Mỗi mốc ngoài ảnh đúng sự kiện (`m`) còn có tối đa 8 ảnh cùng chủ đề, không gắn nhãn (người dùng yêu cầu bỏ nhãn): lấy theo `x` (khớp chú thích) và `xf` (chọn tay theo mã ảnh) trong `STEPS`. Chỉ lấy ảnh không ghi ngày/nơi (`d` trống) và chú thích không nhắc năm 2024, 2025 hay nơi khác (`KHAC_NOI`), để không gây hiểu nhầm là ảnh của đúng sự kiện. Ảnh cùng chủ đề không được ghim lên bản đồ. Mốc tháng 3 dùng ảnh vớt rác, phao chắn rác của CLB Sài Gòn Xanh.
