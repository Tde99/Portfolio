export default function Skills() {
  return (
    <>
      <div className="circuit-connector">
        <span className="circuit-line left"></span>
        <span className="circuit-line right"></span>
        <span className="circuit-core"></span>
        <span className="circuit-dot"></span>
      </div>

      <section id="skills" className="section cyber-card skills-section">
        <div className="section-title centered">▧ Skills & Technologies</div>
        <div className="skills-grid">
          <div className="skill-card">
            <img src="/assets/images/skills/python.svg" alt="" />
            <h3>Python</h3>
            <div className="skill-bar">
              <span style={{ width: '90%' }}></span>
            </div>
          </div>

          <div className="skill-card">
            <img src="/assets/images/skills/linux.svg" alt="" />
            <h3>Linux</h3>
            <div className="skill-bar">
              <span style={{ width: '85%' }}></span>
            </div>
          </div>

          <div className="skill-card">
            <img src="/assets/images/skills/php.svg" alt="" />
            <h3>PHP</h3>
            <div className="skill-bar">
              <span style={{ width: '68%' }}></span>
            </div>
          </div>

          <div className="skill-card">
            <img src="/assets/images/skills/mysql.svg" alt="" />
            <h3>MySQL</h3>
            <div className="skill-bar">
              <span style={{ width: '76%' }}></span>
            </div>
          </div>

          <div className="skill-card">
            <img src="/assets/images/skills/git.svg" alt="" />
            <h3>Git</h3>
            <div className="skill-bar">
              <span style={{ width: '72%' }}></span>
            </div>
          </div>

          <div className="skill-card">
            <img src="/assets/images/skills/cisco.svg" alt="" />
            <h3>Cisco</h3>
            <div className="skill-bar">
              <span style={{ width: '84%' }}></span>
            </div>
          </div>

          <div className="skill-card">
            <img src="/assets/images/skills/wireshark.svg" alt="" />
            <h3>Wireshark</h3>
            <div className="skill-bar">
              <span style={{ width: '80%' }}></span>
            </div>
          </div>

          <div className="skill-card">
            <img src="/assets/images/skills/burpsuite.svg" alt="" />
            <h3>Burp Suite</h3>
            <div className="skill-bar">
              <span style={{ width: '78%' }}></span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}