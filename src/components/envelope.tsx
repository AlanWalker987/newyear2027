export function Envelope({ opening = false }: { opening?: boolean }) {
  return (
    <div className={opening ? "envelope opening" : "envelope"} aria-hidden="true">
      {!opening && <span className="glints" />}
      <svg viewBox="0 0 200 136" fill="none" className="w-full overflow-visible">
        <defs>
          <linearGradient id="paper" x2=".35" y2="1">
            <stop stopColor="#ffecd3" />
            <stop offset=".63" stopColor="#f1b6a5" />
            <stop offset="1" stopColor="#bd7374" />
          </linearGradient>
          <linearGradient id="fold" x2="0" y2="1">
            <stop stopColor="#fff2da" />
            <stop offset="1" stopColor="#edb39d" />
          </linearGradient>
          <radialGradient id="wax" cx=".38" cy=".25" r=".82">
            <stop stopColor="#ef9480" />
            <stop offset=".54" stopColor="#bc514d" />
            <stop offset=".84" stopColor="#832733" />
            <stop offset="1" stopColor="#db8071" />
          </radialGradient>
          <linearGradient id="gold" x1="0" y1="0" x2=".8" y2="1">
            <stop stopColor="#fff6bd" />
            <stop offset=".55" stopColor="#ffce8c" />
            <stop offset="1" stopColor="#d58a58" />
          </linearGradient>
          <path id="lid" d="M3 3 Q5 1 9 1H191Q195 1 197 3L109 77Q100 84 91 77Z" />
        </defs>
        <rect x="2" y="2" width="196" height="132" rx="6" fill="#b36c64" />
        {opening && (
          <>
            <use href="#lid" className="inside" fill="#d78d80" stroke="#ffdfb1" />
            <rect
              className="insert"
              x="13"
              y="6"
              width="174"
              height="118"
              rx="2"
              fill="#fff2d9"
              stroke="#d6ae79"
            />
          </>
        )}
        <path
          d="M2 4L97 79L5 133Q2 132 2 128ZM198 4L103 79L195 133Q198 132 198 128Z"
          fill="url(#paper)"
          stroke="#ffd7ab"
        />
        <path
          d="M4 132L93 60Q100 54 107 60L196 132Q194 135 190 135H10Q6 135 4 132Z"
          fill="url(#paper)"
          stroke="#ffdfb8"
        />
        <path d="M9 128H191" stroke="#ffe2b1" opacity=".68" />
        <g className="lid">
          <use href="#lid" fill="url(#fold)" stroke="#fff1cf" strokeWidth="1.8" />
          <path d="M11 5L94 73Q100 78 106 73L189 5Z" stroke="#c48758" strokeWidth=".9" />
          <path d="M14 5H186" stroke="#f9d398" />
        </g>
        <g className="seal">
          <path
            d="M100 53C107 51 111 56 115 61S123 70 120 78 117 89 109 92 96 97 89 92 78 85 79 78 76 66 83 60 92 52 100 53"
            fill="url(#wax)"
            stroke="#f4ab85"
            strokeWidth="1.3"
          />
          <circle cx="100" cy="74" r="17.6" stroke="#702333" strokeWidth="2" />
          <circle cx="100" cy="73.5" r="17.2" stroke="url(#gold)" strokeWidth="1.4" />
          <path
            d="M100 83C97 80 89 75 89 70A5.9 5.9 0 0 1 100 68A5.9 5.9 0 0 1 111 70C111 75 103 80 100 83"
            fill="url(#gold)"
            stroke="#ffe2a3"
          />
        </g>
      </svg>
    </div>
  );
}
