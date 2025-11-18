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
  getListProject: (data: { pageIndex?: number; pageSize?: number }) => {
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
    datas: {
      Id: string;
      Title: string;
      Logo: File | null;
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
      Action: number;
    }
  ) => {
    const data = new FormData();
    data.append("Id", datas.Id);
    data.append("Title", datas.Title);
    if (datas.Logo != null) {
      data.append("Logo", datas.Logo);
    }

    data.append("Description", datas.Description);
    data.append("Owner", datas.Owner);
    data.append("CampaignTitle", datas.CampaignTitle);
    data.append("Duration", datas.Duration);
    data.append("StartDate", datas.StartDate);
    data.append("EndDate", datas.EndDate);
    data.append("Address", datas.Address);
    data.append("LimitedMember", datas.LimitedMember.toString()); // Chuyển number thành string
    data.append("Member", datas.Member.toString()); // Chuyển number thành string
    data.append("Status", datas.Status.toString()); // Chuyển number thành string
    data.append("GroupLink", datas.GroupLink);
    data.append("Reason", datas.Reason || ""); // Xử lý trường hợp null
    data.append("Action", datas.Action.toString());
    data.append("UserId", datas.UserId);
    data.append("CampaignId", datas.CampaignId);

    return API.put(`/api/Project/edit/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data", // Đặt header cho FormData
      },
    });
  },
  approveproject: (
    id: string,
    datas: {
      Id: string;
      Title: string;
      Logo: File | null;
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
      Action: number;
    }
  ) => {
    const data = new FormData();
    data.append("Id", datas.Id);
    data.append("Title", datas.Title);
    if (datas.Logo) {
      data.append("Logo", datas.Logo);
    }
    data.append("Description", datas.Description);
    data.append("Owner", datas.Owner);
    data.append("CampaignTitle", datas.CampaignTitle);
    data.append("Duration", datas.Duration);
    data.append("StartDate", datas.StartDate);
    data.append("EndDate", datas.EndDate);
    data.append("Address", datas.Address);
    data.append("LimitedMember", datas.LimitedMember.toString()); // Chuyển number thành string
    data.append("Member", datas.Member.toString()); // Chuyển number thành string
    data.append("Status", datas.Status.toString()); // Chuyển number thành string
    data.append("GroupLink", datas.GroupLink);
    data.append("Reason", datas.Reason || ""); // Xử lý trường hợp null
    data.append("Action", datas.Action.toString());
    data.append("UserId", datas.UserId);
    data.append("CampaignId", datas.CampaignId);

    return API.put(`/api/Project/edit/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data", // Đặt header cho FormData
      },
    });
  },
  getProject: (id: string) => {
    return API.get(`/api/Project/${id}`);
  },
  DeleteProject: (id: string) => {
    return API.delete(`/api/Project/${id}`);
  },
  applyToProject: (projectId: string, userId?: string) => {
    const params = userId ? { userId } : {};
    return API.post(`/api/Project/apply/${projectId}`, { userId });
  },
  getActiveProjects: (data: { pageIndex?: number; pageSize?: number }) => {
    return API.get(`/api/Project/active`, {});
  },
  getProjectsByUser: (
    userId: string,

    pageSize?: number,
    pageIndex?: number
  ) => {
    const params = {
      pageIndex,
      pageSize,
    };
    return API.get(`/api/Project/byUser/${userId}/ownedProjects`, {
      params,
    });
  },
  getParticipatedProjectsByUser: (
    userId: string,
    pageIndex?: number,
    pageSize?: number
  ) => {
    const params = {
      pageIndex,
      pageSize,
    };
    return API.get(`/api/Project/byUser/${userId}/participatedProjects`, {
      params,
    });
  },
  //Campaign
  getListCampaign: (data: { pageIndex?: number; pageSize?: number }) => {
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
  getListUserProfile: (data: { pageIndex?: number; pageSize?: number }) => {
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
      AvatarFile: File | null; // Sửa thành File | null để cho phép không có ảnh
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

    // Chỉ thêm AvatarFile nếu nó tồn tại
    if (data.AvatarFile) {
      formData.append("AvatarFile", data.AvatarFile);
    }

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
  updateUserStatus: (userId: string, status: number) => {
    return API.put(`/api/UserProfile/status/${userId}`, status);
  },

  //expense
  getListExpensive: (data: { pageIndex?: number; pageSize?: number }) => {
    return API.post("/api/Expense/filter", data);
  },
  addExpense: (data: { projectId: string; total: number }) => {
    return API.post("/api/Expense/add", data);
  },
  getOneExpense: (id: string) => {
    return API.get(`/api/Expense/${id}`);
  },
  DeleteExpense: (id: string) => {
    return API.delete(`/api/Expense/delete/${id}`);
  },
  editExpense: (
    id: string,
    data: {
      projectId: string;
    },
    expenseId?: string
  ) => {
    const params = expenseId ? { expenseId } : {};
    return API.put(`/api/Expense/edit/${id}`, data, {
      params,
    });
  },
  //ExpenseDetail
  getListExpensiveDetail: (id: string) => {
    return API.get(`/api/ExpenseDetail/listExpenseDetail/${id}`);
  },
  addExpenseDetail: (data: {
    unitPrice: number;
    quantity: number;
    item: string;
    unit: string;
    totalPrice: number;
    expenseId: string;
  }) => {
    return API.post("/api/ExpenseDetail/add", data);
  },
  getOneExpenseDetail: (id: string) => {
    return API.get(`/api/ExpenseDetail/${id}`);
  },
  DeleteExpenseDetail: (id: string) => {
    return API.delete(`/api/ExpenseDetail/delete/${id}`);
  },
  editExpenseDetail: (
    expenseDetailId: string,
    data: {
      unitPrice: number;
      quantity: number;
      item: string;
      unit: string;
      totalPrice: number;
      expenseId: string;
    }
  ) => {
    return API.put(`/api/Expense/edit/${expenseDetailId}`, data);
  },
  //Participant
  getListParticipant: (data: { pageIndex?: number; pageSize?: number }) => {
    return API.post("/api/Participant/filter", data);
  },
  getOneParticipant: (id: string) => {
    return API.get(`/api/Participant/${id}`);
  },
  DeleteParticipant: (id: string) => {
    return API.delete(`/api/Participant/${id}`);
  },
  addParticipant: (data: {
    projectRole: string;
    status: number;
    projectId: string;
    userId: string;
  }) => {
    return API.post("/api/Participant/add", data);
  },
  editParticipant: (
    id: string,
    data: {
      id: string;
      projectRole: string;
      status: number;
      projectId: string;
      userId: string;
    }
  ) => {
    return API.put(`/api/Participant/edit/${id}`, data);
  },

  updateParticipantStatus: (
    projectId: string, // projectId là bắt buộc, truyền vào URL path
    participantId: string, // participantId là bắt buộc, truyền vào URL path
    status: boolean // Trạng thái của người tham gia, truyền trong body
  ) => {
    // Gửi yêu cầu POST tới endpoint với projectId và participantId trong URL path
    return API.post(
      `/api/Participant/updateParticipantStatus/${projectId}/${participantId}`,
      status
    );
  },
  getAllListParticipant: () => {
    return API.get("/api/Participant/listParticipant");
  },

  //Media
  getListProjectMedia: (data: { pageIndex?: number; pageSize?: number }) => {
    return API.post("/api/ProjectMedia/filter", data);
  },
  getOneProjectMedia: (id: string) => {
    return API.get(`/api/ProjectMedia/${id}`);
  },
  addProjectMedia: (
    projectId: string, // ProjectId là bắt buộc
    reportTitle?: string, // ReportTitle là tùy chọn
    description?: string, // Description là tùy chọn
    reportFiles?: File[] // ReportFiles là tùy chọn, danh sách các tệp
  ) => {
    // Tạo FormData để gửi dữ liệu dưới dạng multipart/form-data
    const formData = new FormData();

    // Thêm ProjectId (bắt buộc)
    formData.append("ProjectId", projectId);

    // Thêm ReportTitle nếu có (tùy chọn)
    if (reportTitle) {
      formData.append("ReportTitle", reportTitle);
    }

    // Thêm Description nếu có (tùy chọn)
    if (description) {
      formData.append("Description", description);
    }

    // Thêm ReportFiles nếu có (tùy chọn)
    if (reportFiles && reportFiles.length > 0) {
      reportFiles.forEach((file, index) => {
        formData.append(`ReportFiles`, file);
      });
    }

    // Gửi yêu cầu POST tới endpoint
    return API.post(`/api/ProjectMedia/add`, formData, {
      headers: {
        "Content-Type": "multipart/form-data", // Đảm bảo Content-Type là multipart/form-data
      },
    });
  },

  editProjectMedia: (
    projectMediaId: string, // projectMediaId là bắt buộc, truyền vào URL path
    projectId?: string, // ProjectId là tùy chọn
    reportTitle?: string, // ReportTitle là tùy chọn
    description?: string, // Description là tùy chọn
    NewFiles?: File[], // NewFiles là tùy chọn, danh sách các tệp mới
    replaceFiles?: boolean // ReplaceFiles là tùy chọn, xác định xem có thay thế tệp hay không
  ) => {
    // Tạo FormData để gửi dữ liệu dưới dạng multipart/form-data
    const formData = new FormData();

    // Thêm ProjectId nếu có (tùy chọn)
    if (projectMediaId) {
      formData.append("ID", projectMediaId);
    }
    if (projectId) {
      formData.append("ProjectId", projectId);
    }

    // Thêm ReportTitle nếu có (tùy chọn)
    if (reportTitle) {
      formData.append("ReportTitle", reportTitle);
    }

    // Thêm Description nếu có (tùy chọn)
    if (description) {
      formData.append("Description", description);
    }

    // Thêm NewFiles nếu có (tùy chọn)
    if (NewFiles && NewFiles.length > 0) {
      NewFiles.forEach((file, index) => {
        formData.append(`NewFiles`, file);
      });
    }

    // Thêm ReplaceFiles nếu có (tùy chọn)
    if (typeof replaceFiles === "boolean") {
      formData.append("ReplaceFiles", replaceFiles.toString());
    }

    // Gửi yêu cầu PUT tới endpoint
    return API.put(`/api/ProjectMedia/edit/${projectMediaId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data", // Đảm bảo Content-Type là multipart/form-data
      },
    });
  },
  DeleteProjectMedia: (projectMediaId: string) => {
    return API.delete(`/api/ProjectMedia/delete/${projectMediaId}`);
  },

  //sponsor
  getListSponsor: (data: { pageIndex?: number; pageSize?: number }) => {
    return API.post("/api/Sponsor/filter", data);
  },
  getSponsor: (id: string) => {
    return API.get(`/api/Sponsor/${id}`);
  },
  addSponsor: (data: {
    name: string;
    contactInfo: string;
    address: string;
    contributeType: number;
    notes: string;
  }) => {
    return API.post("/api/Sponsor/add", data);
  },
  editSponsor: (
    id: string,
    data: {
      name: string;
      contactInfo: string;
      address: string;
      contributeType: number;
      notes: string;
    }
  ) => {
    return API.put(`/api/Sponsor/edit/${id}`, data);
  },
  DeleteSponsor: (id: string) => {
    return API.delete(`/api/Sponsor/${id}`);
  },
  //Report
  getReport: () => {
    return API.get("/api/AdminReport/monthlyReport");
  },
};
