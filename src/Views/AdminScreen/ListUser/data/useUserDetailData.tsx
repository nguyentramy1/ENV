import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { apiResponse, UserProfile } from "../../../../AxiosConfig/DataType";

const useUserProfile = (id: string) => {
  const [profile, setProfile] = useState<UserProfile | undefined>(undefined); // Đổi Profile thành profile (theo quy ước)
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchDetailsUserProfile = async () => {
    setTokenHeader(sessionStorage.getItem("token")); // Thiết lập token
    try {
      const response = (await apiService.getUserProfile(
        id
      )) as unknown as apiResponse<UserProfile>;
      if (response?.statusCode && response.data) {
        setProfile(response.data);
      } else {
        throw new Error(
          response?.message || "Failed to load UserProfile details"
        );
      }
    } catch (err) {
      setError("Error fetching UserProfile details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchDetailsUserProfile(); // Gọi hàm lấy chi tiết khi id thay đổi
    }
  }, [id]); // Thêm id vào dependency array để refetch khi id thay đổi

  return {
    profile, // Trả về profile thay vì Profile
    error,
    loading,
    refetch: fetchDetailsUserProfile,
  };
};

export default useUserProfile;
