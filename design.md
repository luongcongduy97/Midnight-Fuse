# MIDNIGHT FUSE — design

Game cho itch.io **Weekly AI Game Jam #7**, chủ đề **Fireworks**.
Hạn nộp: **00:00 ngày 31/12/2026 giờ Việt Nam** = 17:00 UTC ngày 30/12/2026 (tức là hết ngày 30/12).

Repo có ba file: `design.md` (file này), `index.html` (toàn bộ game, chạy không cần mạng) và `story.md` (kịch bản cốt truyện mới, đề xuất, chưa có trong game).
Mọi chữ trong game và trên trang itch là tiếng Anh. Phần giải thích ở đây là tiếng Việt.

**Một câu:** kéo dây cháy chậm trên mái nhà để mọi quả pháo nổ đúng nốt nhạc của nó, rồi quẹt đúng một que diêm.

---

## 1. Story

**Bối cảnh.** Đêm giao thừa ở một thị trấn đèn lồng ven sông, trời vừa tạnh mưa. Các mái bằng lát gạch đất nung còn ướt.

**Nhân vật.** Old Khoi, thợ pháo già, đã bắn pháo giao thừa 51 năm. Năm nay tay ông run, không đặt dây được nữa. Bạn làm đôi tay cho ông.

**Ý chính.** Buổi bắn của ông là một bài hát. Mỗi mái nhà giữ một câu nhạc. Nửa đêm, cả tám mái hát cùng nhau. Ông luôn ở trên mái nên chưa bao giờ được đứng dưới phố xem pháo của chính mình. Tối nay ông xuống quảng trường.

Lời kể rất ngắn: 3 câu mở đầu, mỗi màn một mẩu giấy 1–2 câu (kiêm hướng dẫn), 1 đoạn kết.

| Chỗ | Lời (tiếng Anh, dùng nguyên trong game) |
|---|---|
| Mở đầu 1 | For fifty-one years, Old Khoi has fired the New Year's show over this town. |
| Mở đầu 2 | Tonight his hands shake too much to lay a fuse. He asked you to be his hands. |
| Mở đầu 3 | Every roof holds one line of his song. Lay the fuse, strike one match, and let the shells sing it. |
| 1 | Fire walks one tile every half beat. Drag from the matchbox to the red shell, then on to the blue one. |
| 2 | Too early is as bad as too late. If a shell has to wait, send the fire for a walk. |
| 3 | The baker's roof. Mind her chimneys, and never let a fuse cross itself. |
| 4 | It rained at supper. Fuse will cross a wet tile, but standing water drowns it. |
| 5 | Two shells on one beat need two fires. Drag out from the middle of a fuse to tie a knot. |
| 6 | My wife laid these planks our first winter here. The fire has only two ways across. |
| 7 | My own roof. I never found the end of this line. Maybe it was waiting for steadier hands. |
| 8 | Every roof is loaded. I am going down to the square. In fifty-one years I have never seen it from there. |
| Kết | Khoi stood in the square with everyone else. He did not look down once. / Happy New Year. |

Câu nhạc màn 7 cố ý dừng ở hợp âm chưa giải quyết. Màn 8 giải quyết nó.

---

## 2. Gameplay

### Luật
- Sân chơi là lưới gạch. **1 ô gạch = nửa phách.** Lửa đi đều, không nhanh không chậm.
- Kéo dây từ hộp diêm (matchbox) qua các ô kề cạnh. Dây không đi chéo, không cắt nhau, không đè lên vật cản, vũng nước hay khe giữa hai mái.
- Lửa tới quả pháo cách hộp diêm *n* ô thì quả đó nổ ở **phách n/2**. Dây vòng càng dài, nổ càng muộn.
- Dây chạy xuyên qua quả pháo để đi tiếp.
- Mỗi màu pháo là một nốt. Hai quả cùng màu đổi chỗ cho nhau được. Vì vậy người chơi phải tự tìm quả nào nổ trước.
- **Qua màn** khi mọi quả nổ đúng phách của nốt cùng màu.
- **Dây có hạn** (đếm theo ô). Từ màn 5 có **nút thắt (knot)**: mỗi nút cho một chỗ chia nhánh. Hai quả nổ cùng lúc thì bắt buộc phải chia nhánh.
- Mỗi lần thử chỉ quẹt **một que diêm**.

