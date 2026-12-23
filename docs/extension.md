# Tiện ích Chrome và web demo

Giai đoạn 1, tiện ích phát tiếng Anh đè lên video gốc trên web demo của nhóm. YouTube, Udemy và các trang khác làm sau, khi giai đoạn 1 đã ổn định.

## Các giai đoạn

| Giai đoạn | Video | Nguồn tiếng Anh | Bắt đầu khi |
| --- | --- | --- | --- |
| 1 | Bài giảng trên web demo | Máy chủ lồng tiếng từ tệp gốc | Tính năng 001–003 qua cổng |
| 2 | Bài giảng của nhóm đăng trên YouTube | Như giai đoạn 1, gắn thêm mã video | Giai đoạn 1 đạt tiêu chí ổn định |
| 3 | Video khác trên YouTube, Udemy có phụ đề | Phụ đề, rồi dịch và đọc | Sau giai đoạn 2, đã kiểm điều khoản từng trang |

Tiêu chí ổn định (đề xuất):

- Lệch tiếng và hình p95 dưới 200 ms trên video 30 phút.
- Tua 20 lần liên tiếp không có tiếng đè.
- Ba trạng thái bài giảng chạy đúng.
- Tắt máy chủ giữa chừng thì video gốc vẫn xem được.

## Kiến trúc giai đoạn 1

*Diagram: Trang demo phát video gốc; tiện ích phát tiếng Anh đè lên (Giai đoạn 1: web demo, tiện ích và máy điều phối)*

![Trang demo phát video gốc; tiện ích phát tiếng Anh đè lên](images/extension-phase1.png)

Chrome của người xem\
Máy điều phối\
Tab web demo và content script · thẻ video phát tiếng gốc, mang mã bài giảng · đọc đồng hồ video, hạ âm lượng gốc\
Offscreen document · hls.js và thẻ audio phát tiếng Anh · đồng bộ theo đồng hồ nhận được\
Service worker · tạo lại offscreen, đưa mã truy cập\
Web demo · trang xem bài giảng · video gốc\
API và HLS · trạng thái, SSE · đoạn âm thanh tiếng Anh\
video\
HTTPS\
đồng hồ mỗi 250 ms\
tạo, cấp mã

| Thành phần | Làm | Không làm |
| --- | --- | --- |
| Content script | Tìm thẻ video, đọc mã bài giảng, gửi đồng hồ, chỉnh âm lượng gốc, vẽ nút bật tắt | Không tải âm thanh, không giữ mã truy cập |
| Offscreen document | Hỏi trạng thái, nhận SSE, phát HLS, đồng bộ | Không đọc được trang hay thẻ video |
| Service worker | Tạo và tạo lại offscreen, đọc cài đặt rồi gửi cho offscreen | Không giữ trạng thái phát |
| Trang cài đặt | Nhập địa chỉ máy chủ và mã truy cập |  |

Offscreen là trang của tiện ích nên không bị CSP của trang web chi phối. Nó chỉ dùng được `chrome.runtime`, vì vậy mã truy cập phải do service worker chuyển sang.

## Web demo

- **Phục vụ từ máy điều phối:** tệp tĩnh của Spring Boot, chạy HTTPS với chứng chỉ từ `tailscale cert`, đăng nhập bằng cookie phiên.
- **Hai trang:** `/lectures` liệt kê bài giảng, `/watch/{lectureId}` xem một bài.
- **Nhận diện bài:** thẻ video mang `data-c19-lecture`, nên tiện ích không phải đoán.
- **Trang chỉ phát tiếng gốc:** phần tiếng Anh do tiện ích thêm vào.
- **Tải tệp lên:** vẫn qua CLI bằng LDTP, vì trình duyệt không mở được TCP thô.

| API | Dùng để |
| --- | --- |
| `GET /api/v1/lectures` | Danh sách bài giảng |
| `GET /api/v1/lectures/{id}/video` | Video gốc, hỗ trợ Range để tua |
| `GET /api/v1/lectures/{id}/dub` | `state` là NONE, PROCESSING hoặc READY, kèm `jobId`, `playlistUrl`, `readySeconds` |
| `POST /api/v1/lectures/{id}/dub` | Xếp job; tệp gốc đã ở máy chủ nên không tải lại |
| `GET /api/v1/jobs/{id}/events` | SSE `segment_ready`, đọc bằng `fetch` để gắn được mã truy cập |
| `GET /api/v1/jobs/{id}/hls/audio.m3u8` | Chỉ âm thanh tiếng Anh, cùng trục thời gian với video gốc |

