'use client'

import { useState } from 'react'

const projects = [
  { value: "Network-Scanner", name: "Network Scanner" },
  { value: "Brute-Force", name: "Brute Force" },
  { value: "Compile", name: "Compile" },
  { value: "Exploit", name: "Exploit" },
  { value: "FirewallDetect", name: "Firewall Detector" },
  { value: "MAC-Changer-LITE", name: "MAC Changer Lite" },
  { value: "MAC-CHANGER", name: "MAC Changer" },
  { value: "MAC-CHANGE-PR", name: "MAC Change PR" },
  { value: "Port-Scanner", name: "Port Scanner" },
  { value: "Rootkit-Scanner", name: "Rootkit Scanner" },
  { value: "Trojan-Maker", name: "Trojan Maker" },
  { value: "VPNController", name: "VPN Controller" },
  { value: "Vul-Analysis", name: "Vul Analysis" },
  { value: "Vulnerability", name: "Vulnerability" },
  { value: "WordlistMaker", name: "Wordlist Maker" },
  { value: "WordPress", name: "WordPress" },
]

export default function Terminal() {
  const [selectedRepo, setSelectedRepo] = useState('')
  const [output, setOutput] = useState('$ waiting for command...')

  const handleRunDemo = () => {
    if (!selectedRepo) {
      setOutput('Please select a repository first.')
      return
    }

    // Since we can't run Python in the browser, show a message about downloading
    setOutput(`Selected: ${selectedRepo}\n\nThis is a demonstration environment.\nTo run this script locally:\n\n1. Download the Python file\n2. Install required dependencies\n3. Run: python ${selectedRepo.toLowerCase()}.py\n\nNote: Some scripts require root/admin privileges and specific system configurations.`)
  }

  return (
    <section id="terminal" className="section cyber-card">
      <div className="section-title centered">
        ▣ Interactive Project Terminal
      </div>

      <p className="muted centered-text">
        View and download cybersecurity tools built with Python.
      </p>

      <div className="big-terminal">
        <div className="mini-terminal-top">
          <span>live-project-runner</span>
          <span>● ● ●</span>
        </div>

        <div className="terminal-controls">
          <select
            id="repoRunnerSelect"
            value={selectedRepo}
            onChange={(e) => setSelectedRepo(e.target.value)}
          >
            <option value="">Select a project...</option>
            {projects.map((project) => (
              <option key={project.value} value={project.value}>
                {project.name}
              </option>
            ))}
          </select>

          <button id="runRepoDemo" className="btn primary" onClick={handleRunDemo}>
            View Project
          </button>
        </div>

        <pre id="repoRunnerOutput">{output}</pre>
      </div>
    </section>
  )
}