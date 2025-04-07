import { useParams, useNavigate } from "react-router-dom";
import useReportDetail from "./hooks/useReportDetail";
import { ArrowLeftCircle } from "lucide-react";
import "./ReportDetail.scss";

const ReportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, loading, error, refetch } = useReportDetail(id ?? "");

  const handleBack = () => {
    navigate(-1); // hoặc navigate("/List-project/") nếu muốn về trang cụ thể
  };

  const getFileUrl = (file?: string) => {
    if (!file) return "https://via.placeholder.com/200";
    if (file.includes("drive.google.com")) {
      const fileId = file.match(/id=([^&]+)/)?.[1];
      return fileId
        ? `https://drive.google.com/file/d/${fileId}/preview`
        : file;
    }
    return file;
  };

  const isGoogleDriveLink = (file?: string) => {
    return file?.includes("drive.google.com") || false;
  };

  if (!id) return <div className="error">Lỗi: Không tìm thấy ID báo cáo</div>;
  if (loading) return <div className="loading">Đang tải...</div>;
  if (error) return <div className="error">Lỗi: {error.message}</div>;
  if (!data) return <div className="error">Không tìm thấy báo cáo</div>;

  return (
    <div className="ReportDetail-container">
      <div className="report-wrap">
        <div className="header">
          <ArrowLeftCircle
            size={24}
            color="#000000"
            onClick={handleBack}
            style={{ cursor: "pointer" }}
          />
          <div className="report-title">ReportTitle: {data.reportTitle}</div>
        </div>

        <div className="report-descript">
          <span>Description: </span>
          <p>{data.description}</p>
        </div>

        <div className="report-content">
          {data.reportFiles.length > 0 ? (
            data.reportFiles.map((file, index) =>
              isGoogleDriveLink(file) ? (
                <iframe
                  key={index}
                  src={getFileUrl(file)}
                  title={`Report File ${index + 1}`}
                  frameBorder="0"
                  className="report-iframe"
                />
              ) : (
                <div key={index}>File không hợp lệ: {file}</div>
              )
            )
          ) : (
            <div className="coming-soon-container">
              <h1 className="title">Không có báo cáo</h1>
              <p className="description">
                Báo cáo chưa được cập nhật. Vui lòng quay lại sau.
              </p>
            </div>
          )}
        </div>

        <button className="refresh-btn" onClick={refetch}>
          Làm mới 🔄
        </button>
      </div>
    </div>
  );
};

export default ReportDetail;
