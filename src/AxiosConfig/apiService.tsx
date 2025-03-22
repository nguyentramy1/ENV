import API from "./axiosConfig";

export const apiService = {
  // API đăng nhập
  login: (data: { username: string; password: string }) => {
    return API.post("/api/AdminAuthen/login", data);
  },
  refresh: (data: { refreshToken: string }) => {
    return API.post("/api/AdminAuthen/refresh", data);
  },
  logout: () => {
    return API.post("/api/AdminAuthen/logout");
  },
  signup: (data: {
    username: string;
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    return API.post("/api/AdminAuthen/signUp", data);
  },
  // Project
  getListProject: (data: { pageIndex: number; pageSize: number }) => {
    return API.post("/api/Project/filter", data);
  },
  addproject: (data: {
    Title: string;
    Logo: File; // Giữ là File theo yêu cầu
    Description: string;
    Owner: string;
    CampaignTitle: string;
    Duration: string;
    StartDate: string;
    EndDate: string;
    Address: string;
    LimitedMember: number;
    Member: number;
    Status: number;
    GroupLink: string;
    Reason: string | null;
    UserId: string;
    CampaignId: string;
  }) => {
    // Tạo FormData để gửi dữ liệu
    const formData = new FormData();
    formData.append("Title", data.Title);
    formData.append("Logo", data.Logo); // Truyền trực tiếp đối tượng File
    formData.append("Description", data.Description);
    formData.append("Owner", data.Owner);
    formData.append("CampaignTitle", data.CampaignTitle);
    formData.append("Duration", data.Duration);
    formData.append("StartDate", data.StartDate);
    formData.append("EndDate", data.EndDate);
    formData.append("Address", data.Address);
    formData.append("LimitedMember", data.LimitedMember.toString()); // Chuyển number thành string
    formData.append("Member", data.Member.toString()); // Chuyển number thành string
    formData.append("Status", data.Status.toString()); // Chuyển number thành string
    formData.append("GroupLink", data.GroupLink);
    formData.append("Reason", data.Reason || ""); // Xử lý trường hợp null
    formData.append("UserId", data.UserId);
    formData.append("CampaignId", data.CampaignId);

    // Gửi yêu cầu với FormData
    return API.post("/api/Project/add", formData, {
      headers: {
        "Content-Type": "multipart/form-data", // Đặt header cho FormData
      },
    });
  },
  editproject: (
    id: string,
    data: {
      id: string;
      title: string;
      logo: string;
      description: string;
      owner: string;
      campaignTitle: string;
      duration: string;
      startDate: string;
      endDate: string;
      address: string;
      limitedMember: number;
      member: number;
      status: number;
      userId: string;
      campaignId: string;
    }
  ) => {
    return API.put(`/api/Project/edit/${id}`, data);
  },
  getProject: (id: string) => {
    return API.get(`/api/Project/${id}`);
  },
  DeleteProject: (id: string) => {
    return API.delete(`/api/Project/${id}`);
  },

  //Campaign
  getListCampaign: (data: { pageIndex: number; pageSize: number }) => {
    return API.post("/api/Campaign/filter", data);
  },
  getCampaign: (id: string) => {
    return API.get(`/api/Campaign/${id}`);
  },
  addCampaign: (data: {
    title: string;
    description: string;
    mainOwner: string;
    contactNumber: string;
    projectAmount: number;
    startDate: string;
    endDate: string;
    status: number;
  }) => {
    return API.post("/api/Campaign/add", data);
  },
  editCampaign: (
    id: string,
    data: {
      id: string;
      title: string;
      description: string;
      mainOwner: string;
      contactNumber: string;
      projectAmount: number;
      startDate: string;
      endDate: string;
      status: number;
    }
  ) => {
    return API.put(`/api/Campaign/edit/${id}`, data);
  },
  DeleteCampaign: (id: string) => {
    return API.delete(`/api/Campaign/${id}`);
  },
  //UserProfile
  getListUserProfile: (data: { pageIndex: number; pageSize: number }) => {
    return API.post("/api/UserProfile/filter", data);
  },
  getUserProfile: (id: string) => {
    return API.get(`/api/UserProfile/${id}`);
  },
  UploadAvatar: (id: string, file: File) => {
    return API.post(`/api/UserProfile/uploadAvatar/${id}`, file);
  },

  editUserProfile: (
    id: string,
    data: {
      FirstName: string;
      LastName: string;
      DateOfBirth: string;
      Gender: number;
      Address: string;
      PhoneNumber: string;
      Email: string;
      Bio: string;
      Language: string;
      Education: string;
      Skill: string;
      Experience: string;
      Certificate: string;
      AvatarFile: File;
    }
  ) => {
    // Tạo FormData để gửi dữ liệu
    const formData = new FormData();
    formData.append("FirstName", data.FirstName);
    formData.append("LastName", data.LastName);
    formData.append("DateOfBirth", data.DateOfBirth);
    formData.append("Gender", data.Gender.toString());
    formData.append("Address", data.Address);
    formData.append("PhoneNumber", data.PhoneNumber);
    formData.append("Email", data.Email);
    formData.append("Bio", data.Bio);
    formData.append("Language", data.Language);
    formData.append("Education", data.Education);
    formData.append("Skill", data.Skill);
    formData.append("Experience", data.Experience);
    formData.append("Certificate", data.Certificate);
    formData.append("AvatarFile", data.AvatarFile);

    // Gửi yêu cầu với FormData
    return API.put(`/api/UserProfile/edit/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data", // Đảm bảo header đúng
      },
    });
  },
  DeleteAvaterUserProfile: (id: string) => {
    return API.delete(`/api/UserProfile/deleteAvatar?userId=${id}`);
  },
  getListExpensive: (data: { pageIndex: number; pageSize: number }) => {
    return API.post("/api/Expense/filter", data);
  },
  addExpense: (data: { projectId: string; total: number }) => {
    return API.post("/api/Expense/add", data);
  },
  DeleteExpense: (id: string) => {
    return API.delete(`/api/Campaign/${id}`);
  },
};