### Vì sao tính theo ô
Người chơi đếm được, không phải canh tay. Kết quả không phụ thuộc máy nhanh hay chậm. Ngón tay to vẫn chơi được. Pháo có nổ sai thì vẫn rơi vào nửa phách, nên nghe thành nốt lạc chứ không thành tiếng ồn.

### Phản hồi nhịp: vừa hình vừa tiếng
- **Cue sheet** ở cạnh dưới là tờ giấy ghi câu nhạc. Hàng trên là nốt cần có. Hàng dưới là nốt mà dây hiện tại sẽ tạo ra, đổi ngay khi kéo.
- Số phách viết phấn trên gạch, dọc theo dây. Số này khớp với số trên cue sheet.
- Mỗi ô dây kéo ra kêu một nốt gảy. Chạm quả pháo đúng phách thì chuông kêu và quả pháo sáng viền. Sai phách thì tiếng đục.
- Mỗi màu có hình riêng: ● ✕ ▲ ◆ ■, không cần phân biệt màu.
- Khi nghe thử: vạch chạy trên cue sheet, quả pháo nháy vòng tròn đúng lúc, đếm 4 phách trước khi vào.

### Nút

| Nút | Chuột / chạm | Phím |
|---|---|---|
| Kéo dây | Kéo từ hộp diêm, từ đầu dây, hoặc từ giữa dây | |
| Cắt dây | Chạm một ô dây: cắt phần phía sau ô đó | |
| Listen: nghe thử câu nhạc | nút | L |
| Strike: quẹt diêm | vuốt ngang hộp diêm hoặc bấm | Space |
| Retry: thử lại ngay, giữ nguyên dây | nút (thay chỗ nút Strike khi đang bắn) | R |
| Undo | nút | Z |
| Clear | nút | C |
| Hint: vẽ phấn đường tới quả kế tiếp | nút | H |
| Skip roof: bỏ qua màn | nút | N |
| Settings | nút | Esc |

Kéo ra từ giữa dây: còn nút thắt thì chia nhánh. Hết nút (hoặc màn không có nút) thì đoạn sau bị thay bằng đoạn mới, và Undo lấy lại được.

### Trình tự một lần bắn
Phách −4 tới −1 đếm nhịp, diêm bén. Phách −2 lửa rời hộp diêm. Quả pháo cần 2 phách để bay lên, nên tới quả ở ô *n* lúc phách n/2 − 2 thì nổ đúng phách n/2. Tiếng "thụp" lúc phóng cũng rơi đúng nhịp và làm tiếng trống.

### 8 màn (khoảng 10 phút)

`S` hộp diêm · `R V G B E` pháo · `c p` vật cản (ống khói, chậu cây) · `w` vũng nước · `_` khe giữa hai mái · `=` ván

| # | Tên | Giờ | Dạy gì | Nốt (phách) | Dây | Nút | Ước lượng |
|---|---|---|---|---|---|---|---|
| 1 | First Light | 8:40 | kéo, quẹt | R2 B4 | 8 | 0 | 0:40 |
| 2 | The Long Way | 9:10 | đi vòng để nổ muộn | R2 G4 B7 | 14 | 0 | 0:50 |
| 3 | Chimney Row | 9:40 | vật cản, không cắt nhau, hai quả cùng màu | B2 G3 R5 B8 | 16 | 0 | 1:00 |
| 4 | Standing Water | 10:10 | vũng nước, chọn thứ tự | G1½ B3 R4 E6 R8 | 16 | 0 | 1:10 |
| 5 | One Knot | 10:40 | chia nhánh, hai quả một phách | R2 GB5 E7 | 18 | 1 | 1:10 |
| 6 | Two Roofs | 11:10 | khe hẹp, hai nút | B2 RG4 E6 RB8 | 31 | 2 | 1:30 |
| 7 | Khoi's Roof | 11:40 | tổng hợp | V2 G3 BR5 E6 VB8 | 36 | 2 | 1:40 |
| 8 | Midnight | 11:59 | cả buổi bắn | R2 GB4 VE6 RB8 G10 | 38 | 3 | 2:00 + màn kết 0:45 |

Bản đồ các màn nằm trong `LEVELS` ở `index.html`. Mỗi màn đều được chọn bằng bộ tìm lời giải vét cạn, rồi được chơi thật bằng trình duyệt tự động. Lời giải dùng cho nút Hint cũng lấy từ đó.

