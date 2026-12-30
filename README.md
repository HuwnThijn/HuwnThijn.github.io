# DÂN LÀNG OS

Ứng dụng web quản lý cá nhân. Phase 0 dựng khung backend và frontend; chưa có đăng nhập hay Task Manager.

## Chạy frontend trên Windows

```powershell
cd frontend
npm install
npm run dev
```

Vite sẽ in địa chỉ local trong terminal (mặc định <http://localhost:5173>).

## Kiểm tra frontend

Chạy trong thư mục `frontend`:

```powershell
npm run lint
npm run typecheck
npm test
```

## Chạy backend trên Windows

```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e ".[dev]"
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

API health: <http://127.0.0.1:8000/api/v1/health>

## Kiểm tra backend

Chạy trong thư mục `backend`:

```powershell
ruff check app tests
mypy app tests
pytest
```

## Quyết định bảo mật cho MVP

- Không có API đăng ký/tạo tài khoản; tài khoản được tạo bằng script quản trị.
- Đăng nhập sẽ băm mật khẩu bằng Argon2, chống CSRF cho request ghi và giới hạn số lần đăng nhập sai.
- Các chức năng xác thực chưa được triển khai trong scaffold Phase 0.
