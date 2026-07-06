import Image from "next/image";
import Countdown from "./countdown";

export default function Home() {
  return (
    <main className="main">
      <header className="header">
        <div className="brand">
          <Image
            src="/codelogix-logo.png"
            alt="CODELOGIX Solutions Logo"
            width={76}
            height={76}
            priority
            className="logo"
          />

          <div>
            <h1>CODELOGIX</h1>
            <p>SOLUTIONS</p>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="badge">Launching Soon</div>

        <div className="animationBox">
          <div className="circle circleOne"></div>
          <div className="circle circleTwo"></div>

          <div className="codeCard">
            <span className="tag">&lt;/&gt;</span>
            <h2>Under Construction</h2>
            <p>Building the future of affordable tech education.</p>
          </div>
        </div>

        <h3>CODELOGIX Solutions is Coming Soon</h3>

        <p className="subtitle">
          Affordable online courses, practical projects, expert instructors,
          certificates, and free online internship opportunities.
        </p>

        <Countdown />

        <p className="note">We are launching in 2 weeks.</p>
      </section>

      <footer className="footer">
        <p>Email: codelogixsolutions@gmail.com</p>
        <p>Made with ❤️ by <a href="https://muhammadsufyanjura.tech/" target="_blank" rel="noopener noreferrer">Muhammad Sufyan Jura</a> </p>
      </footer>
    </main>
  );
}