Màn 1–4 không chia nhánh nên số dây cho vừa đúng độ dài cần. Từ màn 5, dây dư 1–4 ô: phải đi chung đường rồi mới tách.

**Màn 8.** Bắn đúng cả câu nhạc thì quả cuối nổ vào lúc 0 giờ. Sau đó cả tám mái bắn lại bảy câu nhạc nối nhau thành một bài khoảng 37 giây, rồi tới lời kết. Bấm hai lần để rời màn kết sớm. Xem lại được từ Settings.

---

## 3. Music

Tất cả âm thanh được tổng hợp bằng Web Audio, không có file nào.

- 100 nhịp/phút, Rê trưởng ngũ cung (D E F♯ A B): câu nào ghép với câu nào cũng thuận.
- **Tiếng nổ là giai điệu.** Mỗi quả có ba lớp: tiếng ùm trầm, tiếng nhiễu tỏa ra, và một tiếng chuông đúng cao độ của màu.

| Màu | Hình | Nốt | Kiểu nổ |
|---|---|---|---|
| R đỏ | ● | D | Peony: quả cầu đều |
| V tím | ✕ | E | Crossette: mỗi tia tách làm bốn |
| G vàng | ▲ | F♯ | Willow: liễu rủ dài |
| B lam | ◆ | A | Ring: vòng nhẫn |
| E lục | ■ | B | Palm: tàu cọ |

- Nền: bass, đàn gảy kiểu đàn tranh (Karplus–Strong), pad mềm, phách gỗ. Tiếng phóng làm trống trầm.
- Vang: đáp ứng xung tổng hợp, có tiếng dội từ dãy nhà.
- Lúc xếp dây: gió, tiếng phố xa, vài tiếng pháo lẻ, đàn gảy thưa theo hợp âm của màn.
- Hình bám theo đồng hồ âm thanh, có bù độ trễ loa.

| Màn | Hợp âm |
|---|---|
| 1 | D · G |
| 2 | Bm · D |
| 3 | D · G · D |
| 4 | Bm · G · D |
| 5 | G · Bm |
| 6 | G · Bm · D |
| 7 | Em · D · A(sus): chưa giải quyết |
| 8 | D · Bm · G · D: giải quyết |

---

## 4. Graphic

### Công nghệ
Lấy cách làm từ game hồ cá (file mẫu), không lấy nội dung hay cơ chế:

| Học từ file mẫu | Dùng ở đây |
|---|---|
| three.js r188, WebGPURenderer, shader viết bằng TSL | Giống vậy, thêm đường lui WebGL2 để máy cũ và điện thoại vẫn chơi được |
| Hạt là quad quay về camera, vị trí tính trong shader, CPU không đụng tới mỗi khung hình | Tia pháo tính bằng công thức kín theo thời gian trong vertex shader. CPU chỉ ghi lúc quả pháo nổ |
| Mặt nước phản chiếu, sóng giải tích | Mái ướt phản chiếu thật bằng planar reflector, gợn theo gạch, vũng nước soi như gương |
| Biên dịch shader trước, không khựng lần đầu | Màn nạp dựng và biên dịch hết trước khi vào |
| Bốn mức đồ họa, độ phân giải tự hạ khi chậm | Giống vậy |
| Âm thanh tổng hợp, limiter ở đầu ra, tự dọn node | Giống vậy |
| Một file HTML, lưu cài đặt, tôn trọng prefers-reduced-motion | Giống vậy, và three.js cùng font được nhúng thẳng nên chạy không cần mạng |

### Hình
- **Lúc xếp dây**: nhìn chếch từ trên xuống mái, quanh mái là phố đèn lồng (làm tối bớt để dễ nhìn dây).
- **Lúc bắn**: camera ngả ra sau. Trời ở nửa trên, dãy phố và tháp đồng hồ ở giữa, mái vẫn ở phía dưới để thấy lửa chạy và pháo soi xuống gạch ướt.
- Camera tự tính khoảng cách theo cửa sổ, nên vừa cả màn ngang lẫn điện thoại dọc.
- **Pháo hoa**: hạt HDR cộng sáng, có vệt cong, lõi trắng nguội dần sang màu rồi sang than hồng, bloom, tone mapping.
- **Khói**: đám khói mềm trôi theo gió và được chính quả pháo gần đó chiếu sáng.
- **Mái**: gạch đất nung ướt, mạch vữa, phản chiếu, vũng nước. Mỗi quả nổ là một nguồn sáng thật hắt lên mái và dãy nhà.
- **Phố**: nhà mái dốc, cửa sổ sáng, dây đèn lồng, tháp đồng hồ chỉ đúng giờ của từng màn.
- **Dây**: thừng bện có vạch đỏ ở mỗi phách. Lửa chạy qua để lại than hồng rồi tro.

