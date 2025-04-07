import { useNavigate } from "react-router-dom";
import "./Home.scss";
import Banner from "../img/Green Creative Save Our Earth Banner - Copy.png";
import Call from "../img/phone-call-01.svg";
import Location from "../img/marker-02.svg";
import Mail from "../img/mail-03.svg";
import FB from "../img/image 6.svg";
import ins from "../img/image 7.svg";
import Card from "../../../Components/Card/Card";
import useProjects from "../All Project/useProjects";
import useDataListCampaign from "../../AdminScreen/CampaignManagement/Data/useDataListCampaign";
import img1 from "../img/img1.png";
import img2 from "../img/img2.png";
import img3 from "../img/img3.png";
import ReportCard from "../../../Components/Card/ReportCard";
import useProjectMedia from "../ProjectReport/hooks/useProjectMedia";
const Home = () => {
  const navigate = useNavigate();
  useDataListCampaign(10);
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
  } = useProjects();
  const {
    data: projectMedia,
    loading: mediaLoading,
    error: mediaError,
  } = useProjectMedia(); // Get project media

  // Lấy 4 dự án mới nhất
  const latestProjects = projects
    .sort(
      (a, b) =>
        new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    )
    .slice(0, 8);
  const latestReports = projectMedia.slice(0, 4);
  const handleCardClick = (id: string) => {
    navigate(`/ProjectResult/${id}`);
  };
  return (
    <div className="home">
      {/* SlideBanner */}

      {/* Banner */}
      <div className="banner">
        <img src={Banner} alt="Banner" />
      </div>

      {/* Recently Projects */}
      <section className="projects">
        <h2>Recently Projects</h2>
        <div className="scroll-container">
          <div className="project-list">
            {projectsLoading ? (
              <p>Loading projects...</p>
            ) : projectsError ? (
              <p>{projectsError}</p>
            ) : (
              latestProjects.map((project) => (
                <Card
                  key={project.id}
                  project={project}
                  onClick={() =>
                    navigate(`/ProjectDetails/${project.id}`, {
                      state: { project },
                    })
                  }
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="news">
        <h2>New project results</h2>
        <div className="scroll-container">
          <div className="news-list">
            {mediaLoading ? (
              <p>Loading reports...</p>
            ) : mediaError ? (
              <p>{mediaError}</p>
            ) : (
              latestReports.map((media) => (
                <ReportCard
                  key={media.id}
                  reportTitle={media.reportTitle}
                  description={media.description}
                  reportFiles={media.reportFiles}
                  projectTitle={media.projectTitle}
                  onClick={() => handleCardClick(media.id)}
                />
              ))
            )}
          </div>
        </div>
      </section>
      {/* Introduce about us */}
      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          Chúng tôi cam kết tạo ra một cộng đồng bền vững, nơi con người và
          thiên nhiên cùng phát triển hài hòa. Sứ mệnh của chúng tôi là thúc đẩy
          sự thay đổi tích cực thông qua các dự án xanh, sáng tạo và mang lại
          giá trị lâu dài.
        </p>
      </section>

      <section className="philosophy">
        <h2>Our Philosophy</h2>
        <p>
          "Hành động nhỏ – Tác động lớn" là phương châm của chúng tôi. Chúng tôi
          tin rằng mỗi cá nhân đều có thể góp phần vào một tương lai tốt đẹp hơn
          bằng những hành động ý nghĩa trong cuộc sống hàng ngày.
        </p>
      </section>

      <section className="achievements">
        <h2>Our Achievements</h2>
        <div className="achievements-list">
          <div className="achievement">
            <h3>🏆 100+ Dự án thành công</h3>
            <p>
              Hơn 100 dự án môi trường và phát triển cộng đồng đã được triển
              khai thành công.
            </p>
          </div>
          <div className="achievement">
            <h3>🌍 10,000+ Người hưởng lợi</h3>
            <p>
              Hỗ trợ hơn 10,000 người trong các hoạt động giáo dục, bảo vệ môi
              trường và thiện nguyện.
            </p>
          </div>
          <div className="achievement">
            <h3>🤝 50+ Đối tác đồng hành</h3>
            <p>
              Hợp tác cùng hơn 50 tổ chức, doanh nghiệp và cá nhân có chung tầm
              nhìn phát triển bền vững.
            </p>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="WCU">
        <h2>Why choose us?</h2>
        <div className="cards-container">
          <div className="cards">
            <img src={img1} alt="Adventure" />
            <h3>✨ Trải nghiệm đáng nhớ</h3>
            <p>
              Tham gia hành trình sẽ giúp bạn khám phá vùng đất mới, hòa mình
              vào thiên nhiên và tạo ra những kỷ niệm khó quên.
            </p>
          </div>
          <div className="cards">
            <img src={img2} alt="Skills" />
            <h3>💡 Phát triển kỹ năng</h3>
            <p>
              Cải thiện kỹ năng làm việc nhóm, giao tiếp và giải quyết vấn đề
              thông qua các hoạt động cộng đồng.
            </p>
          </div>
          <div className="cards">
            <img src={img3} alt="Impact" />
            <h3>❤️ Đóng góp cho xã hội</h3>
            <p>
              Góp phần giúp đỡ cộng đồng địa phương, tạo ra tác động tích cực và
              lan tỏa giá trị tốt đẹp.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-section">
          <h4>About us</h4>
          <p>Nhà phát hành</p>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>
            <img src={Call} alt="" className="icon" /> +84 0245845698
          </p>
          <p>
            <img src={Location} alt="" className="icon" /> 541 - Thanh Xuân - Hà
            Nội
          </p>
          <p>
            <img src={Mail} alt="" className="icon" /> XuanLopTruong@gmail.com
          </p>
        </div>
        <div className="footer-section">
          <h4>More information</h4>
          <a href="">
            <img src={FB} alt="" className="icon" />
            Facebook
          </a>
          <a href="">
            <img src={ins} alt="" className="icon" />
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
