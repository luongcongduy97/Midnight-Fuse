# MIDNIGHT FUSE — design

Game cho itch.io **Weekly AI Game Jam #7**, chủ đề **Fireworks**.
Hạn nộp: **00:00 ngày 31/12/2026 giờ Việt Nam** = 17:00 UTC ngày 30/12/2026 (tức là hết ngày 30/12).

Game chỉ có hai file: `design.md` (file này) và `index.html` (toàn bộ game, chạy không cần mạng). Thư mục `showcase/trailer/` là bộ dựng video trailer, không thuộc game.
Mọi chữ trong game và trên trang itch là tiếng Anh. Phần giải thích ở đây là tiếng Việt.

**Một câu:** kéo dây cháy chậm trên mái nhà để mọi quả pháo nổ đúng nốt nhạc của nó, rồi quẹt đúng một que diêm.

---

## 1. Story

**Phần này tiết lộ cái kết. Đừng dán lên itch.** Lời tiếng Anh dưới đây dùng nguyên văn trong game.

**Bối cảnh.** Đêm giao thừa ở một thị trấn đèn lồng ven sông, trời vừa tạnh mưa. Old Khoi, thợ pháo già, nhờ bạn đặt dây hộ vì tay ông run. Mỗi mái nhà giữ một câu của một bài hát. Nửa đêm, cả tám mái hát cùng nhau.

### Sự thật phía sau

Người chơi không bao giờ được đọc đoạn này.

- "Bạn" là **vợ của ông Khoi**. Bà không còn nhận ra ông, và không biết mình là ai trên những mái nhà này.
- Tay ông Khoi **không hề run**. Người run là bà. Ông mượn cái run của bà làm cớ, để bà không phải nghe rằng chính bà mới là người cần giúp.
- Suốt năm mươi mốt năm, bà đặt dây, ông quẹt diêm. Đầu bà đã quên, nhưng tay bà vẫn nhớ. Người chơi giỏi dần lên qua từng mái chính là đôi tay ấy nhớ lại.
- Bài hát là của bà. Bà hay ngân khi làm việc, ông chép lại bằng màu pháo. Bà luôn dừng ở câu bảy và hẹn: khi nào già sẽ nói cho ông biết đoạn kết. Rồi bà quên mất.
- Bốn giao thừa nay (năm 48, 49, 50, 51), ông đưa bà **cùng một tờ giấy** nhờ giúp, như nhờ một người lạ. Ông chỉ gạch số năm cũ, viết số mới. Mỗi năm bà ngân thêm được một mẩu của câu cuối, ông lại chép thêm một mẩu.
- Cả phố đều biết và cùng giữ kín.

### Ba luật khi viết

1. Trong cả game, ông Khoi chỉ nói dối **một câu**: "my hands shake". Mọi câu khác đều đúng từng chữ, chỉ là người chơi hiểu sai.
2. Không dùng các chữ *forget, remember, memory, sick, dead, love*. Không gọi tên cảm xúc. Chỉ tả vật, tay, ánh sáng, tiếng động.
3. Mỗi mái: **một câu, một vật, một thẻ giấy**. Riêng mái 7 được nhiều hơn vì là nhà của họ.

### Người chơi bị dẫn đi đâu

| Đoạn | Người chơi tin rằng | Thật ra |
|---|---|---|
| Mái 1–3 | Một ông thợ pháo già tốt bụng nhờ người phụ việc | Người chồng dắt vợ đi lại đời mình, từng mái một |
| Mái 4–6 | Vợ ông đã mất, buổi bắn này để tưởng nhớ bà | Bà đang ở ngay đây, tay đang cầm dây |
| Mái 7 | Bà mất trước khi kịp nói đoạn kết | Bà quên mất đoạn kết |
| Mái 8 | Ông tin tưởng giao nốt cuối cho mình | Chỉ mình bà biết nốt ấy |

### Năm sợi manh mối

| Manh mối | Gieo ở | Lần đầu hiểu là | Trả ở |
|---|---|---|---|
| **Số năm bị gạch** | Tờ giấy đầu tiên; số nhỏ trên tờ nhạc mái 8 | Ông già lẫn, đếm nhầm năm | Hình cuối của game: 51 bị gạch, viết 52 |
| **Thẻ giấy buộc vào đồ vật** | Mái 1, 3, 7 | Nhãn hướng dẫn của game | Thẻ trên áo ông Khoi |
| **Hai nét chữ** | Run: mái 2, 5, 7. Ngay ngắn: mọi chữ còn lại | Nét run là của ông Khoi | Mái 8: người chơi đặt nốt cuối, nét chì hiện ra **run** |
| **Tay ông không run** | Chữ thẳng, phấn thẳng, tám mái pháo đã nạp xong | Không để ý, hoặc thấy hơi lạ | Ngọn đèn lồng ông cầm đứng yên |
| **Tiếng ngân** | Mái 4 tới 7, chỉ khi đang kéo dây; buông tay là tắt | Nhà ai hát, hoặc hồn người vợ | Hai giọng cùng ngân ở cảnh kết |

