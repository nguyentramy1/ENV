import React from "react";
import ReactApexChart from "react-apexcharts";
import useStatisicData from "./StatistcData";
import { ApexOptions } from "apexcharts";
import "./Statistic.scss";

// Định nghĩa interface cho dữ liệu
interface Statistic {
  month: string;
  totalProjects: number;
  projectStatusCounts: {
    Pending: number;
    InProgress: number;
    Completed: number;
    Rejected: number;
  };
  userAccessCount: number;
  campaignCount: number;
  campaignProjectCount: number;
  completionRate: number;
}

const Statistic = () => {
  const { StatisticReport, refetch } = useStatisicData() as {
    StatisticReport: Statistic[];
    refetch: () => void;
  };

  // Dữ liệu chung
  const months = (StatisticReport || []).map((item: Statistic) => item.month);

  // Dữ liệu cho biểu đồ 1: completionRate và totalProjects
  const completionRateData = (StatisticReport || []).map(
    (item: Statistic) => item.completionRate
  );
  const totalProjectsData = (StatisticReport || []).map(
    (item: Statistic) => item.totalProjects
  );

  // Dữ liệu cho biểu đồ 2: campaignCount và campaignProjectCount
  const campaignCountData = (StatisticReport || []).map(
    (item: Statistic) => item.campaignCount
  );
  const campaignProjectCountData = (StatisticReport || []).map(
    (item: Statistic) => item.campaignProjectCount
  );

  // Dữ liệu cho biểu đồ 3: userAccessCount
  const userAccessCountData = (StatisticReport || []).map(
    (item: Statistic) => item.userAccessCount
  );

  // Dữ liệu cho biểu đồ 4: projectStatusCounts
  const pendingData = (StatisticReport || []).map(
    (item: Statistic) => item.projectStatusCounts.Pending
  );
  const inProgressData = (StatisticReport || []).map(
    (item: Statistic) => item.projectStatusCounts.InProgress
  );
  const completedData = (StatisticReport || []).map(
    (item: Statistic) => item.projectStatusCounts.Completed
  );
  const rejectedData = (StatisticReport || []).map(
    (item: Statistic) => item.projectStatusCounts.Rejected
  );

  // Config cho biểu đồ 1 (Line Chart: Completion Rate vs Total Projects)
  const apexChartState1 = {
    series: [
      {
        name: "Completion Rate",
        data: completionRateData,
      },
      {
        name: "Total Projects",
        data: totalProjectsData,
      },
    ],
    options: {
      chart: {
        type: "line" as const,
        height: 300,
        zoom: {
          enabled: true,
        },
      },
      colors: ["#1979C9", "#D62A0D"],
      stroke: {
        width: 2,
        curve: "smooth" as const,
      },
      markers: {
        size: 4,
        colors: ["#fff"],
        strokeColors: ["#1979C9", "#D62A0D"],
        strokeWidth: 2,
      },
      xaxis: {
        categories: months.map((month: string) => month),
        labels: {
          rotate: -45,
          style: {
            fontSize: "12px",
          },
        },
      },
      legend: {
        position: "top" as const,
        offsetY: 0,
      },
      tooltip: {
        y: {
          formatter: (
            val: number,
            { seriesIndex }: { seriesIndex: number }
          ) => {
            return seriesIndex === 0 ? `${val}%` : val.toString();
          },
        },
      },
    } as ApexOptions,
  };

  // Config cho biểu đồ 2 (Line Chart: Campaign Statistics)
  const apexChartState2 = {
    series: [
      {
        name: "Campaign Count",
        data: campaignCountData,
      },
      {
        name: "Campaign Project Count",
        data: campaignProjectCountData,
      },
    ],
    options: {
      chart: {
        type: "line" as const,
        height: 300,
        zoom: {
          enabled: true,
        },
      },
      colors: ["#FAAD14", "#52C41A"],
      stroke: {
        width: 2,
        curve: "smooth" as const,
      },
      markers: {
        size: 4,
        colors: ["#fff"],
        strokeColors: ["#FAAD14", "#52C41A"],
        strokeWidth: 2,
      },
      xaxis: {
        categories: months.map((month: string) => month),
        labels: {
          rotate: -45,
          style: {
            fontSize: "12px",
          },
        },
      },
      legend: {
        position: "top" as const,
        offsetY: 0,
      },
    } as ApexOptions,
  };

  // Config cho biểu đồ 3 (Line Chart: User Access Count)
  const apexChartState3 = {
    series: [
      {
        name: "User Access Count",
        data: userAccessCountData,
      },
    ],
    options: {
      chart: {
        type: "line" as const,
        height: 300,
        zoom: {
          enabled: true,
        },
      },
      colors: ["#722ED1"],
      stroke: {
        width: 2,
        curve: "smooth" as const,
      },
      markers: {
        size: 4,
        colors: ["#fff"],
        strokeColors: ["#722ED1"],
        strokeWidth: 2,
      },
      xaxis: {
        categories: months.map((month: string) => month),
        labels: {
          rotate: -45,
          style: {
            fontSize: "12px",
          },
        },
      },
      yaxis: {
        min: 306, // Đặt thủ công để bao quanh giá trị 307
        max: 308,
        tickAmount: 2, // Hiển thị 3 giá trị: 306, 307, 308
        forceNiceScale: false, // Tắt tự động làm đẹp
        labels: {
          formatter: (val: number) => `${Math.round(val)} users`, // Đảm bảo chỉ hiển thị số nguyên
        },
      },
      legend: {
        position: "top" as const,
        offsetY: 0,
      },
    } as ApexOptions,
  };

  // Config cho biểu đồ 4 (Stacked Bar Chart: Project Status Distribution)
  const apexChartState4 = {
    series: [
      {
        name: "Pending",
        data: pendingData,
      },
      {
        name: "In Progress",
        data: inProgressData,
      },
      {
        name: "Completed",
        data: completedData,
      },
      {
        name: "Rejected",
        data: rejectedData,
      },
    ],
    options: {
      chart: {
        type: "bar" as const,
        height: 300,
        stacked: true,
        toolbar: {
          show: true,
        },
        zoom: {
          enabled: true,
        },
      },
      colors: ["#FF4D4F", "#1890FF", "#52C41A", "#FAAD14"],
      plotOptions: {
        bar: {
          horizontal: false,
          borderRadius: 10,
          borderRadiusApplication: "end" as const,
          borderRadiusWhenStacked: "last" as const,
          dataLabels: {
            total: {
              enabled: true,
              style: {
                fontSize: "13px",
                fontWeight: 900,
              },
            },
          },
        },
      },
      xaxis: {
        categories: months.map((month: string) => month),
        labels: {
          rotate: -45,
          style: {
            fontSize: "12px",
          },
        },
      },
      legend: {
        position: "top" as const,
        offsetY: 0,
      },
      fill: {
        opacity: 1,
      },
    } as ApexOptions,
  };

  return (
    <div className="statistic-container">
      <h1 className="main-title">STATISTIC</h1>

      <div className="chart-wrapper">
        <h2 className="chart-title">Completion Rate vs Total Projects</h2>
        <div className="chart-box" id="chart1">
          <ReactApexChart
            options={apexChartState1.options}
            series={apexChartState1.series}
            type="line"
            height={300}
          />
        </div>
      </div>

      <div className="chart-wrapper">
        <h2 className="chart-title">Campaign Statistics</h2>
        <div className="chart-box" id="chart2">
          <ReactApexChart
            options={apexChartState2.options}
            series={apexChartState2.series}
            type="line"
            height={300}
          />
        </div>
      </div>

      <div className="chart-wrapper">
        <h2 className="chart-title">User Access Count</h2>
        <div className="chart-box" id="chart3">
          <ReactApexChart
            options={apexChartState3.options}
            series={apexChartState3.series}
            type="line"
            height={300}
          />
        </div>
      </div>

      <div className="chart-wrapper">
        <h2 className="chart-title">Project Status Distribution</h2>
        <div className="chart-box" id="chart4">
          <ReactApexChart
            options={apexChartState4.options}
            series={apexChartState4.series}
            type="bar"
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default Statistic;
