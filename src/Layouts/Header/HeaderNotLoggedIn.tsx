import React, { useState } from "react";
import "./Header.scss";
import LogoHeader from "../../Assets/Image/LogoText.svg";
import { useAppDispatch, useAppSelector } from "../../store";
import { useNavigate } from "react-router-dom";

const HeaderNotLoggedIn = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handlelogin = () => {
    navigate("/login");
  };

  const handleSignup = () => {
    navigate("/signup");
  };
  const handleGoHome = () => {
    navigate("/Home");
  };

  return (
    <div className="header-user-container">
      <img
        className="LogoWeb"
        src={LogoHeader}
        alt="Logo_"
        onClick={handleGoHome}
      />
      <div className="navigate-control">
        <div className="login-label" onClick={handlelogin}>
          <p>Login </p>
        </div>
        <p> / </p>
        <div className="Signup-label" onClick={handleSignup}>
          <p> Signup</p>
        </div>
      </div>
    </div>
  );
};

export default HeaderNotLoggedIn;
