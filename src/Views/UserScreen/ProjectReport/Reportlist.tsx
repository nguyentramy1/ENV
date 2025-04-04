import React from "react";
import ReportCard from "../../../Components/Card/ReportCard";
import "./Reportlist.scss";

const reportData = [
  {
    id: "4b5ad128-280d-42a4-d300-08dd64590bd8",
    reportTitle: "aaaaaaa",
    description: "aaaaaaa",
    reportFiles: [
      "https://drive.google.com/uc?id=1biuwdFdc1sopkHoTMw2iG1vVHAAJVRuo",
    ],
  },
  {
    id: "b25fe3aa-7d49-4e86-5998-08dd6b9a5bbf",
    reportTitle: "Test report Project 01",
    description: "MT",
    reportFiles: [],
  },
  {
    id: "1c1155bb-b4e2-441e-5999-08dd6b9a5bbf",
    reportTitle: "Test report Project 02 GD",
    description: "MT",
    reportFiles: [],
  },
  {
    id: "1c1155bb-b4e2-441e-5999-08dd6b9a5bbf",
    reportTitle: "Test report Project 02 GD",
    description: "MT",
    reportFiles: [],
  },
  {
    id: "1c1155bb-b4e2-441e-5999-08dd6b9a5bbf",
    reportTitle: "Test report Project 02 GD",
    description: "MT",
    reportFiles: [],
  },
];

const Reportlist: React.FC = () => {
  return (
    <div className="report-list">
      <h2 className="report-list-title">All project results</h2>
      <div className="report-grid">
        {reportData.map((report) => (
          <ReportCard
            key={report.id}
            reportTitle={report.reportTitle}
            description={report.description}
            reportFiles={report.reportFiles}
          />
        ))}
      </div>
    </div>
  );
};

export default Reportlist;
