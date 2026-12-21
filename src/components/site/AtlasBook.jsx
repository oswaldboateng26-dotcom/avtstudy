// An isometric hardback: the page block, spine and foil tooling share one projection.
export default function AtlasBook({ transform, cover, spine, trim }) {
  return <g transform={transform} strokeLinejoin="round">
    <path d="M0 0 170 -80 410 18 242 104 0 8Z" fill={cover}/>
    <path d="M0 0 242 96 410 12V21L242 108 0 10Z" fill={spine}/>
    <path d="M238 92 402 10Q394 -9 403 -34L237 48Z" fill="url(#paper)"/>
    {[0,1,2,3,4,5,6].map(i=><path key={i} d={`M242 ${87-5.6*i}l${154-i%3*7} ${-77+i%3*3.5}`} stroke="#8097bd" strokeWidth=".9" opacity=".48"/>)}
    <path d="M0 -54 170 -134 410 -36 242 48Z" fill={cover} stroke={trim} strokeWidth="1.5"/>
    <path d="M21 -53 170 -123 387 -35 241 37Z" fill="none" stroke={trim} opacity=".75"/>
    <path d="M242 48 410 -36V-28L242 56Z" fill={spine}/>
    <path d="M1 -54Q-19 -52 -16 -20Q-14 4 0 10L242 108Q222 79 242 48Z" fill={spine}/>
    <path d="M2 -53 241 48Q223 76 242 107L1 9Q-12 2 -15 -19Q-18 -52 2 -53Z" fill="url(#gloss)" stroke={trim} strokeWidth="1.3"/>
    {[20,28,190,198].map(x=><path key={x} transform={`translate(${x} ${x*.414})`} d="M0 -53Q-21 -35 -4 7" fill="none" stroke={trim} strokeWidth="2.5"/>)}
    <g transform="matrix(1 .416 0 1 115 24)" stroke={trim} fill="none" strokeWidth="1.6"><path d="M-65 0H-19M19 0H65M-13 0 0 -9 13 0 0 9Z"/><circle r="3" fill={trim}/></g>
  </g>;
}