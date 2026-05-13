'use client'

import { useState, useEffect } from 'react'

interface Project {
  id: number
  title: string
  description: string
  technologies: string
  github_link: string
  live_link: string
  image: string
  created_at: string
}

export default function About() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(false)

  const loadProjects = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/projects')
      const data = await response.json()
      setProjects(data)
    } catch (error) {
      console.error('Error loading projects:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="about" className="section cyber-card featured-section">
      <div className="section-title centered">&lt;/&gt; Featured Security Projects</div>
      <p className="muted centered-text">
        A collection of cybersecurity, networking and software projects built during my learning journey.
      </p>

      <div className="featured-static-grid">
        <a className="featured-static-card" href="https://github.com/Tde99/Network-Scanner" target="_blank">
          <div className="project-icon">🛰️</div>
          <h3>Network Scanner</h3>
          <p>
            Python & Scapy based ARP network scanner capable of identifying
            active devices, IP addresses and MAC mappings inside local networks.
          </p>
          <div className="mini-tags">
            <span>Python</span>
            <span>Scapy</span>
            <span>Networking</span>
          </div>
        </a>

        <a className="featured-static-card" href="https://github.com/Tde99/MAC-CHANGER" target="_blank">
          <div className="project-icon">⚙️</div>
          <h3>MAC Changer</h3>
          <p>
            A Python-based MAC address changer designed for Linux environments
            with automated interface management and validation controls.
          </p>
          <div className="mini-tags">
            <span>Python</span>
            <span>Linux</span>
            <span>Security</span>
          </div>
        </a>

        <a className="featured-static-card" href="https://github.com/Tde99/Vulnerability" target="_blank">
          <div className="project-icon">🔍</div>
          <h3>Vulnerability Scanner</h3>
          <p>
            Security auditing automation tool designed to simplify vulnerability
            scanning workflows and server inspection processes.
          </p>
          <div className="mini-tags">
            <span>Python</span>
            <span>Nikto</span>
            <span>Web Security</span>
          </div>
        </a>
      </div>

      <div className="dynamic-projects-head">
        <h3>Database Loaded Projects</h3>
        <button className="btn primary" id="loadProjects" onClick={loadProjects} disabled={loading}>
          {loading ? 'Loading...' : 'Load MySQL Projects'}
        </button>
      </div>

      <div id="projectGrid" className="project-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tech">
              {project.technologies.split(', ').map((tech, index) => (
                <span key={index}>{tech}</span>
              ))}
            </div>
            <div className="project-links">
              {project.github_link && (
                <a href={project.github_link} target="_blank" className="btn small">GitHub</a>
              )}
              {project.live_link && (
                <a href={project.live_link} target="_blank" className="btn small primary">Live Demo</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}