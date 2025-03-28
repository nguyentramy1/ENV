import "./ListMyProject.scss";
import { Plus, FileText } from "lucide-react";
import Table from "../../../Components/Table/OtherType/TableCheckbox-delete";
import { fixedStatusAdmin } from "../FixData";
import { useCustomHeaders } from "./data/CustomHeader";
import { useAppDispatch, useAppSelector } from "../../../store";
import MultiDropDown, {
  optionType,
} from "../../../Components/FieldDropDown/Dropdown/Dropdown-multi";
import Input from "../../../Components/Input/Input";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { useEffect, useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
import DropDownField from "../../../Components/FieldDropDown/DropDownField";
import useProjectData from "./data/useMyProjectData";
import Button from "../../../Components/Button/Button";
import FormAdd from "./Form/FormAdd";
import ReactDOM from "react-dom";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import FormGroupLink from "./Form/FormLinkGroupInf";
import useDataCampaignOption from "../CampaignManagement/Data/useDataCampaignOption";
import useMyProjectData from "./data/useMyProjectData";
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

const ListMyProject = () => {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.ProfileStore.userId);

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
  const { myProjectData, refetch, totalCount } = useMyProjectData(userId, 11);
  useDataCampaignOption();
  //pagination

  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );

  /// filter
  const [search, setTextSearch] = useState("");
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const setSearch = (e: string) => {
    setTextSearch(e);
    dispatch(searchAction.setCurrentPageIndexST(1));
  };
  const dropData = useAppSelector((state) => state.searchStore.dropString);

  // Trạng thái để lưu trữ các tùy chọn đã chọn
  const [SelectedCampain, setSelectedCampain] = useState<string[]>([]);
  const [SelectedStartDate, setSelectedStartDate] = useState<string | null>(
    null
  );
  const [SelectedEndDate, setSelectedEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const setMultiCampaignDrop = (selectedOptions: optionType[]) => {
    const selectedValues = selectedOptions.map((option) => option.label);
    setSelectedCampain(selectedValues);
    dispatch(searchAction.setFilterMultiDrop(selectedOptions)); // Lưu tất cả các tùy chọn
    dispatch(searchAction.setCurrentPageIndexST(1)); // Đặt lại trang
  };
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

  //fetchdata
  const [fetched, setFetched] = useState(false);
  const needToFetch = () => {
    if (isShowNoticeSuccess === true) {
      setFetched((e) => !e);
    }
  };
  useEffect(() => {
    if (fetched) {
      dispatch(searchAction.setCurrentPageIndexST(1));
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
  const [isOpenLink, setIsOpenLink] = useState<boolean>(false);
  const handleCloseModal = () => {
    setIsOpen(false);
    setIsOpenLink(false);
  };
  const handleOpenAdd = () => {
    setIsOpen(true);
  };
  const [GroupLink, setGroupLink] = useState<string>("");
  const [OwnerID, setOwnerID] = useState<string>("");
  const handleOpenGroupLink = (groupLink: string, OwnerID: string) => {
    setGroupLink(groupLink);
    setOwnerID(OwnerID);
    setIsOpenLink(true);
  };
  // Gọi useCustomHeaders trực tiếp trong thân component
  const { headersCustom } = useCustomHeaders(handleOpenGroupLink);
  return (
    <div className="ListMyProject-Container">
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
      <div className="content">My Project</div>
      <div className="filter-container">
        <div className="search-dropdown">
          <div className="dropdown-container-campaign">
            <div className="search-text-campaign">
              <Input
                onChange={setSearch}
                placeHolder="Find..."
                value={search}
              />
            </div>

            <div className="dropdown-area">
              <MultiDropDown
                options={campaignOption}
                onChange={setMultiCampaignDrop}
                selected={
                  dropData
                    ? [
                        {
                          value: dropData.label,
                          label: dropData.label,
                        },
                      ]
                    : []
                }
                placeHolder={"Select campaign"}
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
              <DropDownField
                options={fixedStatusAdmin}
                onChange={setSelectedStatus}
                selected={SelectedStatus?.label}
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
          </div>
        </div>
      </div>
      <div className="table-area">
        <div className="wrap-table">
          <Table
            data={myProjectData} // Đảm bảo luôn là mảng
            headers={headersCustom}
            amountDataPerPage={11}
            needNo={true}
            idSelect="id"
            editField="status"
            dataTabletype="project"
            needDelete={true}
            needEdit={true}
            needViewResult={true}
          />
        </div>
      </div>
      <div className="wrap-pagination">
        <Pagination
          totalData={totalCount ?? 0}
          AmountDataPerPage={11}
          currentPageIndex={currentPageIndex}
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

      {ReactDOM.createPortal(
        <FormGroupLink
          isOpen={isOpenLink}
          onClose={handleCloseModal}
          link={GroupLink}
          ownerID={OwnerID}
        />,
        document.body
      )}
    </div>
  );
};

export default ListMyProject;
