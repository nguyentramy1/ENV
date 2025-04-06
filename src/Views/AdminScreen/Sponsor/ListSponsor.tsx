import "../ProjectManagement/ListProject.scss";
import Table from "./Component/TableCheckbox-delete";
import { useAppDispatch, useAppSelector } from "../../../store";
import { Input } from "antd";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { useEffect, useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
import Button from "../../../Components/Button/Button";
import { Plus, FileText } from "lucide-react";
import { useCustomHeaders } from "./data/CustomHeader";
import useSponsorData from "./data/DataListSponsor";
import useProjectData from "../ProjectManagement/data/DataListProject";
import FormAdd from "./Form/FormAdd";
import ReactDOM from "react-dom";
import PaginationSearch from "../../../Components/Pagination/Pagination-SearchFunc";

const { Search } = Input;

export interface Project {
  Id: string;
  UserId: string;
  Title: string;
  Logo: string;
  Description: string;
  Address: string;
  limitedNumber: number;
  Status: string;
}

const ListSponsor = () => {
  useProjectData(101);

  const dispatch = useAppDispatch();
  const { headersCustom } = useCustomHeaders();
  const error = useAppSelector((state) => state.noticeStore.notifiaction);
  const success = useAppSelector(
    (state) => state.noticeStore.notifiactionSuccess
  );
  const isShowNoticeError = useAppSelector(
    (state) => state.noticeStore.isShowNotice
  );
  const isShowNoticeSuccess = useAppSelector(
    (state) => state.noticeStore.isShowNoticeSuccess
  );
  const handleCloseNotice = () => {
    dispatch(noticeActions.setIsShowNotice(false));
    dispatch(noticeActions.setIsShowNoticeSuccess(false));
  };

  // Data for table
  const { TotalCount, refetch, ListSponsor } = useSponsorData();

  /// Filter
  const [inputValue, setInputValue] = useState(""); // Giá trị nhập vào ô tìm kiếm
  const [searchTerm, setSearchTerm] = useState(""); // Giá trị dùng để lọc, chỉ cập nhật khi nhấn Search

  const handleSearch = (value: string) => {
    setSearchTerm(value); // Chỉ cập nhật searchTerm khi nhấn Search
    dispatch(searchAction.setCurrentPageIndexST(1)); // Reset về trang 1
  };

  // Lọc dữ liệu chỉ khi searchTerm thay đổi
  const filterMultiData = ListSponsor.filter((a) => {
    if (!searchTerm) return true; // Nếu chưa nhấn Search, hiển thị toàn bộ dữ liệu
    const term = searchTerm.trim().toLowerCase();
    const matchesName = a.name && a.name.toLowerCase().includes(term);
    const matchesContactInfo =
      a.contactInfo && a.contactInfo.toLowerCase().includes(term);
    const matchesAddress = a.address && a.address.toLowerCase().includes(term);
    const matchesNotes = a.notes && a.notes.toLowerCase().includes(term);
    return matchesName || matchesContactInfo || matchesAddress || matchesNotes;
  });

  // Pagination
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const setCurrentPageIndex = (e: number) => {
    dispatch(searchAction.setCurrentPageIndexST(e));
  };
  const pageData = filterMultiData.slice(
    (currentPageIndex ? currentPageIndex - 1 : 0) * 10,
    currentPageIndex ? currentPageIndex * 10 : 10
  );

  // Modal
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Fetch data logic
  const [fetched, setFetched] = useState(false);
  const needToFetch = () => {
    if (isShowNoticeSuccess === true) {
      setFetched((e) => !e);
    }
  };
  useEffect(() => {
    if (fetched) {
      refetch();
      setFetched(false);
    }
  }, [fetched]);
  useEffect(() => {
    needToFetch();
    setTimeout(() => {
      dispatch(noticeActions.setNotification(null));
      dispatch(noticeActions.setIsShowNotice(false));
      dispatch(noticeActions.setNotificationSuccess(null));
      dispatch(noticeActions.setIsShowNoticeSuccess(false));
    }, 10000);
  }, [isShowNoticeError, isShowNoticeSuccess]);

  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 5000);
    }
  }, [isShowNoticeError, isShowNoticeSuccess]);

  return (
    <div className="ListProject-Container">
      <div
        className={`notice-success ${isShowNoticeSuccess ? "open" : "close"}`}
      >
        <NoticeSuccess
          successNotice={success ? success : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeSuccess}
        />
      </div>
      <div className={`notice-error ${isShowNoticeError ? "open" : "close"}`}>
        <NoticeError
          errorNotice={error ? error : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeError}
        />
      </div>
      <div className="content">List Sponsor</div>
      <div className="filter-container">
        <div className="search-dropdown">
          <div className="dropdown-container-campaign">
            <div className="search-text-campaign">
              <Search
                placeholder="Find..."
                value={inputValue} // Giá trị hiển thị trong ô nhập
                onChange={(e) => setInputValue(e.target.value)} // Cập nhật giá trị nhập
                onSearch={handleSearch} // Chỉ lọc khi nhấn Search hoặc Enter
                enterButton="Search"
              />
            </div>
          </div>

          <div className="btn-container">
            <Button
              label={
                <div className="icon-add" title="Add project">
                  <Plus size={18} color="white" />
                </div>
              }
              onClick={() => setIsOpen(true)}
              className="btn"
            />
          </div>
        </div>
      </div>
      <div className="table-area">
        <div className="wrap-table">
          <Table
            data={pageData}
            headers={headersCustom}
            amountDataPerPage={10}
            needNo={true}
            idSelect="id"
            editField="status"
            dataTabletype="sponsor"
            needDelete={true}
            needEdit={true}
          />
        </div>
      </div>
      <div className="wrap-pagination">
        <PaginationSearch
          totalData={filterMultiData.length} // Dùng độ dài dữ liệu đã lọc
          AmountDataPerPage={10}
          currentPageIndex={currentPageIndex}
          onPageChange={setCurrentPageIndex}
        />
      </div>
      {ReactDOM.createPortal(
        <FormAdd
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          refetch={refetch}
        />,
        document.body
      )}
    </div>
  );
};

