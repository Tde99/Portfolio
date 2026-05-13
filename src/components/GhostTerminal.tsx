"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type LineColor = "green" | "cyan" | "yellow" | "red" | "muted" | "white" | "bold";

interface TermLine {
  color: LineColor;
  text: string;
}

interface Scenario {
  id: string;
  label: string;
  icon: string;
  tag: string;
  cmd: string;
  lines: TermLine[];
}

const SCENARIOS: Scenario[] = [
  {
    id: "network-scanner",
    label: "Network Scanner",
    icon: "🛰️",
    tag: "Python · Scapy",
    cmd: "python3 network_scanner.py -t 192.168.1.0/24",
    lines: [
      { color: "cyan",   text: "[*] Initializing Network Scanner v1.0" },
      { color: "muted",  text: "[*] Interface: eth0 | Sending ARP requests..." },
      { color: "white",  text: "" },
      { color: "bold",   text: "IP Address        MAC Address          Vendor" },
      { color: "muted",  text: "──────────────────────────────────────────────────────" },
      { color: "green",  text: "192.168.1.1       C8:3A:35:12:7F:44   ASUS Technologies" },
      { color: "green",  text: "192.168.1.5       00:1A:2B:3C:4D:5E   Apple Inc." },
      { color: "green",  text: "192.168.1.12      48:5D:60:AB:CD:EF   Samsung Electronics" },
      { color: "green",  text: "192.168.1.20      00:50:56:C0:00:08   VMware Inc." },
      { color: "green",  text: "192.168.1.35      B8:27:EB:FF:12:34   Raspberry Pi Foundation" },
      { color: "white",  text: "" },
      { color: "cyan",   text: "[*] Scan complete. 5 active hosts found." },
      { color: "yellow", text: "[!] ARP scan done — Layer 2 mapping complete." },
      { color: "green",  text: "[✓] Results saved to scan_results.txt" },
    ],
  },
  {
    id: "mac-changer",
    label: "MAC Changer PR",
    icon: "⚙️",
    tag: "Python · Linux",
    cmd: "python3 mac_changer.py -i eth0 -m 00:11:22:33:44:55",
    lines: [
      { color: "cyan",   text: "[*] MAC Changer PR — CLI Tool" },
      { color: "muted",  text: "[*] Detecting interfaces..." },
      { color: "white",  text: "[+] Available: eth0, wlan0, lo" },
      { color: "white",  text: "[*] Target interface: eth0" },
      { color: "white",  text: "[*] Current MAC:  b8:27:eb:a1:b2:c3" },
      { color: "yellow", text: "[*] Bringing interface down..." },
      { color: "muted",  text: "    $ ip link set eth0 down" },
      { color: "yellow", text: "[*] Changing MAC to 00:11:22:33:44:55" },
      { color: "muted",  text: "    $ ip link set eth0 address 00:11:22:33:44:55" },
      { color: "yellow", text: "[*] Bringing interface back up..." },
      { color: "muted",  text: "    $ ip link set eth0 up" },
      { color: "white",  text: "[*] Verifying with regex pattern..." },
      { color: "green",  text: "[✓] Verification passed!" },
      { color: "green",  text: "[✓] New MAC: 00:11:22:33:44:55" },
    ],
  },
  {
    id: "vul-analysis",
    label: "VulAnalysis",
    icon: "🔍",
    tag: "Python · Nikto",
    cmd: "python3 vul_analysis.py --target http://192.168.1.100",
    lines: [
      { color: "cyan",   text: "[*] VulAnalysis — Vulnerability Scanner" },
      { color: "muted",  text: "[*] Target: http://192.168.1.100" },
      { color: "white",  text: "[*] Running Nikto scan..." },
      { color: "yellow", text: "[!] Server: Apache/2.4.41 (Ubuntu)" },
      { color: "yellow", text: "[!] PHP/7.4.3 detected — check CVEs" },
      { color: "red",    text: "[VULN] X-Frame-Options header not set" },
      { color: "red",    text: "[VULN] Directory listing at /uploads/" },
      { color: "red",    text: "[VULN] Server version exposed in headers" },
      { color: "yellow", text: "[WARN] HTTP TRACE method enabled" },
      { color: "white",  text: "" },
      { color: "cyan",   text: "[*] Running XSS check..." },
      { color: "red",    text: "[VULN] Reflected XSS at /search?q=" },
      { color: "white",  text: "" },
      { color: "bold",   text: "Summary: 3 vulnerabilities, 2 warnings." },
      { color: "green",  text: "[✓] Report saved to report.txt" },
    ],
  },
  {
    id: "port-scanner",
    label: "Port Scanner",
    icon: "🔌",
    tag: "Python · TCP",
    cmd: "python3 port_scanner.py -t 192.168.1.1 -p 1-1024",
    lines: [
      { color: "cyan",   text: "[*] Port Scanner — TCP Connect Scan" },
      { color: "muted",  text: "[*] Target: 192.168.1.1 | Ports: 1-1024" },
      { color: "white",  text: "[*] Starting scan..." },
      { color: "white",  text: "" },
      { color: "bold",   text: "PORT        STATE    SERVICE" },
      { color: "muted",  text: "────────────────────────────────────" },
      { color: "green",  text: "22/tcp      open     ssh" },
      { color: "green",  text: "80/tcp      open     http" },
      { color: "red",    text: "23/tcp      open     telnet  [INSECURE]" },
      { color: "green",  text: "443/tcp     open     https" },
      { color: "green",  text: "3306/tcp    open     mysql" },
      { color: "muted",  text: "21/tcp      closed   ftp" },
      { color: "white",  text: "" },
      { color: "yellow", text: "[!] Telnet (23) open — disable ASAP" },
      { color: "yellow", text: "[!] MySQL (3306) exposed — use firewall" },
      { color: "green",  text: "[✓] Scan complete. 5 open ports found." },
    ],
  },
  {
    id: "arp-detector",
    label: "ARP Spoof Detector",
    icon: "🛡️",
    tag: "Python · Scapy",
    cmd: "python3 arp_detector.py -i eth0 --watch",
    lines: [
      { color: "cyan",   text: "[*] ARP Spoof Detector — Passive Monitor" },
      { color: "muted",  text: "[*] Listening on eth0..." },
      { color: "white",  text: "" },
      { color: "green",  text: "[OK] 192.168.1.1  → C8:3A:35:12:7F:44  (stable)" },
      { color: "green",  text: "[OK] 192.168.1.5  → 00:1A:2B:3C:4D:5E  (stable)" },
      { color: "white",  text: "" },
      { color: "yellow", text: "[*] New ARP reply from 192.168.1.1..." },
      { color: "red",    text: "[!!!] ARP SPOOF DETECTED!" },
      { color: "red",    text: "      192.168.1.1 → 00:DE:AD:BE:EF:00" },
      { color: "red",    text: "      Previous:     C8:3A:35:12:7F:44" },
      { color: "white",  text: "" },
      { color: "yellow", text: "[!] Possible MITM attack in progress!" },
      { color: "muted",  text: "    [18:42:01] Gateway MAC changed" },
      { color: "muted",  text: "    [18:42:01] Received: 00:DE:AD:BE:EF:00" },
      { color: "green",  text: "[✓] Alert logged to arp_alerts.log" },
    ],
  },
  {
    id: "rootkit-scanner",
    label: "Rootkit Scanner",
    icon: "🧬",
    tag: "Python · Linux",
    cmd: "python3 rootkit_scanner.py --full-scan",
    lines: [
      { color: "cyan",   text: "[*] Rootkit Scanner — Integrity Check" },
      { color: "muted",  text: "[*] Scanning /bin, /sbin, /usr, /lib..." },
      { color: "white",  text: "" },
      { color: "green",  text: "[OK] /bin/bash          — hash match" },
      { color: "green",  text: "[OK] /bin/ls            — hash match" },
      { color: "green",  text: "[OK] /sbin/iptables     — hash match" },
      { color: "yellow", text: "[!]  /usr/bin/netstat   — modified timestamp" },
      { color: "white",  text: "" },
      { color: "muted",  text: "[*] Checking hidden processes..." },
      { color: "green",  text: "[OK] No hidden PIDs detected" },
      { color: "muted",  text: "[*] Checking kernel modules..." },
      { color: "green",  text: "[OK] No suspicious LKMs found" },
      { color: "muted",  text: "[*] Checking network connections..." },
      { color: "yellow", text: "[WARN] Unusual outbound: 192.168.1.x:4444" },
      { color: "white",  text: "" },
      { color: "bold",   text: "Result: 1 suspicious file, 1 warning." },
      { color: "green",  text: "[✓] Scan complete." },
    ],
  },
  {
    id: "wordlist-maker",
    label: "Wordlist Maker",
    icon: "📋",
    tag: "Python · Security",
    cmd: "python3 wordlist_maker.py --base admin --rules leet,case,num",
    lines: [
      { color: "cyan",   text: "[*] Wordlist Maker — Rule-Based Generator" },
      { color: "muted",  text: "[*] Base: admin | Rules: leet, case, num" },
      { color: "white",  text: "" },
      { color: "white",  text: "Generating combinations..." },
      { color: "white",  text: "" },
      { color: "muted",  text: "admin" },
      { color: "muted",  text: "Admin" },
      { color: "muted",  text: "ADMIN" },
      { color: "muted",  text: "@dmin" },
      { color: "muted",  text: "4dmin" },
      { color: "muted",  text: "@dm1n" },
      { color: "muted",  text: "admin1" },
      { color: "muted",  text: "admin123" },
      { color: "muted",  text: "Admin@2024" },
      { color: "muted",  text: "4DM1N!" },
      { color: "white",  text: "" },
      { color: "cyan",   text: "[*] Total generated: 248 entries" },
      { color: "green",  text: "[✓] Saved to wordlist_admin.txt" },
    ],
  },
  {
    id: "brute-force",
    label: "Brute Force Sim",
    icon: "💥",
    tag: "Python · SSH",
    cmd: "python3 brute_sim.py --target ssh://192.168.1.100 --list wordlist.txt",
    lines: [
      { color: "cyan",   text: "[*] Brute Force Simulator (Educational)" },
      { color: "yellow", text: "[!] Only use on systems you own/have permission." },
      { color: "white",  text: "" },
      { color: "muted",  text: "[*] Target: ssh://192.168.1.100:22" },
      { color: "muted",  text: "[*] Wordlist: wordlist.txt (248 entries)" },
      { color: "white",  text: "" },
      { color: "white",  text: "[*] admin / password     → FAIL" },
      { color: "white",  text: "[*] admin / admin123     → FAIL" },
      { color: "white",  text: "[*] admin / Admin@2024   → FAIL" },
      { color: "white",  text: "[*] admin / @dm1n!       → FAIL" },
      { color: "yellow", text: "[*] 10 attempts — rate limit triggered..." },
      { color: "yellow", text: "[*] Sleeping 2s to avoid lockout..." },
      { color: "white",  text: "[*] admin / 4DM1N        → FAIL" },
      { color: "red",    text: "[!] Account lockout at 15 attempts" },
      { color: "red",    text: "[!] SSH: Too many authentication failures" },
      { color: "white",  text: "" },
      { color: "cyan",   text: "[*] Lockout policy detected." },
      { color: "green",  text: "[✓] Simulation ended." },
    ],
  },
];

