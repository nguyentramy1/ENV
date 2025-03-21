import "./TableOthertype.scss";
import ReactDOM from "react-dom";
import React, { useState, useEffect } from "react";
import "./TableOthertype.scss";
import { useAppSelector } from "../../../../store";
import Button from "../../../../Components/Button/Button";
import { Edit, Trash2 } from "lucide-react";
import DeleteWarning from "../../../../Components/WarningForm/deleteWarning";
import FormPending from "../../ProjectManagement/Form/FormApprove";
import FormApproveMember from "../../ProjectManagement/Form/FormApproveMem";
import FormUpdate from "../../ProjectManagement/Form/FormUpdate";
import { Select } from "antd";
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
  const [selectedStatus, setSelectedStatus] = useState<number | undefined>();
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

  return (
    <div className="table-father">
      <table className="main-table">
        <thead className="table-header">
          <tr>
            {needNo && <th style={{ textAlign: "center" }}>STT</th>}
            {headers.map((header, index) => (
              <th key={index}> {header.label}</th>
            ))}

            {(needEdit || needDelete) && (
              <th style={{ minWidth: "100px", textAlign: "center" }}> </th>
            )}
          </tr>
        </thead>
        <tbody className="table-content">
          {data.map((row, index) => (
            <tr key={index}>
              {needNo && (
                <td style={{ width: "auto", textAlign: "center" }}>
                  {index +
                    1 +
                    amountDataPerPage * (currentIndex ? currentIndex - 1 : 0)}
                </td>
              )}

              {headers.map((header) => (
                <td key={header.value} className={`${header.value}-column`}>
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
                      <Select
                        value={row[header.value]}
                        style={{ width: "150px" }}
                        onChange={(value) => {
                          setSelectedStatus(value); // Cập nhật giá trị khi chọn

                          // Thêm logic gửi API nếu cần (value là 0 hoặc 1)
                        }}
                        options={[
                          { value: 0, label: "Active" },
                          { value: 1, label: "Inactive" },
                        ]}
                      />
                    </div>
                  ) : header.render ? (
                    header.render(row)
                  ) : (
                    row[header.value]
                  )}
                </td>
              ))}

              {(needEdit || needDelete) && (
                <td>
                  <div className="btn-actions">
                    {needEdit && (
                      <div className="edit">
                        <Edit
                          onClick={() => {
                            if (row[idSelect]) {
                              handleEditClick(row[idSelect]);
                            } else {
                              console.error("ID không hợp lệ!", row);
                            }
                          }}
                          style={{
                            cursor: "pointer",
                            width: "24px", // Đảm bảo sử dụng đơn vị đúng (px)
                            height: "24px",
                            color: "#192cff",
                          }}
                        />
                      </div>
                    )}
                    {needDelete && (
                      <div className="delete">
                        <Trash2
                          onClick={() => handleDeleteClick(row[idSelect])}
                          style={{
                            cursor: "pointer",
                            width: "24px", // Đảm bảo sử dụng đơn vị đúng (px)
                            height: "24px",
                            color: " #ff1900",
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
                        onClick={() => {}}
                        className="result"
                      ></Button>
                    )}
                  </div>
                </td>
              )}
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
