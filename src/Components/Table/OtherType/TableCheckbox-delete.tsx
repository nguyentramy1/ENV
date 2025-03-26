import React, { useState, useEffect } from "react";
import "./TableOthertype.scss";
import { useAppDispatch, useAppSelector } from "../../../store";
import Button from "../../Button/Button";
import trashicon from "./assets/trash.svg";
import editicon from "./assets/edit-contained.svg";
import DeleteWarning from "../../WarningForm/deleteWarning";
import ReactDOM from "react-dom";
import FormUpdate from "../../../Views/AdminScreen/ProjectManagement/Form/FormUpdate";
import FormPending from "../../../Views/AdminScreen/ProjectManagement/Form/FormApprove";
import FormApproveMember from "../../../Views/AdminScreen/ProjectManagement/Form/FormApproveMem";
import { useNavigate } from "react-router-dom";
import { CurrentProjectInforActions } from "../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";

export interface headerType<T = any> {
  label: React.ReactNode;
  value: string;
  render?: (e: T) => React.ReactNode;
}

type Props = {
  data: Array<{ [key: string]: any }>;
  headers: headerType[];
  amountDataPerPage: number;
  hiddenColumns?: string[];
  needNo?: boolean;
  dataTabletype: string;
  editField?: string;
  idSelect: string;
  idTable?: number;
  needEdit?: boolean;
  needDelete?: boolean;
  needViewResult?: boolean;
};

