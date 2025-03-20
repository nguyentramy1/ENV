import "../ProjectManagement/ListProject.scss";
import Table from "./Component/TableCheckbox-delete";
import { useAppDispatch, useAppSelector } from "../../../store";
import MultiDropDown, {
  optionType,
} from "../../../Components/FieldDropDown/Dropdown/Dropdown-multi";
import Input from "../../../Components/Input/Input";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
import Button from "../../../Components/Button/Button";
import { Plus, FileText } from "lucide-react";
import { useCustomHeaders } from "./data/CustomHeader";
import useExpenseData from "./data/DataListUserProfile";
import useDataListCampaign from "../CampaignManagement/Data/useDataListCampaign";
import useUserProfileData from "./data/DataListUserProfile";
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
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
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

  /// filter
  const [search, setTextSearch] = useState("");

  const setSearch = (e: string) => {
    setTextSearch(e);
    dispatch(searchAction.setCurrentPageIndexST(1));
  };
  const dropData = useAppSelector((state) => state.searchStore.dropString);

  // Trạng thái để lưu trữ các tùy chọn đã chọn
  const [SelectedCampain, setSelectedCampain] = useState<string[]>([]);

  const setMultiCampaignDrop = (selectedOptions: optionType[]) => {
    const selectedValues = selectedOptions.map((option) => option.label);
    setSelectedCampain(selectedValues);
    dispatch(searchAction.setFilterMultiDrop(selectedOptions)); // Lưu tất cả các tùy chọn
    dispatch(searchAction.setCurrentPageIndexST(1)); // Đặt lại trang
  };

  const { TotalCount, refetch, ListUserProfile } = useUserProfileData(11);
  useDataListCampaign(10);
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
      <div className="content"> List User</div>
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
            data={ListUserProfile}
            headers={headersCustom}
            amountDataPerPage={11}
            needNo={false}
            idSelect="id"
            editField="status"
            needEdit={false}
            needDelete={true}
            dataTabletype="member"
          />
        </div>
        <div className="wrap-pagination">
          <Pagination
            totalData={TotalCount ?? 0}
            AmountDataPerPage={11}
            currentPageIndex={currentPageIndex}
            refresh={refetch}
          />
        </div>
      </div>
    </div>
  );
};

export default ListUserProfile;
