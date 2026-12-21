import AtlasBook from '@/components/site/AtlasBook';
import AtlasCap from '@/components/site/AtlasCap';

export default function StudyAtlas() {
  return <svg viewBox="0 0 640 565" aria-hidden="true" className="mx-auto w-full max-w-xl overflow-visible">
    <defs>
      <linearGradient id="paper"><stop stopColor="#b1c4de"/><stop offset=".4" stopColor="#fffefa"/><stop offset="1" stopColor="#e0e9f8"/></linearGradient>
      <linearGradient id="gloss" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".24"/><stop offset=".46" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#001138" stopOpacity=".31"/></linearGradient>
      <linearGradient id="mortar" x2="1" y2=".6"><stop stopColor="#7099df"/><stop offset=".5" stopColor="#305698"/><stop offset="1" stopColor="#183368"/></linearGradient>
      <linearGradient id="velvet"><stop stopColor="#3e6ab6"/><stop offset=".4" stopColor="#11295c"/><stop offset="1" stopColor="#07173c"/></linearGradient>
      <pattern id="atlasGrid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" stroke="#92b5f0" fill="none"/></pattern>
      <radialGradient id="fade"><stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
      <mask id="gridFade"><ellipse cx="320" cy="285" rx="460" ry="400" fill="url(#fade)"/></mask>
    </defs>
    <path d="M-140 -120H780V700H-140Z" mask="url(#gridFade)" fill="url(#atlasGrid)" opacity=".38"/>
    <g fill="none" stroke="#94b3e8"><circle cx="315" cy="284" r="243" opacity=".45"/><circle cx="315" cy="284" r="267" strokeDasharray="2 8" opacity=".5"/>
      <ellipse cx="310" cy="294" rx="341" ry="123" transform="rotate(-24 310 294)" strokeDasharray="8 7" opacity=".8"/>
    </g>
    <AtlasBook transform="translate(117 432) rotate(-4 200 0)" cover="#416bb2" spine="#1d4284" trim="#86ace7"/>
    <AtlasBook transform="translate(90 364) rotate(4 200 0)" cover="#ffcf5e" spine="#f4a914" trim="#ffea9e"/>
    <AtlasBook transform="translate(112 295)" cover="#3c63a4" spine="#142f69" trim="#94baff"/>
    <path d="M405 276l32 -16 6 74 -18 -6 -15 23Z" fill="#ffbd29"/><path d="M411 274l5 60 8 -12 13 4 -5 -63" fill="none" stroke="#ffedaa"/>
    <AtlasCap/>
    {[[74,158,1],[555,343,.8],[518,48,.55],[48,390,.5],[167,46,.4],[596,223,.42],[480,490,.55]].map(([x,y,s],i)=><path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -24Q2 -2 20 0Q2 2 0 24Q-2 2 -20 0Q-2 -2 0 -24" fill={i%3===2?'white':'#ffc23c'}/>)}
    <g fill="#ffc340"><circle cx="99" cy="394" r="5"/><circle cx="544" cy="202" r="5"/><circle cx="230" cy="56" r="4"/></g>
  </svg>;
}