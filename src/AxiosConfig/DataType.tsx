export type apiResponse<T> = {
  statusCode: string;
  message: string;
  data: T;
};
export interface DataLoginType {
  refreshToken: string;
  accessToken: string;
  fullName: string;
  role: string;
}
export interface AuthInfor {
  isAuth: boolean;
  info: DataLoginType | null;
  role: string;
}
export interface Profile {
  fullname: string;
  userId: string;
}
export interface Project {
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
export interface Member {
  id: string;
  projectID: string;
  UserID: string;
  ProjectRole: string;
  status: number;
}
export interface Campaign {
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
export type apiResponseListData<T> = {
  items: T[];
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

export type ProjectList = Project[];
export type ResponeProjectList<T> = {
  items: T;
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

export type resultType = {
  success: boolean;
  code: number;
  message: string;
};

export interface nullData {}
export interface Option {
  value: string;
  label: string;
  active?: boolean;
}
