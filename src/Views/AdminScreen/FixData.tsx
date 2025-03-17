import { Project } from "./ProjectManagement/ListProject";

interface Option {
  value: string;
  label: string;
  active?: boolean;
}
const fakeData = [
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },

  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
  {
    id: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    projectID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    UserID: "d7157bd3-7c6a-4693-a09b-08dd6208d596",
    ProjectRole: "Leader",
    status: 0,
  },
];

const tableHeaders = [
  { label: "ID", value: "Id" },
  { label: "User ID", value: "UserId" },
  { label: "CampaignID", value: "CampaignID" },
  { label: "Title", value: "Title" },
  { label: "Description", value: "Description" },
  { label: "Duration", value: "Duration" },
  { label: "StartDate", value: "StartDate" },
  { label: "EndDate", value: "EndDate" },
  { label: "Address", value: "Address" },
  { label: "Member", value: "Member" },
  { label: "LimitedMember", value: "LimitedMember" },
  { label: "Status", value: "Status" },
];

const fakeCampaigns: Option[] = [
  {
    value: "8b1e28c2-1d85-4200-a8a5-8e56e4fd9386",
    label: "Campaign 42",
  },
  {
    value: "86084d49-34cd-41fb-a6db-f77db558194f",
    label: "Campaign 29",
  },
  {
    value: "e10c76f4-fa13-41cc-9932-a6c8e8376cd7",
    label: "Campaign 6",
  },
];
const fixedStatusAdmin: Option[] = [
  { value: "0", label: "Pending" },
  { value: "1", label: "InProgress" },
  { value: "2", label: "Completed" },
  { value: "3", label: "Rejected" },
];
const fixedStatus: Option[] = [
  // { value: "0", label: "Pending" },
  { value: "1", label: "InProgress" },
  { value: "2", label: "Completed" },
  // { value: "3", label: "Rejected" },
];
const fixedStatusPending: Option[] = [
  { value: "0", label: "Pending" },
  { value: "3", label: "Rejected" },
];
const fixedStatusXCampaign: Option[] = [
  { value: "0", label: "Ongoing" },
  { value: "1", label: "Completed" },
];
const fixedStatusReject: Option[] = [{ value: "3", label: "Rejected" }];

export {
  fakeData,
  tableHeaders,
  fakeCampaigns,
  fixedStatus,
  fixedStatusAdmin,
  fixedStatusPending,
  fixedStatusReject,
  fixedStatusXCampaign,
};
