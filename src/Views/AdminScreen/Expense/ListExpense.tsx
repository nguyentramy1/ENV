//search Fe
import "../ProjectManagement/ListProject.scss";
import Table from "./Component/TableCheckbox-delete";
import { useAppDispatch, useAppSelector } from "../../../store";
import { Select } from "antd"; // Import Select từ antd
// import Input from "../../../Components/Input/Input";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { useEffect, useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
import Button from "../../../Components/Button/Button";
import { Plus, FileText } from "lucide-react";
import { useCustomHeaders } from "./data/CustomHeader";
import useExpenseData from "./data/DataListExpense";
import useProjectData from "../ProjectManagement/data/DataListProject";
import FormAdd from "./Form/FormAdd";
import ReactDOM from "react-dom";
import { Input } from "antd";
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

const ListExpense = () => {
  useProjectData();
  const { TotalCount, refetch, ListExpense } = useExpenseData();
  const dispatch = useAppDispatch();
  const { headersCustom } = useCustomHeaders();
  const error = useAppSelector((state) => state.noticeStore.notifiaction);
  const success = useAppSelector(
    (state) => state.noticeStore.notifiactionSuccess
  );
  const ProjectOption = useAppSelector(
    (state) => state.ProjectStore.ProjectOption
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

  /// Filter
  const [inputValue, setInputValue] = useState(""); // Giá trị nhập vào ô tìm kiếm
  const [searchTerm, setSearchTerm] = useState(""); // Giá trị dùng để lọc từ Search
  const [SelectedCampaign, setSelectedCampaign] = useState<string[]>([]); // Giá trị từ Select

  const handleSearch = (value: string) => {
    setSearchTerm(value); // Cập nhật searchTerm khi nhấn Search
    dispatch(searchAction.setCurrentPageIndexST(1)); // Reset về trang 1
  };

  // Hàm xử lý khi chọn nhiều tùy chọn từ Select
  const setMultiCampaignDrop = (selectedValues: string[]) => {
    setSelectedCampaign(selectedValues);
    dispatch(searchAction.setCurrentPageIndexST(1)); // Reset về trang 1 khi thay đổi Select
  };

  // Lọc dữ liệu dựa trên cả searchTerm và SelectedCampaign
  const filterMultiData = ListExpense.filter((a) => {
    // Lọc theo searchTerm
    const term = searchTerm.trim().toLowerCase();
    const matchesProjectTitle =
      !searchTerm || (a.title && a.title.toLowerCase().includes(term));
    const matchesTotal =
      !searchTerm || (a.total && a.total.toString().includes(term));

    // Lọc theo SelectedCampaign (giả định Expense có trường projectId)
    const matchesProject =
      SelectedCampaign.length === 0 || SelectedCampaign.includes(a.projectId);

    // Kết hợp các điều kiện: phải thỏa mãn cả searchTerm (nếu có) và SelectedCampaign (nếu có)
    return (matchesProjectTitle || matchesTotal) && matchesProject;
  });

  // Pagination
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const setCurrentPageIndex = (e: number) => {
    dispatch(searchAction.setCurrentPageIndexST(e));
  };
  const pageData = filterMultiData.slice(
    (currentPageIndex ? currentPageIndex - 1 : 0) * 11,
    currentPageIndex ? currentPageIndex * 11 : 11
  );

  // Fetch data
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

  // Modal
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Xử lý thông báo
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
      <div className="content">List Expense</div>
      <div className="filter-container">
        <div className="search-dropdown">
          <div className="dropdown-container-campaign">
            <div className="search-text-campaign">
              <Search
                placeholder="Find..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onSearch={handleSearch}
                enterButton="Search"
              />
            </div>
            <div className="dropdown-area">
              <Select
                mode="multiple"
                showSearch
                placeholder="Select project"
                style={{ width: 500, height: 34, borderRadius: 8 }}
                maxTagCount={4}
                maxTagTextLength={10}
                options={ProjectOption}
                onChange={setMultiCampaignDrop} // Lọc ngay khi thay đổi Select
                value={SelectedCampaign}
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                dropdownStyle={{ minWidth: 200 }}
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
            amountDataPerPage={11}
            needNo={true}
            idSelect="id"
            editField="status"
            dataTabletype="expense"
            needDelete={true}
            needEdit={true}
          />
        </div>
      </div>
      <div className="wrap-pagination">
        <PaginationSearch
          totalData={filterMultiData.length}
          AmountDataPerPage={11}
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

export default ListExpense;

// import "../ProjectManagement/ListProject.scss";
// import Table from "./Component/TableCheckbox-delete";
// import { useAppDispatch, useAppSelector } from "../../../store";
// import { Select } from "antd"; // Import Select từ antd
// import Input from "../../../Components/Input/Input";
// import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
// import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
// import { noticeActions } from "../../../Reduxs/Notification/Notification";
// import { useEffect, useState } from "react";
// import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
// import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
// import Button from "../../../Components/Button/Button";
// import { Plus, FileText } from "lucide-react";
// import { useCustomHeaders } from "./data/CustomHeader";
// import useExpenseData from "./data/DataListExpense";
// import useProjectData from "../ProjectManagement/data/DataListProject";
// import FormAdd from "./Form/FormAdd";
// import ReactDOM from "react-dom";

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

// const ListExpense = () => {
//   useProjectData(101);

//   const dispatch = useAppDispatch();
//   const { headersCustom } = useCustomHeaders();
//   const error = useAppSelector((state) => state.noticeStore.notifiaction);
//   const success = useAppSelector(
//     (state) => state.noticeStore.notifiactionSuccess
//   );
//   const ProjectOption = useAppSelector(
//     (state) => state.ProjectStore.ProjectOption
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
//   const setSearch = (e: string) => {
//     setTextSearch(e);
//     dispatch(searchAction.setCurrentPageIndexST(1));
//   };
//   const dropData = useAppSelector(
//     (state) => state.searchStore.MultiDropStrings
//   );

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
//   // Trạng thái để lưu trữ các tùy chọn đã chọn
//   const [SelectedCampaign, setSelectedCampaign] = useState<string[]>([]);

//   // Hàm xử lý khi chọn nhiều tùy chọn từ Select
//   const setMultiCampaignDrop = (selectedValues: string[]) => {
//     setSelectedCampaign(selectedValues);
//     const selectedOptions = selectedValues.map((value) => ({
//       value,
//       label: ProjectOption.find((opt) => opt.value === value)?.label || value,
//     }));
//     dispatch(searchAction.setFilterMultiDrop(selectedOptions));

//     dispatch(searchAction.setCurrentPageIndexST(1));
//   };
//   // console.log("dữ liệu lọc", dropData);
//   const { TotalCount, refetch, ListExpense } = useExpenseData(11);
//   const currentPageIndex = useAppSelector(
//     (state) => state.searchStore.currentPageIndexST
//   );

//   // Modal
//   const [isOpen, setIsOpen] = useState<boolean>(false);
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
//       <div className="content">List Expense</div>
//       <div className="filter-container">
//         <div className="search-dropdown">
//           <div className="dropdown-container-campaign">
//             <div className="search-text-campaign">
//               <Input
//                 onChange={setSearch}
//                 placeHolder="Find..."
//                 value={search}
//               />
//             </div>

//             <div className="dropdown-area">
//               <Select
//                 mode="multiple" // Chọn nhiều tùy chọn
//                 showSearch // Hiển thị thanh tìm kiếm
//                 placeholder="Select project"
//                 style={{ width: 500, height: 34, borderRadius: 8 }} // Đặt chiều rộng cố định
//                 maxTagCount={4} // Giới hạn số tag hiển thị (2 tag, còn lại hiển thị "+X more")
//                 maxTagTextLength={10} // Giới hạn độ dài mỗi tag để tránh tràn
//                 options={ProjectOption} // Danh sách tùy chọn từ Redux
//                 onChange={setMultiCampaignDrop} // Xử lý khi chọn
//                 value={SelectedCampaign} // Giá trị đã chọn
//                 filterOption={(input, option) =>
//                   (option?.label ?? "")
//                     .toLowerCase()
//                     .includes(input.toLowerCase())
//                 } // Lọc tùy chọn dựa trên label
//                 dropdownStyle={{ minWidth: 200 }} // Đặt chiều rộng tối thiểu cho dropdown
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
//               onClick={() => setIsOpen(true)}
//               className="btn"
//             />
//             {/* <Button
//               label={
//                 <div className="icon-export" title="Export project">
//                   <FileText size={18} color="white" />
//                 </div>
//               }
//               onClick={() => setIsOpen(true)}
//               className="btn"
//             /> */}
//           </div>
//         </div>
//       </div>
//       <div className="table-area">
//         <div className="wrap-table">
//           <Table
//             data={ListExpense}
//             headers={headersCustom}
//             amountDataPerPage={11}
//             needNo={true}
//             idSelect="id"
//             editField="status"
//             dataTabletype="expense"
//             needDelete={true}
//             needEdit={true}
//           />
//         </div>
//       </div>
//       <div className="wrap-pagination">
//         <Pagination
//           totalData={TotalCount ?? 0}
//           AmountDataPerPage={11}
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

// export default ListExpense;
