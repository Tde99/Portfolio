'use client'

import { useState, useEffect } from 'react'

interface Repo {
  name: string
  description: string
  html_url: string
  language: string
}

export default function Projects() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [selectedRepo, setSelectedRepo] = useState<string>('')
  const [readme, setReadme] = useState<string>('')

  useEffect(() => {
    fetchRepos()
  }, [])

  const fetchRepos = async () => {
    try {
      const response = await fetch('https://api.github.com/users/Tde99/repos?sort=updated&per_page=10')
      const data = await response.json()
      setRepos(data)
    } catch (error) {
      console.error('Error fetching repos:', error)
    }
  }

  const fetchReadme = async (repoName: string) => {
    try {
      const response = await fetch(`https://api.github.com/repos/Tde99/${repoName}/readme`)
      const data = await response.json()
      const readmeContent = atob(data.content)
      setReadme(readmeContent)
    } catch (error) {
      setReadme('README not found or error loading.')
    }
  }

  const handleRepoClick = (repo: Repo) => {
    setSelectedRepo(repo.name)
    fetchReadme(repo.name)
  }

  return (
    <>
      <div className="circuit-connector">
        <span className="circuit-line left"></span>
        <span className="circuit-line right"></span>
        <span className="circuit-core"></span>
        <span className="circuit-dot"></span>
      </div>

      <section id="projects" className="section cyber-section project-readme">
        <div className="repo-panel cyber-card">
          <div className="section-title">⌘ GitHub Repositories</div>
          <div id="repoList" className="repo-list">
            {repos.map((repo) => (
              <div
                key={repo.name}
                className={`repo-item ${selectedRepo === repo.name ? 'active' : ''}`}
                onClick={() => handleRepoClick(repo)}
              >
                {repo.name}
                <span>{repo.description || 'No description'}</span>
                <em>{repo.language || 'N/A'}</em>
              </div>
            ))}
          </div>
          <a className="btn ghost" href="https://github.com/Tde99" target="_blank">View More on GitHub</a>
        </div>
        <div className="readme-panel cyber-card">
          <div className="section-title">▤ Selected Repository README</div>
          <div className="terminal-window">
            <div className="terminal-top">
              <span>README.md</span>
              <b>— □ ×</b>
            </div>
            <pre id="readmeBox">{readme || 'Select a repository to view its README'}</pre>
          </div>
        </div>
      </section>
    </>
  )
}