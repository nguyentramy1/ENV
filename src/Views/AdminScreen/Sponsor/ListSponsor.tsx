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
import { useEffect, useState } from "react";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import Pagination from "../../../Components/Pagination/Pagination-nonFunc";
import Button from "../../../Components/Button/Button";
import { Plus, FileText } from "lucide-react";
import { useCustomHeaders } from "./data/CustomHeader";
import useSponsorData from "./data/DataListSponsor";
import useDataListCampaign from "../CampaignManagement/Data/useDataListCampaign";
import useProjectData from "../ProjectManagement/data/DataListProject";
import FormAdd from "./Form/FormAdd";
import ReactDOM from "react-dom";
import useDataCampaignOption from "../CampaignManagement/Data/useDataCampaignOption";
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

  const { TotalCount, refetch, ListSponsor } = useSponsorData(10);
  // useDataCampaignOption();
  //pagination
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const AmountDataPerPage = Math.floor((windowDimensions.height - 240) / 55);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  //modal
  const [isOpen, setIsOpen] = useState<boolean>(false);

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

  // Xử lý hiển thị thông báo và tự động tắt sau 10s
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
      <div className="content"> List Sponsor</div>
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
          </div>

          <div className="btn-container">
            <Button
              label={
                <div className="icon-add" title="Add project">
                  <Plus size={18} color="white" />
                </div>
              }
              onClick={() => {
                setIsOpen(true);
              }}
              className="btn"
            />
            <Button
              label={
                <div className="icon-export" title="Export project">
                  <FileText size={18} color="white" />
                </div>
              }
              onClick={() => {
                setIsOpen(true);
              }}
              className="btn"
            />
          </div>
        </div>
      </div>
      <div className="table-area">
        <div className="wrap-table">
          <Table
            data={ListSponsor}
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
        <Pagination
          totalData={TotalCount ?? 0}
          AmountDataPerPage={10}
          currentPageIndex={currentPageIndex}
          refresh={refetch}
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
