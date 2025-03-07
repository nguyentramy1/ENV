import React, { useState, useEffect } from "react";
import "./TableOthertype.scss";
import { useAppSelector } from "../../../store";
import Button from "../../Button/Button";
import trashicon from "./assets/trash.png";
import editicon from "./assets/edit.png";
import view from "../../../Assets/Image/view.png";

import add from "./assets/add.png";
import DeleteWarning from "../../WarningForm/deleteWarning";
import ReactDOM from "react-dom";
// import EditDay from "../../../Views/Details/Form/EditDay";
// import AddDay from "../../../Views/Details/Form/AddDay";
import Resizetable from "./Resizetable"; // Nhập khẩu component ResizableHeader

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
  dataTabletype?: string;
  editField?: string;
  idSelect: string;
  idTable?: number;
  columnWidth: number;
};

const Table: React.FC<Props> = ({
  data,
  headers,
  amountDataPerPage,
  needNo,
  dataTabletype,
  editField,
  idSelect,
  idTable,
  hiddenColumns,
  columnWidth,
}) => {
  const [screenSize, setScreenSize] = useState(window.innerWidth);
  const [columnWidths, setColumnWidths] = useState<number[]>(
    headers.map(() => columnWidth)
  ); // Chiều rộng mặc định cho các cột
  const [isIndeterminate, setIsIndeterminate] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => setScreenSize(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const [currentIdToDelete, setCurrentIdToDelete] = useState<number | null>(
    null
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [isAdd, setIsAdd] = useState<boolean>(false);
  const [currentDay, setCurrentDay] = useState<number | null>(null);
  const [employeeId, setemployeeId] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return <div>Không có dữ liệu</div>;
  }

  const handleResize = (delta: number, columnIndex: number) => {
    setColumnWidths((prevWidths) => {
      const newWidths = [...prevWidths];
      newWidths[columnIndex] += delta; // Thay đổi kích thước cột hiện tại

      // Kiểm tra cột bên phải
      if (columnIndex < newWidths.length - 1) {
        newWidths[columnIndex + 1] -= delta; // Giảm chiều rộng cột bên phải
      }

      return newWidths;
    });
  };

  const handleDeleteClick = (id: number) => {
    setCurrentIdToDelete(id);
    setIsOpen(true);
  };

  const handleEditClick = (id: number, employeeId: number) => {
    setCurrentDay(id);
    setIsEdit(true);
    setemployeeId(employeeId);
  };

  const handleAddClick = (employeeId: number) => {
    setIsAdd(true);
    setemployeeId(employeeId);
  };

  const handleCloseModal = () => {
    setCurrentIdToDelete(null);
    setCurrentDay(null);
    setIsOpen(false);
    setIsEdit(false);
    setIsAdd(false);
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

            {<th style={{ minWidth: "100px", textAlign: "center" }}> </th>}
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
                      <div className="Editbutton">
                        <Button
                          onClick={() => {
                            row.status === 0
                              ? handleDeleteClick(row[idSelect])
                              : console.log("Trạng thái hiện tại:", row.status);
                          }}
                          label={
                            row.status === 0 ? (
                              <div className="Pending">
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
                                  ? header.render(row)
                                  : row[header.value]}
                              </div>
                            )
                          }
                          className="edit-button"
                        />
                      </div>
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
                    <div className="edit">
                      <img
                        src={editicon}
                        onClick={() => handleDeleteClick(row[idSelect])}
                        alt="change"
                        style={{ cursor: "pointer" }}
                      />
                    </div>
                    <div className="delete">
                      <img
                        src={trashicon}
                        onClick={() => handleDeleteClick(row[idSelect])}
                        alt="delete"
                        style={{ cursor: "pointer" }}
                      />
                    </div>
                    <Button
                      label={
                        <div className="resultcomponent" title="view result">
                          <div
                            onClick={() => handleDeleteClick(row[idSelect])}
                            className="view-icon"
                          />
                          <span>Result</span>
                        </div>
                      }
                      onClick={() => handleDeleteClick(row[idSelect])}
                      className="result"
                    ></Button>
                  </div>
                </td>
              }
            </tr>
          ))}
        </tbody>
      </table>
      {ReactDOM.createPortal(
        <DeleteWarning
          isOpen={isOpen}
          onClose={handleCloseModal}
          dataType={dataTabletype}
          iditem={currentIdToDelete !== null ? [currentIdToDelete] : []}
          id={idTable ? idTable : undefined}
        />,
        document.body
      )}
    </div>
  );
};

export default Table;
