<a id="readme-top"></a>

[![CI][ci-shield]][ci-url]
[![License][license-shield]][license-url]
[![Contributors][contributors-shield]][contributors-url]
[![Issues][issues-shield]][issues-url]

# C19: lồng tiếng Anh cho video bài giảng

Hệ thống nhận video bài giảng tiếng Việt, chia đoạn cho nhiều máy xử lý song song và trả về video
lồng tiếng Anh kèm phụ đề.

**[dubbing.tkerouters.tech][web-url]** · [Demo][demo-url] · [Dashboard mẫu][dashboard-url] ·
[Tài liệu](docs/README.md) · [Báo lỗi][bug-url] · [Đề xuất tính năng][feature-url]

[![Trang chủ C19: bài giảng tiếng Việt, nghe bằng tiếng Anh](docs/images/web/landing.webp)][web-url]

> **Trạng thái:** trang web đã chạy, demo và dashboard dùng dữ liệu mẫu. Phần xử lý mới có khung mã,
> chưa tải lên hay lồng tiếng được.

<details>
  <summary>Mục lục</summary>
  <ol>
    <li><a href="#về-dự-án">Về dự án</a></li>
    <li><a href="#ảnh-chụp">Ảnh chụp</a></li>
    <li><a href="#bắt-đầu">Bắt đầu</a></li>
    <li><a href="#sử-dụng">Sử dụng</a></li>
    <li><a href="#lộ-trình">Lộ trình</a></li>
    <li><a href="#đóng-góp">Đóng góp</a></li>
    <li><a href="#giấy-phép">Giấy phép</a></li>
    <li><a href="#liên-hệ">Liên hệ</a></li>
    <li><a href="#ghi-nhận">Ghi nhận</a></li>
  </ol>
</details>

## Về dự án

```mermaid
flowchart LR
    browser["Trình duyệt"] <-->|"HTTPS"| coordinator["Máy điều phối<br/>giữ job, dịch qua LLM"]
    coordinator <-->|"tệp: LDTP<br/>lệnh: gRPC"| workers["Máy xử lý<br/>FFmpeg, chép lời, đọc"]
    coordinator --> store[("Kho tệp")]
    coordinator <-->|"HTTPS"| llm["Gemini"]
```

Thiết kế mục tiêu:

- Tải video tới 300 MB ngay trên web, đứt mạng thì gửi tiếp.
- Tệp giữa các máy đi qua giao thức TCP tự thiết kế (LDTP/1).
- Máy rảnh tự xin việc qua gRPC; một máy tắt giữa chừng thì việc được giao lại.
- Chép lời tiếng Việt và đọc tiếng Anh chạy trên máy của nhóm bằng sherpa-onnx; LLM dịch.
- Dịch vụ AI lỗi thì vẫn tải lên, chia đoạn và tải bản gốc được.

Chi tiết: [thiết kế](docs/design.md), [kiến trúc mã](docs/architecture.md).

### Công nghệ

Đang dùng:

| <img src="docs/images/icons/java.svg" height="48" alt="Java"> | <img src="docs/images/icons/spring.svg" height="48" alt="Spring"> | <img src="docs/images/icons/typescript.svg" height="48" alt="TypeScript"> | <img src="docs/images/icons/docker.svg" height="48" alt="Docker"> | <img src="docs/images/icons/github-actions.svg" height="48" alt="GitHub Actions"> |
| :---: | :---: | :---: | :---: | :---: |
| Java 21 | Spring Boot 4 | TypeScript | Docker | GitHub Actions |

Cùng Maven nhiều module, JUnit 6, và Next.js cho trang web.

Theo thiết kế, chưa có trong mã:

| <img src="docs/images/icons/chrome.svg" height="48" alt="Chrome"> |
| :---: |
| Tiện ích Chrome |

Cùng Netty, gRPC, H2, SeaweedFS, FFmpeg và sherpa-onnx.

### Cấu trúc

Mỗi thư mục có README riêng.

| Thư mục | Nội dung |
| --- | --- |
| [`core/`](core/README.md) | model, use case, port; Java thuần |
| [`logging/`](logging/README.md) | cấu hình log dùng chung |
| [`protocol/`](protocol/README.md) | khung TCP LDTP |
| [`dispatch-api/`](dispatch-api/README.md) | gRPC giữa máy điều phối và máy xử lý |
| [`coordinator/`](coordinator/README.md) | Spring Boot, máy điều phối |
| [`worker/`](worker/README.md) | máy xử lý: FFmpeg, chép lời, đọc |
| [`client-cli/`](client-cli/README.md) | tải lên và lấy kết quả bằng dòng lệnh, Phase 4 |
| [`loadtest/`](loadtest/README.md) | client mô phỏng |
| [`web/`](web/README.md) | landing page, web demo, dashboard, hệ thiết kế; Next.js |
| [`deploy/`](deploy/README.md) | Dockerfile, Compose, cấu hình Nginx cho trang web |
| [`docs/`](docs/README.md) | thiết kế và quy ước |

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Ảnh chụp

