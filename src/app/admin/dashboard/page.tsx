'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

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

interface Message {
  id: number
  name: string
  email: string
  subject: string
  message: string
  created_at: string
}

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  const router = useRouter()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('admin_logged_in')

    if (!isLoggedIn) {
      router.push('/admin')
      return
    }

    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [projectsRes, messagesRes] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/messages')
      ])

      const projectsData = await projectsRes.json()
      const messagesData = await messagesRes.json()

      setProjects(projectsData)
      setMessages(messagesData.slice(0, 10))
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in')
    router.push('/admin')
  }

  const handleDeleteProject = async (id: number) => {
    if (!confirm('Delete this project?')) return

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setProjects(projects.filter((p) => p.id !== id))
      }
    } catch (error) {
      console.error('Error deleting project:', error)
    }
  }

  if (loading) {
    return (
      <div className="auth-page">
        <main className="admin-panel">
          <p>Loading dashboard...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <main className="admin-panel">

        <div className="admin-topbar">
          <div>
            <h1 className="admin-title">Admin Dashboard</h1>
            <p className="admin-subtitle">
              Manage portfolio projects and contact messages.
            </p>
          </div>

          <button
            className="btn secondary"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        <div className="admin-stats">

          <div className="admin-stat-card">
            <span>Total Projects</span>
            <strong>{projects.length}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Total Messages</span>
            <strong>{messages.length}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Status</span>
            <strong className="online">Online</strong>
          </div>

        </div>

        <div className="admin-actions">
          <a className="btn primary" href="/admin/add-project">
            + Add Project
          </a>

          <a className="btn secondary" href="/">
            View Portfolio
          </a>
        </div>

        <section className="admin-section">
          <div className="section-header">
            <h2>Projects</h2>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Tech Stack</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>{project.title}</td>

                    <td>{project.technologies}</td>

                    <td className="actions-cell">
                      <a href={`/admin/edit-project/${project.id}`}>
                        Edit
                      </a>

                      <button
                        onClick={() =>
                          handleDeleteProject(project.id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="admin-section">
          <div className="section-header">
            <h2>Latest Messages</h2>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                </tr>
              </thead>

              <tbody>
                {messages.map((message) => (
                  <tr key={message.id}>
                    <td>{message.name}</td>

                    <td>{message.email}</td>

                    <td>
                      {message.message.substring(0, 80)}...
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  )
}