import React, { useEffect, useRef, useState } from "react";
import ToggleMenu from "../../Assets/Image/toggleMenu.svg";
import { useNavigate } from "react-router-dom";
import "./Menu.scss";
import { filterMenuItemsByRole, useMenuItems } from "./Hooks/useMenuItems";
import Arrow from "../../Assets/Image/ArrowDown.svg";
import { useDispatch } from "react-redux";
import { menuActions } from "../../Reduxs/OptionsMenu/OptionsMenuSlice";
import { statusMenuActions } from "../../Reduxs/OptionsMenu/StatusMenuSlice";
import { useAppSelector } from "../../store";
import { searchAction } from "../../Reduxs/FilterTable/SearchSlice";

const Menu: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);
  const [selectedSubItemIndexes, setSelectedSubItemIndexes] = useState<
    number[]
  >([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isFixed, setIsFixed] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null); // Thêm ref cho menu

  const currentMenuOption = useAppSelector(
    (state) => state.menuStore.indexOption
  );

  const userRole = useAppSelector((state) => state.authStore.role);

  const menuItems = useMenuItems();
  const filteredMenuItems = filterMenuItemsByRole(menuItems, userRole);

  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );

  const handleMenuOptions = (index: number) => {
    const item = filteredMenuItems[index];
    setIsOpen(true);
    if (item.subItems && item.subItems.length > 0) {
      setOpenIndexes((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index]
      );
    } else if (item.path) {
      console.log("Điều hướng đến:", item.path);
      navigate(item.path);
      dispatch(menuActions.setIndexOption(index));
      setIsOpen(false); // Đóng menu khi chọn mục chính không có subItem
    } else {
      console.log("Lỗi: Không có đường dẫn để điều hướng!");
    }
  };

  const handleSubItemClick = (
    path: string,
    index: number,
    subIndex: number
  ) => {
    navigate(path);
    dispatch(menuActions.setIndexOption(index));
    dispatch(searchAction.setCurrentPageIndexST(1));
    setSelectedSubItemIndexes((prev) => {
      const newSelectedIndexes = Array(filteredMenuItems.length).fill(null);
      newSelectedIndexes[index] = subIndex;
      return newSelectedIndexes;
    });
    setIsOpen(false); // Đóng menu khi chọn subItem
    setOpenIndexes([]); // Đóng tất cả các submenu
  };

  const toggleMenuBottom = () => {
    if (isOpen) {
      setOpenIndexes([]);
    }
    setIsOpen((prev) => !prev);

    if (!isOpen) {
      setOpenIndexes([currentMenuOption ? currentMenuOption : 0]);
    }
  };

  useEffect(() => {
    dispatch(statusMenuActions.setMenustatus(isOpen));
  }, [isOpen, dispatch]);

  // Thêm effect để xử lý nhấp ra ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        isOpen
      ) {
        setIsOpen(false);
        setOpenIndexes([]); // Đóng tất cả các submenu
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      className={`menu-container-${isOpen ? "open" : "closed"}`}
      ref={menuRef}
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
              <span
                className={`arrow-${
                  openIndexes.includes(index) ? "icon-open" : "icon-close"
                }`}
              >
                {item.arrow === true && <img src={Arrow} alt="arrow" />}
              </span>
            </div>

            <div
              className={`submenu-container-${
                openIndexes.includes(index) && item.subItems ? "open" : "closed"
              }`}
            >
              {item.subItems && (
                <div
                  className={`submenu-${
                    openIndexes.includes(index) && item.subItems
                      ? "open"
                      : "close"
                  } `}
                >
                  {item.subItems.map((subItem, subIndex) => (
                    <div
                      key={subIndex}
                      className={`submenu-item-${
                        openIndexes.includes(index) && item.subItems
                          ? "open"
                          : "close"
                      }`}
                    >
                      {subIndex < item.subItems?.length! - 1 && (
                        <div className="overlay" />
                      )}

                      <div
                        className={`title-text-${
                          openIndexes.includes(index) && item.subItems
                            ? "open"
                            : "close"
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
          </div>
        ))}
      </div>
      <div className={`icon-bottom-menu`}>
        <img src={ToggleMenu} alt="Menu" onClick={toggleMenuBottom} />
      </div>
    </div>
  );
};

export default Menu;
