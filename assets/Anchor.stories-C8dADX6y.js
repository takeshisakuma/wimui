"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as r,Bn as i,Ir as a,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./observeMove-DMKhd9ZD.js";import{n as f,t as p}from"./scrollBehavior-BQatBUEB.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=t((()=>{m=`_root_q36km_3`,h=`_horizontal_q36km_9`,g=`_ink_q36km_14`,_=`_inkBall_q36km_21`,v=`_list_q36km_59`,y=`_item_q36km_78`,b=`_link_q36km_82`,x=`_active_q36km_90`,S={root:m,horizontal:h,ink:g,inkBall:_,list:v,item:y,link:b,active:x}})))()}var w,T,E,D,O;function k(){return(k=t((()=>{w=e(a(),1),T=e(l(),1),p(),C(),d(),E=r(),D=e=>{let t=e.replace(`#`,``),n=document.getElementById(t);if(n)return n;try{return document.getElementById(decodeURIComponent(t))}catch{return null}},O=({items:e=[],bounds:t=5,offset:n=0,direction:r=`vertical`,className:i,style:a,"aria-label":o,"aria-labelledby":s})=>{let[c,l]=w.useState(``),[d,p]=w.useState({}),m=w.useRef(null),h=(e,t)=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let r=D(t);r&&(e.preventDefault(),window.scrollTo({top:r.getBoundingClientRect().top+window.scrollY-n,behavior:f()}),l(t))};w.useLayoutEffect(()=>{let i=()=>{let i=(e,t)=>{let n=[];return e.forEach(e=>{n.push({href:e.href,parentHref:t}),e.children&&(n=n.concat(i(e.children,t||e.href)))}),n},a=i(e),o=``,s=window.scrollY||document.documentElement.scrollTop,u=document.documentElement.scrollHeight,d=document.documentElement.clientHeight;if(s>0&&Math.ceil(s+d)>=u&&a.length>0){let e=a[a.length-1];o=r===`horizontal`&&e.parentHref?e.parentHref:e.href}else for(let e of a){let i=D(e.href);if(i){if(i.getBoundingClientRect().top<=n+t)o=r===`horizontal`&&e.parentHref?e.parentHref:e.href;else break}}o&&o!==c&&l(o)};window.addEventListener(`scroll`,i),window.addEventListener(`resize`,i);let a=e=>e.flatMap(e=>[e.href,...e.children?a(e.children):[]]),o=a(e).map(D).filter(e=>e!==null).map(e=>u(e,i));return i(),()=>{window.removeEventListener(`scroll`,i),window.removeEventListener(`resize`,i),o.forEach(e=>e())}},[e,n,t,c,r]);let g=w.useCallback(()=>{if(!c||!m.current)return;let e=m.current.querySelector(`a[href="${c}"]`);if(e){let t=m.current.getBoundingClientRect();if(r===`vertical`){let n=e.getBoundingClientRect();p({top:n.top-t.top,height:n.height,opacity:1})}else{let n=m.current.querySelector(`.${S.list}`);if(n){let r=e.getBoundingClientRect(),i=n.getBoundingClientRect(),a=r.left-i.left+n.scrollLeft,o=a-i.width/2+r.width/2,s=n.scrollWidth-i.width,c=Math.max(0,Math.min(o,s)),l=a-c+(i.left-t.left);p({left:l,width:r.width,opacity:1}),n.scrollTo({left:c,behavior:f()})}else{let t=e.getBoundingClientRect();p({left:t.left-m.current.getBoundingClientRect().left,width:t.width,opacity:1})}}}else p({opacity:0})},[c,r]);w.useLayoutEffect(()=>{g()},[g]),w.useEffect(()=>{let e=m.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>g());return t.observe(e),e.querySelectorAll(`a`).forEach(e=>t.observe(e)),()=>t.disconnect()},[g,e]);let _=e=>E.jsx(`ul`,{className:(0,T.default)(S.list,S[r]),children:e.map(e=>E.jsxs(`li`,{className:(0,T.default)(S.item,c===e.href&&S.active),children:[E.jsx(`a`,{href:e.href,className:S.link,"aria-current":c===e.href?`location`:void 0,onClick:t=>h(t,e.href),title:typeof e.title==`string`?e.title:void 0,children:e.title}),e.children&&r===`vertical`&&_(e.children)]},e.key))});return E.jsxs(`div`,{className:(0,T.default)(`wim-anchor`,S.root,S[r],i),style:a,ref:m,role:o||s?`navigation`:void 0,"aria-label":s?void 0:o,"aria-labelledby":s,children:[E.jsx(`div`,{className:S.ink,children:E.jsx(`span`,{className:S.inkBall,style:d})}),_(e)]})}})))()}var A=n({Default:()=>P,__namedExportsOrder:()=>F,default:()=>N}),j,M,N,P,F;function I(){return(I=t((()=>{j=e(a(),1),s(),i(),k(),M=r(),N={title:`Components/Navigation Elements/Anchor`,component:O,parameters:{layout:`fullscreen`},tags:[]},P={render:e=>{let{t}=o(c),[n,r]=j.useState(!1),i=[{key:`part-1`,href:`#part-1`,title:t(`story.anchor_part1`)},{key:`part-2`,href:`#part-2`,title:t(`story.anchor_part2`),children:[{key:`part-2-1`,href:`#part-2-1`,title:t(`story.anchor_part2_1`)},{key:`part-2-2`,href:`#part-2-2`,title:t(`story.anchor_part2_2`)}]},{key:`part-3`,href:`#part-3`,title:t(`story.anchor_part3`)}];return j.useEffect(()=>{let e=()=>r(window.innerWidth<768);return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),M.jsxs(`div`,{style:{display:`flex`,flexDirection:n?`column`:`row-reverse`,padding:n?`0`:`20px`,gap:n?`0`:`40px`,minHeight:`150vh`},children:[M.jsx(`div`,{style:{position:`sticky`,top:0,zIndex:100,width:n?`100%`:`200px`,flexShrink:0,background:`var(--wim-color-surface)`,backdropFilter:`blur(var(--wim-blur-glass))`,alignSelf:`flex-start`,padding:n?`0`:`20px 0`,borderBottom:n?`1px solid var(--wim-color-border)`:`none`},children:M.jsx(O,{...e,items:i,direction:n?`horizontal`:`vertical`,offset:n?60:e.offset})}),M.jsxs(`div`,{style:{flex:1,minWidth:0,padding:n?`20px`:0},children:[M.jsxs(`section`,{id:`part-1`,style:{height:`600px`,background:`var(--wim-color-surface-variant)`,padding:`20px`,marginBottom:`20px`},children:[M.jsx(`h2`,{children:t(`story.anchor_part1`)}),M.jsx(`p`,{children:t(`story.anchor_scroll_msg`)})]}),M.jsxs(`section`,{id:`part-2`,style:{height:`1000px`,background:`var(--wim-color-surface-variant)`,padding:`20px`,marginBottom:`20px`},children:[M.jsx(`h2`,{children:t(`story.anchor_part2`)}),M.jsx(`div`,{id:`part-2-1`,style:{height:`400px`,border:`1px dashed var(--wim-color-border)`,margin:`20px 0`,padding:`10px`},children:M.jsx(`h3`,{children:t(`story.anchor_part2_1`)})}),M.jsx(`div`,{id:`part-2-2`,style:{height:`400px`,border:`1px dashed var(--wim-color-border)`,margin:`20px 0`,padding:`10px`},children:M.jsx(`h3`,{children:t(`story.anchor_part2_2`)})})]}),M.jsx(`section`,{id:`part-3`,style:{height:`600px`,background:`var(--wim-color-surface-variant)`,padding:`20px`},children:M.jsx(`h2`,{children:t(`story.anchor_part3`)})})]})]})},args:{offset:20}},F=[`Default`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [isMobile, setIsMobile] = React.useState(false);

    const items = [
      {
        key: "part-1",
        href: "#part-1",
        title: t("story.anchor_part1"),
      },
      {
        key: "part-2",
        href: "#part-2",
        title: t("story.anchor_part2"),
        children: [
          {
            key: "part-2-1",
            href: "#part-2-1",
            title: t("story.anchor_part2_1"),
          },
          {
            key: "part-2-2",
            href: "#part-2-2",
            title: t("story.anchor_part2_2"),
          },
        ],
      },
      {
        key: "part-3",
        href: "#part-3",
        title: t("story.anchor_part3"),
      },
    ];

    React.useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768);
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }, []);

    return (
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row-reverse",
          padding: isMobile ? "0" : "20px",
          gap: isMobile ? "0" : "40px",
          minHeight: "150vh",
        }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            width: isMobile ? "100%" : "200px",
            flexShrink: 0,
            background: "var(--wim-color-surface)",
            backdropFilter: "blur(var(--wim-blur-glass))",
            alignSelf: "flex-start",
            padding: isMobile ? "0" : "20px 0",
            borderBottom: isMobile ? "1px solid var(--wim-color-border)" : "none",
          }}
        >
          <Anchor
            {...args}
            items={items}
            direction={isMobile ? "horizontal" : "vertical"}
            offset={isMobile ? 60 : args.offset}
          />
        </div>
        <div style={{ flex: 1, minWidth: 0, padding: isMobile ? "20px" : 0 }}>
          <section
            id="part-1"
            style={{
              height: "600px",
              background: "var(--wim-color-surface-variant)",
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <h2>{t("story.anchor_part1")}</h2>
            <p>{t("story.anchor_scroll_msg")}</p>
          </section>
          <section
            id="part-2"
            style={{
              height: "1000px",
              background: "var(--wim-color-surface-variant)",
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <h2>{t("story.anchor_part2")}</h2>
            <div
              id="part-2-1"
              style={{
                height: "400px",
                border: "1px dashed var(--wim-color-border)",
                margin: "20px 0",
                padding: "10px",
              }}
            >
              <h3>{t("story.anchor_part2_1")}</h3>
            </div>
            <div
              id="part-2-2"
              style={{
                height: "400px",
                border: "1px dashed var(--wim-color-border)",
                margin: "20px 0",
                padding: "10px",
              }}
            >
              <h3>{t("story.anchor_part2_2")}</h3>
            </div>
          </section>
          <section
            id="part-3"
            style={{ height: "600px", background: "var(--wim-color-surface-variant)", padding: "20px" }}
          >
            <h2>{t("story.anchor_part3")}</h2>
          </section>
        </div>
      </div>
    );
  },
  args: {
    offset: 20,
  },
}`,...P.parameters?.docs?.source}}}})))()}export{P as n,I as r,A as t};