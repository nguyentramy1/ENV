import { Navigate } from "react-router-dom";
import LoginPage from "../Views/Login/LoginPage";
import SignUpPage from "../Views/Login/signup";
import ComingSoon from "../Views/ComingSoon/ComingSoon";
import ErrorPage from "../Views/Error/error-page";
import ListProject from "../Views/AdminScreen/ProjectManagement/ListProject";
import ListMember from "../Views/AdminScreen/ProjectManagement/ListMember";
import Home from "../Views/UserScreen/Home/Home";
import Welcome from "../Views/Welcome/Welcome";
import ProjectDetails from "../Views/UserScreen/All Project/projectDetails/ProjectDetails";
import Profile from "../Views/UserScreen/Profile/Profile";
import ProjectPage from "../Views/UserScreen/All Project/ProjectPage";
import MyProject from "../Views/UserScreen/All Project/My project/MyProject";
import ListCampaign from "../Views/AdminScreen/CampaignManagement/ListCampaign";
import MemberProfile from "../Views/AdminScreen/ProjectManagement/MemberProfile";
import ListExpense from "../Views/AdminScreen/Expense/ListExpense";
import ListUserProfile from "../Views/AdminScreen/ListUser/ListUser";
import ProjectReport from "../Views/AdminScreen/ProjectManagement/ProjectReport";
import ListMyProject from "../Views/AdminScreen/MyProject/ListMyProject";
import ParticipantProject from "../Views/UserScreen/All Project/ParticipantProject/ParticipantProject";
import ExpenseDetail from "../Views/AdminScreen/Expense/ExpenseDetail";
import Reportlist from "../Views/UserScreen/ProjectReport/Reportlist";
import ListSponsor from "../Views/AdminScreen/Sponsor/ListSponsor";
import ReportDetail from "../Views/UserScreen/ProjectReport/ReportDetail";
import Statistic from "../Views/AdminScreen/Report/Statistic";
const routerManage = () => {
  const routerAdmin = [
    {
      path: "*",
      element: <ErrorPage />,
    },
    {
      path: "/Login",
      element: <Navigate to={"/Welcome"} />,
    },
    {
      path: "/Signup",
      element: <Navigate to={"/Welcome"} />,
    },
    {
      path: "/my-project",
      element: <ListMyProject />,
    },
    {
      path: "/Comingsoon",
      element: <ComingSoon />,
    },
    {
      path: "/List-project",
      element: <ListProject />,
    },
    {
      path: "/Welcome",
      element: <Welcome />,
    },
    {
      path: "/ListMember/:ProjectId",
      element: <ListMember />,
    },
    {
      path: "/ProfileMember/:UserID",
      element: <MemberProfile />,
    },

    {
      path: "/AllProject",
      element: <ProjectPage />,
    },
    {
      path: "/list-expen-detail/:ExpenseId",
      element: <ExpenseDetail />,
    },
    {
      path: "/ProjectReport/:ProjectId",
      element: <ProjectReport />,
    },
    {
      path: "/list-campaign",
      element: <ListCampaign />,
    },
    {
      path: "/list-expense",
      element: <ListExpense />,
    },
    {
      path: "/list-account",
      element: <ListUserProfile />,
    },
    {
      path: "/Profile",
      element: <Profile />,
    },
    {
      path: "/list-sponsors",
      element: <ListSponsor />,
    },

    {
      path: "/list-Statistics",
      element: <Statistic />,
    },
  ];
  const routerUser = [
    {
      path: "*",
      element: <ErrorPage />,
    },
    {
      path: "/Login",
      element: <Navigate to={"/Home"} />,
    },
    {
      path: "/Signup",
      element: <Navigate to={"/Comingsoon"} />,
    },
    {
      path: "/Comingsoon",
      element: <ComingSoon />,
    },
    {
      path: "/Home",
      element: <Home />,
    },
    {
      path: "/Profile",
      element: <Profile />,
    },
    {
      path: "/AllProject",
      element: <ProjectPage />,
    },
    {
      path: "/ProjectDetails/:ProjectId",
      element: <ProjectDetails />,
    },
    {
      path: "/My-project/:UserId",
      element: <MyProject />,
    },
    {
      path: "/ParticipantProject/:UserId",
      element: <ParticipantProject />,
    },
    {
      path: "/ProjectResult",
      element: <Reportlist />,
    },
    {
      path: "/ProjectResult/:id",
      element: <ReportDetail />,
    },
  ];

  const routerLogin = [
    {
      path: "*",
      element: <Navigate to={"/Login"} />,
    },
    {
      path: "/Login",
      element: <LoginPage />,
    },
    {
      path: "/Signup",
      element: <SignUpPage />,
    },
    {
      path: "/Home",
      element: <Home />,
    },
  ];

  return { routerLogin, routerAdmin, routerUser };
};

export default routerManage;