Máy chủ cần xuất mỗi đoạn âm thanh dài đúng bằng đoạn gốc, chèn im lặng chỗ trống và đặt mốc thời gian liên tục. Sai vài chục mili giây mỗi đoạn sẽ cộng dồn thành lệch lớn ở cuối bài.

## Ba trạng thái của một bài giảng

| Trạng thái | Nút trên trang | Người xem nghe |
| --- | --- | --- |
| READY | Nghe tiếng Anh | Tiếng Anh, tiếng gốc còn 10% |
| PROCESSING | Đã xong đến mm:ss | Tiếng Anh ở phần đã xong; tới chỗ chưa xong thì video dừng chờ tối đa 5 giây, rồi về tiếng gốc cho tới khi có đoạn mới |
| NONE | Gửi xử lý | Tiếng gốc |
| Máy chủ không trả lời | Đang nối lại | Tiếng gốc |

## Đồng bộ tiếng và hình

Thẻ video là đồng hồ duy nhất. Offscreen không đọc được nó, nên content script gửi vị trí mỗi 250 ms và gửi ngay khi dừng, tua, đổi tốc độ hay đổi bài.

```ts
// offscreen: chạy mỗi khi nhận đồng hồ từ content script
function onClock(m: Clock) {
  if (m.epoch < epoch) return;            // tin cũ, từ trước lần tua
  epoch = m.epoch;
  if (m.paused || m.waiting) return audio.pause();
  const target = m.t + ((Date.now() - m.sentAt) / 1000) * m.rate;
  if (target > readySeconds) return waitThenUseOriginal(target);
  const drift = target - audio.currentTime;
  const off = Math.abs(drift);
  if (off > 0.4) audio.currentTime = target;
  const nudge = off > 0.08 && off <= 0.4 ? Math.sign(drift) * 0.03 : 0;
  audio.playbackRate = m.rate * (1 + nudge);
  void audio.play();
}
```

- **Lệch:** dưới 80 ms giữ nguyên, 80 đến 400 ms chỉnh tốc độ 3%, trên 400 ms nhảy tới đúng chỗ.
- **`epoch`:** tăng mỗi lần tua hoặc đổi bài; tin và đoạn mang số cũ bị bỏ.
- **Đổi tốc độ xem:** thẻ audio giữ cao độ giọng, không cần đọc lại TTS.
- **Dừng lâu:** Chrome đóng offscreen sau 30 giây không phát tiếng; service worker tạo lại và nhảy tới vị trí hiện tại.

## Khung manifest

```json
{
  "manifest_version": 3,
  "name": "C19 Dubbing",
  "version": "0.1.0",
  "permissions": ["offscreen", "storage"],
  "host_permissions": ["https://may1.example.ts.net/*"],
  "background": { "service_worker": "sw.js", "type": "module" },
  "content_scripts": [
    { "matches": ["https://may1.example.ts.net/watch/*"], "js": ["cs.js"] }
  ],
  "options_page": "options.html"
}
```

Thay tên máy bằng tên Tailscale thật. Thư viện hls.js phải đóng gói trong tiện ích, vì Manifest V3 cấm tải mã từ xa.

## Kiến trúc đầy đủ qua ba giai đoạn

*Diagram: Thêm trang web chỉ thêm adapter, ba tầng dưới giữ nguyên (Kiến trúc đầy đủ của tiện ích qua ba giai đoạn)*

![Thêm trang web chỉ thêm adapter, ba tầng dưới giữ nguyên](images/extension-full.png)

Adapter theo trang (content script)\
Web demo · giai đoạn 1, có sẵn mã bài\
YouTube · giai đoạn 2 và 3\
Udemy và trang khác · giai đoạn 3, đọc phụ đề\
Lõi tiện ích\
SessionController · đồng hồ, epoch, nút bấm\
OriginalAudio · hạ rồi trả lại âm lượng\
Service worker · quyền, mã, tạo offscreen\
Offscreen document\
DubClient · trạng thái bài, SSE\
TrackPlayer · hls.js và thẻ audio\
DriftController · chỉnh tốc độ hoặc nhảy\
Máy điều phối\
Lecture API · từ tệp gốc, giai đoạn 1, 2\
Caption API · từ phụ đề, giai đoạn 3\
Pipeline và cache · dịch, đọc, xuất HLS\
thẻ video, mã bài, phụ đề\
đồng hồ mỗi 250 ms\
HTTPS\
Ô nhấn màu: phần làm ở giai đoạn 1, cùng toàn bộ lõi, offscreen và pipeline.

