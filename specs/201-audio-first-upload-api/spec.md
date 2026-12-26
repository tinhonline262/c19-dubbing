# Feature Specification: Nhận tiếng trước, xử lý trong lúc hình còn đang tải lên

**Feature Branch**: `201-audio-first-upload-api`

**Issue**: [#201](https://github.com/tinhonline262/c19-dubbing/issues/201)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #201. Chép lời, dịch và đọc chỉ cần tiếng, mà tiếng chỉ chiếm khoảng 5% dung lượng video. Với mạng 20 Mbps, gửi một video 5 phút mất 38 giây, còn dải tiếng chỉ mất 2 giây. Nhận tiếng trước thì gần như toàn bộ phần xử lý chạy xong trong lúc hình còn đang tới: từ lúc bấm tải tới lúc xem được giảm từ khoảng 60 xuống khoảng 43 giây.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nhận tiếng trước, xử lý trong lúc hình còn đang tải lên (Priority: P1)

Là giảng viên dùng mạng gia đình, tôi tải xong là gần như xem được ngay.

**Why this priority**: Với mạng dưới 50 Mbps, thời gian gửi video dài hơn thời gian xử lý; thêm máy chủ không giúp được phần này.

**Independent Test**: Gửi tiếng, giữ hình lại, xem job chạy tới đâu; sau đó gửi hình khớp và hình không khớp.

**Acceptance Scenarios**:

1. **Given** đã gửi đủ tiếng, hình mới tới 10%, **When** chờ, **Then** job chép lời, dịch và đọc xong, dừng trước bước ghép.
2. **Given** hình tới đủ và khớp tiếng, **When** chờ, **Then** job ghép xong trong vài giây.
3. **Given** hình tới đủ nhưng tiếng là của video khác, **When** tới bước ghép, **Then** job vào `FAILED` với mã `AUDIO_MISMATCH`, credit được hoàn, không lấy được kết quả nào.
4. **Given** chỉ gửi tiếng rồi bỏ đi, **When** quá 24 giờ, **Then** job vào `FAILED` với mã `SOURCE_MISSING`, credit được hoàn.
5. **Given** hình chưa tới đủ, **When** gọi API lời, phụ đề, tệp hoặc mảnh HLS, **Then** nhận 409 `INVALID_STATE`.
6. **Given** hình tới đủ và trùng video đã có bản xong, **When** hoàn tất tải lên, **Then** nhận job cũ, credit được hoàn.

### Edge Cases

- Video đã cắt bớt trên điện thoại: vẫn phải khớp.
- Tiếng và hình trong video dài khác nhau: bình thường, chỉ so tiếng với tiếng.
- Bài không có tiếng nói: vẫn chờ hình tới đủ rồi mới ghép.
- Người dùng xóa job khi hình còn đang gửi: phần tải dở cũng bị xóa.
- Khởi động lại máy điều phối giữa lúc chờ hình: vẫn chờ tiếp.
- Tệp gửi làm dải tiếng thật ra là video hoặc tệp hỏng: từ chối như ở bước tách.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bản lồng tiếng MUST chỉ được giao khi tiếng đã xử lý đúng là tiếng của video.
- **FR-002**: Không phần nào của kết quả MUST lấy được trước khi video tới đủ, nếu không ai cũng gửi mỗi tiếng để dùng miễn phí rồi được hoàn credit.
- **FR-003**: Credit MUST bị trừ và hoàn theo đúng luật cũ, không thêm loại bút toán nào.
- **FR-004**: Giới hạn dung lượng, thời lượng và số job MUST áp như cách tải thường; job chỉ còn chờ hình MUST NOT tính là đang chạy, nhưng vẫn tính vào số job chờ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Giả lập mạng 20 Mbps, video 5 phút: job xong trong 10 giây kể từ byte cuối của hình.
- **SC-002**: Năm video quay bằng điện thoại, trong đó hai video đã cắt bớt: cả năm đều khớp.

## Assumptions

- Ngoài phạm vi: không làm phần trình duyệt: việc đó thuộc #202.
- Ngoài phạm vi: không bỏ cách tải thường: không gửi `audioSizeBytes` thì mọi thứ như cũ.
- Ngoài phạm vi: không áp cho công cụ dòng lệnh ở lần này.
- Ngoài phạm vi: không tự chạy lại từ tiếng của video khi không khớp: credit đã trừ theo độ dài dải tiếng, chạy lại thì người gửi 1 giây tiếng kèm video 15 phút chỉ mất 1 credit.
- Cần xong trước: #62 (Nhận video tải lên từng phần, đứt mạng thì gửi tiếp).
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
- Cần xong trước: #69 (Giới hạn dung lượng, số job và tự xóa sau 7 ngày).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #141 (Phát được phần đã lồng xong khi job còn đang chạy).
- Cần xong trước: #150 (Tải lại đúng video cũ thì có kết quả ngay).