export default ListSponsor;

// import "../ProjectManagement/ListProject.scss";
// import Table from "./Component/TableCheckbox-delete";
// import { useAppDispatch, useAppSelector } from "../../../store";
// import { Input } from "antd"; // Import Input từ Ant Design
// import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
// import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
// import { noticeActions } from "../../../Reduxs/Notification/Notification";
// import { useEffect, useState } from "react";
// import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
// import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
// import Button from "../../../Components/Button/Button";
// import { Plus, FileText } from "lucide-react";
// import { useCustomHeaders } from "./data/CustomHeader";
// import useSponsorData from "./data/DataListSponsor";
// import useProjectData from "../ProjectManagement/data/DataListProject";
// import FormAdd from "./Form/FormAdd";
// import ReactDOM from "react-dom";

// // Lấy Search từ Input của Ant Design
// const { Search } = Input;

// export interface Project {
//   Id: string;
//   UserId: string;
//   Title: string;
//   Logo: string;
//   Description: string;
//   Address: string;
//   limitedNumber: number;
//   Status: string;
// }

// const ListSponsor = () => {
//   useProjectData(101);

//   const dispatch = useAppDispatch();
//   const { headersCustom } = useCustomHeaders();
//   const error = useAppSelector((state) => state.noticeStore.notifiaction);
//   const success = useAppSelector(
//     (state) => state.noticeStore.notifiactionSuccess
//   );
//   const campaignOption = useAppSelector(
//     (state) => state.CampaignStore.CampaignOption
//   );
//   const isShowNoticeError = useAppSelector(
//     (state) => state.noticeStore.isShowNotice
//   );
//   const isShowNoticeSuccess = useAppSelector(
//     (state) => state.noticeStore.isShowNoticeSuccess
//   );
//   const handleCloseNotice = () => {
//     dispatch(noticeActions.setIsShowNotice(false));
//     dispatch(noticeActions.setIsShowNoticeSuccess(false));
//   };

//   /// filter
//   const [search, setTextSearch] = useState("");

//   const setSearch = (value: string) => {
//     setTextSearch(value);
//     dispatch(searchAction.setCurrentPageIndexST(1));
//   };

