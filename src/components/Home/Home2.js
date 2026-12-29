import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import bitmoji from "../../Assets/bitmoji.png";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm a Front-End Lead and Senior Developer with{" "}
              <b className="purple">5.8+ years</b> of experience architecting
              high-performance enterprise web applications and shipping
              end-to-end products.
              <br />
              <br />I specialize in
              <i>
                <b className="purple">
                  {" "}
                  React.js, Next.js (13–15), TypeScript, and Redux Toolkit.{" "}
                </b>
              </i>
              <br />
              <br />
              My focus areas include building scalable{" "}
              <i>
                <b className="purple">
                  Financial & Market Analytics Dashboards, Interactive Web
                  Editors, and AI-Powered Tools{" "}
                </b>
              </i>
              backed by Docker, Kubernetes, and modern cloud workflows.
              <br />
              <br />
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={bitmoji} className="img-fluid" alt="bitmoji" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/SagarVakharia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://twitter.com/sagarvakharia2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiOutlineTwitter />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/sagar-vakharia-869a4b16a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/sagar_vakharia_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
