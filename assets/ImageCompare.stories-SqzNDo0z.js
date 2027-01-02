"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as a,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./ImageCompare-BoNYDLlK.js";var d=r({Controlled:()=>x,Default:()=>v,Vertical:()=>b,WithLabels:()=>y,__namedExportsOrder:()=>S,default:()=>g}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{f=e(a(),1),l(),s(),i(),p=u(),m=`./demo/lightbox_1.png`,h=e=>{let n=typeof window<`u`&&!!window.__VRT__,[r,u]=f.useState(n?e:null);return f.useEffect(()=>{if(n)return;let r=!1,i=new window.Image;return i.onload=()=>{if(r)return;let e=document.createElement(`canvas`);e.width=i.naturalWidth,e.height=i.naturalHeight;let n=e.getContext(`2d`);if(n){n.filter=`grayscale(1) contrast(0.95) brightness(1.05)`,n.drawImage(i,0,0);try{u(e.toDataURL(`image/png`))}catch{u(null)}}},i.src=e,()=>{r=!0}},[e,n]),r},g={title:`Components/Media/ImageCompare`,component:t,parameters:{layout:`centered`},args:{after:m,width:`min(480px, 100vw - 2rem)`,height:300}},_=()=>{let{t:e}=o(c),n=h(m)??m;return typeof window<`u`&&window.__VRT__?{before:n,beforeAlt:`Original photo`,afterAlt:`Edited photo`,beforeLabel:`Before`,afterLabel:`After`}:{before:n,beforeAlt:e(`story.imagecompare_before_alt`),afterAlt:e(`story.imagecompare_after_alt`),beforeLabel:e(`story.imagecompare_before`),afterLabel:e(`story.imagecompare_after`)}},v={render:e=>{let{before:n,beforeAlt:r,afterAlt:u}=_();return p.jsx(t,{...e,before:n,beforeAlt:r,afterAlt:u})}},y={render:e=>{let n=_();return p.jsx(t,{...e,...n})}},b={render:e=>{let n=_();return p.jsx(t,{...e,...n,orientation:`vertical`})}},x={render:e=>{let{t:n}=o(c),r=_(),[u,i]=f.useState(30);return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,alignItems:`center`},children:[p.jsx(t,{...e,...r,position:u,onPositionChange:i}),p.jsx(`input`,{type:`range`,min:0,max:100,value:u,onChange:e=>i(Number(e.target.value)),"aria-label":n(`story.imagecompare_position_label`),style:{width:`min(480px, 100vw - 2rem - 4px)`}})]})}},S=[`Default`,`WithLabels`,`Vertical`,`Controlled`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { before, beforeAlt, afterAlt } = useDemo();
    return <ImageCompare {...args} before={before} beforeAlt={beforeAlt} afterAlt={afterAlt} />;
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const demo = useDemo();
    return <ImageCompare {...args} {...demo} />;
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const demo = useDemo();
    return <ImageCompare {...args} {...demo} orientation="vertical" />;
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const demo = useDemo();
    const [pos, setPos] = useState(30);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
        <ImageCompare {...args} {...demo} position={pos} onPositionChange={setPos} />
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={t("story.imagecompare_position_label")}
          // \`input[type=range]\` は既定で \`margin: 2px\` を持つので、幅を目一杯に
          // するとその 4px だけページがはみ出す（T218・実測 +4px）。
          // **margin を消すと 1280px の描画も変わる**（VRT が 2 枚落ちた）ので、
          // 消さずに**その 4px を幅から引く**。1280px では 480px のまま。
          style={{ width: "min(480px, 100vw - 2rem - 4px)" }}
        />
      </div>
    );
  },
}`,...x.parameters?.docs?.source}}}})))()}export{C as a,y as i,d as n,b as r,x as t};