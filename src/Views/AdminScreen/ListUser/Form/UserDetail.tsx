import React, { useEffect, useState } from "react";
import Button from "../../../../Components/Button/Button";
import "./Form.scss";
import useUserDetailData from "../data/useUserDetailData";
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";
import Input from "../../../../Components/Input/Input";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  id: string;
};
interface UserprofileType {
  id: string;
  avatar: string; // Có thể undefined hoặc không có
  status: number | null;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string; // Có thể undefined hoặc không có
  dateOfBirth: string;
  gender: number | null;
  address: string;
  bio: string;
  language: string;
  education: string;
  skill: string;
  experience: string;
  certificate: string;
}
const FormUserDetail: React.FC<Props> = ({ onClose, isOpen, id }) => {
  const { profile, refetch } = useUserDetailData(id);
  console.log("id", id);
  const [formData, setFormData] = useState<UserprofileType>({
    id: "",
    avatar: "",
    status: null,
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: null,
    address: "",
    bio: "",
    language: "",
    education: "",
    skill: "",
    experience: "",
    certificate: "",
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ:", dateString);
      return "Invalid Date";
    }
    return `${date.getDate().toString().padStart(2, "0")}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}/${date.getFullYear()}`;
  };
  //   useEffect(() => {
  //     if (isOpen) {
  //       refetch();
  //     }
  //   }, [isOpen]);
  useEffect(() => {
    if (isOpen && profile) {
      setFormData((prev) => ({
        ...prev,
        id: profile.id,
        avatar: profile.avatar,
        status: profile.status,
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email,
        phoneNumber: profile.phoneNumber,
        dateOfBirth: profile.dateOfBirth,
        gender: profile.gender,
        address: profile.address,
        bio: profile.bio,
        language: profile.language,
        education: profile.education,
        skill: profile.skill,
        experience: profile.experience,
        certificate: profile.certificate,
      }));
    }
  }, [isOpen, profile]);

  const ClosedModal = () => {
    onClose();
  };

  const getIframeUrl = (logo?: string) => {
    if (!logo) return "https://via.placeholder.com/200"; // URL mặc định nếu không có logo
    if (logo.includes("drive.google.com")) {
      const id = logo.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : logo;
    }
    return logo;
  };
  return (
    <div className="DetailUsser">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>
            {profile?.firstName} {profile?.lastName}
          </h1>
          <div className="form-container">
            <div className="infor-project">
              <div className="project-logo">
                {profile?.avatar.includes("drive.google.com") ? (
                  <iframe
                    width="200"
                    height="200"
                    src={getIframeUrl(profile.avatar)}
                    title="profile Avatar"
                    style={{ border: "none", borderRadius: "50%" }}
                  />
                ) : (
                  <img
                    src={profile ? getIframeUrl(profile.avatar) : ImageBg}
                    alt="profile Avatar"
                    width="200"
                    height="200"
                    style={{ border: "none", borderRadius: "50%" }}
                  />
                )}
              </div>

              <div className="item">
                Bio: <span>{profile?.bio}</span>
              </div>
              {/* <div className="item">
                User ID: <span>{profile?.userId}</span>
              </div>
              <div className="item">
                Member: <span>{profile?.member}</span>
              </div> */}
            </div>
            <div className="form-input-pending">
              <div className="input-colum">
                <div className="input-long">
                  <div className="item-input">
                    <h2>Full Name</h2>
                    <span>
                      {profile?.firstName} {profile?.lastName}
                    </span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Address</h2>
                    <span>{profile?.address}</span>
                  </div>
                  <div className="item-input">
                    <h2>Education</h2>
                    <span>{profile?.education}</span>
                  </div>
                  <div className="item-input">
                    <h2>Experience</h2>
                    <span>{profile?.experience}</span>
                  </div>
                  <div className="item-input">
                    <h2>Skills</h2>
                    <span>{profile?.skill}</span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Certificate</h2>
                    <span>{profile?.certificate}</span>
                  </div>
                </div>

                <div className="input-short">
                  <div className="item-input">
                    <h2 className="pending">Status</h2>
                    <span>{profile?.status == 0 ? "Active" : "Inative"}</span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Language</h2>
                    <span>{profile?.language}</span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Email</h2>
                    <span>{profile?.email}</span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Phone</h2>
                    <span>{profile?.phoneNumber}</span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">DoB</h2>
                    <span>
                      {profile?.dateOfBirth
                        ? formatDate(profile?.dateOfBirth)
                        : "Null"}
                    </span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Gender</h2>
                    <span>
                      {profile?.gender === 0
                        ? "Male"
                        : profile?.gender === 1
                        ? "Female"
                        : profile?.gender === 2
                        ? "Other"
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="item-input-description">
                {/* <div className="description">
                  <h2>Bio</h2>
                  <Input
                    as="textarea"
                    onChange={() => {}}
                    placeHolder=""
                    value={profile?.bio}
                    disable
                  />
                </div> */}
              </div>
            </div>
          </div>
          <div className="form-btn">
            {/* <Button
              label="Reject"
              onClick={handleReject}
              className="btn-exit"
            /> */}
            <Button label="OK" onClick={() => {}} className="btn-delete" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormUserDetail;