Cả ba giai đoạn dùng chung một trình phát: máy chủ luôn trả một dải tiếng Anh đã khớp trục thời gian. Giai đoạn 3 chỉ đổi đầu vào từ tệp video sang phụ đề.

```text
extension/
  src/adapters/    media-target.ts, finder.ts, registry.ts, youtube.ts, sites/*.json
  src/content/     session-controller.ts, original-audio.ts, button.ts
  src/background/  service-worker.ts, permissions.ts
  src/offscreen/   dub-client.ts, track-player.ts, drift-controller.ts
  src/shared/      messages.ts, cue.ts
  tests/           drift, epoch, adapter
  e2e/site/        trang giả lập cho từng adapter
```

- **Bắt đầu giữa bài (giai đoạn 3):** tiện ích gửi vị trí đang xem, máy chủ làm từ đoạn đó và trả `startAt`. Tua ra ngoài phần đã có thì mở playlist mới với `epoch` mới; đoạn cũ lấy từ cache.
- **Quyền trang web:** khai báo trong `optional_host_permissions`, chỉ xin khi người dùng bật trên trang đó.
- **Mã truy cập:** service worker đổi mã dài hạn lấy mã 15 phút rồi mới đưa cho offscreen. Kiểm `Origin` chỉ là lớp phụ, vì chương trình ngoài trình duyệt tự đặt được.

## Thêm nền tảng ở giai đoạn sau

Bộ quét chung xử lý mọi trang có thẻ video. Trang nào cần khác thì thêm một tệp JSON; chỉ trang đặc biệt như YouTube mới cần mã riêng.

```ts
// Phần lõi chỉ biết MediaTarget, không biết đang ở trang nào
interface MediaTarget {
  readonly adapterId: string;         // "generic", "web-demo", "youtube"
  readonly currentTime: number;
  readonly playbackRate: number;
  lectureKey(): string | null;        // đổi giá trị khi trang đổi bài
  isBlocked(): boolean;               // đang chiếu quảng cáo
  play(): Promise<void>;
  pause(): void;
  setOriginalVolume(v: number): void;
  on(ev: MediaEvent, cb: () => void): () => void;
  captions?: SubtitleSource;          // giai đoạn 3
}

interface SubtitleSource {
  readonly lookahead: boolean;        // false thì không lồng tiếng
  start(): void;
  stop(): void;                       // trả lại những gì đã đổi trên trang
  upcoming(from: number, to: number): Cue[];
}
```

Ví dụ cấu hình cho web demo:

```json
{
  "id": "web-demo",
  "version": 1,
  "match": ["https://may1.example.ts.net/watch/*"],
  "media": "video[data-c19-lecture]",
  "container": ".player",
  "lectureKey": { "attribute": "data-c19-lecture" },
  "captions": "none"
}
```

| Nguồn phụ đề | Biết trước câu sau | Ghi chú |
| --- | --- | --- |
| `video.textTracks` | Có | Khi trang dùng thẻ `<track>`; YouTube không dùng |
| Bản đáp phụ đề mà trình phát YouTube tự tải | Có | Script chạy trong trang (`world: MAIN`) đọc bản sao; opendub và dubwave đều làm vậy |
| Tự gọi `timedtext` | Không dùng được | Trả về rỗng nếu thiếu mã `pot` do trình phát tạo |
| Dòng phụ đề đang hiện | Không | Tiếng Anh luôn trễ; phụ đề tự động còn hiện từng từ |

- **API mới:** `POST /api/v1/caption-dubs` nhận `{sourceKey, lang, cues}`; job vào thẳng `TRANSLATING`.
- **Chưa kiểm:** Udemy và Coursera cho đọc phụ đề theo cách nào. Phụ đề là dữ liệu không tin cậy, phải lọc trước khi đưa vào prompt.
- **Hướng dịch:** đồ án dịch Việt sang Anh. Muốn dịch ngược cho video tiếng Anh thì cần giọng đọc tiếng Việt, chốt khi vào giai đoạn 3.
- **Điều khoản:** các nền tảng hạn chế truy cập tự động; đọc điều khoản trước khi viết adapter.

