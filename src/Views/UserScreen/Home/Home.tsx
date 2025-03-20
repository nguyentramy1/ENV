import { useNavigate } from "react-router-dom";
import "./Home.scss";
import Banner from "../img/Green Creative Save Our Earth Banner - Copy.png";
import Call from "../img/image 3.svg";
import Location from "../img/image 4.svg";
import Mail from "../img/image 5.svg";
import FB from "../img/image 6.svg";
import ins from "../img/image 7.svg";
import Card from "../../../Components/Card/Card";
import useProjects from "../All Project/useProjects";
import useDataListCampaign from "../../AdminScreen/CampaignManagement/Data/useDataListCampaign";
const Home = () => {
  const navigate = useNavigate();
  useDataListCampaign(10);
  const { projects, loading, error } = useProjects();

  // Lấy 4 dự án mới nhất
  const latestProjects = projects
    .sort(
      (a, b) =>
        new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    )
    .slice(0, 4);

  return (
    <div className="home">
      {/* Banner */}
      <div className="banner">
        <img src={Banner} alt="Banner" />
      </div>

      {/* Recently Projects */}
      <section className="projects">
        <h2>Recently Projects</h2>
        <div className="scroll-container">
          <div className="project-list">
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p>{error}</p>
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
        <h2>News</h2>
        <div className="scroll-container">
          <div className="news-list">
            {[...Array(4)].map((_, index) => (
              <Card
                key={index}
                project={{
                  id: `${index}`,
                  title: "News Title",
                  logo: "",
                  startDate: "N/A",
                  endDate: "N/A",
                  address: "N/A",
                }}
              />
            ))}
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