//   const { TotalCount, refetch, ListSponsor } = useSponsorData(10);

//   //pagination
//   const currentPageIndex = useAppSelector(
//     (state) => state.searchStore.currentPageIndexST
//   );
//   //modal
//   const [isOpen, setIsOpen] = useState<boolean>(false);

//   //fetchdata
//   const [fetched, setFetched] = useState(false);
//   const needToFetch = () => {
//     if (isShowNoticeSuccess === true) {
//       setFetched((e) => !e);
//     }
//   };
//   useEffect(() => {
//     if (fetched) {
//       refetch();
//       setFetched(false); // Reset after fetching
//     }
//   }, [fetched]);
//   useEffect(() => {
//     needToFetch();
//     setTimeout(() => {
//       dispatch(noticeActions.setNotification(null));
//       dispatch(noticeActions.setIsShowNotice(false));
//       dispatch(noticeActions.setNotificationSuccess(null));
//       dispatch(noticeActions.setIsShowNoticeSuccess(false));
//     }, 10000);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isShowNoticeError, isShowNoticeSuccess]);

//   // Xử lý hiển thị thông báo và tự động tắt sau 10s
//   useEffect(() => {
//     if (isShowNoticeError || isShowNoticeSuccess) {
//       setTimeout(() => {
//         handleCloseNotice();
//       }, 5000);
//     }
//   }, [isShowNoticeError, isShowNoticeSuccess]);

//   return (
//     <div className="ListProject-Container">
//       <div
//         className={`notice-success ${isShowNoticeSuccess ? "open" : "close"}`}
//       >
//         <NoticeSuccess
//           successNotice={success ? success : ""}
//           onClose={handleCloseNotice}
//           showError={isShowNoticeSuccess}
//         />
//       </div>
//       <div className={`notice-error ${isShowNoticeError ? "open" : "close"}`}>
//         <NoticeError
//           errorNotice={error ? error : ""}
//           onClose={handleCloseNotice}
//           showError={isShowNoticeError}
//         />
//       </div>
//       <div className="content"> List Sponsor</div>
//       <div className="filter-container">
//         <div className="search-dropdown">
//           <div className="dropdown-container-campaign">
//             <div className="search-text-campaign">
//               <Search
//                 placeholder="Find..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)} // Cập nhật giá trị khi người dùng nhập
//                 onSearch={setSearch} // Gọi hàm setSearch khi nhấn Enter hoặc nút Search
//                 enterButton="Tìm" // Hiển thị nút "Tìm"
//                 // style={{ width: 200 }} // Tùy chỉnh chiều rộng
//               />
//             </div>
//           </div>

//           <div className="btn-container">
//             <Button
//               label={
//                 <div className="icon-add" title="Add project">
//                   <Plus size={18} color="white" />
//                 </div>
//               }
//               onClick={() => {
//                 setIsOpen(true);
//               }}
//               className="btn"
//             />
//             <Button
//               label={
//                 <div className="icon-export" title="Export project">
//                   <FileText size={18} color="white" />
//                 </div>
//               }
//               onClick={() => {
//                 setIsOpen(true);
//               }}
//               className="btn"
//             />
//           </div>
//         </div>
//       </div>
//       <div className="table-area">
//         <div className="wrap-table">
//           <Table
//             data={ListSponsor}
//             headers={headersCustom}
//             amountDataPerPage={10}
//             needNo={true}
//             idSelect="id"
//             editField="status"
//             dataTabletype="sponsor"
//             needDelete={true}
//             needEdit={true}
//           />
//         </div>
//       </div>
//       <div className="wrap-pagination">
//         <Pagination
//           totalData={TotalCount ?? 0}
//           AmountDataPerPage={10}
//           currentPageIndex={currentPageIndex}
//           refresh={refetch}
//         />
//       </div>
//       {ReactDOM.createPortal(
//         <FormAdd
//           isOpen={isOpen}
//           onClose={() => setIsOpen(false)}
//           refetch={refetch}
//         />,
//         document.body
//       )}
//     </div>
//   );
// };

// export default ListSponsor;