Tiến độ, máy và video trong ảnh là giả lập hoặc dữ liệu mẫu.

**Thử tắt một máy giữa chừng**, ở [trang chủ][web-url]: đoạn của máy đó quay về hàng đợi rồi máy khác nhận.

![Bảng mô phỏng ba máy xử lý mười đoạn video, kèm nhật ký máy điều phối](docs/images/web/console.webp)

| [Demo][demo-url] | [Dashboard][dashboard-url] |
| :---: | :---: |
| ![Trình phát với phụ đề Anh, phụ đề Việt và dòng thời gian hai thứ tiếng](docs/images/web/demo.webp) | ![Trang tổng quan: video đang xử lý, máy đang nối và lỗi cần dịch lại](docs/images/web/dashboard.webp) |

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Bắt đầu

### Cần có

- JDK 21
- Maven 3.6.3 trở lên
- Docker, nếu muốn build ảnh
- Node 22.18 trở lên, nếu làm trang web

### Cài đặt

```bash
git clone https://github.com/tinhonline262/c19-dubbing.git
cd c19-dubbing
git config core.hooksPath .githooks
mvn verify
```

Công cụ tra cứu mã `graphify` là tùy chọn, cách cài ở [CONTRIBUTING.md](CONTRIBUTING.md).

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Sử dụng

Trang web, mở ở `http://localhost:3000`:

```bash
cd web && npm ci && npm run dev
```

Máy điều phối, hiện chỉ trả lời kiểm tra sức khỏe:

```bash
mvn -pl coordinator -am package -DskipTests
java -jar coordinator/target/coordinator.jar
# ở cửa sổ khác
curl http://localhost:8080/actuator/health
```

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Lộ trình

- [ ] Phase 1: End-to-End Dubbing MVP. Đăng nhập, tải video trên web, nhận bản tiếng Anh
- [ ] Phase 2: nhiều máy, khớp hình
- [ ] Đồ án: đo kiểm, báo cáo, nộp bài (18/2/2027)
- [ ] Phase 1B: quản trị, credit, mua thử qua Paddle
- [ ] Phase 3: sửa lời và chia sẻ
- [ ] Phase 4: CLI và khóa API
- [ ] Phase 5: go-live, thu tiền thật
- [ ] Phase 6: tiện ích Chrome, thêm ngôn ngữ, nhiều máy điều phối

Cổng của từng phase ở [docs/phases.md](docs/phases.md), việc đang mở ở
[milestone](https://github.com/tinhonline262/c19-dubbing/milestones).

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Đóng góp

1. Nhận một issue, đọc spec của nó trong `specs/`, rồi tạo nhánh cùng tên thư mục spec.
2. Viết `plan.md`, `tasks.md`, rồi viết mã kèm ca thử, theo [quy ước mã](docs/code-convention.md).
3. `mvn verify` đạt thì mở PR với tiêu đề dạng `feat(ldtp): mô tả`.

Quy trình và người duyệt ở [CONTRIBUTING.md](CONTRIBUTING.md); hướng dẫn cho agent ở
[AGENTS.md](AGENTS.md). Lỗ hổng bảo mật báo theo [SECURITY.md](SECURITY.md), không mở issue.

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Giấy phép

Mã nguồn theo giấy phép MIT, xem [LICENSE](LICENSE). Mô hình AI không nằm trong repo và có giấy
phép riêng; mô hình chép lời dự kiến (Zipformer 30M) theo CC BY-NC-ND, chỉ dùng phi thương mại, và phải thay trước
khi mở bán ([#106](https://github.com/tinhonline262/c19-dubbing/issues/106)).

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Liên hệ

[@tinhonline262](https://github.com/tinhonline262) ·
<https://github.com/tinhonline262/c19-dubbing>

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

## Ghi nhận

- [Spec Kit](https://github.com/github/spec-kit)
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx)

<p align="right">(<a href="#readme-top">lên đầu</a>)</p>

[ci-shield]: https://github.com/tinhonline262/c19-dubbing/actions/workflows/ci.yml/badge.svg?branch=main
[ci-url]: https://github.com/tinhonline262/c19-dubbing/actions/workflows/ci.yml
[web-url]: https://dubbing.tkerouters.tech
[demo-url]: https://dubbing.tkerouters.tech/demo/
[dashboard-url]: https://dubbing.tkerouters.tech/app/
[license-shield]: https://img.shields.io/github/license/tinhonline262/c19-dubbing
[license-url]: LICENSE
[contributors-shield]: https://img.shields.io/github/contributors/tinhonline262/c19-dubbing
[contributors-url]: https://github.com/tinhonline262/c19-dubbing/graphs/contributors
[issues-shield]: https://img.shields.io/github/issues/tinhonline262/c19-dubbing
[issues-url]: https://github.com/tinhonline262/c19-dubbing/issues
[bug-url]: https://github.com/tinhonline262/c19-dubbing/issues/new?template=bug.yml
[feature-url]: https://github.com/tinhonline262/c19-dubbing/issues/new?template=feature.yml
