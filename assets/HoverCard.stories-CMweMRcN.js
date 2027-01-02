"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as f,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Avatar-NYrouexf.js";import{n as u,t as d}from"./Persona-CAwsA04l.js";import{i,n as p,r as m,t as h}from"./HoverCard-Bprc9bFm.js";import{n as g,t as _}from"./avatar_2-C5aUjRkL.js";var v=r({Default:()=>x,Instant:()=>S,Open:()=>C,Placements:()=>w,__namedExportsOrder:()=>T,default:()=>b}),y,b,x,S,C,w,T;function E(){return(E=n((()=>{f(),o(),l(),c(),i(),u(),g(),y=e(),b={title:`Components/Overlays/HoverCard`,component:h},x={render:n=>{let{t:r}=a(s);return y.jsx(`div`,{style:{padding:`100px`,display:`flex`,justifyContent:`center`,alignItems:`center`,minHeight:`600px`},children:y.jsxs(h,{...n,children:[y.jsx(m,{asChild:!0,children:y.jsx(`a`,{href:`/`,style:{borderRadius:`50%`,display:`inline-block`,cursor:`pointer`},children:y.jsx(t,{src:_,alt:r(`story.hovercard_name`)})})}),y.jsx(p,{side:`bottom`,children:y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[y.jsx(d,{size:`lg`,name:r(`story.hovercard_name`),description:r(`story.hovercard_handle`),avatar:{src:_}}),y.jsx(`div`,{style:{fontSize:`14px`},children:r(`story.hovercard_bio`)}),y.jsxs(`div`,{style:{display:`flex`,gap:`16px`,fontSize:`12px`,color:`var(--wim-color-text-secondary)`},children:[y.jsxs(`div`,{children:[y.jsx(`span`,{style:{fontWeight:`bold`,color:`var(--wim-color-text-primary)`},children:`452`}),` `,r(`story.hovercard_following`)]}),y.jsxs(`div`,{children:[y.jsx(`span`,{style:{fontWeight:`bold`,color:`var(--wim-color-text-primary)`},children:`2.8k`}),` `,r(`story.hovercard_followers`)]})]})]})})]})})}},S={render:()=>{let{t:n}=a(s);return y.jsx(`div`,{style:{padding:`100px`,display:`flex`,justifyContent:`center`,minHeight:`200px`},children:y.jsxs(h,{openDelay:0,closeDelay:0,children:[y.jsx(m,{children:n(`story.hovercard_hover_me`)}),y.jsx(p,{children:n(`story.hovercard_instant_desc`)})]})})}},C={...x,args:{open:!0}},w={render:function(){let{t:n}=a(s);return y.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`48px`,padding:`24px`},children:[{side:`top`,align:`center`},{side:`left`,align:`center`},{side:`right`,align:`center`},{side:`bottom`,align:`left`},{side:`bottom`,align:`right`},{side:`bottom`,align:`center`,sideOffset:24}].map(({side:r,align:e,...l})=>y.jsx(`div`,{style:{display:`flex`,justifyContent:`center`,alignItems:`center`,minHeight:`220px`},children:y.jsxs(h,{open:!0,children:[y.jsx(m,{asChild:!0,children:y.jsx(`a`,{href:`/`,style:{borderRadius:`50%`,display:`inline-block`},children:y.jsx(t,{src:_,alt:n(`story.hovercard_name`)})})}),y.jsxs(p,{side:r,align:e,...l,children:[y.jsx(`div`,{style:{fontWeight:`bold`},children:n(`story.hovercard_name`)}),y.jsxs(`div`,{children:[r,` / `,e,`sideOffset`in l&&` / ${l.sideOffset}px`]})]})]})},r+e+(`sideOffset`in l?l.sideOffset:``)))})}},T=[`Default`,`Instant`,`Open`,`Placements`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          padding: "100px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "600px",
        }}
      >
        <HoverCard {...args}>
          <HoverCardTrigger asChild>
            <a
              href="/"
              style={{
                borderRadius: "50%",
                display: "inline-block",
                cursor: "pointer",
              }}
            >
              <Avatar
                src={avatar2}
                alt={t("story.hovercard_name")}
              />
            </a>
          </HoverCardTrigger>
          <HoverCardContent side="bottom">
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {/* 名前は Persona が 1 回だけ読ませる。以前は大きいアバターの alt にも名前を入れていて、
                  開いた面の中で名前が 2 回読まれていた（T414） */}
              <Persona
                size="lg"
                name={t("story.hovercard_name")}
                description={t("story.hovercard_handle")}
                avatar={{ src: avatar2 }}
              />
              <div style={{ fontSize: "14px" }}>
                {t("story.hovercard_bio")}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  fontSize: "12px",
                  color: "var(--wim-color-text-secondary)",
                }}
              >
                <div>
                  <span
                    style={{ fontWeight: "bold", color: "var(--wim-color-text-primary)" }}
                  >
                    452
                  </span>{" "}
                  {t("story.hovercard_following")}
                </div>
                <div>
                  <span
                    style={{ fontWeight: "bold", color: "var(--wim-color-text-primary)" }}
                  >
                    2.8k
                  </span>{" "}
                  {t("story.hovercard_followers")}
                </div>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          padding: "100px",
          display: "flex",
          justifyContent: "center",
          minHeight: "200px",
        }}
      >
        <HoverCard openDelay={0} closeDelay={0}>
          <HoverCardTrigger>{t("story.hovercard_hover_me")}</HoverCardTrigger>
          <HoverCardContent>{t("story.hovercard_instant_desc")}</HoverCardContent>
        </HoverCard>
      </div>
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    open: true,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const placements = [
      { side: "top", align: "center" },
      { side: "left", align: "center" },
      { side: "right", align: "center" },
      { side: "bottom", align: "left" },
      { side: "bottom", align: "right" },
      // \`sideOffset\` も、どのストーリーにも描かれていなかった（T350 で効くようにした値）
      { side: "bottom", align: "center", sideOffset: 24 },
    ] as const;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "48px", padding: "24px" }}>
        {placements.map(({ side, align, ...rest }) => (
          <div
            key={side + align + ("sideOffset" in rest ? rest.sideOffset : "")}
            style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "220px" }}
          >
            <HoverCard open>
              <HoverCardTrigger asChild>
                <a href="/" style={{ borderRadius: "50%", display: "inline-block" }}>
                  <Avatar src={avatar2} alt={t("story.hovercard_name")} />
                </a>
              </HoverCardTrigger>
              <HoverCardContent side={side} align={align} {...rest}>
                <div style={{ fontWeight: "bold" }}>{t("story.hovercard_name")}</div>
                <div>
                  {side} / {align}
                  {"sideOffset" in rest && \` / \${rest.sideOffset}px\`}
                </div>
              </HoverCardContent>
            </HoverCard>
          </div>
        ))}
      </div>
    );
  },
}`,...w.parameters?.docs?.source}}}})))()}export{v as n,E as r,x as t};