### Giao diện
Giống đồ in của xưởng pháo: giấy bản ngà, mực chàm, đỏ son. Chữ tiêu đề là Phudu (phỏng chữ kẻ biển hiệu Việt Nam), chữ của ông Khoi là Patrick Hand, chữ nhỏ là Be Vietnam Pro.

### An toàn ánh sáng
- Màn đầu tiên là cảnh báo ánh sáng chớp, kèm công tắc **Reduce flashes**. Máy bật prefers-reduced-motion thì công tắc bật sẵn.
- Khi bật: ánh sáng hắt lên trời và mái chỉ còn khoảng 1/6 và lên từ từ, tia pháo sáng dần thay vì lóe, không có hạt nhấp nháy, bloom thấp, camera không lắc, màn kết thưa hơn. Luật và nhịp không đổi.
- Đã đo trên hình thật, chia màn hình thành 16 × 9 ô. Ở màn 6, khi bật thì bước nhảy độ sáng lớn nhất giữa hai hình giảm từ 0.085 xuống 0.002. Trong trọn 38 giây màn kết ở chế độ này, không ô nào chớp quá 2 lần/giây. Đây là phép đo tự làm, không phải chứng nhận y tế.
- Đổi được bất cứ lúc nào trong Settings.

---

## 5. Trang itch

**Title:** Midnight Fuse
**Short description:** Lay the fuse, strike one match, and make every firework burst on the beat.
**Kind of project:** HTML · **Genre:** Puzzle · **Tags:** `fireworks`, `rhythm`, `puzzle`, `new-year`, `3d`, `short`, `mouse-only`, `touch-friendly`, `ai-assisted`
**Embed:** 1280 × 720, bật *Fullscreen button* và *Mobile friendly* (landscape).
**AI disclosure trên itch:** Yes — code, graphics, sound, text.

### Description (dán nguyên phần dưới)

> **⚠ Photosensitivity warning: this game shows fireworks with bright, flashing light. A "Reduce flashes" option is offered on the first screen and in Settings.**
>
> For fifty-one years, Old Khoi has fired the New Year's show over a small lantern town. Tonight his hands shake too much to lay a fuse, so he asked you.
>
> **Midnight Fuse** is a short puzzle game about timing. Every roof has a few shells on it and one line of a song. Drag slow-burning fuse from shell to shell across the wet tiles, then strike your only match. Fire moves at one steady pace, so a longer fuse means a later burst. When every shell bursts on its own beat, the fireworks play the tune.
>
> - 8 roofs, about 10 minutes
> - Fuse is limited. Later roofs let you tie knots and split the fire
> - The bursts are the melody: every colour is a note, and every colour has its own shape
> - Listen to the tune first, retry instantly, ask for a hint, or skip any roof
> - Ends with the whole midnight show
>
> Plays in the browser with mouse or touch. The Windows download is the same game: unzip it and open `index.html`. No internet needed.

### Controls

> - **Drag** from the matchbox, or from the end of a fuse, to lay fuse
> - **Drag out from the middle** of a fuse to tie a knot (from roof 5)
> - **Tap a fuse** to cut it there
> - **Swipe or click the matchbox button** to strike the match
> - Keys: **Space** strike · **L** listen · **R** retry · **Z** undo · **C** clear · **H** hint · **N** skip roof · **Esc** settings

### Credits

> - Game made for Weekly AI Game Jam #7, theme: Fireworks
> - Music, sound and graphics are generated by the game's own code. No sample or image files
> - Built with three.js (MIT License)
> - Fonts: Phudu, Be Vietnam Pro, Patrick Hand (SIL Open Font License)
>
> **AI Tools Used: Claude Code**

### Đóng gói
1. **Bản web:** nén `index.html` thành zip, tải lên, chọn *This file will be played in the browser*.
2. **Bản Windows:** nén `index.html` thành `midnight-fuse-windows.zip`, tải lên, đánh dấu Windows. Người chơi giải nén rồi mở `index.html` bằng Chrome, Edge hoặc Firefox.