## Chạy trên nhiều nền tảng (giai đoạn 3)

**Tìm video**

1. Tên miền khớp cấu hình thì dùng selector của cấu hình đó.
2. Không khớp, hoặc selector không ra kết quả, thì quét chung: lấy thẻ video dài trên 30 giây, rộng trên 200 px, đang hiện, diện tích lớn nhất.
3. Quét cả shadow root đang mở. Gộp các thay đổi trang trong 250 ms rồi mới quét lại.
4. Trang đổi bài thì tăng `epoch` và mở phiên mới. Service worker báo việc này qua `webNavigation.onHistoryStateUpdated`, vì content script không thấy được lời gọi `pushState` của trang.

**Chọn nguồn phụ đề**

1. `video.textTracks`: có cả danh sách câu, lồng tiếng được.
2. Phụ đề mà trình phát tự tải: cũng có cả danh sách, cần mã riêng cho từng trang.
3. Chữ phụ đề đang hiện trên trang: chỉ biết câu hiện tại, nên chỉ hiện bản dịch chữ, không lồng tiếng.
4. Không có nguồn nào: báo trang chưa được hỗ trợ và giữ tiếng gốc.

| Nhóm trang | Cách làm | Mức |
| --- | --- | --- |
| Trang có thẻ `<track>` | Quét chung, không cần cấu hình | Làm đầu tiên |
| YouTube | Mã riêng, nguồn 2 | Làm thứ hai |
| Udemy, Coursera, Vimeo | Khảo sát nguồn 1 và 2 trước, rồi viết cấu hình | Làm thứ ba |
| Trình phát nhúng iframe | Content script chạy trong mọi frame | Cùng nhóm trên |
| Netflix, Disney+, Prime Video | Không làm: nội dung có DRM, ngoài phạm vi đồ án | Loại |

- **iframe:** frame có video báo cho service worker; service worker giữ danh sách và gửi lệnh về đúng `frameId`. Content script không tự gọi được `chrome.tabs`.
- **Toàn màn hình:** nút bấm chuyển vào phần tử đang toàn màn hình. Khi chính thẻ video toàn màn hình thì dùng `popover` để nổi lên trên.
- **Cache:** khóa là mã băm của phụ đề, ngôn ngữ và giọng. Cùng một bộ phụ đề ở hai trang vẫn dùng chung kết quả.
- **Quyền thêm:** `scripting` và `webNavigation`; quyền từng trang xin khi người dùng bật.
- **Cập nhật cấu hình:** đóng gói trong tiện ích trước. Khi có từ 5 trang trở lên mới cân nhắc tải JSON có chữ ký từ máy chủ; tệp chỉ chứa dữ liệu, không chứa mã.
- **Kiểm thử:** mỗi cấu hình có một trang giả lập chạy trong CI. Trang thật thì kiểm tay trước mỗi bản phát hành.

**Khác với bản tham khảo đa nền tảng**

| Ý trong bản tham khảo | Quyết định | Lý do |
| --- | --- | --- |
| `MediaTarget`, cấu hình JSON, quét chung | Lấy | Thêm trang mà không sửa phần lõi |
| Đọc chữ phụ đề trên trang đứng thứ hai | Đưa xuống thứ ba, không lồng tiếng | Không biết trước câu sau |
| Bắt tiếng rồi chép lời khi không có phụ đề | Hoãn | Cần thêm một chuỗi xử lý trực tiếp riêng |
| `tabCapture` cùng `video.muted = true` | Không dùng | Chrome đã tự ngắt tiếng tab khi bắt; tắt tiếng thẻ video có thể làm luồng bắt được cũng im |
| Kiểm tra tự động hằng ngày trên trang thật | Kiểm tay | Cần tài khoản đăng nhập và có thể vướng điều khoản |

## Học từ các dự án mã nguồn mở

Năm dự án dưới đây đều khớp tiếng với hình ngay lúc xem. Thiết kế này để máy chủ khớp sẵn, nên phần khó đó chỉ còn là giữ hai trình phát cùng nhịp. Mã nguồn đọc ngày 22/12/2026.

