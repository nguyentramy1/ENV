import React, { useEffect, useState, useRef } from "react";
import ToggleMenu from "../../Assets/Image/toggleMenu.svg";
import { useNavigate } from "react-router-dom";
import "./Menu.scss";
import { filterMenuItemsByRole, useMenuItems } from "./Hooks/useMenuItems";
import { useDispatch } from "react-redux";
import { menuActions } from "../../Reduxs/OptionsMenu/OptionsMenuSlice";
import { statusMenuActions } from "../../Reduxs/OptionsMenu/StatusMenuSlice";
import { useAppSelector } from "../../store";
import { ChevronDown } from "lucide-react";

const MenuUser: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);
  const [selectedSubItemIndexes, setSelectedSubItemIndexes] = useState<
    number[]
  >([]);
  const [isOpen, setIsOpen] = useState<boolean>(true); // Mở mặc định cho menu ngang
  const menuRef = useRef<HTMLDivElement>(null); // Ref để tham chiếu đến menu container

  const currentMenuOption = useAppSelector(
    (state) => state.menuStore.indexOption
  );
  const userRole = useAppSelector((state) => state.authStore.role);

  const menuItems = useMenuItems();
  const filteredMenuItems = filterMenuItemsByRole(menuItems, userRole);

  const handleMenuOptions = (index: number) => {
    const item = filteredMenuItems[index];
    if (item.subItems && item.subItems.length > 0) {
      setOpenIndexes((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index]
      );
    } else if (item.path) {
      navigate(item.path);
      dispatch(menuActions.setIndexOption(index));
    }
  };

  const handleSubItemClick = (
    path: string,
    index: number,
    subIndex: number
  ) => {
    navigate(path);
    dispatch(menuActions.setIndexOption(index));
    setSelectedSubItemIndexes((prev) => {
      const newSelectedIndexes = Array(filteredMenuItems.length).fill(null);
      newSelectedIndexes[index] = subIndex;
      return newSelectedIndexes;
    });
    setOpenIndexes([]); // Chỉ đóng submenu
  };

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
    if (!isOpen) {
      setOpenIndexes([currentMenuOption || 0]);
    } else {
      setOpenIndexes([]);
    }
  };

  // Đóng submenu khi nhấp ra ngoài, không ảnh hưởng đến isOpen
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenIndexes([]); // Chỉ đóng submenu
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    dispatch(statusMenuActions.setMenustatus(isOpen));
  }, [isOpen, dispatch]);

  return (
    <div
      ref={menuRef} // Gắn ref vào container chính của menu
      className={`menu-row-container-${isOpen ? "open" : "closed"}`}
    >
      <div className={`menu-${isOpen ? "open" : "closed"}`}>
        {filteredMenuItems.map((item, index) => (
          <div key={index} className="menu-item">
            <div
              className="menu-title"
              onClick={() => handleMenuOptions(index)}
            >
              <div className="title">
                <span className="menu-icon">{item.icon}</span>
                <span className="label">{item.title}</span>
              </div>
              {item.subItems && item.arrow && (
                <span
                  className={`arrow-${
                    openIndexes.includes(index) ? "icon-open" : "icon-close"
                  }`}
                >
                  <ChevronDown color="#1cb4a2" />
                </span>
              )}
            </div>

            {item.subItems && (
              <div
                className={`submenu-${
                  openIndexes.includes(index) ? "open" : "close"
                }`}
              >
                {item.subItems.map((subItem, subIndex) => (
                  <div
                    key={subIndex}
                    className={`submenu-item-${
                      openIndexes.includes(index) ? "open" : "close"
                    }`}
                  >
                    <div
                      className={`title-text-${
                        openIndexes.includes(index) ? "open" : "close"
                      }`}
                      onClick={() =>
                        handleSubItemClick(subItem.path, index, subIndex)
                      }
                    >
                      <p
                        className={`text ${
                          selectedSubItemIndexes[index] === subIndex
                            ? "selected"
                            : ""
                        }`}
                      >
                        {subItem.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuUser;
