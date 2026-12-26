export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 520 380" aria-hidden="true" className="w-full">
      <defs>
        <linearGradient id="paper" x2="0.8" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#f2f4ff" />
        </linearGradient>
        <linearGradient id="folder" x2="0.6" y2="1">
          <stop stopColor="#948aff" />
          <stop offset="1" stopColor="#4434cb" />
        </linearGradient>
        <linearGradient id="seal" x2="0.8" y2="1">
          <stop stopColor="#67f5d9" />
          <stop offset="1" stopColor="#09ad95" />
        </linearGradient>
        <filter id="lift" x="-60%" y="-60%" width="220%" height="240%">
          <feDropShadow dx="0" dy="13" stdDeviation="12" floodColor="#28246f" floodOpacity=".2" />
        </filter>
        <path id="star" d="M0-17Q2-2 17 0Q2 2 0 17Q-2 2-17 0Q-2-2 0-17" />
      </defs>
      <g transform="rotate(-19 260 195)" fill="none">
        <ellipse cx="260" cy="195" rx="256" ry="104" stroke="#fff" strokeWidth="2" />
        <ellipse cx="260" cy="195" rx="231" ry="90" stroke="#8b86de" strokeDasharray="3 7" />
        <circle cx="29" cy="195" r="6" fill="#8175f4" />
        <circle cx="516" cy="195" r="4" fill="#23bca8" />
      </g>
      <g className="float-art">
        <g transform="rotate(14 287 186)" filter="url(#lift)">
          <rect x="190" y="64" width="194" height="246" rx="23" fill="url(#folder)" />
          <path d="M330 92h27m-27 12h19" stroke="#c3bfff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g transform="rotate(-9 239 180)" filter="url(#lift)">
          <rect x="145" y="45" width="190" height="248" rx="22" fill="url(#paper)" stroke="white" strokeWidth="3" />
          <path fill="url(#folder)" d="M174 79h25v22l-14 19h-12l9-18h-8zm33 0h25v22l-14 19h-12l9-18h-8z" />
          <path d="M175 147h127m-127 18h87" stroke="#d8dcf1" strokeWidth="8" strokeLinecap="round" />
          <path d="M173 194h134" stroke="#c9cce4" strokeDasharray="5 5" />
          <text x="173" y="230" fontSize="14" fontWeight="700" fill="#4c42c7">AED</text>
          <text x="173" y="263" fontSize="32" fontWeight="700" letterSpacing="-1.4" fill="#1d2046">1,250.00</text>
        </g>
        <g transform="translate(352 260)" filter="url(#lift)">
          <circle r="45" fill="url(#seal)" stroke="#e8fffa" strokeWidth="5" />
          <path d="m-18 0 12 12 24-26" stroke="white" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <use href="#star" x="92" y="106" fill="#7561ef" />
      <use href="#star" x="417" y="60" fill="#15b8a1" />
      <use href="#star" x="118" y="298" fill="white" />
      <use href="#star" transform="translate(449 230) scale(.6)" fill="#7868e8" />
    </svg>
  );
}
