import ProjectUser from "../../../Assets/Image/projectcolor.svg";
import Project from "../../../Assets/Image/project.svg";
import Home from "../../../Assets/Image/home.svg";
import PJResults from "../../../Assets/Image/pj-result.svg";
import AllProject from "../../../Assets/Image/file-multiple.svg";
import User from "../../../Assets/Image/User.svg";
import Campaign from "../../../Assets/Image/campain.svg";
import Statistics from "../../../Assets/Image/Statistic.svg";
import { useAppSelector } from "../../../store";

interface subItems {
  title: string;
  path: string;
  role?: string;
  icon?: JSX.Element;
}

export interface MenuItem {
  title: string;
  icon: JSX.Element;
  subItems?: subItems[];
  role: string;
  path?: string;
  arrow: boolean;
}

export const useMenuItems = (): MenuItem[] => {
  const userId = useAppSelector((state) => state.ProfileStore.userId);

  return [
    {
      title: "Home",
      icon: <img src={Home} alt="Home" />,
      path: "/Home",
      role: "user",
      arrow: false,
    },
    {
      title: "Project Management",
      icon: <img src={ProjectUser} alt="Project Management" />,
      subItems: [
        {
          title: "My Project",
          path: userId ? `/my-project/${userId}` : "/my-project",
        },
        {
          title: "Project Participated",
          path: userId
            ? `/ParticipantProject/${userId}`
            : "/ParticipantProject",
        },
      ],
      role: "User",
      arrow: true,
    },
    {
      title: "Project Result",
      icon: <img src={PJResults} alt="Project result" />,
      path: "/ProjectResult",
      role: "User",
      arrow: false,
    },
    {
      title: "All Project",
      icon: <img src={AllProject} alt="All project" />,
      path: "/AllProject",
      role: "User",
      arrow: false,
    },
    {
      title: "User Management",
      icon: <img src={User} alt="User" />,
      subItems: [{ title: "List Account", path: "/list-account" }],
      role: "Admin",
      arrow: true,
    },
    {
      title: "Project Management",
      icon: <img src={Project} alt="Project" />,
      subItems: [
        { title: "List Project", path: "/List-project" },
        { title: "My Project", path: "/my-project" },
        { title: "Sponsors", path: "/list-sponsors" },
        { title: "Expense", path: "/list-expense" },
      ],
      role: "Admin",
      arrow: true,
    },
    {
      title: "Campaign Management",
      icon: <img src={Campaign} alt="Campaign" />,
      subItems: [{ title: "List Campaign", path: "/list-Campaign" }],
      role: "Admin",
      arrow: true,
    },
    {
      title: "Statistics Management",
      icon: <img src={Statistics} alt="Statistics" />,
      subItems: [{ title: "Statistics", path: "/list-Statistics" }],
      role: "Admin",
      arrow: true,
    },
  ];
};

// Hàm lọc Options theo role
export const filterMenuItemsByRole = (
  menuItems: MenuItem[],
  userRole: string
): MenuItem[] => {
  // Nếu userRole không phải 'admin' hoặc 'user', gán mặc định là 'user'
  const normalizedRole = ["admin", "user"].includes(userRole.toLowerCase())
    ? userRole.toLowerCase()
    : "user";
  return menuItems
    .filter((item) => item.role.toLowerCase() === normalizedRole) // Lọc mục cha
    .map((item) => ({
      ...item,
      subItems: item.subItems
        ? item.subItems.filter(
            (subItem) =>
              !subItem.role ||
              subItem.role.toLowerCase() === userRole.toLowerCase()
          ) // Lọc subItems
        : undefined,
    }));
};
