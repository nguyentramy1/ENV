# Đề tài "Phần mềm quản lý dự án môi trường"   

## Repo: Phần Frontend
### 1. Giới thiệu thành viên
1. Nguyễn Thị Xuân  
2. Nguyễn Trà My  
3. Nguyễn Diệu Linh  
4. Kiều Xuân Trường  
5. Trần Việt Tài

### 2. Mô tả tổng quan về dự án  
Phần mềm quản lý dự án môi trường là một hệ thống giúp các tổ chức, cá nhân theo dõi và quản lý các dự án của họ một cách dễ dàng. Ứng dụng cung cấp các tính năng chính như:  
- **Giao diện quản lý dự án**: Hiển thị danh sách dự án, chi tiết dự án và cập nhật trạng thái.  
- **Quản lý tài khoản người dùng**: Đăng nhập, đăng ký, chỉnh sửa thông tin cá nhân.  
- **Báo cáo & Thống kê**: Trực quan hóa dữ liệu bằng biểu đồ, giúp người dùng theo dõi tiến độ dự án.  

### 3. Công nghệ sử dụng  
- **Back-end**: .Net Core Web API – Xây dựng API, quản lý dữ liệu và xử lý nghiệp vụ.  
- **Front-end**: ReactJS – Xây dựng giao diện người dùng, tối ưu trải nghiệm người dùng.  
- **Cơ sở dữ liệu**: MS SQL Server .  
- **Authentication**: JWT – Đảm bảo tính bảo mật và xác thực người dùng. 
- **Triển khai & Hosting**: Docker, AWS hoặc Firebase – Triển khai và vận hành hệ thống trên môi trường cloud.

### 4. Quản lí dự án
**Link Trello quản lí dự án**: [Quản lí dự án](https://trello.com/b/TCcdagUl/web-qli-d%E1%BB%B1-%C3%A1n-m%C3%B4i-tr%C6%B0%E1%BB%9Dng)

### 5. Cách cài đặt 
```bash
# Clone repository
git clone https://github.com/tentoilatai/Environment-Volunteer-FrontEnd.git

cd Environment-Volunteer-FrontEnd

# Cài đặt dependencies
npm install  # hoặc dùng yarn install
```

#### Sử dụng
```bash
# Chạy ứng dụng trong môi trường development
npm run dev  # hoặc yarn dev

# Chạy ứng dụng trong môi trường production
npm start  # hoặc yarn start
```

#### Cấu hình
Kiểm tra và chỉnh sửa file `.env` với các biến môi trường như:
```env
VITE_API_URL=backend_api_url
VITE_FIREBASE_API_KEY=firebase_api_key
```
Ứng dụng sẽ chạy tại http://localhost:3000

📌 Đây là link đến backend của dự án:  
[Environment-Volunteer-BackEnd](https://github.com/tentoilatai/Environment-Volunteer-BackEnd.git)
