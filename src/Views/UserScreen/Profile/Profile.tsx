import "./Profile.scss";
import { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import useUserProfile from "../Profile/useUserProfile";
import { useAppSelector } from "../../../store";
import Input from "../../../Components/Input/Input";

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
          <Input
            placeHolder="bio"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e })}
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
              />
              <Input
                placeHolder="Last name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e })}
              />
              <Input
                placeHolder="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e })}
              />

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <Input
                placeHolder="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e })}
              />

              <Input
                placeHolder="Phone Number"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e })}
              />

              <Input
                placeHolder="Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e })}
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
            />

            <p>
              <strong>Experience:</strong>
            </p>
            <Input
              placeHolder="Experience"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e })}
            />

            <p>
              <strong>Certificate:</strong>
            </p>
            <Input
              placeHolder="Certificate"
              value={formData.certificate}
              onChange={(e) => setFormData({ ...formData, certificate: e })}
            />

            <p>
              <strong>Skills:</strong>
            </p>
            <Input
              placeHolder="Skills"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e })}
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
