import React, { useEffect } from "react";
import "./Welcome.scss";
import Button from "../../Components/Button/Button";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import NoticeError from "../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../Reduxs/Notification/Notification";

const Welcome = () => {
  const navigate = useNavigate();
  const handleOnPress = () => {
    return alert("success!");
  };
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.noticeStore.notifiaction);
  const success = useAppSelector(
    (state) => state.noticeStore.notifiactionSuccess
  );

  const isShowNoticeError = useAppSelector(
    (state) => state.noticeStore.isShowNotice
  );
  const isShowNoticeSuccess = useAppSelector(
    (state) => state.noticeStore.isShowNoticeSuccess
  );
  const handleCloseNotice = () => {
    dispatch(noticeActions.setIsShowNotice(false));
    dispatch(noticeActions.setIsShowNoticeSuccess(false));
  };
  // Xử lý hiển thị thông báo và tự động tắt sau 10s
  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 3000);
    }
  }, [isShowNoticeError, isShowNoticeSuccess]);

  return (
    <div className="Welcome-container">
      <div
        className={`notice-success ${isShowNoticeSuccess ? "open" : "close"}`}
      >
        <NoticeSuccess
          successNotice={success ? success : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeSuccess}
        />
      </div>
      <div className={`notice-error ${isShowNoticeError ? "open" : "close"}`}>
        <NoticeError
          errorNotice={error ? error : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeError}
        />
      </div>
      <h1 className="title">Welcome !</h1>
      <p className="description">
        Welcome back, start your work with one of the options below.
      </p>
      <div className="btn-container">
        <Button
          className="nav-btn"
          onClick={() => {
            navigate("/list-account");
          }}
          label="List account"
        ></Button>
        <Button
          className="nav-btn"
          onClick={() => {
            navigate("/my-project");
          }}
          label="My project"
        ></Button>
        <Button
          className="nav-btn"
          onClick={() => {
            navigate("/list-project");
          }}
          label="List project"
        ></Button>
        <Button
          className="nav-btn"
          onClick={() => {
            navigate("/list-campaign");
          }}
          label="List campaign"
        ></Button>
        <Button
          className="nav-btn"
          onClick={() => {
            navigate("/list-Statistics");
          }}
          label="Statistic"
        ></Button>
      </div>
      <div className="Img"></div>
    </div>
  );
};

export default Welcome;
