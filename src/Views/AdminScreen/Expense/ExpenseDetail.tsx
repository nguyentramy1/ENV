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
import { useCustomHeaders, useExpenseDetailHeader } from "./data/CustomHeader";
import useExpenseData from "./data/DataListExpense";
import useProjectData from "../ProjectManagement/data/DataListProject";
import FormAdd from "./Form/FormAdd";
import ReactDOM from "react-dom";
import { CurrentProjectInforActions } from "../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";
import useExpenseDetailData from "./data/DataListExpenseDetail";
import useListExpenseDetail from "./data/DataListExpenseDetail";
import FormAddExpenseDetail from "./Form/FormAddDetail";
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

const ExpenseDetail = () => {
  useProjectData(101);
  const dispatch = useAppDispatch();
  // Hàm lấy dữ liệu từ sessionStorage
  const getProjectInfoFromSessionStorage = () => {
    try {
      const serializedState = sessionStorage.getItem("currentExpense");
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
      dispatch(CurrentProjectInforActions.setExpenseId(projectInfo.ExpenseId));
      dispatch(
        CurrentProjectInforActions.setExpenseProjectId(projectInfo.ProjectId)
      );
      dispatch(
        CurrentProjectInforActions.setExpenseTitle(projectInfo.ExpenseTitle)
      );
      // console.log("Đã khôi phục từ sessionStorage:", projectInfo);
    }
  }, [dispatch]);

  //lấy dữ liệu từ currentprojectinfor
  const ExpenseId = useAppSelector(
    (state) => state.CurrentProjectInforStore.ExpenseId
  );
  const ExpenseTitle = useAppSelector(
    (state) => state.CurrentProjectInforStore.ExpenseTitle
  );
  const ProejctId = useAppSelector(
    (state) => state.CurrentProjectInforStore.ExpenseProjectId
  );
  // Gọi useCustomHeaders trực tiếp trong thân component
  const { headersCustom } = useExpenseDetailHeader();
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

  const { refetch, ListExpenseDetail } = useListExpenseDetail(11, ExpenseId);
  // useDataCampaignOption();
  //pagination

  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  //modal
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleOpenAdd = () => {
    setIsOpen(true);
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
  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 3000);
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
      <div className="content">
        {" "}
        List Expense Detail - Expense of {ExpenseTitle}
      </div>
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
            data={ListExpenseDetail}
            headers={headersCustom}
            amountDataPerPage={11}
            needNo={true}
            idSelect="id"
            editField="status"
            dataTabletype="expensedetail"
            needDelete={true}
            needEdit={true}
          />
        </div>
      </div>
      <div className="wrap-pagination">
        <Pagination
          totalData={1}
          AmountDataPerPage={11}
          currentPageIndex={currentPageIndex}
          refresh={refetch}
        />
      </div>
      {ReactDOM.createPortal(
        <FormAddExpenseDetail
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          ExpenseId={ExpenseId}
          refetch={refetch}
        />,
        document.body
      )}
    </div>
  );
};

export default ExpenseDetail;
