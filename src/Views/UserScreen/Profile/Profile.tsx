import "./Profile.scss";
import { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import useUserProfile from "../Profile/useUserProfile";
import { useAppSelector } from "../../../store";

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  email: string;
  phoneNumber: string;
  avatarUrl: string;
  education: string;
  experience: string;
  certificate: string;
  skills: string;
  language: string;
  bio: string;
}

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
  const { profile, loading, error, refetch } = useUserProfile(userId);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>({
    id: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "Male",
    address: "",
    email: "",
    phoneNumber: "",
    avatarUrl: "",
    education: "",
    experience: "",
    certificate: "",
    skills: "",
    language: "Vietnamese",
    bio: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        id: profile.id ?? "",
        firstName: profile.firstName ?? "",
        lastName: profile.lastName ?? "",
        dateOfBirth: profile.dateOfBirth ?? "",
        gender: profile.gender?.toString() ?? "Male",
        address: profile.address ?? "",
        email: profile.email ?? "",
        phoneNumber: profile.phoneNumber ?? "",
        avatarUrl: profile.avatarUrl ?? "",
        education: profile.education ?? "",
        experience: profile.experience ?? "",
        certificate: profile.certificate ?? "",
        skills: profile.skill ?? "",
        language: profile.language ?? "Vietnamese",
        bio: profile.bio ?? "",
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
          <img
            src={formData.avatarUrl || "/avatar-placeholder.png"}
            alt="Profile"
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
          <input
            type="text"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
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
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
              <input
                type="date"
                name="dateOfBirth"
                value={formatDate(formData.dateOfBirth)}
                onChange={handleChange}
              />
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <input
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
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
                <strong>Date of birth:</strong> {formData.dateOfBirth}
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
            <input
              type="text"
              name="education"
              value={formData.education}
              onChange={handleChange}
            />
            <p>
              <strong>Experience:</strong>
            </p>
            <input
              type="text"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            />
            <p>
              <strong>Certificate:</strong>
            </p>
            <input
              type="text"
              name="certificate"
              value={formData.certificate}
              onChange={handleChange}
            />
            <p>
              <strong>Skills:</strong>
            </p>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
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
              <strong>Skills:</strong> {formData.skills}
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
