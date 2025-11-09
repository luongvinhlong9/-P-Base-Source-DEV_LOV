# Docker Setup cho DEV_LOV Project

## Cấu trúc Docker
- **Frontend**: Next.js (port 3001)
- **Backend**: NestJS (port 3000) 
- **Database**: MySQL 8.0 (port 3306)

## 2 Modes chạy dự án

### Development Mode (có hot reload - khuyến nghị khi coding)
```bash
# Start development mode
docker-compose -f docker-compose.dev.yml up --build

# Chạy background
docker-compose -f docker-compose.dev.yml up -d --build

# Dừng
docker-compose -f docker-compose.dev.yml down
```

### Production Mode (cần rebuild khi sửa code)
```bash
# Start production mode
docker-compose up --build

# Chạy background
docker-compose up -d --build

# Dừng
docker-compose down

# Rebuild khi sửa code
docker-compose up --build
```

## Lệnh hữu ích

### Reset database:
```bash
docker-compose down -v
```

### Rebuild chỉ backend:
```bash
docker-compose up --build backend
```

### Xem logs:
```bash
docker logs dev_lov_backend_dev -f
```

## Truy cập ứng dụng
- Frontend: http://localhost:3001
- Backend API: http://localhost:3000
- MySQL: localhost:3306

## Database thông tin
- Database: dev_lov_db
- Username: dev_user
- Password: dev_password
- Root password: rootpassword

## Test API
```bash
# Test backend hoạt động
curl http://localhost:3000/test1
```

## Lưu ý quan trọng
- **Development mode**: Code tự động sync khi reload
- **Production mode**: Phải rebuild (`--build`) mỗi khi sửa code
- Không trộn lẫn 2 modes cùng lúc (1 cái chạy dev 1 cái prod mode)
