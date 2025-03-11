import API from "./axiosConfig";
import { infoType, registerUser } from "./DataType";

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

  ///////////////////
};
