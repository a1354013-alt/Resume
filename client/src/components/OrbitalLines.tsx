export default function OrbitalLines() {
  return (
    <svg
      viewBox="-240 -170 480 340"
      className="hero-orbits pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      aria-hidden="true"
      fill="none"
    >
      {[-21, 23].map((angle, index) => (
        <g
          key={angle}
          transform={`rotate(${angle}) scale(1 .44)`}
          stroke={index ? "#ae92ff" : "#61dfff"}
        >
          <circle
            r="244"
            strokeOpacity=".32"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <g className="orbit-marker">
            <circle
              r="244"
              strokeDasharray="54 1480"
              strokeWidth="2"
              strokeOpacity=".66"
            />
            <circle
              cx="244"
              r="3"
              transform="scale(1 2.27)"
              fill={index ? "#d1c2ff" : "#9bedff"}
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
