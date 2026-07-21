function WoodblockScene() {
  return (
    <svg
      className="woodblock-scene"
      viewBox="0 0 640 560"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect className="scene-paper" x="16" y="16" width="608" height="528" rx="8" />
      <circle className="scene-sun" cx="474" cy="158" r="88" />
      <path className="scene-mist" d="M48 240h544M80 267h472" />

      <g className="scene-torii">
        <path d="M225 152h190l-17 24H242z" />
        <path d="M244 184h152v18H244z" />
        <path d="M264 195h26l-13 186h-31zM350 195h26l18 186h-31z" />
        <path d="M276 238h88v14h-88z" />
      </g>

      <g className="scene-waves">
        <path d="M17 400c55-4 62-75 126-75 55 0 63 53 101 53 48 0 53-105 134-105 61 0 72 69 117 69 36 0 51-37 83-37 20 0 36 13 46 31v208H17z" />
        <path d="M17 445c47-56 90-79 137-68 49 12 54 69 110 69 69 0 75-104 154-104 53 0 70 50 113 54 33 4 54-18 93-8v156H17z" />
        <path d="M17 491c49-42 97-50 142-24 47 27 86 33 128 1 55-41 101-48 153-15 56 36 98 39 184 7v84H17z" />
      </g>

      <g className="scene-foam">
        <path d="M73 382c25-41 55-57 91-49 28 7 46 31 59 61-31-25-57-30-81-15-24 16-47 17-69 3z" />
        <path d="M327 338c28-50 63-70 105-59 31 8 52 34 66 73-35-31-67-38-95-17-26 19-51 20-76 3z" />
      </g>

      <path className="scene-frame" d="M16 16h608v528H16z" />
    </svg>
  );
}

export { WoodblockScene };