const colorClass: Record<LineColor, string> = {
  green:  "text-green-400",
  cyan:   "text-cyan-400",
  yellow: "text-yellow-400",
  red:    "text-red-400",
  muted:  "text-gray-500",
  white:  "text-gray-200",
  bold:   "text-gray-100 font-semibold",
};

const CHAR_DELAY = 16;
const LINE_DELAY = 55;
const CMD_PAUSE  = 650;
const END_PAUSE  = 2000;

export default function GhostTerminal() {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const [lines, setLines]           = useState<TermLine[]>([]);
  const [cmdGhost, setCmdGhost]     = useState("");
  const [cursor, setCursor]         = useState(true);
  const [running, setRunning]       = useState(false);
  const outputRef                   = useRef<HTMLDivElement>(null);
  const cancelRef                   = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setCursor(c => !c), 530);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (outputRef.current)
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [lines, cmdGhost]);

  const runScenario = useCallback(async (scenario: Scenario) => {
    cancelRef.current = false;
    setRunning(true);
    setLines([]);
    setCmdGhost("");

    const sleep = (ms: number) =>
      new Promise<void>(res => setTimeout(res, ms));
    const cancelled = () => cancelRef.current;

    for (let i = 0; i <= scenario.cmd.length; i++) {
      if (cancelled()) { setRunning(false); return; }
      setCmdGhost(scenario.cmd.slice(0, i));
      await sleep(CHAR_DELAY + Math.random() * 12);
    }
    await sleep(CMD_PAUSE);
    if (cancelled()) { setRunning(false); return; }

    setCmdGhost("");
    setLines([{ color: "green", text: `talat@portfolio:~$ ${scenario.cmd}` }]);

    for (const line of scenario.lines) {
      if (cancelled()) { setRunning(false); return; }
      await sleep(LINE_DELAY + Math.random() * 35);
      setLines(prev => [...prev, line]);
    }

    await sleep(END_PAUSE);
    setRunning(false);
  }, []);

  useEffect(() => {
    cancelRef.current = true;
    const scenario = SCENARIOS.find(s => s.id === selectedId)!;
    const t = setTimeout(() => runScenario(scenario), 80);
    return () => clearTimeout(t);
  }, [selectedId, runScenario]);

  const selected = SCENARIOS.find(s => s.id === selectedId)!;

  return (
    <section id="terminal" className="section cyber-card" style={{ padding: "2rem" }}>
      <div className="section-title centered">▣ Interactive Project Terminal</div>
      <p className="muted centered-text" style={{ marginBottom: "1.5rem" }}>
        Select a project — watch it run live.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "220px 1fr",
        gap: "1rem",
        alignItems: "start",
      }}>

        {/* ── Sol: Proje Listesi ── */}
        <div style={{
          background: "#0d1117",
          borderRadius: 10,
          border: "1px solid #30363d",
          overflow: "hidden",
        }}>
          <div style={{
            background: "#161b22",
            padding: "10px 14px",
            borderBottom: "1px solid #30363d",
            color: "#8b949e",
            fontSize: 11,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}>
            Projects
          </div>

          {SCENARIOS.map(s => {
            const active = s.id === selectedId;
            return (
              <button
                key={s.id}
                onClick={() => { if (!active) setSelectedId(s.id); }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: active ? "#1f2937" : "transparent",
                  border: "none",
                  borderLeft: active ? "2px solid #3fb950" : "2px solid transparent",
                  padding: "10px 14px",
                  cursor: active ? "default" : "pointer",
                  borderBottom: "1px solid #21262d",
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                <span style={{
                  fontSize: 13,
                  color: active ? "#e6edf3" : "#c9d1d9",
                  display: "flex",
                  gap: 7,
                  alignItems: "center",
                  fontFamily: "monospace",
                }}>
                  <span>{s.icon}</span>
                  <span>{s.label}</span>
                </span>
                <span style={{ fontSize: 11, color: "#6e7681", fontFamily: "monospace" }}>
                  {s.tag}
                </span>
                {active && (
                  <span style={{
                    fontSize: 10,
                    color: running ? "#3fb950" : "#6e7681",
                    marginTop: 2,
                    fontFamily: "monospace",
                  }}>
                    {running ? "● running..." : "● done"}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Sağ: Terminal ── */}
        <div style={{
          background: "#0d1117",
          borderRadius: 10,
          border: "1px solid #30363d",
          overflow: "hidden",
          fontFamily: "monospace",
        }}>
          {/* Üst bar */}
          <div style={{
            background: "#161b22",
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #30363d",
          }}>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
            </div>
            <span style={{ color: "#8b949e", fontSize: 12 }}>
              {selected.icon} {selected.label} — talat@portfolio:~
            </span>
            <span style={{ color: running ? "#28c840" : "#6e7681", fontSize: 11 }}>
              {running ? "● running" : "● idle"}
            </span>
          </div>

          {/* Çıktı alanı */}
          <div
            ref={outputRef}
            style={{
              padding: "14px 18px",
              minHeight: 340,
              maxHeight: 440,
              overflowY: "auto",
              fontSize: 13,
              lineHeight: 1.75,
            }}
          >
            {lines.map((line, i) => (
              <div key={i} className={colorClass[line.color]}>
                {line.text || "\u00a0"}
              </div>
            ))}

            {/* Ghost komut */}
            <div style={{ display: "flex", alignItems: "center", color: "#3fb950" }}>
              <span style={{ userSelect: "none" }}>talat@portfolio:~$&nbsp;</span>
              <span>{cmdGhost}</span>
              <span style={{
                display: "inline-block",
                width: 8,
                height: "1em",
                background: cursor ? "#3fb950" : "transparent",
                marginLeft: 1,
                verticalAlign: "text-bottom",
              }} />
            </div>
          </div>

          {/* Alt bilgi */}
          <div style={{
            padding: "8px 18px",
            borderTop: "1px solid #21262d",
            color: "#8b949e",
            fontSize: 11,
            display: "flex",
            justifyContent: "space-between",
          }}>
            <span>read-only simulation — no server required</span>
            <span>{selected.tag.toLowerCase()}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
