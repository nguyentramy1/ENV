import { ArrowLeftCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import "./MemberProfile.scss";
import { Image } from "antd";
import useUserProfile from "../../UserScreen/Profile/UseProfile/useUserProfile";

const MemberProfile = () => {
  const location = useLocation();
  const { id, idProfile } = location.state || { id: null, idProfile: null };
  const navigate = useNavigate();

  const handleBackPage = () => {
    navigate(`/ListMember/${idProfile}`, { state: { id: idProfile } });
  };

  const { profile, loading, error } = useUserProfile(id);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const getAvatarUrl = (avatar?: string) => {
    if (!avatar) return "https://via.placeholder.com/200";
    if (avatar.includes("drive.google.com")) {
      const id = avatar.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : avatar;
    }
    return avatar; // Trả về link thô nếu không phải Google Drive
  };
  const isGoogleDriveLink = (avatar?: string) => {
    return avatar?.includes("drive.google.com") || false;
  };
  const avatarUrl = getAvatarUrl(profile?.avatar);

  return (
    <div className="profileMember-container">
      <div className="back">
        <ArrowLeftCircle
          size={24}
          color="#000000"
          onClick={handleBackPage}
          style={{ cursor: "pointer" }}
        />
        <span>Back to list member</span>
      </div>
      <div className="infor-container">
        <div className="general-infor">
          <div className="wrap">
            <div
              className="avatar"
              onClick={() => {
                console.log(profile);
              }}
            >
              {isGoogleDriveLink(profile?.avatar) ? (
                <iframe
                  width="200"
                  height="200"
                  src={getAvatarUrl(profile?.avatar)}
                  title="Profile Avatar"
                  style={{ border: "none", borderRadius: "50%" }} // Làm tròn iframe
                  onError={(e) =>
                    console.log("Lỗi tải iframe từ:", profile?.avatar, e)
                  }
                />
              ) : (
                <Image
                  width={200}
                  height={200}
                  src={avatarUrl}
                  preview
                  fallback="https://via.placeholder.com/200"
                  className="rounded-image"
                  onError={(e) =>
                    console.log("Lỗi tải ảnh từ:", profile?.avatar, e)
                  }
                />
              )}
            </div>
          </div>

          <div className="text-infor">
            <div className="item">
              First name:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.firstName ?? "N/A"}
              </span>
            </div>
            <div className="item">
              Last name:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.lastName ?? "N/A"}
              </span>
            </div>
            <div className="item">
              Gender:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.gender === 0
                  ? "Nam"
                  : profile?.gender === 1
                  ? "Nữ"
                  : profile?.gender === 2
                  ? "Khác"
                  : "N/A"}
              </span>
            </div>
            <div className="item">
              UserID:{" "}
              <span style={{ fontWeight: "400" }}>{profile?.id ?? "N/A"}</span>
            </div>
            <div className="item">
              DOB:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.dateOfBirth ?? "N/A"}
              </span>
            </div>
            <div className="item">
              Email:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.email ?? "N/A"}
              </span>
            </div>
            <div className="item">
              Phone:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.phoneNumber ?? "N/A"}
              </span>
            </div>
            <div className="item">
              Address:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.address ?? "N/A"}
              </span>
            </div>
            <div className="item">
              Language:{" "}
              <span style={{ fontWeight: "400" }}>
                {profile?.language ?? "N/A"}
              </span>
            </div>
          </div>
        </div>
        <div className="bio-abilities">
          <div className="bio">
            <div className="item">
              Bio:{" "}
              <span style={{ fontWeight: "400" }}>{profile?.bio ?? "N/A"}</span>
            </div>
          </div>
          <div className="abilities">
            <div className="title">Education, skills and certificate</div>
            <div className="wrap">
              <div className="item">
                <span style={{ fontWeight: "700" }}> Education:</span>
                <span style={{ fontWeight: "400" }}>
                  {profile?.education ?? "N/A"}
                </span>
              </div>
              <div className="item">
                <span style={{ fontWeight: "700" }}> Experience:</span>
                <span style={{ fontWeight: "400" }}>
                  {profile?.experience ?? "N/A"}
                </span>
              </div>
              <div className="item">
                <span style={{ fontWeight: "700" }}> Certificate:</span>
                <span style={{ fontWeight: "400" }}>
                  {profile?.certificate ?? "N/A"}
                </span>
              </div>
              <div className="item">
                <span style={{ fontWeight: "700" }}> Skills:</span>
                <span style={{ fontWeight: "400" }}>
                  {profile?.skill ?? "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberProfile;
