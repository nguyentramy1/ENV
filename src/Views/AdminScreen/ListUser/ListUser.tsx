import "../ProjectManagement/ListProject.scss";
import Table from "./Component/Table";
import { useAppDispatch, useAppSelector } from "../../../store";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { useEffect, useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import { useCustomHeaders } from "./data/CustomHeader";
import useUserProfileData from "./data/DataListUserProfile";
import { fixedStatusMember, fixedUser } from "../FixData";
import { Input, Select } from "antd";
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

const ListUserProfile = () => {
  const dispatch = useAppDispatch();
  // Gọi useCustomHeaders trực tiếp trong thân component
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
  const { TotalCount, refetch, ListUserProfile } = useUserProfileData();
  /// Filter
  const [inputValue, setInputValue] = useState(""); // Giá trị nhập vào ô tìm kiếm
  const [searchTerm, setSearchTerm] = useState(""); // Giá trị dùng để lọc từ Search
  const [SelectedStatus, setSelectedStatus] = useState<string[]>([]); // Giá trị từ Select

  const handleSearch = (value: string) => {
    setSearchTerm(value); // Cập nhật searchTerm khi nhấn Search
    dispatch(searchAction.setCurrentPageIndexST(1)); // Reset về trang 1
  };

  // Hàm xử lý khi chọn nhiều tùy chọn từ Select
  const setMultiCampaignDrop = (selectedValues: string[]) => {
    setSelectedStatus(selectedValues);
    dispatch(searchAction.setCurrentPageIndexST(1)); // Reset về trang 1 khi thay đổi Select
  };

  // Lọc dữ liệu dựa trên cả searchTerm và SelectedStatus
  const filterMultiData = ListUserProfile.filter((a) => {
    // Lọc theo searchTerm
    const term = searchTerm.trim().toLowerCase();
    const matchesFirstName =
      !searchTerm ||
      (a && a.firstName && a.firstName.toLowerCase().includes(term));
    const matchesLastName =
      !searchTerm ||
      (a && a.lastName && a.lastName.toLowerCase().includes(term));
    const matchesEmail =
      !searchTerm || (a && a.email && a.email.toLowerCase().includes(term));
    const matchesPhoneNumber =
      !searchTerm ||
      (a && a.phoneNumber && a.phoneNumber.toLowerCase().includes(term));
    const matchesAddress =
      !searchTerm || (a && a.address && a.address.toLowerCase().includes(term));

    // Lọc theo SelectedStatus
    const matchesStatus =
      SelectedStatus.length === 0 ||
      (a.status != null && SelectedStatus.includes(a.status.toString()));

    // Kết hợp các điều kiện
    return (
      (matchesFirstName ||
        matchesLastName ||
        matchesEmail ||
        matchesPhoneNumber ||
        matchesAddress) &&
      matchesStatus
    );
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
  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 3000); // Tự động đóng sau 3 giây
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
      <div className="content"> List User</div>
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
                style={{ width: 200, height: 34, borderRadius: 8 }}
                maxTagCount={2}
                maxTagTextLength={10}
                options={fixedUser}
                onChange={setMultiCampaignDrop} // Lọc ngay khi thay đổi Select
                value={SelectedStatus}
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                dropdownStyle={{ minWidth: 200 }}
              />
            </div>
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
            dataTabletype="member"
            needDetail
          />
        </div>
        <div className="wrap-pagination">
          <PaginationSearch
            totalData={filterMultiData.length}
            AmountDataPerPage={11}
            currentPageIndex={currentPageIndex}
            onPageChange={setCurrentPageIndex}
          />
        </div>
      </div>
    </div>
  );
};

export default ListUserProfile;

// import "../ProjectManagement/ListProject.scss";
// import Table from "./Component/Table";
// import { useAppDispatch, useAppSelector } from "../../../store";
// import { optionType } from "../../../Components/FieldDropDown/Dropdown/Dropdown-multi";
// import Input from "../../../Components/Input/Input";
// import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
// import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
// import { noticeActions } from "../../../Reduxs/Notification/Notification";
// import { useState } from "react";
// import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
// import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
// import { useCustomHeaders } from "./data/CustomHeader";
// import useUserProfileData from "./data/DataListUserProfile";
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

// const ListUserProfile = () => {
//   const dispatch = useAppDispatch();
//   // Gọi useCustomHeaders trực tiếp trong thân component
//   const { headersCustom } = useCustomHeaders();
//   const error = useAppSelector((state) => state.noticeStore.notifiaction);
//   const success = useAppSelector(
//     (state) => state.noticeStore.notifiactionSuccess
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

//   const { TotalCount, refetch, ListUserProfile } = useUserProfileData(11);

//   //pagination

//   const currentPageIndex = useAppSelector(
//     (state) => state.searchStore.currentPageIndexST
//   );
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
//       <div className="content"> List User</div>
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
//           </div>
//         </div>
//       </div>
//       <div className="table-area">
//         <div className="wrap-table">
//           <Table
//             data={ListUserProfile}
//             headers={headersCustom}
//             amountDataPerPage={11}
//             needNo={true}
//             idSelect="id"
//             editField="status"
//             dataTabletype="member"
//             needDetail
//           />
//         </div>
//         <div className="wrap-pagination">
//           <Pagination
//             totalData={TotalCount ?? 0}
//             AmountDataPerPage={11}
//             currentPageIndex={currentPageIndex}
//             refresh={refetch}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ListUserProfile;
