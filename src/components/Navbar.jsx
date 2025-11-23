import { NavLink } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import githubLogo from "../assets/githubsid.png";
import linkedinLogo from "../assets/linkedinsid.png";
function MyNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="px-3">
      <Container>
        <Navbar.Brand>Nikhil's </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav" className="justify-content-between">
          <Nav>
            <NavLink className="nav-link" to="/">Home</NavLink>
            <NavLink className="nav-link" to="/about">About</NavLink>
            <NavLink className="nav-link" to="/education">Education</NavLink>
            <NavLink className="nav-link" to="/skills">Skills</NavLink>
            <NavLink className="nav-link" to="/projects">Projects</NavLink>
            <NavLink className="nav-link" to="/contact">Contact</NavLink>
          </Nav>
          <div className="d-flex">
            <a href="https://github.com/malinikhil793" target="_blank" className="nav-link text-white">
                <img src={githubLogo} alt="GitHub" style={{ width: 20, marginRight: 5 }} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/nikhil-mali-576198359?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" className="nav-link text-white">
                <img src={linkedinLogo} alt="LinkedIn" style={{ width: 20, marginRight: 5 }} /> LinkedIn
            </a>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