Nút trong game (Undo, Hint, Listen) vốn cũng là thẻ giấy đục lỗ, nên thẻ của ông Khoi lẫn vào giao diện ngay từ mái 1.

### Mở đầu: tờ giấy của ông Khoi

> 1. For ~~forty-eight~~ ~~forty-nine~~ ~~fifty~~ fifty-one years I have fired the New Year's show over this town.
> 2. Tonight my hands shake too much to lay a fuse. Would you be my hands?
> 3. Every roof holds one line of a song. Lay the fuse, strike one match, and let the shells sing it. I will be one roof ahead. *Khoi*

Ông viết *a song*, không viết *my song*. Bài hát không phải của ông.

### Tám mái

Vật luôn đứng trên một ô vốn đã bị chặn, nên không ảnh hưởng lời giải.

**1 · First Light · 8:40**
- Giấy: Fire walks one tile every half beat. Drag from the matchbox to the red shell, then on to the blue one.
- Vật: cửa cầu thang. Thẻ, nét ngay ngắn: `MATCHES` `RED` `BLUE` `STAIRS`
- Qua màn: Down in the lane a boy shouts, "They have started!"
- Thật ra: nhãn dán cho người hay quên tên đồ vật; `STAIRS` chẳng dạy chơi gì cả. Đứa trẻ nói *they*: cả phố biết có hai người.

**2 · The Long Way · 9:10**
- Giấy: Too early is as bad as too late. If a shell has to wait, send the fire for a walk.
- Vật: áo khoác vắt trên ghế. Thẻ, nét run: `MY COAT`
- Qua màn: It is cold up here. You try the coat on. It fits.
- Thật ra: áo của bà, thẻ do bà tự viết khi bắt đầu lẫn. Mẩu giấy là cách ông đối xử với bà: chưa đến lúc thì đi đường vòng.

**3 · Chimney Row · 9:40**
- Giấy: The baker's roof. Mind her chimneys, and never let a fuse cross itself.
- Vật: đĩa hai chiếc bánh còn bốc hơi. Thẻ, nét ngay ngắn: `EAT WHILE HOT`
- Qua màn: The baker waves from her window with both arms. You wave back, to be polite.
- Thật ra: bà bán bánh vẫy một người bạn cũ. Người ấy vẫy lại cho phải phép.

**4 · Standing Water · 10:10**
- Giấy: It rained at supper. Fuse will cross a wet tile, but standing water drowns it.
- Vật: chiếc ô mở cạnh hộp diêm. Không có thẻ. Tiếng ngân bắt đầu.
- Qua màn: The umbrella by the matches is still dripping. Whoever left it has only just gone.
- Thật ra: ông chưa bao giờ rời bà quá một mái nhà. Ướt thì còn đi qua được, đứng lại trong nước mới tắt.

**5 · One Knot · 10:40**
- Giấy: Two shells on one beat need two fires. Drag out from the middle of a fuse to tie a knot.
- Vật: nút chỉ đỏ đóng trên ống khói. Thẻ, nét run: `over, under, pull`
- Qua màn: Your fingers had the knot tied before you finished reading the tag.
- Thật ra: *tie the knot* là cưới nhau. Thẻ là bà tự nhắc mình cách thắt, nhưng tay bà không cần đọc.

**6 · Two Roofs · 11:10**
- Giấy: My wife laid these planks our first winter here. The fire has only two ways across.
- Vật: chính tấm ván, mòn thành hai lối song song, một hẹp một rộng.
- Qua màn: Two people have worn these planks hollow. Your feet find the hollows in the dark.
- Thật ra: ông đang kể với bà về chính bà.

**7 · Khoi's Roof · 11:40**
- Giấy: My own roof. I never found the end of this line. She said she would tell me when we were old.
- Vật: bàn thấp, **hai chén trà đều bốc hơi**, tờ giấy trắng. Thẻ, nét ngay ngắn: `HOME` trên cửa cầu thang. Nét run: `The end goes`, rồi bỏ trắng.
- Qua màn: It still wants an ending. Below, people are putting on their coats. The show has always stopped here.
- Thật ra: bà đã cố viết lại đoạn kết cho ông trước khi quên hẳn, chỉ kịp ba chữ. Chén thứ hai đang nóng vì có người sắp uống.
- Câu nhạc mái này cố ý dừng ở hợp âm chưa giải quyết.

