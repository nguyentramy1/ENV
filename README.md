# Đề tài "Phần mềm quản lý dự án môi trường"   

## Repo: Frontend
### 1. Giới thiệu thành viên
1. Nguyễn Thị Xuân  
2. Nguyễn Trà My  
3. Nguyễn Diệu Linh  
4. Kiều Xuân Trường  
5. Trần Việt Tài

### 2. Mô tả tổng quan về dự án  
Phần mềm quản lý dự án môi trường là một hệ thống giúp các tổ chức, cá nhân theo dõi và quản lý các dự án của họ một cách dễ dàng. Ứng dụng cung cấp các tính năng chính như:  
- **Quản lý dự án**: Hiển thị danh sách dự án, chi tiết dự án, cập nhật trạng thái và theo dõi tiến độ.  
- **Quản lý tài khoản người dùng**: Đăng nhập, đăng ký, chỉnh sửa thông tin cá nhân, phân quyền người dùng.
- **Quản lí chiến dịch**: Tạo mới, chỉnh sửa, theo dõi các dự án nhỏ bên trong chiến dịch. 
- **Báo cáo & Thống kê**: Trực quan hóa dữ liệu bằng biểu đồ, giúp người dùng theo dõi tiến độ dự án.  

### 3. Công nghệ sử dụng  
- **Back-end**: .Net Core Web API – Xây dựng API, quản lý dữ liệu và xử lý nghiệp vụ.  
- **Front-end**: ReactJS – Xây dựng giao diện người dùng, tối ưu trải nghiệm người dùng.  
- **Cơ sở dữ liệu**: MS SQL Server.  
- **Authentication**: JWT – Đảm bảo tính bảo mật và xác thực người dùng. 
- **Triển khai & Hosting**: Docker, AWS hoặc Firebase – Triển khai và vận hành hệ thống trên môi trường cloud.

### 4. Công cụ quản lý dự án 
**Trello:** [Hệ thống quản lý triển khai các dự án môi trường](https://trello.com/invite/b/666942986dfbcfc1c15e119c/ATTIbd407ae05472468fb76faa39f4099a3bFA69468E/xay-dựng-hệ-thống-quản-ly-triển-khai-cac-dự-an-mỗi-trường)

### 5. Cách cài đặt 
```bash
# Clone repository
git clone https://github.com/tentoilatai/Environment-Volunteer-FrontEnd.git

cd Environment-Volunteer-FrontEnd

# Cài đặt dependencies
npm install  # hoặc dùng yarn install
```

### 6. Cách sử dụng
```bash
# Chạy backend trước
cd ../Environment-Volunteer-BackEnd
npm install && npm start  # Hoặc theo hướng dẫn backend

# Nếu chạy frontend trong môi trường development
cd ../Environment-Volunteer-FrontEnd
npm run dev  # Hoặc yarn dev

# Chạy frontend trong môi trường production
npm start  # Hoặc yarn start

```

### 7. Cấu hình
Kiểm tra và chỉnh sửa file `.env` với các biến môi trường như:
```env
VITE_API_URL=backend_api_url
VITE_FIREBASE_API_KEY=firebase_api_key
```
Ứng dụng sẽ chạy tại `http://localhost:3000`

📌 Đây là link đến backend của dự án:  
[Environment-Volunteer-BackEnd](https://github.com/tentoilatai/Environment-Volunteer-BackEnd.git)

#### Đóng góp và liên hệ:
- Nếu bạn muốn góp ý hoặc tham gia phát triển, vui lòng mở Pull Request hoặc tạo issue trên GitHub.
- Liên hệ nhóm phát triển qua email: tvtai@gmail.com.

#### Giấy phép
Dự án hiện chưa có giấy phép chính thức. Chúng tôi sẽ cập nhật trong tương lai.

