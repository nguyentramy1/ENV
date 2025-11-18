import { useState, useEffect } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";

const useApproveParticipant = (
  projectId: string,
  participantId: string,
  status: boolean,
  trigger: boolean = false
) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProjectList = async () => {
    try {
      setLoading(true);
      console.log(
        "Approve data: project id",
        projectId,
        ", id",
        participantId,
        ", status",
        status
      );
      const response = (await apiService.updateParticipantStatus(
        projectId,
        participantId,
        status
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      dispatch(
        noticeActions.setNotificationSuccess(
          "Update participant status successfully"
        )
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Error message:", error);
      let message = "Something went wrong!";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      setError(message);
      dispatch(
        noticeActions.setNotification(
          message ?? "Update participant status failed"
        )
      );
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      setLoading(false);
    }
  };

  // Chỉ gọi API khi trigger là true
  useEffect(() => {
    if (trigger) {
      fetchProjectList();
    }
  }, []); // Chỉ phụ thuộc vào trigger, không thêm các tham số khác

  return {
    loading,
    error,
    refetch: fetchProjectList,
  };
};

export default useApproveParticipant;
