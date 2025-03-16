import "./ListProject.scss";
import { Plus, FileText } from "lucide-react";
import Table from "../../../Components/Table/OtherType/TableCheckbox-delete";
import { fakeData, tableHeaders, fakeCampaigns } from "../FixData";
import { useCustomHeaders } from "./data/FakeHeader";
import { useAppDispatch, useAppSelector } from "../../../store";
import MultiDropDown, {
  optionType,
} from "../../../Components/FieldDropDown/Dropdown/Dropdown-multi";
import Input from "../../../Components/Input/Input";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { useEffect, useMemo, useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
import DropDownField from "../../../Components/FieldDropDown/DropDownField";
import useProjectData from "./data/DataListProject";
import Button from "../../../Components/Button/Button";
import FormAdd from "./Form/FormAdd";
import ReactDOM from "react-dom";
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

const ListProject = () => {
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
  const { ProjectData, refetch, TotalCount } = useProjectData(10);
  /// filter
  const [search, setTextSearch] = useState("");
  const CampaignOptions = fakeCampaigns;

  const setSearch = (e: string) => {
    setTextSearch(e);
    dispatch(searchAction.setCurrentPageIndexST(1));
  };
  const dropData = useAppSelector((state) => state.searchStore.dropString);

  // Trạng thái để lưu trữ các tùy chọn đã chọn
  const [SelectedCampain, setSelectedCampain] = useState<string[]>([]);
  const [SelectedStartDate, setSelectedStartDate] = useState<optionType | null>(
    null
  );
  const [SelectedEndDate, setSelectedEndDate] = useState<optionType | null>(
    null
  );

  const setMultiCampaignDrop = (selectedOptions: optionType[]) => {
    const selectedValues = selectedOptions.map((option) => option.label);
    setSelectedCampain(selectedValues);
    dispatch(searchAction.setFilterMultiDrop(selectedOptions)); // Lưu tất cả các tùy chọn
    dispatch(searchAction.setCurrentPageIndexST(1)); // Đặt lại trang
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
      <div className="content">List Project</div>
      <div className="filter-container">
        <div className="search-text">
          <Input onChange={setSearch} placeHolder="Find..." value={search} />
        </div>
        <div className="search-dropdown">
          <div className="dropdown-container">
            <div className="dropdown-area">
              <MultiDropDown
                options={CampaignOptions}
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
              <DropDownField
                options={CampaignOptions}
                onChange={setSelectedStartDate}
                selected={SelectedStartDate?.label}
                placeHolder={"Start form"}
              />
            </div>
            <div className="dropdown-area">
              <DropDownField
                options={CampaignOptions}
                onChange={setSelectedEndDate}
                selected={SelectedEndDate?.label}
                placeHolder={"Start form"}
              />
            </div>
            <div className="dropdown-area">
              <DropDownField
                options={CampaignOptions}
                onChange={setSelectedEndDate}
                selected={SelectedEndDate?.label}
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
        <Table
          data={ProjectData} // Đảm bảo luôn là mảng
          headers={headersCustom}
          amountDataPerPage={5}
          needNo={false}
          idSelect="id"
          editField="status"
          dataTabletype="this project"
          type="project"
          needDelete={true}
          needEdit={true}
          needViewResult={true}
        />

        <Pagination
          totalData={TotalCount ?? 0}
          AmountDataPerPage={7}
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

export default ListProject;