**8 · Midnight · 11:59**
- Giấy: Every roof is loaded. I am going down to the square. In fifty-one years I have never seen it from there.
- Khi mọi quả khác đã đúng, giấy đổi thành: One gold shell is not on my sheet. I never learned where it goes.
- Tờ nhạc: dải giấy phía trên ghi `48` `49` `50` `50`, là năm ông chép được từng mẩu. Cuối hàng là một tam giác nét đứt, trống, ghi `51`. Nút Listen dừng trước nốt cuối.
- **Lật lần một, bằng luật chơi.** Suốt bảy mái, sai nửa phách là hỏng. Riêng quả vàng cuối này đặt ở phách nào sau phách 8 **cũng đúng**. Dây vừa chạm quả pháo, tiếng ngân cất lên đúng một nốt và tam giác trống được tô bằng bút chì, **nét run**.

### Màn bắn lúc nửa đêm

Đèn lồng cầm tay tụ dần ở quảng trường dưới tháp đồng hồ, mỗi mái một đông hơn. Từ mái 8, trong đó có **một ngọn không đung đưa**.

1. Bảy câu nhạc nối nhau.
2. **Im sáu phách.** Đám đèn bắt đầu tản ra về, vì mọi năm đến đây là hết.
3. Câu tám cất lên. Các ngọn đèn quay lại.
4. Quả vàng cuối nổ đúng phách mà người chơi đã chọn.

### Kết

**Quảng trường.** Các ngọn đèn tản đi. Ngọn đứng yên xuống bậc thềm, đi về phía mái nhà.

> Down in the square every face is turned to the sky. One is turned to you.

**Mái nhà ông Khoi, 12:20.** Bốn tiếng chân trên cầu thang. Ông ra khỏi cửa `HOME`, đi qua mái mỗi phách một ô rồi dừng bên bàn có hai chén trà.

> "Good evening. That was a fine show. Was it you up here?"

Chỉ có một nút: **I think so**

> He lifts his lantern to see your face. The flame stands perfectly still.

Rồi tới thẻ ghim trên áo ông, **nét run**. Đây là **lật lần hai**:

> `KHOI. My husband.`

Ba giây lặng. Giọng ông ngân câu bảy và dừng ở chỗ vẫn dừng. Sau đúng số phách người chơi đã bắt cả phố chờ, giọng kia ngân nốt cuối.

**Tờ giấy.** Màn hình đen. Tờ giấy đầu game hiện lại. Tiếng ngòi bút gạch *fifty-one*, rồi viết từng chữ *fifty-two*. Đây là **lật lần ba**: tờ giấy đã được đưa ra bốn lần, và sang năm sẽ lại được đưa ra.

> **Happy New Year**

**Chơi lại là giao thừa năm sau.** Start lần nữa thì tờ giấy ghi *fifty-two*. Trên tờ nhạc mái 8, nốt chì của lần trước vẫn còn mờ ở đó.

### Người chơi bỏ qua nhiều thì sao

- Bỏ qua mọi mái vẫn gặp đủ: tờ giấy có số gạch, thẻ mái 1, giấy mái 6 và 7, thẻ trên áo, *fifty-two*. Bỏ qua mái 8 thì nốt cuối lấy phách 10.
- Bấm Skip roof: "Someone has already laid that one."
- Bấm Hint tới hết: "That is the whole route. Not one line wavers."

---

## 2. Gameplay

### Luật
- Sân chơi là lưới gạch. **1 ô gạch = nửa phách.** Lửa đi đều, không nhanh không chậm.
- Kéo dây từ hộp diêm (matchbox) qua các ô kề cạnh. Dây không đi chéo, không cắt nhau, không đè lên vật cản, vũng nước hay khe giữa hai mái.
- Lửa tới quả pháo cách hộp diêm *n* ô thì quả đó nổ ở **phách n/2**. Dây vòng càng dài, nổ càng muộn.
- Dây chạy xuyên qua quả pháo để đi tiếp.
- Mỗi màu pháo là một nốt. Hai quả cùng màu đổi chỗ cho nhau được. Vì vậy người chơi phải tự tìm quả nào nổ trước.
- **Qua màn** khi mọi quả nổ đúng phách của nốt cùng màu.
- **Ngoại lệ duy nhất:** quả vàng cuối của màn 8 đúng ở mọi phách sau phách 8. Bài hát kết thúc ở chỗ người chơi đặt nó, và màn bắn nửa đêm dùng đúng phách đó.
- **Dây có hạn** (đếm theo ô). Từ màn 5 có **nút thắt (knot)**: mỗi nút cho một chỗ chia nhánh. Hai quả nổ cùng lúc thì bắt buộc phải chia nhánh.
- Mỗi lần thử chỉ quẹt **một que diêm**.

### Vì sao tính theo ô
Người chơi đếm được, không phải canh tay. Kết quả không phụ thuộc máy nhanh hay chậm. Ngón tay to vẫn chơi được. Pháo có nổ sai thì vẫn rơi vào nửa phách, nên nghe thành nốt lạc chứ không thành tiếng ồn.

