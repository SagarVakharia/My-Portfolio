import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";

function PrivacyPolicy() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", padding: "20px 10px" }}>
          <Col md={10} style={{ textAlign: "left", color: "white" }}>
            <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
              Privacy <strong className="purple">Policy</strong>
            </h1>
            <p>
              <strong>Last Updated:</strong> December 2026
            </p>
            <p>
              This personal portfolio website (<strong>my-portfolio-theta-six-34.vercel.app</strong>)
              is a static informational site operated by <strong>Sagar Vakharia</strong>.
            </p>

            <h3 className="purple" style={{ marginTop: "24px" }}>
              1. Information We Collect
            </h3>
            <p>
              This website does not require user accounts, logins, payments, or
              file uploads, and does not collect or store personal data in any
              database. No tracking cookies or behavioral ad pixels are used.
            </p>

            <h3 className="purple" style={{ marginTop: "24px" }}>
              2. Third-Party Services
            </h3>
            <ul>
              <li>
                <strong>Vercel Hosting:</strong> Serves the static application
                and may process standard server access logs (IP address, user
                agent) for availability and DDoS protection.
              </li>
              <li>
                <strong>GitHub Contributions Calendar:</strong> Loads public
                GitHub contribution activity for username{" "}
                <code>SagarVakharia</code>.
              </li>
              <li>
                <strong>External Links:</strong> Clicking links to GitHub,
                LinkedIn, Twitter/X, Instagram, or project demos takes you to
                third-party sites governed by their own privacy policies.
              </li>
            </ul>

            <h3 className="purple" style={{ marginTop: "24px" }}>
              3. Data Retention &amp; Contact
            </h3>
            <p>
              Because no personal data is collected by this application, no
              user records are retained. For privacy questions or requests,
              contact{" "}
              <a
                href="mailto:work.sagarvakharia@gmail.com"
                className="purple"
              >
                work.sagarvakharia@gmail.com
              </a>
              .
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default PrivacyPolicy;
