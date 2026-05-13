'use client'

import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="navbar">
      <a href="/" className="brand">
        <span className="brand-shield">⌬</span> Talat Doğan Evci
      </a>
      <div className="nav-links" id="navLinks">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#terminal">Terminal</a>
        <a href="#contact">Contact</a>
        <button id="themeToggle" className="theme-toggle">Light</button>
      </div>
    </nav>
  )
}