### Phản hồi nhịp: vừa hình vừa tiếng
- **Cue sheet** ở cạnh dưới là tờ giấy ghi câu nhạc. Hàng trên là nốt cần có. Hàng dưới là nốt mà dây hiện tại sẽ tạo ra, đổi ngay khi kéo.
- Số phách viết phấn trên gạch, dọc theo dây. Số này khớp với số trên cue sheet.
- Mỗi ô dây kéo ra kêu một nốt tre. Chạm quả pháo đúng phách thì nó hát nốt của màu mình và sáng viền. Sai phách thì tiếng đục.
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

Đồ vật của cốt truyện, cũng là vật cản: `h` cửa cầu thang · `j` ghế có áo · `k` đĩa bánh · `u` ô · `n` ống khói có nút chỉ đỏ · `t` bàn hai chén trà

| # | Tên | Giờ | Dạy gì | Nốt (phách) | Dây | Nút | Ước lượng |
|---|---|---|---|---|---|---|---|
| 1 | First Light | 8:40 | kéo, quẹt | R2 B4 | 8 | 0 | 0:40 |
| 2 | The Long Way | 9:10 | đi vòng để nổ muộn | R2 G4 B7 | 14 | 0 | 0:50 |
| 3 | Chimney Row | 9:40 | vật cản, không cắt nhau, hai quả cùng màu | B2 G3 R5 B8 | 16 | 0 | 1:00 |
| 4 | Standing Water | 10:10 | vũng nước, chọn thứ tự | G1½ B3 R4 E6 R8 | 16 | 0 | 1:10 |
| 5 | One Knot | 10:40 | chia nhánh, hai quả một phách | R2 GB5 E7 | 18 | 1 | 1:10 |
| 6 | Two Roofs | 11:10 | khe hẹp, hai nút | B2 RG4 E6 RB8 | 31 | 2 | 1:30 |
| 7 | Khoi's Roof | 11:40 | tổng hợp | V2 G3 BR5 E6 VB8 | 36 | 2 | 1:40 |
| 8 | Midnight | 11:59 | cả buổi bắn, nốt cuối tự do | R2 GB4 VE6 RB8 G(9, 10 hoặc 11) | 42 | 3 | 2:00 + màn kết khoảng 1:40 |

Bản đồ các màn nằm trong `LEVELS` ở `index.html`. Mỗi màn đều được chọn bằng bộ tìm lời giải vét cạn, rồi được chơi thật bằng trình duyệt tự động. Lời giải dùng cho nút Hint cũng lấy từ đó.

Màn 1–4 không chia nhánh nên số dây cho vừa đúng độ dài cần. Từ màn 5, dây dư 1–4 ô: phải đi chung đường rồi mới tách. Màn 8 dư 8 ô: với 38 ô dây như trước, nốt cuối chỉ đặt được ở phách 10; với 42 ô, phách 9, 10 và 11 đều có lời giải.

**Màn 8.** Bắn đúng cả câu nhạc thì quả cuối nổ vào lúc 0 giờ. Sau đó cả tám mái bắn lại tám câu nhạc nối nhau thành một bài khoảng 50 giây, rồi tới ba cảnh kết (xem phần 1). Bấm hai lần để rời màn bắn sớm; trong cảnh kết, bấm một lần để sang cảnh sau. Xem lại được từ Settings.

---

## 3. Music

Không có file âm thanh nào. Mọi tiếng đều do code tính ra. Phần `[AUDIO]` trong `index.html` chia làm hai:

- **`SND`, xưởng làm đàn.** Tính sẵn từng nhạc cụ, từng tiếng động thành mẫu âm ngắn, theo cách vật thật rung lên. Mỗi tiếng có hạt giống ngẫu nhiên riêng nên lần nào cũng ra y hệt. Chạy từng chút một lúc người chơi đọc màn cảnh báo.
- **`AU`, dàn nhạc.** Chơi bài hát, trộn tiếng, đi theo tay người chơi.

100 nhịp/phút, Rê trưởng ngũ cung (D E F♯ A B): câu nào ghép với câu nào cũng thuận. **Tiếng nổ là giai điệu.**

### Năm luật để nghe không mệt

1. Bớt vùng 2–5 kHz, vùng tai nhạy và dễ chói nhất. Tiếng nghe nhiều nhất (kéo dây) phải là tiếng êm nhất.
2. Tiếng nào cũng vào mềm. Không có sóng vuông, không có tiếng còi báo sai.
3. Tiếng lặp lại thì có 2 tới 6 bản khác nhau, không bao giờ phát một bản hai lần liền, mỗi lần lệch chút cao độ và độ to.
4. Mọi thứ có cao độ đều nằm trong thang âm của bài hát, kể cả ô dây, quả pháo rơi xuống mái và giọt nước.
5. Pháo nổ thì dàn nhạc lùi lại một nhịp thở rồi mới trở lại.

### Nhạc cụ

