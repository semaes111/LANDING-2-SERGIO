import{c as m}from"./createLucideIcon-CJTXsW85.js";import{r as n,j as s,m as g}from"./index-BmcajwrW.js";import{u as x}from"./WordsPullUp-DyBFVJo6.js";const y=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],h=m("sparkles",y),b=()=>()=>{};function v(r,a){return n.useSyncExternalStore(b,r,()=>a)}function E({children:r,style:a,className:t}){return s.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gridAutoRows:"minmax(180px, auto)",gap:"16px",width:"100%",...a},className:t,"data-bento-grid":!0,children:r})}function S({children:r,colSpan:a=1,rowSpan:t=1,index:d=0,background:p="rgba(20, 20, 20, 0.85)",borderColor:o="rgba(255, 255, 255, 0.12)",style:l,className:u}){const i=n.useRef(null),c=x(i,{once:!0,margin:"0px 0px -10% 0px"});return s.jsx(g.div,{ref:i,initial:{opacity:0,y:24},animate:c?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:.6,ease:[.16,1,.3,1],delay:d*.08},style:{gridColumn:`span ${a}`,gridRow:`span ${t}`,backgroundColor:p,backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",border:`1px solid ${o}`,borderRadius:"20px",padding:"32px",position:"relative",overflow:"hidden",transition:"border-color 0.3s ease, transform 0.3s ease",cursor:"default",...l},className:u,whileHover:{scale:1.005,transition:{duration:.2}},onMouseEnter:e=>{e.currentTarget.style.borderColor="rgba(255, 255, 255, 0.25)"},onMouseLeave:e=>{e.currentTarget.style.borderColor=o},children:r})}const C=`
  @media (max-width: 1024px) {
    [data-bento-grid] {
      grid-template-columns: repeat(2, 1fr) !important;
    }
    [data-bento-grid] > * {
      grid-column: span 1 !important;
      grid-row: span 1 !important;
    }
  }
  @media (max-width: 600px) {
    [data-bento-grid] {
      grid-template-columns: 1fr !important;
      gap: 12px !important;
    }
  }
`;export{C as B,h as S,E as a,S as b,v as u};
