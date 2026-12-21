export default function AtlasCap() {
  return <g strokeLinejoin="round">
    <path d="M205 134L213 216Q300 195 398 243L416 141Z" fill="url(#velvet)" stroke="#8cafe5" strokeWidth="2"/>
    <path d="M214 208Q306 190 398 235M298 153L298 221" fill="none" stroke="#7196cf"/>
    <path d="M122 96 310 36 522 114V124L337 199 122 106Z" fill="#102851" stroke="#8babe3" strokeWidth="2"/>
    <path d="M122 96 310 30 522 114 337 188Z" fill="url(#mortar)" stroke="#adcaff" strokeWidth="2"/>
    <path d="M145 97 309 39 501 114 337 179Z" fill="none" stroke="#abccff" opacity=".55"/>
    <path d="M322 106L455 144Q467 148 461 176L455 202" fill="none" stroke="#985a10" strokeWidth="8"/>
    <path d="M322 104L455 142Q467 146 461 174L455 202" fill="none" stroke="#ffc240" strokeWidth="6"/>
    <path d="M322 102L455 140Q467 144 461 172" fill="none" stroke="#fff1aa" strokeWidth="2"/>
    <ellipse cx="321" cy="105" rx="13" ry="7" fill="#d89017"/><ellipse cx="321" cy="102" rx="12" ry="6" fill="#ffdb71"/>
    <g transform="translate(455 207) rotate(12)"><path d="M-6 6Q-16 34 -14 70Q0 77 16 70Q11 52 8 7Z" fill="#ffbb26"/>
      {[-10,-6,-2,2,6,10].map(x=><path key={x} d={`M${x/2} 9 Q${x-4} 47 ${x} 71`} stroke={x<0?'#ffeb90':'#d27b08'} strokeWidth="2" fill="none"/>)}
      <circle r="10" fill="#ffc639"/><rect x="-9" y="6" width="18" height="7" rx="3" fill="#ffe28a"/>
    </g>
  </g>;
}