| Nhạc cụ | Làm bằng cách nào | Vai |
|---|---|---|
| Đàn tranh | Cộng họa âm dây thép, gảy sát ngựa đàn, thùng gỗ, tắt hai chặng. Có **nhấn** (vuốt vào nốt), **rung**, **á** (vuốt cả dàn dây) | Nền chính, nhạc lúc xếp dây |
| Đàn bầu | Gảy ở điểm nút, gần như giọng người, luyến và rung sâu | Mái 7, màn tiêu đề, khúc lắng cuối màn bắn |
| Sáo trúc | Vòng lặp hơi và tiếng (một phép biến đổi Fourier ngược), rung muộn, láy đầu nốt | Bè đáp từ mái 4 |
| T'rưng | Ống tre | Kéo dây, nốt chạy khi qua màn, chuông gió |
| Trống, tang trống, song loan, sênh tiền | Mặt da, gỗ, đồng xu | Nhịp, đếm phách, trống Tết ở cuối |
| Dàn dây và hợp xướng xa | PADsynth | Nền ấm |
| Đàn nguyệt trầm | Dây to, họa âm đủ dày để loa điện thoại vẫn nghe ra bass | Bass |
| Chuông đồng | Từng cặp họa âm lệch nhau chút xíu nên ngân có sóng | Tháp đồng hồ lúc nửa đêm |

### Mỗi màu một nốt, một chất chuông

| Màu | Hình | Nốt | Kiểu nổ | Nghe thêm, khớp với hình |
|---|---|---|---|---|
| R đỏ | ● | D | Peony: quả cầu đều | rìa lách tách sau 1,1 giây |
| V tím | ✕ | E | Crossette: mỗi tia tách làm bốn | tách ở 0,52 giây, vọng lại hai nốt nhỏ |
| G vàng | ▲ | F♯ | Willow: liễu rủ dài | ngân lâu nhất, kim tuyến rơi |
| B lam | ◆ | A | Ring: vòng nhẫn | chuông rỗng như thủy tinh |
| E lục | ■ | B | Palm: tàu cọ | đầu tàu nổ nhỏ sau 1,3 giây |

Một quả nổ gồm: sóng áp suất đã làm tròn, tiếng ùm, tiếng chuông đúng cao độ, và một làn dây ngân lâu bằng lúc sao còn trên trời. Tiếng phóng là ống bìa ho một tiếng đúng phách, làm luôn tiếng trống. Quả nổ sai phách thì ùm đục, không có nốt.

### Hai không gian vang
Nhạc nằm trong một khoảng sân ấm. Tiếng nổ dội ra cả phố: bốn dãy nhà lần lượt, rồi quả đồi bên kia sông.

### Nhạc đi theo truyện

- **Tiêu đề:** cả bài hát chơi chậm bằng tay, bảy câu, rồi quay lại từ đầu. Không bao giờ có đoạn kết.
- **Lúc xếp dây:** nhạc thưa, chậm hơn bài hát, không ô nhịp nào lặp lại y nguyên. Ngồi nghĩ lâu quá 80 giây thì nhạc tự thưa bớt. Hợp âm lấy từ mái đang chơi.
- **Mỗi mái thêm một người chơi:** mái 1 chỉ có đàn tranh, rồi thêm phách, trống, sáo. **Mái 7 rút hết, chỉ còn tranh và bầu**, và treo ở hợp âm chưa giải quyết. Mái 8 có nhịp trống như tim đập.
- **Quanh mái:** gió, sông, giọt nước từ mái hiên (mái 4 nhiều nhất, càng khuya càng khô), pháo lẻ ở xa, chuông gió tre, tiếng người ở quảng trường đông dần từ mái 3.
- **Kéo dây:** dây dài ra thì nốt leo lên thang âm rồi đi xuống, đúng phách thì rõ hơn. Kéo nhanh thì thành một chuỗi nốt, không dồn cục.
- **Mọi nốt đã đúng:** con dấu đóng xuống, bốn dây tranh đi lên.
- **Qua màn:** tiếng reo, càng về khuya càng đông. Câu nhạc chạy lại một lượt bằng t'rưng trong lúc từng nốt đóng lên thẻ.
- **Màn bắn nửa đêm:** chuông tháp, mỗi câu thêm người. Câu bảy chỉ còn đàn bầu. **Sáu phách chỉ có gió và sông.** Câu tám vào một mình rồi dồn trống tới nốt vàng cuối. Trống Tết, chuông, và đàn bầu đưa về nhà.
- **Kết:** ông ngân câu bảy trên hợp âm treo. Bà ngân nốt cuối thì hợp âm mới về D. Sau *fifty-two*, cả bài hát chơi chậm bằng tay thêm một lần, lần này có đoạn kết ở đúng phách người chơi đã đặt.
- **Tiếng ngân** (khép miệng): từ mái 4 tới 7, cứ hai ô dây ngân một nốt, và ngân trước câu của mái kế tiếp. Ở mái 8 chỉ cất lên một lần, đúng nốt cuối; lúc đó con dấu đóng xuống không kèm đàn để nhường chỗ.

