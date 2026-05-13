import Image from 'next/image'
import Globe from './Globe'

export default function Hero() {
  return (
    <section id="home" className="section hero cyber-section">
      <div className="hero-card intro-panel">
        <div className="profile-frame">
          <Image src="/assets/images/pp.jpg" alt="Talat Doğan Evci" width={110} height={110} />
        </div>
        <div>
          <p className="eyebrow">Hello, I'm</p>
          <h1>Talat Doğan <span>Evci</span></h1>
          <p className="role">Software Engineering Student<br />Cybersecurity Enthusiast</p>
          <p className="hero-text">
            I build secure, efficient and scalable solutions. Focused on network security, ethical hacking and defensive technologies.
          </p>
          <div className="icon-row">
            <a href="https://github.com/Tde99" target="_blank">GitHub</a>
            <a href="https://www.linkedin.com/in/talat-dogan-evci/" target="_blank">LinkedIn</a>
            <a href="mailto:tde961@gmail.com">Mail</a>
          </div>
        </div>
      </div>

      <div className="network-core">
        <Globe />
      </div>

      <div className="hero-card security-panel">
        <h2>Cyber Security is<br /><span>built in small steps</span></h2>
        <ul>
          <li>Secure Networks</li>
          <li>Ethical Hacking</li>
          <li>Threat Analysis</li>
          <li>Defensive Security</li>
          <li>Continuous Learning</li>
          <li>Linux Environment</li>
          <li>Web Pentesting</li>
          <li>Digital Forensics</li>
          <li>SIEM & Log Analysis</li>
        </ul>
        <div className="status-box">
          <p>&gt; scanning vulnerabilities...</p>
          <p>&gt; monitoring network traffic...</p>
          <p>&gt; analyzing attack surfaces...</p>
          <p>&gt; building secure systems...</p>
        </div>
      </div>
    </section>
  )
}