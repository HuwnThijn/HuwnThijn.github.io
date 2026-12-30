# DÂN LÀNG OS

Ứng dụng web quản lý cá nhân. Scaffold Phase 0 hiện có frontend, backend và kiểm tra kết nối health; chưa có đăng nhập hay Task Manager.

## Yêu cầu

- Python 3.11 trở lên
- Node.js 22.12 trở lên và npm

## Cài đặt và chạy backend

Mở terminal thứ nhất tại thư mục gốc:

```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e ".[dev]"
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
uvicorn app.main:app --reload
```

Health API: <http://127.0.0.1:8000/api/v1/health>

## Cài đặt và chạy frontend

Mở terminal thứ hai tại thư mục gốc:

```powershell
cd frontend
npm install
npm run dev
```

Mở URL Vite in ra trong terminal (mặc định <http://localhost:5173>). Frontend gọi `/api/v1/health` qua Vite dev proxy; proxy chuyển request tới backend ở `http://127.0.0.1:8000`, vì vậy backend cần đang chạy.

## Chạy kiểm tra

Backend, từ thư mục gốc:

```powershell
cd backend
ruff check app tests
mypy app tests
pytest
```

Frontend, từ thư mục gốc:

```powershell
cd frontend
npm run lint
npm run typecheck
npm test
```

## Quyết định bảo mật cho MVP

- Không có API đăng ký/tạo tài khoản; tài khoản được tạo bằng script quản trị.
- Đăng nhập sẽ băm mật khẩu bằng Argon2, chống CSRF cho request ghi và giới hạn số lần đăng nhập sai.
- Các chức năng xác thực chưa được triển khai trong scaffold Phase 0.