### Kỹ thuật
- Tiếng chỉ được dựng trước 1,2 giây, nên màn bắn dài không nặng hơn màn ngắn. Hình bám theo đồng hồ âm thanh, có bù độ trễ loa.
- Đầu ra: cắt dưới 30 Hz, dịu bớt 3 kHz và trên 7,5 kHz, limiter, rồi một đường cong bo tròn phần còn vượt để không bao giờ vỡ tiếng.
- Đo bằng cách kết xuất chính đoạn code này ra file rồi phân tích, so với bản trước (âm lượng mặc định 80):

| | Bản trước | Bản này |
|---|---|---|
| Kéo dây liền 16 ô: phần năng lượng ở 2–5 kHz | 28% | 0,7% |
| Kéo dây liền 16 ô: phần trên 5 kHz | 15% | 0,05% |
| Đỉnh thật cao nhất (mái 8, màn bắn nửa đêm) | +0,4 dB, có thể vỡ | −4,3 dB |
| Hai giọng ngân ở cảnh kết | −12,9 LUFS, to hơn cả pháo | −24 LUFS |
| Màn bắn nửa đêm | −17,6 LUFS | −17,0 LUFS |
| Thời gian máy tính 66 giây âm thanh của màn bắn nửa đêm | 33 giây | khoảng 11 giây |

- Cả tám câu nhạc và trọn màn bắn: mọi nốt đúng cao độ, đúng phách. Chưa đo trên điện thoại thật.
- Chuẩn bị 128 mẫu âm mất khoảng 1,4 giây, chia nhỏ để không khựng hình. Chiếm khoảng 56 MB bộ nhớ.

### Hợp âm

| Màn | Hợp âm |
|---|---|
| 1 | D · G |
| 2 | Bm · D |
| 3 | D · G · D |
| 4 | Bm · G · D |
| 5 | G · Bm |
| 6 | G · Bm · D |
| 7 | Em · D · A(sus): chưa giải quyết |
| 8 | D · Bm · G · D: giải quyết, hợp âm D cuối rơi đúng vào nốt người chơi đặt |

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
| Model dựng bằng code: khối bo cạnh, tiện theo biên dạng, quét theo đường cong, gộp thành một lưới, phong hoá bằng màu đỉnh | Bộ `Kit` trong phần `[MODEL]`: `blk`, `lathe`, `tube`, `sheet`, `leaves`, `bricks`, `tiles`, `card`. Mọi model trong game đều dựng từ đây |
| Bề mặt PBR vẽ bằng toán học, độ nổi tính bằng đạo hàm màn hình | Một ảnh `DETAIL` 256 × 256 lặp lại cho vân gỗ, đá, nứt, hạt; một ảnh `ART` cho mọi thứ in và vẽ |
| Kim loại phản chiếu giả vì cảnh không có env map, viền sáng mảnh quanh vật | Giống vậy, cho đồng, sứ men, sơn mài |
| Bóng tiếp xúc dưới chân vật | Ảnh bóng tiếp xúc tính lại mỗi mái, cộng bóng trăng thật |
| Bốn mức đồ họa, độ phân giải tự hạ khi chậm | Giống vậy |
| Âm thanh tổng hợp, limiter ở đầu ra, tự dọn node | Giống vậy |
| Khớp xương là lò xo giảm chấn, bước ẩn nên chạy đều ở mọi tốc độ khung hình (con vịt) | Hàm `spr`: pháo bẹp rồi bật, biển hiệu lắc, camera rung, thân ông Khoi |
| Vải thật: lưới điểm nối bằng khoảng cách, giải Verlet (cánh buồm rách) | Dây đèn lồng trên mái và hai lá cờ lụa |
| Một sự kiện đẩy mọi vật quanh nó: cá bơi qua thì sen nghiêng, thạch rung | Mỗi quả nổ phát một sóng áp suất chạy 26 ô/giây, vật ở xa phản ứng sau |
| Kho hạt chung, nhiều loại hạt, đường đi tính bằng công thức | Thêm bốn loại tia: nảy trên gạch, đổi màu giữa chừng, nổ lách tách, lóe ống kính. Thêm kho giấy pháo |
| Gợn nước do sự kiện, công thức chung cho CPU và GPU | Vòng sóng trong vũng và ánh rùng trên gạch ướt khi pháo phóng, pháo rơi, ngón tay chạm |
| Lửa dò tia trên lưng cá | Bản nhẹ hơn: thẻ lửa, lưỡi lửa bị nhiễu ăn mòn |
| Tia sáng xuyên nước, quang học ống kính | Tia sáng tỏa ra từ quả pháo sáng nhất, vòng không khí bẻ cong hình |
| Nút bấm có lò xo, thẻ hiện ra có đà | Giống vậy cho nút, giấy ghi, con dấu, thẻ qua màn |
| Một file HTML, lưu cài đặt, tôn trọng prefers-reduced-motion | Giống vậy, và three.js cùng font được nhúng thẳng nên chạy không cần mạng |