const Table: React.FC<Props> = ({
  data,
  headers,
  amountDataPerPage,
  needNo,
  dataTabletype,
  editField,
  idSelect,
  needEdit,
  needDelete,
  needViewResult,
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const currentIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const [currentIdToDelete, setCurrentIdToDelete] = useState<number | null>(
    null
  );
  const [IsDelete, setIsDelete] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [isApproveMem, setIsApproveMem] = useState<boolean>(false);
  const [IdEdit, setIdEdit] = useState<string>("");

  if (!data || data.length === 0) {
    return <div>Không có dữ liệu</div>;
  }

  const handleDeleteClick = (id: number) => {
    setCurrentIdToDelete(id);
    console.log("id pj", id);
    setIsDelete(true);
  };

  const handleEditClick = (id?: string) => {
    if (id && id !== "") {
      // console.log("id để update", id);
      setIdEdit(id);
      setIsEdit(true);
    } else {
      console.error("ID bị thiếu!");
    }
  };
  const handlePendingClick = (id?: string) => {
    if (id && id !== "") {
      if (dataTabletype === "member") {
        console.log("delete", IsDelete);
        setIdEdit(id);
        setIsApproveMem(true);
      } else if (dataTabletype === "project") {
        console.log("delete", IsDelete);
        setIdEdit(id);
        setIsPending(true);
      }
    } else {
      console.error("ID bị thiếu!");
    }
  };

  const handleCloseModal = () => {
    setCurrentIdToDelete(null);
    setIsDelete(false);
    setIsEdit(false);
    setIsPending(false);
    setIsApproveMem(false);
  };
  const handleNavigation = (id: string, OwnerID: string) => {
    dispatch(CurrentProjectInforActions.setId(id));
    dispatch(CurrentProjectInforActions.setOwner(OwnerID));
    console.log("pjid", id, "Userid", OwnerID);
    // Lưu trạng thái vào sessionStorage
    const projectInfo = {
      id,
      OwnerID,
    };
    try {
      sessionStorage.setItem("currentProjectInfo", JSON.stringify(projectInfo));
    } catch (e) {
      console.error("Lỗi khi lưu vào sessionStorage:", e);
    }

    navigate(`/ProjectReport/${id}`, { state: { id, OwnerID } });
  };
  return (
    <div className="table-father">
      <table className="main-table">
        <thead className="table-header">
          <tr>
            {needNo && (
              <th style={{ textAlign: "center", maxWidth: "50px" }}>STT</th>
            )}
            {headers.map((header, index) => (
              <th key={index}> {header.label}</th>
            ))}

            {(needDelete || needEdit || needViewResult) && (
              <th style={{ minWidth: "100px", textAlign: "center" }}> </th>
            )}
          </tr>
        </thead>
        <tbody className="table-content">
          {data.map((row, index) => (
            <tr key={index}>
              {needNo && (
                <td style={{ maxWidth: "50px", textAlign: "center" }}>
                  {index +
                    1 +
                    amountDataPerPage * (currentIndex ? currentIndex - 1 : 0)}
                </td>
              )}

              {headers.map((header) => (
                <td
                  style={{
                    width: "fit-content", // Đảm bảo td co giãn theo nội dung
                    padding: "0", // Loại bỏ padding mặc định của td nếu không cần
                  }}
                  key={header.value}
                  className={`${header.value}-column`}
                >
                  {header.value === editField ? (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center", // Căn giữa theo chiều ngang
                        alignItems: "center", // Căn giữa theo chiều dọc
                        textAlign: "center",
                        width: "100%", // Đảm bảo div chiếm toàn bộ chiều rộng
                      }}
                    >
                      <Button
                        onClick={() => {}}
                        label={
                          row.status === 0 ? (
                            <div
                              className="Pending"
                              onClick={() => {
                                handlePendingClick(row[idSelect]);
                              }}
                            >
                              Pending
                              {header.render
                                ? header.render("")
                                : row[header.value]}
                            </div>
                          ) : row.status === 1 ? (
                            <div className="InProgress">
                              In Progress
                              {header.render
                                ? header.render("")
                                : row[header.value]}
                            </div>
                          ) : row.status === 2 ? (
                            <div className="Completed">
                              Completed
                              {header.render
                                ? header.render("row")
                                : row[header.value]}
                            </div>
                          ) : (
                            <div className="Rejected">
                              Rejected
                              {header.render
                                ? header.render("row")
                                : row[header.value]}
                            </div>
                          )
                        }
                        className="Editbutton"
                      />
                    </div>
                  ) : header.render ? (
                    header.render(row)
                  ) : (
                    row[header.value]
                  )}
                </td>
              ))}

              {
                <td>
                  <div className="btn-actions">
                    {needEdit && (
                      <div className="edit">
                        <img
                          src={editicon}
                          onClick={() => {
                            if (row[idSelect]) {
                              handleEditClick(row[idSelect]);
                            } else {
                              console.error("ID không hợp lệ!", row);
                            }
                          }}
                          alt="change"
                          style={{
                            cursor: "pointer",
                            width: "24",
                            height: "24px",
                          }}
                        />
                      </div>
                    )}
                    {needDelete && (
                      <div className="delete">
                        <img
                          src={trashicon}
                          onClick={() => handleDeleteClick(row[idSelect])}
                          alt="delete"
                          style={{
                            cursor: "pointer",
                            width: "24",
                            height: "24px",
                          }}
                        />
                      </div>
                    )}
                    {needViewResult && (
                      <Button
                        label={
                          <div className="resultcomponent" title="view result">
                            <div onClick={() => {}} className="view-icon" />
                            <span>Result</span>
                          </div>
                        }
                        onClick={() => {
                          handleNavigation(row["id"], row["userId"]);
                        }}
                        className="result"
                      ></Button>
                    )}
                  </div>
                </td>
              }
            </tr>
          ))}
        </tbody>
      </table>
      {ReactDOM.createPortal(
        <DeleteWarning
          isOpen={IsDelete}
          onClose={handleCloseModal}
          dataType={dataTabletype}
          id={currentIdToDelete?.toString() ?? ""}
        />,
        document.body
      )}
      {ReactDOM.createPortal(
        <FormUpdate
          isOpen={isEdit}
          onClose={handleCloseModal}
          idProject={IdEdit}
        />,
        document.body
      )}
      {ReactDOM.createPortal(
        <FormPending
          isOpen={isPending}
          onClose={handleCloseModal}
          idProject={IdEdit}
        />,
        document.body
      )}
      {ReactDOM.createPortal(
        <FormApproveMember
          isOpen={isApproveMem}
          onClose={handleCloseModal}
          idProject={IdEdit}
        />,
        document.body
      )}
    </div>
  );
};

export default Table;
