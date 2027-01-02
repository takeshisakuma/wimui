"use client";
import{a,n as K,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as _,Bn as i,H,Ir as o,Jt as s,Un as c,Vn as l,a as u,in as d,nn as f,ot as p,zn as m}from"./iframe-D8bTw1uu.js";import{t as h}from"./classnames-CNnCuON2.js";import{n,r,t as v}from"./dist-E6DxkhrO.js";import{n as ee,t as y}from"./useWimTranslation-KoqX3-0w.js";import{n as b,t as te}from"./OverlayBase-CYnZxWLV.js";import{n as ne,t as x}from"./Icon-DxgMlC1v.js";import{n as re,t as ie}from"./components-DCVIj8RN.js";import{n as ae,r as oe}from"./useAnnounce-DNYmxvVf.js";import{n as S,t as C}from"./Image-N_uG1-xP.js";import{r as w,t as se}from"./playOpen-B0Bs2tUK.js";var T,ce,E,le,ue,de,et,tt,nt,rt,it,at,ot,D,O,k,A,j,M,N,P,F;function st(){return(st=K((()=>{T=`_trigger_110bo_7`,ce=`_overlay_110bo_33`,E=`_contentRoot_110bo_38`,le=`_container_110bo_48`,ue=`_header_110bo_57`,de=`_counter_110bo_65`,et=`_controls_110bo_70`,tt=`_iconButton_110bo_74`,nt=`_viewport_110bo_98`,rt=`_mediaWrapper_110bo_107`,it=`_image_110bo_116`,at=`_navButton_110bo_125`,ot=`_prev_110bo_146`,D=`_next_110bo_149`,O=`_footer_110bo_156`,k=`_title_110bo_161`,A=`_caption_110bo_166`,j=`_gallery_110bo_171`,M=`_contentEnter_110bo_183`,N=`_contentEnterFrom_110bo_186`,P=`_contentEnterTo_110bo_190`,F={trigger:T,overlay:ce,contentRoot:E,container:le,header:ue,counter:de,controls:et,iconButton:tt,viewport:nt,mediaWrapper:rt,image:it,navButton:at,prev:ot,next:D,footer:O,title:k,caption:A,gallery:j,contentEnter:M,contentEnterFrom:N,contentEnterTo:P}})))()}var I,L,R,z,B,V,g,U,W,G;function ct(){return(ct=K((()=>{I=a(o(),1),L=a(h(),1),y(),re(),r(),b(),ne(),ae(),u(),st(),R=_(),z=I.createContext(void 0),B=()=>{let e=I.useContext(z);if(!e)throw Error(`Lightbox components must be used within Lightbox`);return e},V=({children:e,open:t,onOpenChange:a,defaultOpen:_=!1,defaultIndex:i=0})=>{let[H,o]=I.useState(_),[s,c]=I.useState(i),[l,u]=I.useState([]),[d,f]=I.useState(null);if(d!==null){let e=l.findIndex(e=>e.src===d);e!==-1&&(f(null),e!==s&&c(e))}let p=t!==void 0,m=p?t:H,h=I.useCallback(e=>{p||o(e),a?.(e)},[p,a]),n=I.useCallback(e=>{let t=-1;return u(a=>(t=a.length,[...a,e])),t},[]),r=I.useCallback(e=>{u(t=>t.some(t=>t.src===e.src)?t:[...t,e]),f(e.src),h(!0)},[h]),v=I.useCallback(e=>{},[]);return R.jsx(z.Provider,{value:{open:m,setOpen:h,currentIndex:s,setCurrentIndex:c,items:l,openItem:r,setItems:u,registerItem:n,unregisterItem:v},children:e})},g=({children:e,className:t,onClick:a,asChild:_=!1,index:i,src:H,alt:o,caption:s,...c})=>{let{setOpen:l,setCurrentIndex:u,items:d,openItem:f}=B(),{t:p}=ee(ie),m=e=>{a?.(e),H&&i===void 0?f({src:H,alt:o,caption:s}):(i!==void 0&&u(i),l(!0))},h=_?v:`button`,r=i===void 0?void 0:d[i]?.alt,y=c[`aria-label`]!==void 0||c[`aria-labelledby`]!==void 0,b=o??r,te=y?void 0:b?p(`lightbox.open_named`,{name:b}):p(`lightbox.open`);return R.jsx(h,{type:`button`,className:(0,L.default)(F.trigger,t),onClick:m,"aria-label":te,...c,children:R.jsx(n,{children:e})})},U=({className:e,showCloseButton:t=!0,showNavigation:a=!0,showCounter:_=!0,closeOnOverlayClick:i=!0,...o})=>{let{open:c,setOpen:l,currentIndex:u,setCurrentIndex:m,items:h}=B(),{t:n}=ee(ie),[r,v]=I.useState(1),{announce:y,clear:b,region:ne}=oe();I.useEffect(()=>{c||b()},[c,b]);let[re,ae]=I.useState(c);c!==re&&(ae(c),v(1));let S=I.useCallback(e=>{let t=h[e],a=t?.title||t?.alt,_=n(`lightbox.image_status`,{current:e+1,total:h.length});y(a?`${_}: ${a}`:_),m(e),v(1)},[h,m,n,y]),C=I.useCallback(()=>{S((u-1+h.length)%h.length)},[u,h.length,S]),w=I.useCallback(()=>{S((u+1)%h.length)},[u,h.length,S]),se=()=>{v(e=>e===1?2:1)};I.useEffect(()=>{if(!c||h.length<2)return;let e=e=>{e.key===`ArrowLeft`&&C(),e.key===`ArrowRight`&&w()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[c,h.length,C,w]);let T=h[u];return T?R.jsx(te,{...o,open:c,onOpenChange:l,closeOnOverlayClick:i,overlayClassName:F.overlay,className:(0,L.default)(`wim-lightbox`,F.contentRoot,e),"aria-label":o[`aria-labelledby`]?void 0:o[`aria-label`]??(T.title||T.alt||n(`lightbox.dialog`)),transitionProps:{preset:`fade`,enter:F.contentEnter,enterFrom:F.contentEnterFrom,enterTo:F.contentEnterTo},children:R.jsxs(`div`,{className:F.container,children:[ne,R.jsxs(`div`,{className:F.header,children:[_&&h.length>1&&R.jsx(`div`,{className:F.counter,children:n(`lightbox.counter`,{current:u+1,total:h.length})}),R.jsxs(`div`,{className:F.controls,children:[R.jsx(`button`,{type:`button`,className:F.iconButton,onClick:se,"aria-label":n(r>1?`lightbox.zoom_out`:`lightbox.zoom_in`),children:r>1?R.jsx(x,{component:p}):R.jsx(x,{component:H})}),t&&R.jsx(`button`,{type:`button`,className:F.iconButton,onClick:()=>l(!1),"aria-label":n(`lightbox.close`),children:R.jsx(x,{component:s})})]})]}),R.jsxs(`div`,{className:F.viewport,children:[a&&h.length>1&&R.jsx(`button`,{type:`button`,className:(0,L.default)(F.navButton,F.prev),onClick:C,"aria-label":n(`lightbox.previous`),children:R.jsx(x,{component:d})}),R.jsx(`div`,{className:F.mediaWrapper,style:{transform:`scale(${r})`},children:R.jsx(`img`,{src:T.src,alt:T.alt||``,className:F.image})}),a&&h.length>1&&R.jsx(`button`,{type:`button`,className:(0,L.default)(F.navButton,F.next),onClick:w,"aria-label":n(`lightbox.next`),children:R.jsx(x,{component:f})})]}),(T.title||T.caption)&&R.jsxs(`div`,{className:F.footer,children:[T.title&&R.jsx(`h3`,{className:F.title,children:T.title}),T.caption&&R.jsx(`p`,{className:F.caption,children:T.caption})]})]})}):null},W=({items:e,children:t})=>{let{setItems:a}=B();return I.useEffect(()=>{a(e)},[e,a]),R.jsx(`div`,{className:F.gallery,children:t})},G=V,G.Trigger=g,G.Content=U,G.Gallery=W,V.displayName=`Lightbox`,g.displayName=`Lightbox.Trigger`,U.displayName=`Lightbox.Content`,W.displayName=`Lightbox.Gallery`})))()}var t=e({Default:()=>X,Gallery:()=>Z,Open:()=>$,WithCaptions:()=>Q,__namedExportsOrder:()=>lt,default:()=>J}),q,J,Y,X,Z,Q,$,lt;function ut(){return(ut=K((()=>{o(),l(),i(),se(),ct(),S(),q=_(),J={title:`Components/Media/Lightbox`,component:G,parameters:{layout:`centered`}},Y=e=>[{src:`./demo/lightbox_1.png`,alt:e(`story.lightbox_alt_mountain`),title:e(`story.lightbox_title_mountain`),caption:e(`story.lightbox_caption_mountain`)},{src:`./demo/lightbox_2.png`,alt:e(`story.lightbox_alt_building`),title:e(`story.lightbox_title_architecture`),caption:e(`story.lightbox_caption_architecture`)},{src:`./demo/lightbox_3.png`,alt:e(`story.lightbox_alt_tropical`),title:e(`story.lightbox_title_flora`),caption:e(`story.lightbox_caption_flora`)}],X={render:function(){let{t:e}=c(m),t=Y(e);return q.jsxs(G,{children:[q.jsx(W,{items:[{src:t[0].src,alt:t[0].alt}],children:q.jsx(g,{src:t[0].src,children:q.jsx(C,{src:t[0].src,alt:t[0].alt,width:300,radius:`md`,shadow:!0})})}),q.jsx(U,{})]})}},Z={render:function(){let{t:e}=c(m),t=Y(e);return q.jsxs(G,{children:[q.jsx(W,{items:t,children:t.map((e,t)=>q.jsx(g,{index:t,children:q.jsx(C,{src:e.src,alt:e.alt,width:200,height:150,radius:`md`,shadow:!0,zoom:!0})},t))}),q.jsx(U,{})]})}},Q={render:function(){let{t:e}=c(m),t=Y(e);return q.jsxs(G,{children:[q.jsx(W,{items:[t[2]],children:q.jsx(g,{src:t[2].src,title:e(`story.lightbox_flower_title`),caption:e(`story.lightbox_flower_caption`),children:q.jsx(C,{src:t[2].src,alt:e(`story.lightbox_alt_flower`),width:400,radius:`lg`,shadow:!0})})}),q.jsx(U,{showCounter:!1})]})}},$={...Q,play:w(`click`,`button`,`.wim-lightbox`)},lt=[`Default`,`Gallery`,`WithCaptions`,`Open`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const images = demoImages(t);
    return (
    <Lightbox>
      <LightboxGallery items={[{ src: images[0].src, alt: images[0].alt }]}>
        <LightboxTrigger src={images[0].src}>
          <Image
            src={images[0].src}
            alt={images[0].alt}
            width={300}
            radius="md"
            shadow
          />
        </LightboxTrigger>
      </LightboxGallery>
      <LightboxContent />
    </Lightbox>
    );
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const images = demoImages(t);
    return (
    <Lightbox>
      <LightboxGallery items={images}>
        {images.map((item, index) => (
          <LightboxTrigger key={index} index={index}>
            <Image
              src={item.src}
              alt={item.alt}
              width={200}
              height={150}
              radius="md"
              shadow
              zoom
            />
          </LightboxTrigger>
        ))}
      </LightboxGallery>
      <LightboxContent />
    </Lightbox>
    );
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const images = demoImages(t);
    return (
    <Lightbox>
      <LightboxGallery items={[images[2]]}>
        <LightboxTrigger src={images[2].src} title={t("story.lightbox_flower_title")} caption={t("story.lightbox_flower_caption")}>
          <Image
            src={images[2].src}
            alt={t("story.lightbox_alt_flower")}
            width={400}
            radius="lg"
            shadow
          />
        </LightboxTrigger>
      </LightboxGallery>
      <LightboxContent showCounter={false} />
    </Lightbox>
  );
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  ...WithCaptions,
  play: openWith("click", "button", ".wim-lightbox"),
}`,...$.parameters?.docs?.source}}}})))()}export{ut as a,Q as i,Z as n,t as r,X as t};