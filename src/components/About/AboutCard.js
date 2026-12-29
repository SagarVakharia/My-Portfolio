import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Sagar Vakharia </span>
            from <span className="purple"> Pune, India.</span>
            <br />
            I am a <span className="purple">Front-End Lead & Senior Developer</span>{" "}
            with <span className="purple">5.8+ years</span> of experience
            architecting enterprise web applications, currently at{" "}
            <span className="purple">Infosys (Client: Cummins Inc.)</span> and
            previously at <span className="purple">Accenture</span>.
            <br />
            <br />
            I hold a B.E. from{" "}
            <span className="purple">
              Ramdeobaba College of Engineering and Management, Nagpur
            </span>{" "}
            and love building end-to-end products—from Indian market analytics
            dashboards and browser-based WYSIWYG PDF editors to AI assistants.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Sketching
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Building websites that React to anything!"{" "}
          </p>
          <footer className="blockquote-footer">Sagar</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
