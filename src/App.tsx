import React, { ReactElement } from "react";

import "./styles.scss";
import data from "./data";

const Section: React.FC<{ title: string; children: ReactElement }> = ({
  title,
  children,
}) => (
  <section className="resume-section">
    <h2 className="section-title">{title}</h2>
    <div className="section-content">{children}</div>
  </section>
);

function App() {
  const handlePrint = () => window.print();

  return (
    <main className="page">
      <div className="toolbar">
        <span className="toolbar__label">RESUME / 2026</span>
        <button onClick={handlePrint}>Print / Export PDF</button>
      </div>

      <article className="resume">
        <header className="resume-header">
          <div className="avatar">
            <img
              src={data.resume.photo}
              alt="Profile photo"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="avatar__placeholder">PHOTO</span>
          </div>

          <div className="header-info">
            <h1>{data.resume.name}</h1>
            <div className="header-info__position">{data.resume.position}</div>
            <div className="header-info__eyebrow">{data.resume.keySkills}</div>

            <nav className="contacts">
              {data.resume.contacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <span>{contact.label}</span>
                  {contact.value}
                </a>
              ))}
            </nav>
          </div>

          {/* <div className="header-decoration">01</div> */}
        </header>

        <div className="resume-body">
          <div className="column column--main">
            {data.section1.map((section) => (
              <Section key={section.title} title={section.title}>
                {section.content}
              </Section>
            ))}
          </div>

          <div className="column column--side">
            {data.section2.map((section) => (
              <Section key={section.title} title={section.title}>
                {section.content}
              </Section>
            ))}
          </div>
        </div>

        <footer className="resume-footer">
          <span>© 2026 {data.resume.name}</span>
          <span>Created by Nikita Latkovich. Designed by ChatGPT</span>
        </footer>
      </article>
    </main>
  );
}

export default App;
