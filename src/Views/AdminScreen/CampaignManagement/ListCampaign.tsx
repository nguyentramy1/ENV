import "../ProjectManagement/ListProject.scss";
import { Plus, FileText } from "lucide-react";
import Table from "./Component/TableCheckbox-delete";
import { useCustomHeaders } from "./Data/useCustomHeader";
import { useAppDispatch, useAppSelector } from "../../../store";
import { optionType } from "../../../Components/FieldDropDown/Dropdown/Dropdown-multi";
import Input from "../../../Components/Input/Input";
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
import customParseFormat from "dayjs/plugin/customParseFormat";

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
  const { ListCampaign, refetch, TotalCount } = useDataListCampaign(10);
  /// filter
  const [search, setTextSearch] = useState("");

  const setSearch = (e: string) => {
    setTextSearch(e);
    dispatch(searchAction.setCurrentPageIndexST(1));
  };

  // Trạng thái để lưu trữ các tùy chọn đã chọn
  const [SelectedStartDate, setSelectedStartDate] = useState<string | null>(
    null
  );
  const [SelectedEndDate, setSelectedEndDate] = useState<string | null>(null);
  const [Status, setStatus] = useState<optionType | null>(null);
  // Hàm xử lý khi chọn ngày
  const handleEndDateChange = (date: any) => {
    if (date) {
      // Định dạng ngày thành chuỗi, ví dụ "DD/MM/YYYY"
      const formattedDate = date.format("DD/MM/YYYY");
      setSelectedEndDate(formattedDate);
      //   console.log(formattedDate);
    } else {
      setSelectedEndDate(null); // Nếu người dùng xóa ngày
    }
  };
  dayjs.extend(customParseFormat);
  const parseDate = (dateString: string | null) => {
    return dateString ? dayjs(dateString, "DD/MM/YYYY") : null;
  };

  const handleStartDateChange = (date: any) => {
    if (date) {
      // Định dạng ngày thành chuỗi, ví dụ "DD/MM/YYYY"
      const formattedDate = date.format("DD/MM/YYYY");
      setSelectedStartDate(formattedDate);
      //   console.log(formattedDate);
    } else {
      setSelectedStartDate(null); // Nếu người dùng xóa ngày
    }
  };

  //pagination

  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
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
  const [GroupLink, setGroupLink] = useState("");
  const handleOpenGroupLink = (groupLink: string) => {
    setGroupLink(groupLink);
    setIsOpen(true);
  };
  // Gọi useCustomHeaders trực tiếp trong thân component
  const { headersCustom } = useCustomHeaders(handleOpenGroupLink);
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
        <div className="search-text-campaign">
          <Input onChange={setSearch} placeHolder="Find..." value={search} />
        </div>
        <div className="search-dropdown">
          <div className="dropdown-container-campaign">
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
              <DropDownField
                options={fixedStatusXCampaign}
                onChange={setStatus}
                selected={Status?.label}
                placeHolder={"Status"}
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
            data={ListCampaign} // Đảm bảo luôn là mảng
            headers={headersCustom}
            amountDataPerPage={5}
            needNo={false}
            idSelect="id"
            editField="status"
            dataTabletype="campaign"
            needDelete={true}
            needEdit={true}
          />
        </div>

        <Pagination
          totalData={TotalCount ?? 0}
          AmountDataPerPage={10}
          currentPageIndex={currentPageIndex}
          // onPageChange={setCurrentPageIndex}
          refresh={refetch}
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
