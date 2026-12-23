/** Original decorative vector artwork; no device-manufacturer affiliation. */
export default function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-hidden="true">
      <svg viewBox="0 0 560 540" fill="none">
        <defs>
          <linearGradient id="hero-grape" x1="220" y1="180" x2="345" y2="370" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c9a6ef" />
            <stop offset="1" stopColor="#7856aa" />
          </linearGradient>
          <radialGradient id="hero-surface">
            <stop stopColor="#243348" />
            <stop offset="1" stopColor="#111d30" />
          </radialGradient>
        </defs>
        <circle cx="280" cy="270" r="224" fill="url(#hero-surface)" />
        <circle cx="280" cy="270" r="223" stroke="#334357" />
        <circle cx="280" cy="270" r="172" stroke="#3e5363" strokeDasharray="3 10" />
        <path d="M280 23V55M280 485V517M33 270H65M495 270H527" stroke="#68818d" />
        <circle cx="434" cy="108" r="7" fill="#91cebd" />
        <circle cx="107" cy="413" r="5" fill="#b496d5" />
        <ellipse cx="280" cy="385" rx="83" ry="11" fill="#080f1b" opacity=".6" />
        <path d="M280 197C195 163 199 342 258 361C274 368 285 368 302 361C361 342 365 163 280 197Z" fill="url(#hero-grape)" stroke="#d2b6ed" strokeWidth="2" />
        <path d="M280 196C276 179 282 166 292 158" stroke="#8acdb7" strokeWidth="7" strokeLinecap="round" />
        <path d="M286 176C299 143 326 149 340 160C329 183 307 190 286 176Z" fill="#83c7b1" />
        <path d="M240 226C229 238 228 254 230 264" stroke="#f0e0ff" strokeWidth="8" strokeLinecap="round" opacity=".65" />
        {[false, true].map((right) => (
          <g key={String(right)} transform={right ? "translate(560 0) scale(-1 1)" : undefined}>
            <path d="M76 349L124 277L160 306L202 272" stroke="#0a1323" strokeWidth="30" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M76 349L124 277L160 306L202 272" stroke="#c6d7e3" strokeWidth="21" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M82 343L119 289" stroke="#8ba5bb" strokeWidth="4" strokeLinecap="round" />
            {[[124, 277], [160, 306], [202, 272]].map(([cx, cy]) => (
              <g key={cx}>
                <circle cx={cx} cy={cy} r="14" fill="#6e91a6" stroke="#dbeaf2" strokeWidth="2" />
                <circle cx={cx} cy={cy} r="5" fill="#a1dfd0" />
              </g>
            ))}
            <path d="M211 272H218M218 272L225 258H234M218 272L225 286H234" stroke="#c6d7e3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M232 258H236M232 286H236" stroke="#94d8c3" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        <path d="M388 362H460V398" stroke="#647b8b" />
        <rect x="451" y="394" width="18" height="8" rx="4" fill="#8dcfbc" />
        <path d="M98 167V143H149" stroke="#647b8b" />
        <circle cx="153" cy="143" r="3" fill="#bfa4dc" />
      </svg>
      <span className="artwork-caption"><span className="status-dot" /> A little precision. A little personality.</span>
    </div>
  );
}