| Dự án | Giấy phép | Cách làm đáng chú ý | Áp dụng | Không theo |
| --- | --- | --- | --- | --- |
| [opendub](https://github.com/TamsiBesson/opendub) | MIT | Dừng video như đang tải khi câu kế chưa xong; tăng tốc giọng tối đa 1,3 lần | Dừng chờ có giới hạn; trả lại âm lượng khi rời trang | Gọi thẳng LLM và TTS từ trình duyệt |
| [dubwave](https://github.com/scobjuan/dubwave) | GPL-3.0 | Registry adapter; trang giả lập để kiểm thử; ghi lại từng quyết định thiết kế | Giao diện adapter, trang giả lập, xin quyền theo trang | Giọng đọc của hệ điều hành |
| [avorythm](https://github.com/msmahdinejad/avorythm) | MIT | Ghi tab rồi phát chậm lại 20 giây trong trình phát riêng; trộn tiếng trong offscreen | Ranh giới đã xử lý: không phát vượt phần đã xong | Ghi lại cả video của tab |
| [youtube-live-dub](https://github.com/Max-Edition/youtube-live-dub) | Không ghi | Bắt tiếng trực tiếp; mã phiên dùng một lần, hết hạn sau 60 giây | Mã truy cập ngắn hạn | Bản dành cho Firefox, phụ thuộc Gemini Live |
| [LocalDub](https://github.com/egnake/LocalDub) | MIT | Tăng tốc giọng tối đa 1,8 lần; cắt hẳn khi hết đoạn | Tự dừng chờ rồi phát tiếp | `yt-dlp`, Edge TTS, cắt cứng 3 giây |

- **Giấy phép:** chỉ học ý tưởng từ dubwave, vì chép mã GPL thì tiện ích phải phát hành theo GPL. youtube-live-dub không có giấy phép nên không được chép mã.
- **Câu dịch quá dài:** opendub bỏ câu trễ; dubwave từng làm vậy, mất khoảng nửa số câu khi thoại dày rồi đề xuất gộp câu và đọc nhanh tới 2 lần. Đồ án rút gọn câu bằng LLM và giới hạn 1,25 lần trên máy chủ, nên không phải bỏ câu.
- **Hạ tiếng gốc:** dubwave cũng chỉ đổi `volume`, vì đưa video khác nguồn qua Web Audio sẽ mất tiếng.

## Đối chiếu bản thiết kế tham khảo

| Ý trong bản tham khảo | Quyết định | Lý do |
| --- | --- | --- |
| Offscreen giữ toàn bộ âm thanh | Lấy | Service worker bị tắt khi rảnh |
| Content script chỉ làm việc với trình phát, dùng `MutationObserver` | Lấy | Trang đổi bài không nạp lại |
| Tăng `epoch` khi tua hoặc đổi video | Lấy | Tránh tiếng cũ phát đè |
| Chỉ lập lịch theo `video.currentTime` | Lấy, có sửa | Đoạn mã mẫu đọc video ngay trong offscreen, việc đó không làm được |
| Hạ tiếng gốc thay vì tắt | Lấy bản đơn giản | Chỉ giảm `video.volume`, không lọc tần số |
| `captureStream` và chép lời streaming | Không | Đã có tệp gốc, sau này có phụ đề |
| `yt-dlp` phía máy chủ | Không | Vướng điều khoản YouTube |
| Nhân bản giọng | Không | Đề bài cấm |
| WebSocket, Redis, PostgreSQL | Chưa | REST, SSE, HLS, H2 và SeaweedFS đủ cho quy mô này |
| Đọc lại TTS theo tốc độ xem | Không | Thẻ audio đã giữ cao độ |
| Manifest | Sửa | Thiếu quyền tới máy chủ; thừa `activeTab`, `scripting` |

## Thứ tự làm giai đoạn 1

| Bước | Việc | Ước tính (ngày công) |
| --- | --- | --- |
| 1 | Web demo và mã bài giảng | 2 |
| 2 | HLS chỉ âm thanh ở máy chủ | 1 |
| 3 | Tiện ích phát và đồng bộ bài READY | 3 |
| 4 | Trạng thái PROCESSING và NONE | 1 |
| 5 | Đo độ lệch, thử tua và mất mạng bằng Playwright trên trang giả lập | 1 |

Tổng khoảng 8 ngày công. Phần này nằm ngoài 5 chức năng chính, nên chỉ bắt đầu khi 001–003 đã qua cổng. Thiếu thời gian thì chỉ làm trạng thái READY.
