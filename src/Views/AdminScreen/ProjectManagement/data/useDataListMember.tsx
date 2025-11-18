import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  Participant,
  ParticipantProject,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";

const useListMemberData = (pagesize: number, idProject: string) => {
  const dispatch = useDispatch();
  const [ListMemberData, setListMemberData] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [TotalCount, setTotalCount] = useState<number>();
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );

  const fetchProjectList = async (data: {
    pageIndex: number;
    pageSize: number;
  }) => {
    try {
      const response =
        (await apiService.getAllListParticipant()) as unknown as apiResponse<
          ParticipantProject[]
        >;
      if (response?.statusCode === "Success" && response.data) {
        // setTotalCount(response.data);
        // Tìm project tương ứng với idProject
        const project = response.data.find(
          (proj) => proj.projectId === idProject
        );
        if (project && project.participants) {
          // console.log("participants", project.participants);
          setListMemberData(project.participants); // Chỉ lấy participants của projectId tương ứng
        } else {
          setError("Project not found or no participants available");
        }
      } else {
        setError(response?.message || "Failed to load participant list");
      }
    } catch (err) {
      setError("Error fetching participant list");
      dispatch(
        noticeActions.setNotification("Error fetching participant list")
      );
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectList({
      pageIndex: currentPageIndex ? currentPageIndex : 1,
      pageSize: pagesize,
    });
  }, [currentPageIndex, idProject]); // Thêm idProject vào dependency array để refetch khi idProject thay đổi

  const refetch = () =>
    fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });

  return {
    ListMemberData,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useListMemberData;
