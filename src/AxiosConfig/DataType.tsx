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
export interface UserProfile {
  id: string;
  avatar: string;
  status: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: number;
  address: string;
  bio: string;
  language: string;
  education: string;
  skill: string;
  experience: string;
  certificate: string;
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
  applicationStatus: number;
  groupLink: string;
  reason: string | null;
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
export interface ParticipantProject {
  projectId: string;
  title: string;
  participants: Participant[];
}
export interface Statistic {
  month: string;
  totalProjects: number;
  projectStatusCounts: {
    Pending: number;
    InProgress: number;
    Completed: number;
    Rejected: number;
  };
  userAccessCount: number;
  campaignCount: number;
  campaignProjectCount: number;
  completionRate: number;
}
export interface Participant {
  id: string;
  projectRole: string;
  status: number;
  projectId: string;
  userId: string;
  fullName: string;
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
export interface Expense {
  id: string;
  projectId: string;
  total: number;
  title: string;
}
// export interface ListExpenseDetail {
//   expenseId: string;
//   listExpenseDetails: ExpenseDetail[];
// }
export interface ListExpenseDetail {
  expenseId: string;
  total: number;
  listExpenseDetails: ExpenseDetail[];
}
export interface ExpenseDetail {
  id: string;
  unitPrice: number;
  quantity: number;
  item: string;
  unit: string;
  totalPrice: number;
  expenseId: string;
}
export interface ProjectMedia {
  id: string;
  reportFiles: [];
  reportTitle: string;
  description: string;
  projectId: string;
  projectTitle: string;
}
export interface Sponsor {
  id: string;
  name: string;
  contactInfo: string;
  address: string;
  contributeType: number;
  notes: string;
}
// export interface ProjectMedia {
//   id: string;
//   reportFile: string;
//   reportTitle: string;
//   description: string;
//   projectId: string;
// }
