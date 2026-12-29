import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import niftySuite from "../../Assets/Projects/niftySuite.png";
import pdfEditor from "../../Assets/Projects/pdfEditor.png";
import jarvis from "../../Assets/Projects/jarvis.jpg";
import missYou from "../../Assets/Projects/missYou.svg";
import expense from "../../Assets/Projects/expense.jpg";
import portfolio from "../../Assets/Projects/codeEditor.png";
import crud from "../../Assets/Projects/crud.jpg";
import TicTacToe from "../../Assets/Projects/TicTacToe.png";
import weather from "../../Assets/Projects/Weather.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={niftySuite}
              isBlog={false}
              title="Nifty & Portfolio Suite"
              description="Multi-route Indian market analytics dashboard (Next.js 15, React 19, TypeScript, Tailwind CSS, Chart.js) with global market cue prediction, GIFT Nifty & BTST command center, sector analytics, read-only broker portfolio integrations (Upstox, Zerodha Kite, Dhan), and automated scheduled digests."
              ghLink="https://github.com/SagarVakharia/nifty-market-suite"
              demoLink="https://nifty-market-suite.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={pdfEditor}
              isBlog={false}
              title="Advanced WYSIWYG PDF Editor"
              description="Browser-based PDF editor built with Next.js, React 19, Redux Toolkit, PDF.js, and pdf-lib. Supports click-to-edit text extraction and reflow, ink signatures, shapes, image watermarks, and page reordering/rotation with strict CORS, rate limiting, and SSRF protection."
              ghLink="https://github.com/SagarVakharia/Pdf_Editor"
              demoLink="https://pdf-editor-f1av.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={jarvis}
              isBlog={false}
              title="Jarvis — Personal AI Assistant"
              description="Personal AI assistant and custom model creation experiments exploring automated developer workflows, intelligent task routing, and conversational interfaces."
              ghLink="https://github.com/SagarVakharia/jarvis"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={missYou}
              isBlog={false}
              title="Miss You — Interactive Web App"
              description="Interactive multi-theme web platform built with Next.js, React 19, Supabase SSR Auth, PostgreSQL RLS, A* Search puzzle hints, Web Audio API frequency analysis, and Framer Motion pointer tracking."
              ghLink="https://github.com/SagarVakharia/miss_you"
              demoLink="https://miss-you-ashen.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={weather}
              isBlog={false}
              title="Weather App"
              description="Check live weather of any city when traveling or planning your day."
              ghLink="https://github.com/SagarVakharia/Weather"
              demoLink="https://weather-liard-tau.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={expense}
              isBlog={false}
              title="Expense Tracker"
              description="Track your daily expenses and keep budgets in check with React Hooks."
              ghLink="https://github.com/SagarVakharia/ExpenseTracker"
              demoLink="https://expense-tracker-sable-nine.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={portfolio}
              isBlog={false}
              title="Portfolio - Current Site"
              description="Personal developer portfolio hardened with security headers, CSP, security.txt, and privacy/security disclosures."
              ghLink="https://github.com/SagarVakharia/My-Portfolio"
              demoLink="https://my-portfolio-theta-six-34.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={TicTacToe}
              isBlog={false}
              title="Tic-Tac-Toe"
              description="Classic interactive Tic-Tac-Toe game built with React."
              ghLink="https://github.com/SagarVakharia/Tic-Tac-Toe"
              demoLink="https://tic-tac-toe-vert-kappa.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={crud}
              isBlog={false}
              title="CRUD Operations"
              description="Interactive CRUD playground for testing create, read, update, and delete flows."
              ghLink="https://github.com/SagarVakharia/CRUD"
              demoLink="https://crud-wheat-tau.vercel.app/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
