import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Projects.css"; 
function Projects() {
  return (
    <Container className="py-4 projects-section">
      <h2 className="mb-4 text-center text-light">Projects</h2>

      <Row className="g-4">
        {/* Project 1 */}
        <Col md={4}>
          <div className="project-card">
            <div className="project-card-inner">
              <div className="project-card-front">
                <h4>Portfolio Website</h4>
              </div>
              <div className="project-card-back">
                <p>
                  A responsive personal portfolio showcasing skills, projects, and resume.
                  Built with HTML, CSS, JavaScript, and optionally React or Bootstrap.
                  Features sections like About Me, Skills, Projects, Contact, and a downloadable resume.
                </p>
              </div>
            </div>
          </div>
        </Col>

        {/* Project 2 */}
        <Col md={4}>
          <div className="project-card">
            <div className="project-card-inner">
              <div className="project-card-front">
                <h4>Power-vision</h4>
              </div>
              <div className="project-card-back">
                <p>
                 Developed a voice-controlled energy monitoring system using
                  Java Full Stack and Machine Learning to track real-time power usage 
                  and predict monthly electricity bills. Integrated sensor data processing, 
                  REST APIs, and ML models for accurate consumption prediction with a user-friendly web interface.
                </p>
              </div>
            </div>
          </div>
        </Col>

        {/* Project 3 */}
        <Col md={4}>
          <div className="project-card">
            <div className="project-card-inner">
              <div className="project-card-front">
                <h4>Ecommerece Website</h4>
              </div>
              <div className="project-card-back">
                <p>
                 ShopSmart is an online shopping platform where 
                 users can browse and purchase products across various 
                 categories like electronics, fashion, home essentials, 
                 and more. It provides a convenient, user-friendly interface,
                  secure checkout, and aims to offer smart shopping deals at affordable prices.
                </p>
              </div>
            </div>
          </div>
        </Col>

      </Row>
    </Container>
  );
}

export default Projects;
