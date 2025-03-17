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
  }) => {
    return API.post("/api/Project/add", data);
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
};
