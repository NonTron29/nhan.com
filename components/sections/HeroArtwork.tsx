/** Original decorative vector artwork; no device-manufacturer affiliation. */
export default function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-hidden="true">
      <svg viewBox="0 0 560 540" fill="none">
        <defs>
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
        {/* A small collection of fruits, each with its own silhouette and color. */}
        <g>
          <circle cx="344" cy="194" r="43" fill="#eaaa50" stroke="#f7c77f" strokeWidth="2" />
          <path d="M318 179Q321 166 333 164" stroke="#ffe0ac" strokeWidth="6" strokeLinecap="round" />
          <path d="M344 151Q347 134 359 131" stroke="#87b99c" strokeWidth="5" strokeLinecap="round" />
          <path d="M348 150Q371 129 383 149Q367 164 348 150" fill="#8fc5a5" />
          <circle cx="357" cy="208" r="2" fill="#d18b3a" />
          <circle cx="368" cy="192" r="2" fill="#d18b3a" />
          <circle cx="346" cy="222" r="2" fill="#d18b3a" />
        </g>
        <g>
          <path d="M218 207C164 190 180 242 207 267Q219 276 231 263C261 234 271 190 218 207Z" fill="#e78e9b" stroke="#f6b9bd" strokeWidth="2" />
          <path d="M195 207L211 192L220 202L235 191L244 208L226 215L217 207L206 216Z" fill="#84bda2" />
          <path d="M201 226L203 230M220 222L222 226M236 225L234 229M213 243L215 247M228 241L226 245" stroke="#ffe3b7" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g>
          <path d="M336 288C317 288 326 308 309 328C282 361 306 385 338 382C372 385 390 359 365 328C349 308 356 288 336 288Z" fill="#aac87c" stroke="#cedda0" strokeWidth="2" />
          <path d="M336 289Q332 274 341 266" stroke="#93aa94" strokeWidth="5" strokeLinecap="round" />
          <path d="M341 283Q357 263 372 277Q361 290 341 283" fill="#79b89a" />
          <path d="M315 340Q305 353 313 363" stroke="#e4edbf" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g>
          <path d="M280 237C252 217 218 239 231 283C242 321 254 337 280 326C304 338 319 319 328 281C339 239 308 218 280 237Z" fill="#bc667f" stroke="#e4a0b1" strokeWidth="2" />
          <path d="M280 237Q274 218 283 207" stroke="#9fba9b" strokeWidth="6" strokeLinecap="round" />
          <path d="M282 222Q293 199 314 211Q307 230 282 222" fill="#8dc2a4" />
          <path d="M247 249Q239 261 244 276" stroke="#f4bfca" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g fill="#899ac9" stroke="#b8c5e6" strokeWidth="2">
          <circle cx="237" cy="343" r="18" />
          <circle cx="264" cy="350" r="18" />
          <circle cx="245" cy="370" r="17" />
          <path d="M234 336L237 340L241 336M261 343L264 347L268 343M242 363L245 367L249 363" stroke="#586d9d" strokeWidth="3" strokeLinecap="round" />
        </g>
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
