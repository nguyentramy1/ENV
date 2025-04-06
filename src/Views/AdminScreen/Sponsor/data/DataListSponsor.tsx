// import { useEffect, useState } from "react";
// import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
// import {
//   apiResponse,
//   apiResponseListData,
//   Sponsor,
// } from "../../../../AxiosConfig/DataType";
// import { useAppSelector } from "../../../../store";

// const useSponsorData = (pagesize: number, pageindex: number) => {
//   const [ListSponsor, setListSponsor] = useState<Sponsor[]>([]);
//   const [TotalCount, setTotalCount] = useState<number>();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const currentPageIndex = useAppSelector(
//     (state) => state.searchStore.currentPageIndexST
//   );
//   const fetchProjectList = async (data: {
//     pageIndex: number;
//     pageSize: number;
//   }) => {
//     try {
//       const response = (await apiService.getListSponsor(
//         data
//       )) as unknown as apiResponse<apiResponseListData<Sponsor>>;

//       if (response?.statusCode && response.data) {
//         setListSponsor(response.data.items);
//         setTotalCount(response.data.totalCount);
//       } else {
//         setError(response?.message || "Failed to load Sponsor list");
//       }
//     } catch (err) {
//       setError("Error fetching Sponsor list");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProjectList({
//       pageIndex: pageindex,
//       pageSize: pagesize,
//     });
//   }, [currentPageIndex]); // Gọi một lần khi component mount
//   const refetch = () =>
//     fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });
//   return {
//     TotalCount,
//     ListSponsor,
//     loading,
//     error,
//     refetch, // Cung cấp hàm refetch
//   };
// };

// export default useSponsorData;

//search fe: phục vụ việc lấy hết dữ liệu ko chia trang
import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  apiResponseListData,
  Sponsor,
} from "../../../../AxiosConfig/DataType";

const useSponsorData = (pageSize?: number, pageIndex?: number) => {
  const [ListSponsor, setListSponsor] = useState<Sponsor[]>([]);
  const [TotalCount, setTotalCount] = useState<number>(0); // Khởi tạo mặc định là 0
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Hàm fetch dữ liệu
  const fetchProjectList = async (data?: {
    pageIndex?: number; // Không bắt buộc
    pageSize?: number; // Không bắt buộc
  }) => {
    try {
      // Nếu không có data hoặc data rỗng, vẫn gọi API
      const params = data || {}; // Nếu data undefined thì dùng object rỗng

      const response = (await apiService.getListSponsor(
        params
      )) as unknown as apiResponse<apiResponseListData<Sponsor>>;

      if (response?.statusCode && response.data) {
        setListSponsor(response.data.items || []); // Đảm bảo items không undefined
        setTotalCount(response.data.totalCount || 0); // Đảm bảo totalCount không undefined
      } else {
        setError(response?.message || "Failed to load Sponsor list");
      }
    } catch (err) {
      setError("Error fetching Sponsor list");
    } finally {
      setLoading(false);
    }
  };

  // Gọi fetchProjectList khi mount hoặc khi pageIndex/pageSize thay đổi
  useEffect(() => {
    fetchProjectList({
      pageIndex: pageIndex, // Có thể là undefined
      pageSize: pageSize, // Có thể là undefined
    });
  }, [pageIndex, pageSize]);

  // Hàm refetch
  const refetch = () =>
    fetchProjectList({
      pageIndex: pageIndex,
      pageSize: pageSize,
    });

  return {
    TotalCount,
    ListSponsor,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useSponsorData;