### Hình
- **Lúc xếp dây**: nhìn chếch từ trên xuống mái, quanh mái là phố đèn lồng (làm tối bớt để dễ nhìn dây).
- **Lúc bắn**: camera ngả ra sau. Trời ở nửa trên, dãy phố và tháp đồng hồ ở giữa, mái vẫn ở phía dưới để thấy lửa chạy và pháo soi xuống gạch ướt.
- Camera tự tính khoảng cách theo cửa sổ, nên vừa cả màn ngang lẫn điện thoại dọc.
- **Pháo hoa**: hạt HDR cộng sáng, có vệt cong, bloom. Đỏ đổi sang vàng giữa đường, viền nổ lách tách. Vàng rủ dài, rắc kim tuyến. Lam là hai vòng quanh một quả cầu nhấp nháy bạc. Lục rủ như tàu cọ, đầu tàu nổ quả nhỏ. Tím tách bốn. Màn bắn nửa đêm kết bằng một **thác lửa vàng** giăng ngang phố.
- **Giữ màu**: đường cong sáng tính trên kênh lớn nhất rồi kéo màu theo, nên pháo đỏ vẫn đỏ, chỉ chỗ thật nóng mới trắng.
- **Phóng pháo**: lửa phụt miệng ống, vòng khói lăn khỏi miệng, tia lửa nảy trên gạch, hai sợi tia xoắn quanh đường lên, giấy đỏ bắn tung.
- **Khói**: rách mép nhờ hai lớp nhiễu trượt ngược nhau, sáng ở phía quay về quả pháo, bị sóng áp suất xô đi.
- **Trời**: ba lớp mây hắt sáng từ phố và từ từng quả nổ, hai cỡ sao nhấp nháy, dải Ngân Hà, thỉnh thoảng một sao băng. 36 **đèn trời** thả từ phía sông, bay chậm suốt đêm.
- **Mái**: gạch đất nung ướt, mạch vữa, phản chiếu mờ trên gạch và nét trong vũng nước, giọt mưa rơi thành vòng. Lan can trát vôi có gờ đá, trụ góc, hai cọc tre treo đèn. Mặt nhà phía dưới có phào, cửa chớp, bồn hoa, giàn hoa giấy. Mỗi quả nổ là một nguồn sáng thật hắt lên mái và dãy nhà.
- **Đồ trên mái**: pháo là ống bìa sơn mài có đai đồng, dây thừng, nhãn in hình nốt nhạc và quả pháo gói giấy buộc dây. Hộp diêm mở hé. Ống khói xây từng viên gạch. Cây quất chậu sứ, bao lì xì. Ghế vắt áo, đĩa bánh trên khăn ca rô, ô giấy dầu vẽ hoa, nút đồng tâm, bàn trà.
- **Phố**: nhà mái ngói cong đầu đao, cửa chớp, ban công, sân thượng phơi đồ, bồn nước gỗ, cây. Dây đèn lồng lụa ba dáng. Hai lớp đồi và ngôi chùa xa.
- **Tháp đồng hồ**: đá xây, cửa vòm, mặt số La Mã, lầu chuông, mái cong. Chỉ đúng giờ của từng màn.
- **Quảng trường**: thềm đá cao dưới chân tháp đồng hồ, lan can, bậc rộng, cột đèn. 30 người cầm đèn lồng và một ngọn đứng yên của ông Khoi.
- **Ông Khoi**: nón lá, râu bạc, khăn len đỏ, áo chàm cài khuy vải, thẻ ghim trên ngực, cần tre treo đèn lồng. Có khớp hông, vai, khuỷu, cổ. Chỉ hiện ở cảnh kết. Khi ông nâng đèn, đầu và nón ngả ra sau nên lúc đó mới thấy mặt.
- **Dây**: thừng bện ba tao có vạch đỏ ở mỗi phách, chỗ chia nhánh là một nút thắt thật. Kéo tới đâu dây rơi xuống và nảy tới đó, cắt thì sợi văng ra. Lửa chạy qua để lại than hồng, tro và một sợi khói.
- **Que diêm**: ra khỏi hộp, quẹt dọc thành hộp đúng phách −3,6, vòng sang đầu dây, chạm dây ở phách −2 rồi vẩy tắt. Tính theo phách nên luôn khớp nhạc.

### Vật lý và chuyển động
Phần `[PHYS]` trong `index.html`. Không thứ nào ở đây ảnh hưởng tới luật chơi hay nhịp: pháo vẫn nổ theo đồng hồ âm thanh.

