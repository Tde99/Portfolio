"use client";

export default function CircuitConnector() {
  return (
    <div
      style={{
        width: "100%",
        height: 80,
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="80"
        viewBox="0 0 1200 80"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
        }}
      >
        <defs>
          <linearGradient id="cyberLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00eaff" stopOpacity="0" />
            <stop offset="20%" stopColor="#00eaff" stopOpacity="1" />
            <stop offset="80%" stopColor="#00ff99" stopOpacity="1" />
            <stop offset="100%" stopColor="#00ff99" stopOpacity="0" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ana çizgi */}
        <line
          x1="120"
          y1="40"
          x2="1080"
          y2="40"
          stroke="url(#cyberLine)"
          strokeWidth="3"
          filter="url(#glow)"
        />

        {/* Orta node */}
        <circle
          cx="600"
          cy="40"
          r="10"
          fill="#02131f"
          stroke="#00eaff"
          strokeWidth="3"
          filter="url(#glow)"
        />

        {/* İç pulse */}
        <circle
          cx="600"
          cy="40"
          r="4"
          fill="#00ff99"
        >
          <animate
            attributeName="r"
            values="4;7;4"
            dur="2s"
            repeatCount="indefinite"
          />

          <animate
            attributeName="opacity"
            values="1;0.4;1"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Akan paket */}
        <circle
          r="5"
          fill="#00ffcc"
          filter="url(#glow)"
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            path="M120 40 L1080 40"
          />
        </circle>
      </svg>
    </div>
  );
}