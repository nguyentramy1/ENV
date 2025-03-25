import "./ListProject.scss";
import Table from "../../../Components/Table/OtherType/TableCheckbox-delete";
import { fakeData, fixedStatusMember } from "../FixData";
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
import Button from "../../../Components/Button/Button";
import { Plus, FileText } from "lucide-react";
import { useCustomHeaders } from "./data/CustomHeader";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import useDataCampaignOption from "../CampaignManagement/Data/useDataCampaignOption";
import useListMemberData from "./data/useDataListMember";
import { useLocation } from "react-router-dom";
import TableDropDown from "./Component/TableCheckbox-dropdown";
import { CurrentProjectInforActions } from "../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";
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

const ListMember = () => {
  const dispatch = useAppDispatch();
  // Hàm lấy dữ liệu từ sessionStorage
  const getProjectInfoFromSessionStorage = () => {
    try {
      const serializedState = sessionStorage.getItem("currentProjectInfo");
      if (serializedState === null) {
        return null; // Không có dữ liệu
      }
      return JSON.parse(serializedState); // Chuyển chuỗi JSON về object
    } catch (e) {
      console.error("Lỗi khi lấy dữ liệu từ sessionStorage:", e);
      return null;
    }
  };

  // Khôi phục dữ liệu từ sessionStorage khi component mount
  useEffect(() => {
    const projectInfo = getProjectInfoFromSessionStorage();
    if (projectInfo) {
      dispatch(CurrentProjectInforActions.setId(projectInfo.id));
      dispatch(CurrentProjectInforActions.setName(projectInfo.name));
      dispatch(CurrentProjectInforActions.setOwner(projectInfo.OwnerID));
      console.log("Đã khôi phục từ sessionStorage:", projectInfo);
    }
  }, [dispatch]);
  // Gọi useCustomHeaders trực tiếp trong thân component
  const { headersMember } = useCustomHeaders();
  const error = useAppSelector((state) => state.noticeStore.notifiaction);
  const success = useAppSelector(
    (state) => state.noticeStore.notifiactionSuccess
  );
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const isShowNoticeError = useAppSelector(
    (state) => state.noticeStore.isShowNotice
  );
  const isShowNoticeSuccess = useAppSelector(
    (state) => state.noticeStore.isShowNoticeSuccess
  );

  const id = useAppSelector((state) => state.CurrentProjectInforStore.id);
  const ownerId = useAppSelector(
    (state) => state.CurrentProjectInforStore.OwnerID
  );
  const name = useAppSelector((state) => state.CurrentProjectInforStore.name);
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  const handleCloseNotice = () => {
    dispatch(noticeActions.setIsShowNotice(false));
    dispatch(noticeActions.setIsShowNoticeSuccess(false));
  };

  /// filter
  const [search, setTextSearch] = useState("");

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
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [SelectedEndDate, setSelectedEndDate] = useState<string | null>(null);

  const setMultiCampaignDrop = (selectedOptions: optionType[]) => {
    const selectedValues = selectedOptions.map((option) => option.label);
    setSelectedCampain(selectedValues);
    dispatch(searchAction.setFilterMultiDrop(selectedOptions)); // Lưu tất cả các tùy chọn
    dispatch(searchAction.setCurrentPageIndexST(1)); // Đặt lại trang
  };
  const { ListMemberData, refetch } = useListMemberData(11, id);
  useDataCampaignOption();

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
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const AmountDataPerPage = Math.floor((windowDimensions.height - 240) / 55);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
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
      <div className="content"> List Member - {name}</div>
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
                options={fixedStatusMember}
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
              onClick={() => {}}
              className="btn"
            />
          </div>
        </div>
      </div>
      <div className="table-area">
        <div className="wrap-table">
          <TableDropDown
            data={ListMemberData}
            headers={headersMember}
            amountDataPerPage={11}
            needNo={true}
            idSelect="id"
            editField="status"
            dataTabletype="member"
            // isOwner={userId == ownerId}
            isOwner={true}
          />
        </div>
        <div className="wrap-pagination">
          <Pagination
            totalData={1}
            AmountDataPerPage={AmountDataPerPage}
            currentPageIndex={currentPageIndex}
            refresh={refetch}
          />
        </div>
      </div>
    </div>
  );
};

export default ListMember;
