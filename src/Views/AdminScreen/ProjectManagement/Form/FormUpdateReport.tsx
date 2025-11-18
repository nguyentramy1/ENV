import React, { useEffect, useState } from "react";
import Buttons from "../../../../Components/Button/Button";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { UploadChangeParam, UploadFile } from "antd/es/upload/interface";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import { useAppSelector } from "../../../../store";
import { Upload, Button } from "antd";
import { EditOutlined } from "@ant-design/icons";
import useDataReport from "../data/DataReport";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  refetch: () => void;
  id: string;
};

const FormUpdateReport: React.FC<Props> = ({
  onClose,
  isOpen,
  refetch,
  id,
}) => {
  const fullname = useAppSelector((state) => state.ProfileStore.fullname);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reportFiles, setReportFiles] = useState<File[]>([]);
  const [projectId, setProjectId] = useState("");
  const dispatch = useDispatch();
  const IDUser = useAppSelector((state) => state.ProfileStore.userId);
  const replaceFiles = reportFiles.length > 0;
  const handleOnchange = () => {
    UpdateReport();
  };
  console.log("id media", id);
  const ClosedModal = () => {
    setTitle("");
    setDescription("");
    setReportFiles([]);
    onClose();
  };
  const { ReportData } = useDataReport(id);
  const UpdateReport = async () => {
    try {
      const response = (await apiService.editProjectMedia(
        id,
        projectId,
        title.trim(),
        description.trim(),
        reportFiles,
        replaceFiles
      )) as unknown as apiResponse<nullData>;

      if (!response) {
        throw new Error("Network response was not ok");
      }

      dispatch(
        noticeActions.setNotificationSuccess("Update Report successfully")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
      refetch();
    } catch (error) {
      console.error("Error message:", error);
      let message = "Update report failed!";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      // dispatch(noticeActions.setNotification(message));
      // dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      ClosedModal();
    }
  };

  // Xử lý khi người dùng chọn file
  const handleFileChange = ({ fileList }: UploadChangeParam) => {
    const newFiles = fileList
      .map((file) => file.originFileObj as File)
      .filter((file) => file != null);

    // Thêm các file mới vào danh sách hiện có, tránh trùng lặp
    setReportFiles((prevFiles) => {
      const existingFileNames = new Set(prevFiles.map((file) => file.name));
      const filesToAdd = newFiles.filter(
        (file) => !existingFileNames.has(file.name)
      );
      return [...prevFiles, ...filesToAdd];
    });
  };

  // Xử lý khi người dùng xóa file
  const handleFileRemove = (file: UploadFile) => {
    setReportFiles((prevFiles) =>
      prevFiles.filter((f) => f.name !== file.name)
    );
    return true; // Cho phép xóa file khỏi fileList
  };

  // Chuyển đổi reportFiles thành fileList để hiển thị trong Upload
  const fileList: UploadFile[] = reportFiles.map((file, index) => ({
    uid: `-${index}`,
    name: file.name,
    status: "done",
  }));
  useEffect(() => {
    setTitle(ReportData?.reportTitle ?? "");
    setDescription(ReportData?.description ?? "");
    setProjectId(ReportData?.projectId ?? "");
  }, [id, isOpen]);

  //loading in redux
  const loading = useAppSelector((state) => state.loadingStore.isLoading);

  return (
    <div className="Noti">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal-report ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Update project</h1>
          <div className="form-container">
            <div className="form-file">
              <div className="item-input-import">
                <Upload
                  accept=""
                  fileList={fileList}
                  onChange={handleFileChange}
                  onRemove={handleFileRemove} // Xử lý xóa file
                  beforeUpload={() => false} // Ngăn upload tự động
                  multiple // Cho phép chọn nhiều file
                >
                  <Button>
                    Replace File <EditOutlined className="edit-icon" />
                  </Button>
                </Upload>
              </div>
            </div>
            <div className="form-report">
              <div className="input-colum">
                <div className="item-input">
                  <h2>
                    Title<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input onChange={setTitle} placeHolder="" value={title} />
                </div>

                <div className="description">
                  <h2>Description</h2>
                  <Input
                    as="textarea"
                    onChange={setDescription}
                    placeHolder=""
                    value={description}
                    className="textarea"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-btn">
            <Buttons
              label="Cancel"
              onClick={ClosedModal}
              className="btn-exit"
            />
            <Buttons
              label={`${loading ? "Waiting..." : "Save"}`}
              onClick={handleOnchange}
              className="btn-delete"
              dis={!title.trim() || loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormUpdateReport;
