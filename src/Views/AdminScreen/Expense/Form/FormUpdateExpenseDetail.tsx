import React, { useEffect, useState } from "react";
import Button from "../../../../Components/Button/Button";
import {
  apiResponse,
  nullData,
  Option,
} from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import { useAppSelector } from "../../../../store";
import { Select } from "antd";
import useOneExpenseDetailData from "../data/DataExpenseDetail";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  id: string;
};

const FormUpdateExpenseDetail: React.FC<Props> = ({ onClose, isOpen, id }) => {
  const { ExpenseDetailData, loading } = useOneExpenseDetailData(id);
  const [UnitPrice, setUnitPrice] = useState<number | null>(null);
  const [Unit, setUnit] = useState("");
  const [TotalPrice, setTotalPrice] = useState<number | null>(null);
  const [Quantity, setQuantity] = useState<number | null>(null);
  const [Item, setTexItem] = useState("");
  const [ExpenseId, setExpenseId] = useState("");

  const setNumericValue = (
    e: string,
    setValue: React.Dispatch<React.SetStateAction<number | null>>
  ) => {
    const regex = /^[0-9]*$/; // Chỉ cho phép nhập số (0-9)
    if (regex.test(e)) {
      setValue(e === "" ? null : Number(e));
    }
  };

  const dispatch = useDispatch();

  const handleOnchange = () => {
    AddExpense();
    console.log("addExpensedta ", data);
  };

  const ClosedModal = () => {
    setUnitPrice(null);
    onClose();
  };
  // Tự động tính TotalPrice khi Quantity hoặc UnitPrice thay đổi
  useEffect(() => {
    if (Quantity !== null && UnitPrice !== null) {
      setTotalPrice(Quantity * UnitPrice);
    } else {
      setTotalPrice(null);
    }
  }, [Quantity, UnitPrice]);
  const data = {
    unitPrice: UnitPrice ?? 0,
    quantity: Quantity ?? 0,
    item: Item ?? "",
    unit: Unit ?? "",
    totalPrice: TotalPrice ?? 0,
    expenseId: ExpenseId ?? "",
  };

  const AddExpense = async () => {
    setTokenHeader(sessionStorage.getItem("token"));
    try {
      console.log("addExpensedta ", data);
      const response = (await apiService.editExpenseDetail(
        id,
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }
      dispatch(
        noticeActions.setNotificationSuccess("Add Expense successfully")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Erorr message:", error);
      let message = "Có lỗi xảy ra!";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      dispatch(noticeActions.setNotification(message));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      ClosedModal();
    }
  };
  useEffect(() => {
    if (isOpen && ExpenseDetailData && !loading) {
      setTexItem(ExpenseDetailData.item);
      setQuantity(ExpenseDetailData.quantity);
      setUnit(ExpenseDetailData.unit);
      setUnitPrice(ExpenseDetailData.unitPrice);
      setTotalPrice(ExpenseDetailData.totalPrice);
      setExpenseId(ExpenseDetailData.expenseId);
    }
  }, [isOpen, ExpenseDetailData, loading]);

  return (
    <div className="Add-Expense">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Add Expense</h1>
          <div className="form-container">
            <div className="form-input">
              <div className="input-colum">
                <div className="item-input">
                  <h2>
                    Item<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setTexItem(e)}
                    placeHolder=""
                    value={Item}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Quantity<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setNumericValue(e, setQuantity)}
                    placeHolder=""
                    value={Quantity !== null ? Quantity.toString() : ""}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Unit<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setUnit(e)}
                    placeHolder=""
                    value={Unit}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    UnitPrice<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setNumericValue(e, setUnitPrice)}
                    placeHolder=""
                    value={UnitPrice !== null ? UnitPrice.toString() : ""}
                  />
                </div>
                <div className="item-input">
                  <h2>Total Price</h2>
                  <Input
                    placeHolder=""
                    value={TotalPrice !== null ? TotalPrice.toString() : ""}
                    disable
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-btn">
            <Button label="Cancel" onClick={ClosedModal} className="btn-exit" />
            <Button
              label="Save"
              onClick={handleOnchange}
              className="btn-delete"
              dis={!UnitPrice}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormUpdateExpenseDetail;
