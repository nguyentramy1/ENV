import "./TableOthertype.scss";
import ReactDOM from "react-dom";
import React, { useState, useEffect } from "react";
import { useAppSelector } from "../../../../store";
import Button from "../../../../Components/Button/Button";
import { Edit, Trash2 } from "lucide-react";
import DeleteWarning from "../../../../Components/WarningForm/deleteWarning";
import FormPending from "../Form/FormApprove";
import FormApproveMember from "../Form/FormApproveMem";
import FormUpdate from "../Form/FormUpdate";
import { Select } from "antd";
import useApproveParticipant from "../data/useApproveParticipant";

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
  isOwner: boolean;
};

const ParticipantRow: React.FC<{
  row: { [key: string]: any };
  header: headerType;
  isOwner: boolean;
  onApprove: (projectId: string, participantId: string, value: number) => void;
}> = ({ row, header, isOwner, onApprove }) => {
  const [statusValue, setStatusValue] = useState<number>(row[header.value]);
  const [trigger, setTrigger] = useState<boolean>(false);

  const { refetch } = useApproveParticipant(
    row["projectId"],
    row["id"],
    statusValue === 1 ? true : false,
    trigger
  );

  useEffect(() => {
    if (trigger) {
      refetch(); // Gọi API
      setTrigger(false); // Reset trigger sau khi gọi
    }
  }, [trigger, refetch]);

  const handleChange = (value: number) => {
    if (value !== statusValue) {
      // Chỉ trigger khi giá trị thay đổi
      setStatusValue(value);
      setTrigger(true); // Kích hoạt trigger để gọi API
      onApprove(row["projectId"], row["id"], value);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
      }}
    >
      {isOwner ? (
        <Select
          value={statusValue === 0 ? undefined : statusValue}
          placeholder="Applied"
          style={{ width: "150px", color: "red" }}
          onChange={handleChange}
          options={[
            { value: 1, label: "Accepted" },
            { value: 2, label: "Rejected" },
          ]}
          disabled={statusValue != 0}
        />
      ) : (
        <Button
          onClick={() => {}}
          label={
            row.status === 0 ? (
              <div className="Pending">Applied</div>
            ) : row.status === 1 ? (
              <div className="Completed">Accepted</div>
            ) : (
              <div className="Rejected">Rejected</div>
            )
          }
          className="Editbutton"
        />
      )}
    </div>
  );
};

const TableDropDown: React.FC<Props> = ({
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
  isOwner,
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

  if (!data || data.length === 0) {
    return <div>Không có dữ liệu</div>;
  }

  const handleApprove = (
    projectId: string,
    participantId: string,
    value: number
  ) => {
    console.log("Approving participant:", { projectId, participantId, value });
    // Có thể thêm logic bổ sung nếu cần (ví dụ: cập nhật state toàn cục)
  };

  const handleDeleteClick = (id: number) => {
    setCurrentIdToDelete(id);
    console.log("id pj", id);
    setIsDelete(true);
  };

  const handleEditClick = (id?: string) => {
    if (id && id !== "") {
      setIdEdit(id);
      setIsEdit(true);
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
              <th key={index}>{header.label}</th>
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
                    <ParticipantRow
                      row={row}
                      header={header}
                      isOwner={isOwner}
                      onApprove={handleApprove}
                    />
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
                            width: "24px",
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
                            width: "24px",
                            height: "24px",
                            color: "#ff1900",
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
                      />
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

export default TableDropDown;
