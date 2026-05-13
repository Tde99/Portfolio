import { NextResponse } from 'next/server'

export async function GET() {
  // Static projects data (from the original database)
  const projects = [
    {
      id: 1,
      title: 'Network Scanner',
      description: 'ARP-based network scanner built with Scapy to detect active devices and map IP-MAC addresses via Layer 2.',
      technologies: 'Python, Scapy, Networking, Cybersecurity',
      github_link: 'https://github.com/Tde99/Network-Scanner',
      live_link: '',
      image: '/assets/images/project-placeholder.svg',
      created_at: '2024-01-01T00:00:00.000Z'
    },
    {
      id: 2,
      title: 'MAC Changer PR',
      description: 'CLI-based tool for changing MAC addresses with automated interface management and regex-based verification.',
      technologies: 'Python, Linux, Regex, Network Security',
      github_link: 'https://github.com/Tde99/MAC-Changer-PR',
      live_link: '',
      image: '/assets/images/project-placeholder.svg',
      created_at: '2024-01-02T00:00:00.000Z'
    },
    {
      id: 3,
      title: 'Smart Agriculture Network Simulation',
      description: 'Cisco Packet Tracer network simulation using routers, switches and IoT devices for smart agriculture communication.',
      technologies: 'Cisco Packet Tracer, Routing, Switching, IoT',
      github_link: '',
      live_link: '',
      image: '/assets/images/project-placeholder.svg',
      created_at: '2024-01-03T00:00:00.000Z'
    },
    {
      id: 4,
      title: 'VulAnalysis',
      description: 'Cybersecurity-oriented vulnerability analysis project focused on practical security learning and Python automation.',
      technologies: 'Python, Vulnerability Analysis, Security',
      github_link: 'https://github.com/Tde99/VulAnalysis',
      live_link: '',
      image: '/assets/images/project-placeholder.svg',
      created_at: '2024-01-04T00:00:00.000Z'
    }
  ]

  return NextResponse.json(projects)
}