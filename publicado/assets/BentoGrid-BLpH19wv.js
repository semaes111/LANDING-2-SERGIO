import{r as n,j as s,m as c}from"./index-ttt6KBcV.js";import{u as g}from"./WordsPullUp-BZAm0OYV.js";const x=()=>()=>{};function y(r,t){return n.useSyncExternalStore(x,r,()=>t)}function w({children:r,style:t,className:a}){return s.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gridAutoRows:"minmax(180px, auto)",gap:"16px",width:"100%",...t},className:a,"data-bento-grid":!0,children:r})}function E({children:r,colSpan:t=1,rowSpan:a=1,index:d=0,background:p="rgba(20, 20, 20, 0.85)",borderColor:o="rgba(255, 255, 255, 0.12)",style:u,className:l}){const i=n.useRef(null),m=g(i,{once:!0,margin:"0px 0px -10% 0px"});return s.jsx(c.div,{ref:i,initial:{opacity:0,y:24},animate:m?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:.6,ease:[.16,1,.3,1],delay:d*.08},style:{gridColumn:`span ${t}`,gridRow:`span ${a}`,backgroundColor:p,backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",border:`1px solid ${o}`,borderRadius:"20px",padding:"32px",position:"relative",overflow:"hidden",transition:"border-color 0.3s ease, transform 0.3s ease",cursor:"default",...u},className:l,whileHover:{scale:1.005,transition:{duration:.2}},onMouseEnter:e=>{e.currentTarget.style.borderColor="rgba(255, 255, 255, 0.25)"},onMouseLeave:e=>{e.currentTarget.style.borderColor=o},children:r})}const v=`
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
`;export{v as B,w as a,E as b,y as u};
