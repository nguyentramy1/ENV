import "./Profile.scss";
import { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import useUserProfile from "./UseProfile/useUserProfile";
import { useAppSelector } from "../../../store";
import { UserProfile } from "../../../AxiosConfig/DataType";
import Input from "../../../Components/Input/Input";
import imgDefaul from "../img/Group 2411.svg";

const Profile = () => {
  const userId = useAppSelector((state) => state.ProfileStore.userId);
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
  const getIframeUrl = (avatar?: string) => {
    if (!avatar) return "https://via.placeholder.com/200"; // URL mặc định nếu không có avatar
    if (avatar.includes("drive.google.com")) {
      const id = avatar.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : avatar;
    }
    return avatar;
  };
  const { profile, loading, error, refetch } = useUserProfile(userId);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>({
    id: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: 2,
    address: "",
    email: "",
    phoneNumber: "",
    avatar: "",
    education: "",
    experience: "",
    certificate: "",
    skill: "",
    language: "",
    bio: "",
    status: 0,
  });
  const displayGender = (gender: number) =>
    gender === 0 ? "Nam" : gender === 1 ? "Nữ" : gender === 2 ? "Khác" : "N/A";
  useEffect(() => {
    if (profile) {
      setFormData({
        id: profile.id ?? "",
        firstName: profile.firstName ?? "",
        lastName: profile.lastName ?? "",
        dateOfBirth: profile.dateOfBirth ?? "",
        gender: profile.gender ?? 2,
        address: profile.address ?? "",
        email: profile.email ?? "",
        phoneNumber: profile.phoneNumber ?? "",
        avatar: profile.avatar ?? "",
        education: profile.education ?? "",
        experience: profile.experience ?? "",
        certificate: profile.certificate ?? "",
        skill: profile.skill ?? "",
        language: profile.language ?? "Vietnamese",
        bio: profile.bio ?? "",
        status: profile.status ?? 0,
      });
    }
  }, [profile]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value ?? "",
    }));
  };

  const handleSave = async () => {
    setIsEditing(false);
    await refetch();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!formData) return <p>No profile data</p>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="avatar">
          <iframe
            width="200"
            height="200"
            src={getIframeUrl(profile?.avatar)}
            title="Profile Avatar"
            style={{ border: "none", borderRadius: "50%" }} // Làm tròn iframe
            onError={(e) =>
              console.log("Lỗi tải iframe từ:", profile?.avatar, e)
            }
          />
        </div>
        <h2 className={isEditing ? "centered" : ""}>
          My profile{" "}
          {!isEditing && (
            <FaEdit className="edit-icon" onClick={() => setIsEditing(true)} />
          )}
        </h2>
      </div>

      <div className="profile-section">
        <h3>Bio</h3>
        {isEditing ? (
          <Input
            placeHolder="bio"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e })}
            className="info"
          />
        ) : (
          <p>{formData.bio}</p>
        )}
      </div>

      <div className="profile-section">
        <h3>Personal information</h3>
        <div className="info-grid">
          {isEditing ? (
            <>
              <Input
                placeHolder="First name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e })}
                className="info"
              />
              <Input
                placeHolder="Last name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e })}
                className="info"
              />
              <Input
                placeHolder="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e })}
                className="info"
              />

              <select
                name="gender"
                value={formData.gender}
                onChange={(e) =>
                  setFormData({ ...formData, gender: Number(e.target.value) })
                }
              >
                <option value={0}>Nam</option>
                <option value={1}>Nữ</option>
                <option value={2}>Khác</option>
              </select>

              <Input
                placeHolder="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e })}
                className="info"
              />

              <Input
                placeHolder="Phone Number"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e })}
                className="info"
              />

              <Input
                placeHolder="Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e })}
                className="info"
              />
            </>
          ) : (
            <>
              <p>
                <strong>First name:</strong> {formData.firstName}
              </p>
              <p>
                <strong>Last name:</strong> {formData.lastName}
              </p>
              <p>
                <strong>Date of birth:</strong>{" "}
                {formatDate(formData.dateOfBirth)}
              </p>
              <p>
                <strong>Gender:</strong> {formData.gender}
              </p>
              <p>
                <strong>Email:</strong> {formData.email}
              </p>
              <p>
                <strong>Phone:</strong> {formData.phoneNumber}
              </p>
              <p>
                <strong>Address:</strong> {formData.address}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="profile-section">
        <h3>Education, skills and certificate</h3>
        {isEditing ? (
          <>
            <p>
              <strong>Education:</strong>
            </p>
            <Input
              placeHolder="Education"
              value={formData.education}
              onChange={(e) => setFormData({ ...formData, education: e })}
              className="info"
            />

            <p>
              <strong>Experience:</strong>
            </p>
            <Input
              placeHolder="Experience"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e })}
              className="info"
            />

            <p>
              <strong>Certificate:</strong>
            </p>
            <Input
              placeHolder="Certificate"
              value={formData.certificate}
              onChange={(e) => setFormData({ ...formData, certificate: e })}
              className="info"
            />

            <p>
              <strong>Skills:</strong>
            </p>
            <Input
              type="text"
              placeHolder="Skill"
              value={formData.skill}
              onChange={(e) => setFormData({ ...formData, skill: e })}
              className="info"
            />
          </>
        ) : (
          <>
            <p>
              <strong>Education:</strong> {formData.education}
            </p>
            <p>
              <strong>Experience:</strong> {formData.experience}
            </p>
            <p>
              <strong>Certificate:</strong> {formData.certificate}
            </p>
            <p>
              <strong>Skills:</strong> {formData.skill}
            </p>
          </>
        )}
      </div>

      <div className="profile-section">
        <h3>Language</h3>
        {isEditing ? (
          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
          >
            <option value="Vietnamese">Vietnamese</option>
            <option value="English">English</option>
            <option value="French">French</option>
          </select>
        ) : (
          <p>{formData.language}</p>
        )}
      </div>

      {isEditing && (
        <button className="save-btn" onClick={handleSave}>
          Done
        </button>
      )}
    </div>
  );
};

export default Profile;
