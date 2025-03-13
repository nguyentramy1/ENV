# Đề tài "Phần mềm quản lý dự án môi trường"   
## Repo: Frontend

### 1. Giới thiệu thành viên
1. Nguyễn Thị Xuân  
2. Nguyễn Trà My  
3. Nguyễn Diệu Linh  
4. Kiều Xuân Trường  
5. Trần Việt Tài

### 2. Mô tả tổng quan về dự án  
Phần mềm quản lý dự án môi trường là một hệ thống giúp các tổ chức, cá nhân theo dõi và quản lý các dự án của họ và các dự án họ tham gia một cách dễ dàng. Ứng dụng cung cấp các tính năng chính như:  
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
```

### 6. Cách sử dụng  

#### Khởi chạy Backend (.NET C#) với Visual Studio 2022  

**Yêu cầu:**  
  - Cài đặt **.NET 8 SDK** từ Microsoft.  
  - **Visual Studio 2022** phiên bản **17.8+** để hỗ trợ .NET 8.  

**Các bước thực hiện:**  
  1. Mở **Visual Studio 2022**, chọn **Open a project or solution**, sau đó mở dự án backend (`.sln` file).  
  2. Nhấn `F5` hoặc `Ctrl + F5` để chạy backend.  

📌 **Backend sẽ chạy tại:** [http://localhost:7046](http://localhost:7046)  

---  

#### Khởi chạy Frontend (ReactJS) với VS Code  

**Các bước thực hiện:**  
  1. Mở **VS Code**, chọn **File > Open Folder**, và chọn thư mục frontend (`Environment-Volunteer-FrontEnd`).  
  2. Mở **terminal** (`Ctrl + \``) và chạy các lệnh sau:  

```bash
# Cài đặt dependencies
npm install

# Chạy trong môi trường production
npm start  # Hoặc yarn start
```
📌 **Frontend sẽ chạy tại:** [ http://localhost:3000]( http://localhost:3000)  

### 7. Phụ thuộc (Dependencies)  
Dự án sử dụng các thư viện sau:  
- **Quản lý trạng thái:**  
  - `@reduxjs/toolkit@2.5.1`  
  - `react-redux@9.2.0`  
  - `redux-persist@6.0.0`  
- **Giao diện và biểu tượng:**  
  - `antd@5.24.3`  
  - `lucide-react@0.479.0`  
  - `sass@1.84.0`  
- **Quản lý route:**  
  - `react-router-dom@7.1.5`  
- **Gọi API:**  
  - `axios@1.8.2`  
- **Xác thực và bảo mật:**  
  - `jwt-decode@4.0.0`  
- **WebSocket (STOMP):**  
  - `@stomp/stompjs@7.0.0`  
- **Testing & Hiệu suất:**  
  - `@testing-library/jest-dom@5.17.0`  
  - `@testing-library/react@13.4.0`  
  - `@testing-library/user-event@13.5.0`  
  - `web-vitals@2.1.4`  

📌 Để cài đặt tất cả các dependencies, chạy lệnh:  
```bash
npm install  # hoặc yarn install
```
📌 Đây là link đến backend của dự án:  
[Environment-Volunteer-BackEnd](https://github.com/tentoilatai/Environment-Volunteer-BackEnd.git)

#### Đóng góp và liên hệ:
- Nếu bạn muốn góp ý hoặc tham gia phát triển, vui lòng mở Pull Request hoặc tạo issue trên GitHub.
- Liên hệ nhóm phát triển qua email: nxuan2k4@gmail.com
- 
#### Giấy phép
Dự án hiện chưa có giấy phép chính thức. Chúng tôi sẽ cập nhật trong tương lai.

