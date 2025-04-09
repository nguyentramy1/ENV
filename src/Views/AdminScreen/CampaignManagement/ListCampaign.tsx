import "../ProjectManagement/ListProject.scss";
import { Plus, FileText } from "lucide-react";
import Table from "./Component/TableCheckbox-delete";
import { useCustomHeaders } from "./Data/useCustomHeader";
import { useAppDispatch, useAppSelector } from "../../../store";
import { optionType } from "../../../Components/FieldDropDown/Dropdown/Dropdown-multi";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { useEffect, useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
import DropDownField from "../../../Components/FieldDropDown/DropDownField";
import Button from "../../../Components/Button/Button";
import FormAdd from "./Form/FormAdd";
import ReactDOM from "react-dom";
import { fixedStatusXCampaign } from "../FixData";
import useDataListCampaign from "./Data/useDataListCampaign";
import DatePicker from "antd/es/date-picker";
import dayjs from "dayjs";
import { Input, Select } from "antd";
import PaginationSearch from "../../../Components/Pagination/Pagination-SearchFunc";
const { Search } = Input;

const ListCampaign = () => {
  const dispatch = useAppDispatch();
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
  const { ListCampaign, refetch, TotalCount } = useDataListCampaign();
  /// Filter
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [SelectedCampaign, setSelectedCampaign] = useState<string[]>([]);
  const [SelectedStartDate, setSelectedStartDate] = useState<string | null>(
    null
  );
  const [SelectedEndDate, setSelectedEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<string[]>([]); // Thay đổi kiểu từ optionType sang string

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    dispatch(searchAction.setCurrentPageIndexST(1));
  };

  const setMultiCampaignDrop = (selectedValues: string[]) => {
    setSelectedCampaign(selectedValues);
    dispatch(searchAction.setCurrentPageIndexST(1));
  };

  const handleStatusChange = (value: string[]) => {
    setSelectedStatus(value);
    dispatch(searchAction.setCurrentPageIndexST(1));
  };

  const parseDate = (dateString: string | null) => {
    return dateString ? dayjs(dateString, "DD/MM/YYYY") : null;
  };

  const handleStartDateChange = (date: any) => {
    if (date) {
      const formattedDate = date.format("DD/MM/YYYY");
      setSelectedStartDate(formattedDate);
      dispatch(searchAction.setCurrentPageIndexST(1));
    } else {
      setSelectedStartDate(null);
    }
  };

  const handleEndDateChange = (date: any) => {
    if (date) {
      const formattedDate = date.format("DD/MM/YYYY");
      setSelectedEndDate(formattedDate);
      dispatch(searchAction.setCurrentPageIndexST(1));
    } else {
      setSelectedEndDate(null);
    }
  };

  // Lọc dữ liệu dựa trên tất cả các filter
  const filterMultiData = ListCampaign.filter((a) => {
    // Lọc theo searchTerm
    const term = searchTerm.trim().toLowerCase();
    const matchesTitle =
      !searchTerm || (a.title && a.title.toLowerCase().includes(term));
    const matchescontactNumber =
      !searchTerm ||
      (a.contactNumber && a.contactNumber.toLowerCase().includes(term));
    const matchesprojectAmount =
      !searchTerm ||
      (a.projectAmount && a.projectAmount.toString().includes(term));
    const matchesmainOwner =
      !searchTerm || (a.mainOwner && a.mainOwner.toLowerCase().includes(term));

    // Lọc theo StartDate (ISO 8601 so với DD/MM/YYYY)
    const matchesStartDate =
      !SelectedStartDate ||
      dayjs(a.startDate).isSame(
        dayjs(SelectedStartDate, "DD/MM/YYYY"),
        "day"
      ) ||
      dayjs(a.startDate).isAfter(dayjs(SelectedStartDate, "DD/MM/YYYY"), "day");

    // Lọc theo EndDate (ISO 8601 so với DD/MM/YYYY)
    const matchesEndDate =
      !SelectedEndDate ||
      dayjs(a.endDate).isSame(dayjs(SelectedEndDate, "DD/MM/YYYY"), "day") ||
      dayjs(a.endDate).isBefore(dayjs(SelectedEndDate, "DD/MM/YYYY"), "day");

    // Lọc theo Status
    const matchesStatus =
      SelectedStatus.length === 0 ||
      SelectedStatus.includes(a.status.toString());

    // Kết hợp tất cả các điều kiện
    return (
      (matchesTitle ||
        matchescontactNumber ||
        matchesprojectAmount ||
        matchesmainOwner) &&
      matchesStartDate &&
      matchesEndDate &&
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

  //fetchdata
  const [fetched, setFetched] = useState(false);
  const needToFetch = () => {
    if (isShowNoticeSuccess === true) {
      setFetched((e) => !e);
    }
  };
  useEffect(() => {
    if (fetched) {
      refetch();
      setFetched(false); // Reset after fetching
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShowNoticeError, isShowNoticeSuccess]);
  //modell
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleCloseModal = () => {
    setIsOpen(false);
  };
  const handleOpenAdd = () => {
    setIsOpen(true);
  };

  // Gọi useCustomHeaders trực tiếp trong thân component
  const { headersCustom } = useCustomHeaders();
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
      <div className="content">List Campaign</div>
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
              <DatePicker
                onChange={handleStartDateChange}
                value={parseDate(SelectedStartDate)}
                placeholder="Start date"
                format="DD/MM/YYYY"
              />
            </div>
            <div className="dropdown-area">
              <DatePicker
                onChange={handleEndDateChange}
                value={parseDate(SelectedEndDate)}
                placeholder="End date"
                format="DD/MM/YYYY"
              />
            </div>
            <div className="dropdown-area">
              <Select
                mode="multiple"
                showSearch
                placeholder="Select campaign"
                style={{ width: 300, height: 34, borderRadius: 8 }}
                maxTagCount={2}
                maxTagTextLength={10}
                options={fixedStatusXCampaign}
                onChange={setSelectedStatus}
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

          <div className="btn-container">
            <Button
              label={
                <div className="icon-add" title="Add project">
                  <Plus size={18} color="white" />
                </div>
              }
              onClick={handleOpenAdd}
              className="btn"
            />
            <Button
              label={
                <div className="icon-export" title="Export project">
                  <FileText size={18} color="white" />
                </div>
              }
              onClick={() => {}}
              className="btn"
            />
          </div>
        </div>
      </div>
      <div className="table-area">
        <div className="wrap-table">
          <Table
            data={pageData} // Đảm bảo luôn là mảng
            headers={headersCustom}
            amountDataPerPage={11}
            needNo={false}
            idSelect="id"
            editField="status"
            dataTabletype="campaign"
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
          onClose={handleCloseModal}
          refetch={refetch}
        />,
        document.body
      )}
    </div>
  );
};

export default ListCampaign;