- **Sóng áp suất**: mỗi quả nổ và mỗi lần phóng đẩy đèn lồng, cờ, biển hiệu, lá cây, khói, bụi, đèn của đám đông. Càng xa càng muộn và càng nhẹ. CPU có `blast`, shader có `shockV`.
- **Gió**: một hàm `gust` chung cho mọi thứ biết bay.
- **Dây đèn lồng trên mái**: dây thật hai đầu ghim, mỗi đèn là một con lắc. Đưa chuột qua thì đèn đung đưa.
- **Cờ lụa**: hai lá 5 × 14 điểm trên hai cọc đèn, gió đẩy vuông góc mặt vải, thanh tre dưới chân cờ giữ nặng.
- **Pháo rơi vào chỗ** khi mở mái: rơi, nảy, bẹp, tung bụi. Kéo dây đúng phách thì pháo nhún, sai phách thì biển lắc đầu.
- **Xác pháo đỏ**: giấy bay lên rồi chao xuống, nằm phẳng trên gạch và ở lại tới hết lượt bắn. Bấm thử lại thì gió quét đi.
- **Camera**: ngồi trên lò xo, giật nhẹ khi phóng và nổ, từ từ quay theo quả pháo cuối. Mở mái mới thì hạ từ trên cao xuống.
- **Đám đông** nhún theo từng quả nổ. **Ông Khoi** thở, dồn chân, vai xoay ngược hông, nón trễ nửa nhịp. **Ngọn đèn của ông vẫn đứng yên tuyệt đối**, không nhận gió và không nhận sóng.
- Chạm vào vũng nước hoặc quả pháo cũng có phản ứng.

### Hiệu năng
- Tia pháo chỉ được vẽ khi trên trời còn pháo. Mỗi mức đồ họa có số tia riêng.
- Bóng trăng chỉ vẽ lại khi có vật trên mái thay đổi.
- Nhà phố, tường và mặt tiền nằm thấp hơn mái nên không vẽ vào ảnh phản chiếu. Phố chia bốn cụm, cụm ngoài khung hình tự bị loại.
- Khói không vẽ vào ảnh phản chiếu. Trong màn bắn nửa đêm mỗi quả có ít khói hơn và khói tan nhanh hơn.
- Vật lý chạy trên CPU tốn khoảng 0,2 ms mỗi khung hình (trong máy ảo).
- Đo bằng GPU giả lập, mức mid, 960 × 540, so với bản trước khi nâng cấp: lúc xếp dây mái 8 nặng hơn khoảng 15% (477 so với 415 ms), giữa màn bắn nửa đêm nặng hơn khoảng 25% (447 so với 356 ms). Con số tuyệt đối không có nghĩa gì ngoài so sánh. Chưa đo trên máy và điện thoại thật.

### Giao diện
Giống đồ in của xưởng pháo: giấy bản ngà, mực chàm, đỏ son. Chữ tiêu đề là Phudu (phỏng chữ kẻ biển hiệu Việt Nam), chữ của ông Khoi là Patrick Hand, chữ nhỏ là Be Vietnam Pro.

Giấy có thớ. Nút bấm và thẻ có độ nảy lò xo. Khi mọi nốt đã đúng, con dấu son của ông Khoi đóng xuống góc tờ nhạc và que diêm trên nút Strike bén lửa. Qua màn thì từng nốt của câu nhạc được đóng lên thẻ. Màn tiêu đề có tia lửa chạy dọc dây.

Thẻ giấy trên mái là HTML bám theo ô gạch, không chặn chuột. Nét run dùng cùng font Patrick Hand: từng chữ nghiêng lệch một chút rồi qua bộ lọc nhiễu SVG.

### An toàn ánh sáng
- Màn đầu tiên là cảnh báo ánh sáng chớp, kèm công tắc **Reduce flashes**. Máy bật prefers-reduced-motion thì công tắc bật sẵn.
- Khi bật: ánh sáng hắt lên trời và mái chỉ còn khoảng 1/6 và lên từ từ, tia pháo sáng dần thay vì lóe, không có hạt nhấp nháy, không lóe ống kính, không bẻ cong hình, tia sáng tỏa chỉ còn 1/5, lửa phụt yếu, bloom thấp, camera không rung, màn kết thưa hơn. Luật và nhịp không đổi.
- Đã đo lại sau đợt nâng cấp effect, trên hình thật, chia màn hình thành 16 × 9 ô, từng khung hình ở 30 hình/giây. Trong trọn 48 giây màn bắn nửa đêm ở chế độ này: không ô nào chớp quá 1,5 lần/giây (một lần chớp là độ sáng tương đối lên rồi xuống từ 0,1 trở lên), bước nhảy độ sáng lớn nhất giữa hai hình là 0,063. Ở ba đoạn đo song song, bản trước nâng cấp là 0,070 tới 0,090, nên bản mới êm hơn.
- Chế độ thường, đo một đoạn 3,8 giây giữa màn bắn: nhiều nhất 2,5 lần chớp mỗi giây, bằng bản trước. Đây là phép đo tự làm, không phải chứng nhận y tế.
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
