# DÂN LÀNG OS: Hướng dẫn cho GitHub Copilot

Web app quản lý cá nhân cho **một người dùng**. Nguyên tắc: đơn giản, riêng tư, hữu ích thật, dùng tốt trên máy tính và điện thoại.

## Cách làm việc
- Trả lời bằng tiếng Việt. Tên biến, hàm, file, bảng, commit bằng tiếng Anh. Chữ trên giao diện bằng tiếng Việt có dấu.
- Việc chạm từ 3 file trở lên: nêu kế hoạch ngắn và danh sách file trước khi sửa.
- Mỗi lần chỉ làm một lát cắt chạy được từ đầu đến cuối (model → API → UI → test).
- Không tự thêm tính năng, thư viện hay đổi kiến trúc. Cần thì đề xuất và chờ đồng ý.
- Yêu cầu mơ hồ về dữ liệu, bảo mật hoặc thao tác xoá: hỏi trước.
- Chỉ báo "xong" khi đã chạy lint, typecheck và test. Không chạy được thì nói rõ.

## Phạm vi hiện tại: Phase 1 (MVP)
Làm: đăng nhập, Dashboard, Task Manager (tạo, sửa, xoá, hoàn thành, hạn, trạng thái, lọc, tìm kiếm), sao lưu và khôi phục.

Dashboard chỉ lấy dữ liệu từ Task: việc hôm nay, việc quá hạn, việc sắp đến hạn (7 ngày), tiến độ.

Chưa làm: Finance, Analytics, Learning, Journal, Habit, AI, Duty Manager, đa người dùng, lịch, mục tiêu, ghi chú nhanh. Không tạo sẵn bảng, route hay menu cho các phần này.

Lộ trình sau đó: Finance → Learning → Journal + Habit → AI.

## Công nghệ
| Phần | Dùng |
|---|---|
| Frontend | React, TypeScript (`strict`), Vite, Tailwind CSS |
| Routing, dữ liệu server | React Router, TanStack Query |
| Form | React Hook Form + Zod |
| Icon, biểu đồ | Lucide, Recharts (từ Phase 2) |
| Backend | Python, FastAPI, Pydantic v2, SQLAlchemy 2.x, Alembic |
| Database | SQLite (giữ code tương thích PostgreSQL) |
| Test | pytest; Vitest + Testing Library |

## Cấu trúc thư mục
```
frontend/src/
  app/            # router, provider, layout
  features/<name>/  # components, hooks, api.ts, schema.ts
  components/ui/  # component dùng chung
  lib/            # api client, tiện ích
  styles/tokens.css
backend/app/
  api/v1/  core/  models/  schemas/  services/
backend/alembic/  backend/tests/  scripts/
```

## Quy ước code
- Frontend: function component; không dùng `any`; gọi API chỉ qua `features/*/api.ts`; không để dữ liệu server trong state toàn cục.
- Backend: router mỏng, nghiệp vụ nằm trong `services/`; schema request/response tách khỏi ORM model.
- API: prefix `/api/v1`; danh sách có phân trang; lỗi theo dạng `{"error": {"code", "message", "fields"}}`.
- Đổi database chỉ qua Alembic migration.

## Dữ liệu
- Mọi bảng nghiệp vụ có: `id` (UUID), `user_id`, `created_at`, `updated_at`, `deleted_at` (xoá mềm).
- Thời điểm lưu UTC. "Hôm nay" và "quá hạn" tính theo `Asia/Ho_Chi_Minh`.
- Hạn chỉ có ngày thì dùng kiểu `date`, không quy đổi múi giờ.
- `Task`: `title` (bắt buộc, ≤200), `description`, `status` (`todo|in_progress|done`), `priority` (`low|medium|high`), `due_date`, `completed_at`.
- Từ Phase 2: tiền VND lưu bằng **số nguyên**, không dùng float.

## Offline
- MVP: chỉ **xem** dữ liệu đã cache khi mất mạng; khoá nút ghi và báo rõ đang offline.
- Chưa làm ghi offline hay đồng bộ. UUID, `updated_at`, `deleted_at` là để chuẩn bị cho việc đó.

