import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";

function SecurityPolicy() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", padding: "20px 10px" }}>
          <Col md={10} style={{ textAlign: "left", color: "white" }}>
            <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
              Security <strong className="purple">Policy</strong>
            </h1>
            <p>
              This portfolio is hardened against common web vulnerabilities
              following OWASP Top 10 (2025) and pre-launch security audit best
              practices.
            </p>

            <h3 className="purple" style={{ marginTop: "24px" }}>
              Implemented Controls
            </h3>
            <ul>
              <li>
                <strong>HTTP Security Headers:</strong> Enforced via{" "}
                <code>vercel.json</code> including{" "}
                <code>X-Content-Type-Options: nosniff</code>,{" "}
                <code>X-Frame-Options: DENY</code>,{" "}
                <code>Referrer-Policy: strict-origin-when-cross-origin</code>,{" "}
                <code>Permissions-Policy</code>,{" "}
                <code>Strict-Transport-Security</code>, and{" "}
                <code>Content-Security-Policy-Report-Only</code>.
              </li>
              <li>
                <strong>Zero Client-Side Secrets:</strong> No API keys, tokens,
                or credentials are bundled in frontend code or committed to Git.
              </li>
              <li>
                <strong>XSS &amp; Tabnabbing Protection:</strong> No{" "}
                <code>dangerouslySetInnerHTML</code> or raw HTML injection; all
                external links use <code>rel="noopener noreferrer"</code>.
              </li>
              <li>
                <strong>Production Hardening:</strong> Source maps are disabled
                in production builds (<code>GENERATE_SOURCEMAP=false</code>) and
                no debug/admin/test routes exist.
              </li>
            </ul>

            <h3 className="purple" style={{ marginTop: "24px" }}>
              Responsible Disclosure
            </h3>
            <p>
              If you discover a security issue, please report it responsibly via{" "}
              <a
                href="/.well-known/security.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="purple"
              >
                /.well-known/security.txt
              </a>{" "}
              or email{" "}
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

export default SecurityPolicy;
