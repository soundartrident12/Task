import React from "react";

const NETWORK_LINES = [
  ["600", "350", "142", "122"],
  ["600", "350", "294", "72"],
  ["600", "350", "478", "126"],
  ["600", "350", "722", "102"],
  ["600", "350", "918", "150"],
  ["600", "350", "1060", "258"],
  ["600", "350", "1036", "520"],
  ["600", "350", "858", "604"],
  ["600", "350", "640", "642"],
  ["600", "350", "372", "596"],
  ["600", "350", "164", "520"],
  ["600", "350", "108", "310"],
  ["294", "72", "478", "126"],
  ["722", "102", "918", "150"],
  ["1060", "258", "1036", "520"],
  ["372", "596", "164", "520"],
  ["142", "122", "294", "72"],
];

const NETWORK_NODES = [
  ["142", "122", "0.2s"],
  ["294", "72", "0.8s"],
  ["478", "126", "1.4s"],
  ["722", "102", "2s"],
  ["918", "150", "2.6s"],
  ["1060", "258", "3.2s"],
  ["1036", "520", "0.5s"],
  ["858", "604", "1.1s"],
  ["640", "642", "1.7s"],
  ["372", "596", "2.3s"],
  ["164", "520", "2.9s"],
  ["108", "310", "3.5s"],
];

const PARTICLES = [
  ["188", "220", "0.1s", "3"],
  ["248", "444", "1.8s", "2"],
  ["356", "180", "3.1s", "2.5"],
  ["428", "528", "0.9s", "2"],
  ["780", "196", "2.4s", "3"],
  ["846", "440", "1.3s", "2"],
  ["952", "350", "3.6s", "2.5"],
  ["708", "560", "0.4s", "2"],
  ["520", "86", "2.1s", "2"],
  ["110", "410", "3.3s", "2.5"],
  ["1092", "410", "1.6s", "2"],
  ["520", "620", "2.8s", "2.5"],
];

export default function MedicalNetworkBackground() {
  return (
    <div
      aria-hidden="true"
      className="medical-network-background pointer-events-none absolute inset-0 min-h-[500px] overflow-hidden"
    >
      <div className="medical-network-orb medical-network-orb-one" />
      <div className="medical-network-orb medical-network-orb-two" />
      <div className="medical-network-orb medical-network-orb-three" />

      <svg
        className="medical-network-svg absolute inset-0 h-full w-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="medical-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF1F2" stopOpacity="0.95" />
            <stop offset="32%" stopColor="#FDA4AF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FDA4AF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="medical-cross-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF7F7" />
            <stop offset="48%" stopColor="#FDA4AF" />
            <stop offset="100%" stopColor="#FB7185" />
          </linearGradient>
          <filter id="medical-soft-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="medical-node-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="medical-network-lines">
          {NETWORK_LINES.map(([x1, y1, x2, y2], index) => (
            <line
              key={`${x1}-${y1}-${x2}-${y2}-${index}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#FDA4AF"
              strokeOpacity={index < 12 ? "0.42" : "0.22"}
              strokeWidth={index < 12 ? "1.1" : "0.8"}
              strokeDasharray={index % 3 === 0 ? "4 10" : "1 9"}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        <circle
          cx="600"
          cy="350"
          r="142"
          fill="url(#medical-core-glow)"
          className="medical-core-halo"
        />
        <circle
          cx="600"
          cy="350"
          r="104"
          stroke="#FDA4AF"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="2 9"
          className="medical-core-orbit"
        />
        <circle
          cx="600"
          cy="350"
          r="78"
          stroke="#FFF1F2"
          strokeOpacity="0.18"
          strokeWidth="1"
          className="medical-core-orbit medical-core-orbit-reverse"
        />

        <g className="medical-cross" filter="url(#medical-soft-glow)">
          <rect
            x="575"
            y="278"
            width="50"
            height="144"
            rx="14"
            fill="url(#medical-cross-fill)"
          />
          <rect
            x="528"
            y="325"
            width="144"
            height="50"
            rx="14"
            fill="url(#medical-cross-fill)"
          />
        </g>

        <g className="medical-network-nodes" filter="url(#medical-node-glow)">
          {NETWORK_NODES.map(([cx, cy, delay], index) => (
            <g key={`${cx}-${cy}`}>
              <circle
                cx={cx}
                cy={cy}
                r={index % 3 === 0 ? "7" : "5"}
                fill={index % 2 === 0 ? "#FFF1F2" : "#FDA4AF"}
                fillOpacity="0.95"
                style={{ animationDelay: delay }}
                className="medical-network-node"
              />
              <circle
                cx={cx}
                cy={cy}
                r="15"
                stroke="#FDA4AF"
                strokeOpacity="0.28"
                strokeWidth="1"
                style={{ animationDelay: delay }}
                className="medical-network-node-ring"
              />
            </g>
          ))}
        </g>

        <g className="medical-network-particles">
          {PARTICLES.map(([cx, cy, delay, radius]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={radius}
              fill="#FFF1F2"
              fillOpacity="0.75"
              style={{ animationDelay: delay }}
              className="medical-network-particle"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