## Bảo mật
- Session phía server, cookie `HttpOnly`, `Secure`, `SameSite=Lax`; chống CSRF cho request ghi. Không lưu token trong `localStorage`.
- Băm mật khẩu bằng Argon2; giới hạn số lần đăng nhập sai. Không mở đăng ký công khai; tạo tài khoản bằng script.
- Mọi truy vấn lọc theo `user_id` lấy từ session, không lấy từ client.
- Validate ở cả frontend và backend. CORS chỉ cho origin đã cấu hình.
- Secret để trong `.env` (đã gitignore); commit `.env.example`. Không log mật khẩu, cookie, nội dung cá nhân.
- Không dùng dữ liệu mật hoặc nội bộ của đơn vị, kể cả làm dữ liệu mẫu hay đưa vào prompt.
- Không deploy SQLite lên hosting có ổ đĩa tạm (mất dữ liệu khi khởi động lại).
- Sao lưu bằng SQLite backup API, không copy file đang ghi; phải có test khôi phục.

## Giao diện
Phong cách: tối giản, hơi hướng công nghệ, mật độ vừa phải. MVP chỉ có dark mode, nhưng màu phải đi qua token để thêm light mode sau.

### Token màu (`styles/tokens.css`)
| Token | Giá trị | Dùng cho |
|---|---|---|
| `--color-bg` | `#0F172A` | nền trang |
| `--color-card` | `#192134` | thẻ, sidebar, modal |
| `--color-fg` | `#F8FAFC` | chữ chính |
| `--color-muted-fg` | `#94A3B8` | chữ phụ |
| `--color-primary` | `#2563EB` | nền nút chính (chữ `#FFFFFF`) |
| `--color-link` | `#60A5FA` | link, mục đang chọn, focus ring |
| `--color-success` | `#34D399` | hoàn thành |
| `--color-warning` | `#FBBF24` | sắp đến hạn |
| `--color-danger` | `#F87171` | quá hạn, xoá (chữ trên nền này: `#0F172A`) |
| `--color-border` | `rgba(255,255,255,0.08)` | đường chia trang trí |
| `--color-input-border` | `#64748B` | viền ô nhập |

Không viết mã hex trực tiếp trong component.

### Chữ và bố cục
- Tiêu đề `Be Vietnam Pro`, nội dung `Noto Sans`; font tự host để chạy offline. Chữ nội dung 16px, số dùng `tabular-nums`.
- Spacing theo bội số 4px; bo góc 8px (nút, input), 12px (thẻ).
- Từ 1024px: sidebar cố định. Dưới 1024px: sidebar thành drawer.
- Kiểm tra ở 375, 768, 1024, 1440px; không cuộn ngang.

### Bắt buộc với mọi màn hình
- Đủ 4 trạng thái: đang tải, rỗng (có nút hành động), lỗi (có nút thử lại), có dữ liệu.
- Ô nhập có label; lỗi hiện cạnh ô; nút gửi khoá khi đang xử lý.
- Dùng được bằng bàn phím, focus nhìn rõ; vùng bấm tối thiểu 44×44px trên cảm ứng.
- Tương phản chữ ≥ 4.5:1; không truyền ý nghĩa chỉ bằng màu.
- Icon SVG (Lucide), không dùng emoji; nút chỉ có icon phải có `aria-label`.
- Chuyển động 150–300ms, tôn trọng `prefers-reduced-motion`.
- Xoá phải xác nhận hoặc hoàn tác được.

### Tránh
Bố cục landing page (hero, video, CTA), glassmorphism/blur dày, font viết tay, gradient trang trí, quá nhiều chỉ số và biểu đồ.

## Skill UI/UX Pro Max
Nếu có `.github/skills/ui-ux-pro-max/`, dùng nó để tra cứu UX và stack khi làm giao diện:
```
python .github/skills/ui-ux-pro-max/scripts/search.py "form validation" --stack react
python .github/skills/ui-ux-pro-max/scripts/search.py "empty state loading" --domain ux
```
Kết quả của skill là gợi ý. **Khi mâu thuẫn, file này được ưu tiên.** Không chạy `--design-system --persist` để thay bộ token ở trên. Không tự cài phần mềm; thiếu Python thì báo lại.

## Định nghĩa hoàn thành
- [ ] Đúng phạm vi Phase hiện tại.
- [ ] Lint, typecheck, test chạy qua; API mới có test thành công, dữ liệu sai và chưa đăng nhập.
- [ ] Dữ liệu còn nguyên sau khi tải lại và khởi động lại backend.
- [ ] Màn hình đạt mục "Bắt buộc với mọi màn hình".
- [ ] Không có secret hay dữ liệu thật trong code và test.
