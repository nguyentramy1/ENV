import React, { useState } from "react";
import "./Header.scss";
import LogoHeader from "../../Assets/Image/LogoText.svg";
import { useAppDispatch, useAppSelector } from "../../store";
import { authActions } from "../../Reduxs/Auth/AuthSlice";
import { apiService } from "../../AxiosConfig/apiService";
import Loading from "../../Components/AnimationLoading/Loading";
import { useNavigate } from "react-router-dom";
import { setTokenHeader } from "../../AxiosConfig/axiosConfig";
import { apiResponse, nullData } from "../../AxiosConfig/DataType";
import ReactDOM from "react-dom";
import ConfirmForm from "../../Components/Notification/ModalNotice/ConfirmForm";
import { noticeActions } from "../../Reduxs/Notification/Notification";

const Header = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const fullname = useAppSelector((state) => state.ProfileStore.fullname);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const handleProfile = () => {
    navigate("/profile");
  };

  const handleGoHome = () => {
    navigate("/Welcome");
  };

  const confirmPopup = () => {
    setConfirmLogout(true);
  };

  const handleLogout = async () => {
    setConfirmLogout(false);
    setLoading(true);
    try {
      const isLogout =
        (await apiService.logout()) as unknown as apiResponse<nullData>;
      setTokenHeader(null);
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("refreshToken");
      dispatch(noticeActions.setNotificationSuccess("Logout successful !"));
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      alert("Something went wrong!");
      let message = "Something went wrong!";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      dispatch(noticeActions.setNotification(message));
      dispatch(noticeActions.setIsShowNotice(true));
    }
    setLoading(false);
    dispatch(authActions.setAuth(false));
  };

  return (
    <div className="header-container">
      <img
        className="LogoWeb"
        src={LogoHeader}
        alt="Logo_"
        onClick={handleGoHome}
      />
      <div className="account-control">
        <div className="account-label" onClick={handleProfile}>
          <div className="UserName">
            <p>{fullname ? fullname : "No Info"}</p>
          </div>
          {/* <img src={Account} alt="account" /> */}
          <div className="ImgAccount"></div>
        </div>
        <div className={`logout-btn ${isLoading ? "loading" : ""} `}>
          {/* <img src={Logout} alt="Logout" onClick={confirmPopup} /> */}
          <div className="logoutIcon" onClick={confirmPopup} />
        </div>
        {isLoading && (
          <div className={`Loading-cover ${isLoading ? "active" : ""}`}>
            {isLoading && (
              <div className="modal">
                <Loading />
              </div>
            )}
          </div>
        )}
        {ReactDOM.createPortal(
          <ConfirmForm
            isOpen={confirmLogout}
            onClose={() => setConfirmLogout(false)}
            confirm={handleLogout}
            dataType="logout"
          />,
          document.body
        )}
      </div>
    </div>
  );
};

export default Header;
