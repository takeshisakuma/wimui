"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Jt as r,Ln as i,On as a,Pr as o,Rn as ee,Vn as s,a as te,cn as ne,zn as re}from"./iframe-BH5xGdKt.js";import{n as ie,r as c,t as l}from"./BentoGrid-Tu-WlGBb.js";import{n as ae,t as u}from"./Box-CUnYNGuS.js";import{n as oe,t as d}from"./Container-DkAVWIcW.js";import{n as f,t as p}from"./Grid-C9Yr0mxU.js";import{n as m,t as h}from"./Group-CgDJ0DP5.js";import{n as g,t as _}from"./Stack-D_NgbIL9.js";import{n as v,t as y}from"./Icon-wGs-ZwRN.js";import{n as se,t as ce}from"./VisuallyHidden-y1UvXbMa.js";import{n as le,t as b}from"./Button-BuF4krjw.js";import{n as ue,t as x}from"./Card-DiDZWqdH.js";import{n as de,t as S}from"./Title-BjfI3FKL.js";import{n as et,t as C}from"./Badge-wCDquCv_.js";import{n as w,t as T}from"./Text-B5iCcMP8.js";import{n as E,t as D}from"./Progress-DOwC3LTq.js";import{n as O,t as k}from"./Avatar-D9hJXwVo.js";import{n as A,t as j}from"./AvatarGroup-BtHFRrGY.js";import{n as M,r as N,t as P}from"./List-XfUo2BPC.js";import{n as F,t as I}from"./Stats-WoBOukcU.js";import{n as L,t as R}from"./Persona-CrHs1wm7.js";import{n as tt,t as z}from"./Code-CJ8muqa7.js";import{n as B,t as V}from"./Sparkline-CPnwQyqx.js";var nt=n({CTASection:()=>Y,ComparisonTable:()=>X,FeatureComparison:()=>Z,FeatureSection:()=>J,HeroSection:()=>G,PricingTable:()=>K,Testimonial:()=>q,__namedExportsOrder:()=>Q,default:()=>W}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{H=e(o(),1),re(),ee(),O(),A(),et(),c(),ae(),le(),ue(),tt(),oe(),f(),m(),v(),N(),L(),E(),g(),F(),w(),de(),se(),B(),te(),U=a(),W={title:`Patterns/Marketing`,parameters:{layout:`fullscreen`}},G={render:function(){let{t:e}=s(i);return U.jsx(`div`,{style:{minHeight:`600px`,display:`flex`,alignItems:`center`,background:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`},children:U.jsx(d,{children:U.jsxs(p,{cols:{base:1,md:`3fr 2fr`},gap:{base:32,lg:64},align:`center`,children:[U.jsxs(_,{gap:`2xl`,children:[U.jsx(T,{content:e(`hero.eyebrow`),size:`sm`,color:`text-secondary`}),U.jsxs(_,{gap:`xl`,children:[U.jsx(S,{tag:`h1`,size:`3xl`,style:{maxWidth:`22ch`},children:e(`hero.title`)}),U.jsx(T,{content:e(`hero.desc`),size:`lg`,color:`text-secondary`,style:{maxWidth:`52ch`}})]}),U.jsxs(_,{direction:`row`,align:`center`,gap:`lg`,wrap:`wrap`,children:[U.jsx(b,{variant:`solid`,size:`md`,children:e(`hero.btn_components`)}),U.jsx(b,{variant:`ghost`,size:`md`,children:e(`hero.btn_tokens`)})]}),U.jsxs(_,{direction:`row`,align:`center`,gap:`md`,wrap:`wrap`,children:[U.jsx(z,{code:`npm install wimui`}),U.jsx(T,{content:e(`hero.meta`),size:`sm`,color:`text-tertiary`})]})]}),U.jsx(I,{children:U.jsxs(_,{gap:`lg`,children:[U.jsxs(_,{direction:`row`,justify:`space-between`,align:`center`,children:[U.jsx(I.Label,{children:e(`hero.card_label`)}),U.jsx(C,{intent:`success`,variant:`subtle`,content:e(`story.trend_vs_last_month`,{value:`+8.3%`})})]}),U.jsx(I.Value,{children:`24,807`}),U.jsx(V,{data:[14,16,15,19,18,17,21,24,22,26,25,29],type:`area`,color:`var(--wim-color-success)`,width:`100%`,height:48,showLastDot:!0}),U.jsx(I.Description,{children:e(`hero.card_caption`)})]})})]})})})}},K={render:function(){let{t:e}=s(i);return U.jsxs(d,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`,background:`var(--wim-color-surface-app)`},children:[U.jsx(`style`,{children:`
          .pricing-list {
            align-self: stretch;
            /* padding-left は置かない。3.5rem と書いてあったが List の
               ul.root { padding-left: 2rem } に詳細度で負けて**一度も効いていなかった**
               （List が @layer component の外にあったため）。T243 で List を層へ入れると
               初めて効くようになるが、実際に当てると「Dedicated account manager」が
               2 行に折り返してチェック記号とずれる。出荷され続けてきた 2rem を採る。 */
          }
          @media (max-width: 767px) {
            .pricing-list {
              width: fit-content !important;
              margin: 0 auto !important;
              padding-left: 2rem !important;
            }
          }
        `}),U.jsxs(_,{gap:`md`,style:{marginBottom:`var(--wim-spacing-4xl)`},children:[U.jsx(S,{tag:`h2`,size:`xl`,children:e(`pricing.title`)}),U.jsx(T,{content:e(`pricing.subtitle`),color:`text-secondary`})]}),U.jsxs(p,{cols:{base:1,md:3},gap:{base:32,lg:48,xl:64},style:{maxWidth:`1100px`,margin:`0 auto`,gridTemplateRows:`auto auto auto auto auto`},children:[U.jsxs(x,{variant:`outline`,padding:`xl`,style:{display:`grid`,gridRow:`span 5`,gridTemplateRows:`subgrid`,gap:`var(--wim-spacing-md)`},children:[U.jsx(`div`,{style:{display:`flex`,justifyContent:`center`},children:U.jsx(S,{tag:`h3`,size:`md`,align:`center`,style:{margin:0},children:e(`pricing.starter_title`)})}),U.jsxs(`div`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`center`,whiteSpace:`nowrap`},children:[U.jsx(S,{tag:`h4`,size:`4xl`,style:{margin:0,width:`auto`,fontSize:`var(--wim-font-size-5xl)`,letterSpacing:`-0.02em`},children:`$0`}),U.jsx(T,{content:e(`pricing.period`),color:`text-primary`,size:`lg`,style:{marginLeft:`-2px`,fontWeight:600}})]}),U.jsx(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`},children:U.jsx(T,{content:e(`pricing.starter_desc`),size:`sm`,color:`text-secondary`,style:{textAlign:`center`,margin:0}})}),U.jsxs(P,{className:`pricing-list`,spacing:`normal`,children:[U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.starter_feat_1`)}),U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.starter_feat_2`)}),U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.starter_feat_3`)}),U.jsx(M,{iconName:`CheckIcon`,className:`wim-color-gray`,style:{opacity:.7},children:e(`pricing.starter_feat_4`)})]}),U.jsx(b,{variant:`outline`,style:{width:`100%`,alignSelf:`end`},children:e(`pricing.starter_btn`)})]}),U.jsxs(x,{variant:`outline`,padding:`xl`,style:{display:`grid`,gridRow:`span 5`,gridTemplateRows:`subgrid`,gap:`var(--wim-spacing-md)`,position:`relative`,borderColor:`var(--wim-color-primary)`},children:[U.jsx(`div`,{style:{display:`flex`,justifyContent:`center`},children:U.jsx(S,{tag:`h3`,size:`md`,align:`center`,style:{margin:0},children:e(`pricing.pro_title`)})}),U.jsxs(`div`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`center`,whiteSpace:`nowrap`},children:[U.jsx(S,{tag:`h4`,size:`4xl`,style:{margin:0,width:`auto`,fontSize:`var(--wim-font-size-5xl)`,letterSpacing:`-0.02em`},children:`$29`}),U.jsx(T,{content:e(`pricing.period`),color:`text-primary`,size:`lg`,style:{marginLeft:`-2px`,fontWeight:600}})]}),U.jsx(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`},children:U.jsx(T,{content:e(`pricing.pro_desc`),size:`sm`,color:`text-secondary`,style:{textAlign:`center`,margin:0}})}),U.jsxs(P,{className:`pricing-list`,spacing:`normal`,children:[U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_1`)}),U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_2`)}),U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_3`)}),U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_4`)})]}),U.jsx(b,{variant:`solid`,style:{width:`100%`,alignSelf:`end`},children:e(`pricing.pro_btn`)})]}),U.jsxs(x,{variant:`outline`,padding:`xl`,style:{display:`grid`,gridRow:`span 5`,gridTemplateRows:`subgrid`,gap:`var(--wim-spacing-md)`},children:[U.jsx(`div`,{style:{display:`flex`,justifyContent:`center`},children:U.jsx(S,{tag:`h3`,size:`md`,align:`center`,style:{margin:0},children:e(`pricing.ent_title`)})}),U.jsxs(`div`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`center`,whiteSpace:`nowrap`},children:[U.jsx(S,{tag:`h4`,size:`4xl`,style:{margin:0,width:`auto`,fontSize:`var(--wim-font-size-5xl)`,letterSpacing:`-0.02em`},children:`$99`}),U.jsx(T,{content:e(`pricing.period`),color:`text-primary`,size:`lg`,style:{marginLeft:`-2px`,fontWeight:600}})]}),U.jsx(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`},children:U.jsx(T,{content:e(`pricing.ent_desc`),size:`sm`,color:`text-secondary`,style:{textAlign:`center`,margin:0}})}),U.jsxs(P,{className:`pricing-list`,spacing:`normal`,children:[U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.ent_feat_1`)}),U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.ent_feat_2`)}),U.jsx(M,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.ent_feat_3`)})]}),U.jsx(b,{variant:`outline`,style:{width:`100%`,alignSelf:`end`},children:e(`pricing.ent_btn`)})]})]})]})}},q={render:function(){let{t:e}=s(i),t=[{name:e(`testimonial.p1_name`),role:e(`testimonial.p1_role`),text:e(`testimonial.p1_text`)},{name:e(`testimonial.p2_name`),role:e(`testimonial.p2_role`),text:e(`testimonial.p2_text`)},{name:e(`testimonial.p3_name`),role:e(`testimonial.p3_role`),text:e(`testimonial.p3_text`)}];return U.jsxs(d,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`,background:`var(--wim-color-surface-app)`},children:[U.jsxs(_,{gap:`md`,style:{maxWidth:`1100px`,margin:`0 auto var(--wim-spacing-4xl)`},children:[U.jsx(S,{tag:`h2`,size:`xl`,children:e(`testimonial.title`)}),U.jsx(T,{content:e(`testimonial.subtitle`),color:`text-secondary`})]}),U.jsx(p,{cols:{base:1,md:3},gap:32,style:{maxWidth:`1100px`,margin:`0 auto`},children:t.map((e,t)=>U.jsx(x,{variant:`outline`,padding:`xl`,children:U.jsxs(_,{gap:`xl`,children:[U.jsx(T,{content:`"${e.text}"`,size:`md`,style:{lineHeight:1.6}}),U.jsx(R,{name:e.name,description:e.role,avatar:{initials:e.name.split(` `).map(e=>e[0]).join(``)}})]})},t))})]})}},J={render:function(){let{t:e}=s(i),t={display:`flex`,alignItems:`center`,justifyContent:`center`,width:`100%`,height:`100%`,minHeight:`6rem`,padding:`var(--wim-spacing-xl)`},n={display:`inline-flex`,paddingInline:`var(--wim-spacing-md)`,paddingTop:`var(--wim-spacing-2xs)`},r=[{title:e(`feature.item_1_title`),desc:e(`feature.item_1_desc`),icon:U.jsx(`span`,{style:n,children:U.jsx(y,{name:`ChartIcon`})}),span:2,header:U.jsx(`div`,{style:t,children:U.jsx(V,{data:[9,12,11,15,13,17,16,21,19,23,26,24],type:`area`,color:`var(--wim-color-primary)`,width:`100%`,height:72,showLastDot:!0})})},{title:e(`feature.item_2_title`),desc:e(`feature.item_2_desc`),icon:U.jsx(`span`,{style:n,children:U.jsx(y,{name:`LoadingIcon`})}),span:1,header:U.jsx(`div`,{style:t,children:U.jsx(D,{value:72,label:e(`feature.item_2_demo_label`)})})},{title:e(`feature.item_3_title`),desc:e(`feature.item_3_desc`),icon:U.jsx(`span`,{style:n,children:U.jsx(y,{name:`CheckIcon`})}),span:1,header:U.jsx(`div`,{style:t,children:U.jsxs(h,{gap:`sm`,wrap:`wrap`,justify:`center`,children:[U.jsx(C,{intent:`success`,variant:`subtle`,content:e(`feature.item_3_badge_1`)}),U.jsx(C,{intent:`info`,variant:`subtle`,content:e(`feature.item_3_badge_2`)}),U.jsx(C,{intent:`primary`,variant:`subtle`,content:e(`feature.item_3_badge_3`)})]})})},{title:e(`feature.item_4_title`),desc:e(`feature.item_4_desc`),icon:U.jsx(`span`,{style:n,children:U.jsx(y,{name:`UserIcon`})}),span:2,header:U.jsx(`div`,{style:t,children:U.jsx(j,{size:`md`,max:4,children:[1,2,3,4,5].map(e=>U.jsx(k,{},e))})})}];return U.jsxs(d,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`,background:`var(--wim-color-surface-app)`},children:[U.jsxs(_,{gap:`md`,style:{marginBottom:`var(--wim-spacing-3xl)`},children:[U.jsx(T,{content:e(`feature.badge`),size:`sm`,color:`text-secondary`}),U.jsx(S,{tag:`h2`,size:`xl`,children:e(`feature.title`)}),U.jsx(T,{content:e(`feature.subtitle`),color:`text-secondary`})]}),U.jsx(l,{rowHeight:`13rem`,children:r.map((e,t)=>U.jsx(ie,{title:e.title,description:e.desc,header:e.header,span:e.span,icon:e.icon},t))})]})}},Y={render:function(){let{t:e}=s(i),t=[{value:`205`,label:e(`cta.stat_1_label`)},{value:`3`,label:e(`cta.stat_2_label`)},{value:`AA`,label:e(`cta.stat_3_label`)}];return U.jsx(`div`,{style:{background:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`},children:U.jsx(d,{children:U.jsx(x,{padding:`xl`,style:{maxWidth:`1100px`,margin:`0 auto`},children:U.jsxs(p,{cols:{base:1,md:`3fr 2fr`},gap:{base:32,lg:64},align:`center`,children:[U.jsxs(_,{gap:`2xl`,children:[U.jsxs(_,{gap:`md`,children:[U.jsx(S,{tag:`h2`,size:`xl`,children:e(`cta.title`)}),U.jsx(T,{content:e(`cta.desc`),color:`text-secondary`})]}),U.jsxs(_,{direction:`row`,align:`center`,gap:`lg`,wrap:`wrap`,children:[U.jsx(b,{variant:`solid`,size:`md`,children:e(`cta.btn_primary`)}),U.jsx(b,{variant:`ghost`,size:`md`,children:e(`cta.btn_secondary`)})]})]}),U.jsx(p,{cols:3,gap:{base:16,lg:32},children:t.map((e,t)=>U.jsxs(_,{gap:`xs`,children:[U.jsx(T,{content:e.value,size:`xl`,weight:`bold`}),U.jsx(T,{content:e.label,size:`sm`,color:`text-secondary`})]},t))})]})})})})}},X={render:function(){let{t:e}=s(i),t=[{label:e(`compare.feat_1`),free:!0,pro:!0,ent:!0},{label:e(`compare.feat_2`),free:!1,pro:!0,ent:!0},{label:e(`compare.feat_3`),free:!1,pro:!0,ent:!0},{label:e(`compare.feat_4`),free:!1,pro:!1,ent:!0},{label:e(`compare.feat_5`),free:!1,pro:!1,ent:!0},{label:e(`compare.feat_6`),free:!1,pro:!0,ent:!0}],n=()=>U.jsx(y,{name:`CheckIcon`,size:`sm`,color:`success`,"aria-label":e(`docs_stories_recipes:feature_comparison.included`)}),r=()=>U.jsxs(`span`,{style:{color:`var(--wim-color-text-disabled)`,fontWeight:300},children:[U.jsx(`span`,{"aria-hidden":`true`,children:`—`}),U.jsx(ce,{children:e(`docs_stories_recipes:feature_comparison.not_included`)})]}),a=e=>e?U.jsx(n,{}):U.jsx(r,{});return U.jsxs(d,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`,background:`var(--wim-color-surface-app)`},children:[U.jsx(`style`,{children:`
          .compare-wrap { max-width: 800px; margin-inline: auto; }
          .compare-cards { display: none; flex-direction: column; gap: var(--wim-spacing-sm); }
          .compare-pro-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            /* intent-surface-ok: same Pro emphasis band as the matrix column. */
            background: var(--wim-color-primary-muted);
            margin-inline: calc(var(--wim-spacing-md) * -1);
            padding-inline: var(--wim-spacing-md);
            padding-block: var(--wim-spacing-2xs);
            border-radius: var(--wim-radius-component);
          }
          @media (max-width: 767px) {
            .compare-matrix { display: none; }
            .compare-cards { display: flex; }
          }
        `}),U.jsxs(_,{className:`compare-wrap`,gap:`md`,style:{marginBottom:`var(--wim-spacing-3xl)`},children:[U.jsx(S,{tag:`h2`,size:`xl`,children:e(`compare.title`)}),U.jsx(T,{content:e(`compare.subtitle`),color:`secondary`})]}),U.jsx(`div`,{className:`compare-wrap compare-cards`,children:t.map((t,n)=>U.jsx(x,{padding:`md`,variant:`outline`,children:U.jsxs(_,{gap:`sm`,children:[U.jsx(T,{size:`sm`,weight:`bold`,children:t.label}),U.jsxs(h,{justify:`between`,align:`center`,children:[U.jsx(T,{size:`sm`,color:`secondary`,children:e(`compare.col_free`)}),a(t.free)]}),U.jsxs(`div`,{className:`compare-pro-row`,children:[U.jsx(T,{size:`sm`,weight:`bold`,color:`text-accent`,children:e(`compare.col_pro`)}),a(t.pro)]}),U.jsxs(h,{justify:`between`,align:`center`,children:[U.jsx(T,{size:`sm`,color:`secondary`,children:e(`compare.col_enterprise`)}),a(t.ent)]})]})},n))}),U.jsx(`div`,{className:`compare-wrap compare-matrix`,style:{overflow:`hidden`,borderRadius:`var(--wim-radius-container)`,border:`var(--wim-border-width-thin) solid var(--wim-color-border)`,boxShadow:`var(--wim-shadow-sm)`},children:U.jsxs(`table`,{style:{width:`100%`,borderCollapse:`separate`,borderSpacing:0,background:`var(--wim-color-surface)`},children:[U.jsx(`thead`,{children:U.jsxs(`tr`,{style:{borderBottom:`var(--wim-border-width-thin) solid var(--wim-color-border)`},children:[U.jsx(`th`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,textAlign:`left`,fontWeight:600,background:`var(--wim-color-surface-subtle)`,fontSize:`var(--wim-font-size-sm)`},children:e(`compare.col_feature`)}),U.jsx(`th`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,textAlign:`center`,fontWeight:600,background:`var(--wim-color-surface-subtle)`,fontSize:`var(--wim-font-size-sm)`},children:e(`compare.col_free`)}),U.jsx(`th`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,textAlign:`center`,fontWeight:700,background:`var(--wim-color-primary-muted)`,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-accent)`},children:e(`compare.col_pro`)}),U.jsx(`th`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,textAlign:`center`,fontWeight:600,background:`var(--wim-color-surface-subtle)`,fontSize:`var(--wim-font-size-sm)`},children:e(`compare.col_enterprise`)})]})}),U.jsx(`tbody`,{children:t.map((e,n)=>U.jsxs(`tr`,{style:{borderBottom:n<t.length-1?`1px solid var(--wim-color-border)`:`none`},children:[U.jsx(`td`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,fontSize:`var(--wim-font-size-sm)`},children:e.label}),U.jsx(`td`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,textAlign:`center`},children:a(e.free)}),U.jsx(`td`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,textAlign:`center`,background:`var(--wim-color-primary-muted)`},children:a(e.pro)}),U.jsx(`td`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,textAlign:`center`},children:a(e.ent)})]},n))})]})})]})}},Z={render:function(){let{t:e}=s([...i,`docs_stories_recipes`]),t=[{category:e(`docs_stories_recipes:feature_comparison.cat_core`),items:[{name:e(`docs_stories_recipes:feature_comparison.feat_components`),starter:!0,pro:!0,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_updates`),starter:!0,pro:!0,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_support`),starter:`Community`,pro:`Email`,enterprise:`24/7 Phone`}]},{category:e(`docs_stories_recipes:feature_comparison.cat_advanced`),items:[{name:e(`docs_stories_recipes:feature_comparison.feat_patterns`),starter:!1,pro:!0,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_custom`),starter:!1,pro:!0,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_analytics`),starter:!1,pro:!1,enterprise:!0}]},{category:e(`docs_stories_recipes:feature_comparison.cat_security`),items:[{name:e(`docs_stories_recipes:feature_comparison.feat_sso`),starter:!1,pro:!1,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_audit`),starter:!1,pro:!1,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_sla`),starter:!1,pro:`99%`,enterprise:`99.9%`}]}],n=()=>U.jsx(y,{component:ne,color:`success`,size:`sm`,"aria-label":e(`docs_stories_recipes:feature_comparison.included`)}),a=()=>U.jsx(y,{component:r,color:`disabled`,size:`sm`,"aria-label":e(`docs_stories_recipes:feature_comparison.not_included`)}),o=e=>typeof e==`boolean`?e?U.jsx(n,{}):U.jsx(a,{}):U.jsx(T,{size:`sm`,weight:`bold`,children:e});return U.jsxs(u,{py:`3xl`,px:`xl`,style:{background:`var(--wim-color-surface-app)`},children:[U.jsx(`style`,{children:`
          /* T216: 4 列の表は 768px を下回ると列が潰れる（実測 390px で機能名の
             列が 55.77px・1 行 116.53px。入れ子が深い Audit の一覧では
             列 26.08px・行 375.31px）。角丸のために表を overflow: hidden の箱へ
             直接入れているので横スクロールにも逃げられない。
             同じファイルの ComparisonTable と同じ「狭幅はカード」へ切り替える
             （DESIGN.md「テーブルは内部スクロールで済ませず狭幅モードを明示する」）。 */
          .fc-cards { display: none; flex-direction: column; gap: var(--wim-spacing-2xl); }
          .fc-card-group { display: flex; flex-direction: column; gap: var(--wim-spacing-sm); }
          .fc-card-row { display: flex; justify-content: space-between; align-items: center; }
          @media (max-width: 767px) {
            .fc-matrix { display: none; }
            .fc-cards { display: flex; }
          }
        `}),U.jsxs(d,{style:{maxWidth:`1000px`},children:[U.jsxs(_,{gap:`md`,style:{marginBottom:`var(--wim-spacing-3xl)`},children:[U.jsx(S,{tag:`h2`,size:`xl`,children:e(`docs_stories_recipes:feature_comparison.title`)}),U.jsx(T,{color:`secondary`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.subtitle`)})]}),U.jsxs(`div`,{className:`fc-cards`,children:[t.map((t,n)=>U.jsxs(`div`,{className:`fc-card-group`,children:[U.jsx(T,{size:`xs`,weight:`bold`,color:`primary`,children:t.category}),t.items.map((t,n)=>U.jsx(x,{padding:`md`,variant:`outline`,children:U.jsxs(_,{gap:`sm`,children:[U.jsx(T,{size:`sm`,weight:`bold`,children:t.name}),U.jsxs(`div`,{className:`fc-card-row`,children:[U.jsx(T,{size:`sm`,color:`secondary`,children:e(`docs_stories_recipes:feature_comparison.col_starter`)}),o(t.starter)]}),U.jsxs(`div`,{className:`fc-card-row`,children:[U.jsx(T,{size:`sm`,color:`secondary`,children:e(`docs_stories_recipes:feature_comparison.col_pro`)}),o(t.pro)]}),U.jsxs(`div`,{className:`fc-card-row`,children:[U.jsx(T,{size:`sm`,color:`secondary`,children:e(`docs_stories_recipes:feature_comparison.col_enterprise`)}),o(t.enterprise)]})]})},n))]},n)),U.jsx(x,{padding:`md`,variant:`outline`,children:U.jsxs(_,{gap:`sm`,children:[U.jsxs(`div`,{className:`fc-card-row`,children:[U.jsx(T,{size:`sm`,weight:`bold`,children:e(`docs_stories_recipes:feature_comparison.col_starter`)}),U.jsx(b,{variant:`outline`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.btn_started`)})]}),U.jsxs(`div`,{className:`fc-card-row`,children:[U.jsx(T,{size:`sm`,weight:`bold`,children:e(`docs_stories_recipes:feature_comparison.col_pro`)}),U.jsx(b,{variant:`solid`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.btn_started`)})]}),U.jsxs(`div`,{className:`fc-card-row`,children:[U.jsx(T,{size:`sm`,weight:`bold`,children:e(`docs_stories_recipes:feature_comparison.col_enterprise`)}),U.jsx(b,{variant:`outline`,size:`sm`,children:e(`docs_stories_recipes:pricing.contact`)})]})]})})]}),U.jsx(u,{className:`fc-matrix`,radius:`container`,shadow:`sm`,style:{overflow:`hidden`,border:`var(--wim-border-width-thin) solid var(--wim-color-border)`},children:U.jsxs(`table`,{className:`wim-feature-comparison-table`,style:{width:`100%`,borderCollapse:`separate`,borderSpacing:0,background:`var(--wim-color-surface)`},children:[U.jsx(`thead`,{children:U.jsxs(`tr`,{style:{background:`var(--wim-color-surface-subtle)`},children:[U.jsx(`th`,{style:{textAlign:`left`,padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:U.jsx(T,{weight:`bold`,color:`text-secondary`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.col_feature`)})}),U.jsx(`th`,{style:{textAlign:`center`,padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:U.jsx(T,{weight:`bold`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.col_starter`)})}),U.jsx(`th`,{style:{textAlign:`center`,padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:U.jsx(T,{weight:`bold`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.col_pro`)})}),U.jsx(`th`,{style:{textAlign:`center`,padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:U.jsx(T,{weight:`bold`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.col_enterprise`)})})]})}),U.jsx(`tbody`,{children:t.map((e,t)=>U.jsxs(H.Fragment,{children:[U.jsx(`tr`,{children:U.jsx(`td`,{colSpan:4,style:{padding:`var(--wim-feature-comparison-cat-padding, var(--wim-spacing-sm)) var(--wim-spacing-xl)`,background:`var(--wim-color-surface-variant)`,borderBottom:`1px solid var(--wim-color-border)`},children:U.jsx(T,{size:`xs`,weight:`bold`,color:`primary`,children:e.category})})}),e.items.map((e,t)=>U.jsxs(`tr`,{children:[U.jsx(`td`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:U.jsx(T,{size:`sm`,children:e.name})}),U.jsx(`td`,{style:{textAlign:`center`,padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:o(e.starter)}),U.jsx(`td`,{style:{textAlign:`center`,padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:o(e.pro)}),U.jsx(`td`,{style:{textAlign:`center`,padding:`var(--wim-spacing-md) var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border)`},children:o(e.enterprise)})]},t))]},t))}),U.jsx(`tfoot`,{children:U.jsxs(`tr`,{children:[U.jsx(`td`,{style:{padding:`var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))`}}),U.jsx(`td`,{style:{textAlign:`center`,padding:`var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))`},children:U.jsx(b,{variant:`outline`,size:`sm`,style:{width:`100%`},children:e(`docs_stories_recipes:feature_comparison.btn_started`)})}),U.jsx(`td`,{style:{textAlign:`center`,padding:`var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))`},children:U.jsx(b,{variant:`solid`,size:`sm`,style:{width:`100%`},children:e(`docs_stories_recipes:feature_comparison.btn_started`)})}),U.jsx(`td`,{style:{textAlign:`center`,padding:`var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))`},children:U.jsx(b,{variant:`outline`,size:`sm`,style:{width:`100%`},children:e(`docs_stories_recipes:pricing.contact`)})})]})})]})})]})]})}},Q=[`HeroSection`,`PricingTable`,`Testimonial`,`FeatureSection`,`CTASection`,`ComparisonTable`,`FeatureComparison`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          minHeight: "600px",
          display: "flex",
          alignItems: "center",
          background: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)",
        }}
      >
        <Container>
          <Grid cols={{ base: 1, md: "3fr 2fr" }} gap={{ base: 32, lg: 64 }} align="center">
            <Stack gap="2xl">
              <Text content={t("hero.eyebrow")} size="sm" color="text-secondary" />
              <Stack gap="xl">
                <Title tag="h1" size="3xl" style={{ maxWidth: "22ch" }}>
                  {t("hero.title")}
                </Title>
                <Text
                  content={t("hero.desc")}
                  size="lg"
                  color="text-secondary"
                  style={{ maxWidth: "52ch" }}
                />
              </Stack>

              <Stack direction="row" align="center" gap="lg" wrap="wrap">
                <Button variant="solid" size="md">
                  {t("hero.btn_components")}
                </Button>
                <Button variant="ghost" size="md">
                  {t("hero.btn_tokens")}
                </Button>
              </Stack>

              <Stack direction="row" align="center" gap="md" wrap="wrap">
                <Code code="npm install wimui" />
                <Text content={t("hero.meta")} size="sm" color="text-tertiary" />
              </Stack>
            </Stack>

            <Stats>
              <Stack gap="lg">
                <Stack direction="row" justify="space-between" align="center">
                  <Stats.Label>{t("hero.card_label")}</Stats.Label>
                  <Badge intent="success" variant="subtle" content={t("story.trend_vs_last_month", { value: "+8.3%" })} />
                </Stack>
                <Stats.Value>24,807</Stats.Value>
                <Sparkline
                  data={[14, 16, 15, 19, 18, 17, 21, 24, 22, 26, 25, 29]}
                  type="area"
                  color="var(--wim-color-success)"
                  width="100%"
                  height={48}
                  showLastDot
                />
                <Stats.Description>{t("hero.card_caption")}</Stats.Description>
              </Stack>
            </Stats>
          </Grid>
        </Container>
      </div>
    );
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <style>{\`
          .pricing-list {
            align-self: stretch;
            /* padding-left は置かない。3.5rem と書いてあったが List の
               ul.root { padding-left: 2rem } に詳細度で負けて**一度も効いていなかった**
               （List が @layer component の外にあったため）。T243 で List を層へ入れると
               初めて効くようになるが、実際に当てると「Dedicated account manager」が
               2 行に折り返してチェック記号とずれる。出荷され続けてきた 2rem を採る。 */
          }
          @media (max-width: 767px) {
            .pricing-list {
              width: fit-content !important;
              margin: 0 auto !important;
              padding-left: 2rem !important;
            }
          }
        \`}</style>
        <Stack gap="md" style={{ marginBottom: "var(--wim-spacing-4xl)" }}>
          <Title tag="h2" size="xl">
            {t("pricing.title")}
          </Title>
          <Text content={t("pricing.subtitle")} color="text-secondary" />
        </Stack>

        <Grid
          cols={{ base: 1, md: 3 }}
          gap={{ base: 32, lg: 48, xl: 64 }}
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            gridTemplateRows: "auto auto auto auto auto",
          }}
        >
          <Card
            variant="outline"
            padding="xl"
            style={{
              display: "grid",
              gridRow: "span 5",
              gridTemplateRows: "subgrid",
              gap: "var(--wim-spacing-md)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Title tag="h3" size="md" align="center" style={{ margin: 0 }}>
                {t("pricing.starter_title")}
              </Title>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
              }}
            >
              <Title
                tag="h4"
                size="4xl"
                style={{
                  margin: 0,
                  width: "auto",
                  fontSize: "var(--wim-font-size-5xl)",
                  letterSpacing: "-0.02em",
                }}
              >
                $0
              </Title>
              <Text
                content={t("pricing.period")}
                color="text-primary"
                size="lg"
                style={{ marginLeft: "-2px", fontWeight: 600 }}
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                content={t("pricing.starter_desc")}
                size="sm"
                color="text-secondary"
                style={{ textAlign: "center", margin: 0 }}
              />
            </div>
            <List className="pricing-list" spacing="normal">
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.starter_feat_1")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.starter_feat_2")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.starter_feat_3")}
              </ListItem>
              <ListItem
                iconName="CheckIcon"
                className="wim-color-gray"
                style={{ opacity: 0.7 }}
              >
                {t("pricing.starter_feat_4")}
              </ListItem>
            </List>
            <Button variant="outline" style={{ width: "100%", alignSelf: "end" }}>
              {t("pricing.starter_btn")}
            </Button>
          </Card>

          {/* 推奨プランだけ枠をアクセント色にする。Card に「枠の色」を選ぶ API は
              無いが、これは既定値のリセットではなく意味の付与なので残す。 */}
          <Card
            variant="outline"
            padding="xl"
            style={{
              display: "grid",
              gridRow: "span 5",
              gridTemplateRows: "subgrid",
              gap: "var(--wim-spacing-md)",
              position: "relative",
              borderColor: "var(--wim-color-primary)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Title tag="h3" size="md" align="center" style={{ margin: 0 }}>
                {t("pricing.pro_title")}
              </Title>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
              }}
            >
              <Title
                tag="h4"
                size="4xl"
                style={{
                  margin: 0,
                  width: "auto",
                  fontSize: "var(--wim-font-size-5xl)",
                  letterSpacing: "-0.02em",
                }}
              >
                $29
              </Title>
              <Text
                content={t("pricing.period")}
                color="text-primary"
                size="lg"
                style={{ marginLeft: "-2px", fontWeight: 600 }}
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                content={t("pricing.pro_desc")}
                size="sm"
                color="text-secondary"
                style={{ textAlign: "center", margin: 0 }}
              />
            </div>
            <List className="pricing-list" spacing="normal">
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_1")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_2")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_3")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_4")}
              </ListItem>
            </List>
            <Button variant="solid" style={{ width: "100%", alignSelf: "end" }}>
              {t("pricing.pro_btn")}
            </Button>
          </Card>

          <Card
            variant="outline"
            padding="xl"
            style={{
              display: "grid",
              gridRow: "span 5",
              gridTemplateRows: "subgrid",
              gap: "var(--wim-spacing-md)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Title tag="h3" size="md" align="center" style={{ margin: 0 }}>
                {t("pricing.ent_title")}
              </Title>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
              }}
            >
              <Title
                tag="h4"
                size="4xl"
                style={{
                  margin: 0,
                  width: "auto",
                  fontSize: "var(--wim-font-size-5xl)",
                  letterSpacing: "-0.02em",
                }}
              >
                $99
              </Title>
              <Text
                content={t("pricing.period")}
                color="text-primary"
                size="lg"
                style={{ marginLeft: "-2px", fontWeight: 600 }}
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                content={t("pricing.ent_desc")}
                size="sm"
                color="text-secondary"
                style={{ textAlign: "center", margin: 0 }}
              />
            </div>
            <List className="pricing-list" spacing="normal">
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.ent_feat_1")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.ent_feat_2")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.ent_feat_3")}
              </ListItem>
            </List>
            <Button variant="outline" style={{ width: "100%", alignSelf: "end" }}>
              {t("pricing.ent_btn")}
            </Button>
          </Card>
        </Grid>
      </Container>
    );
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const people = [
      {
        name: t("testimonial.p1_name"),
        role: t("testimonial.p1_role"),
        text: t("testimonial.p1_text"),
      },
      {
        name: t("testimonial.p2_name"),
        role: t("testimonial.p2_role"),
        text: t("testimonial.p2_text"),
      },
      {
        name: t("testimonial.p3_name"),
        role: t("testimonial.p3_role"),
        text: t("testimonial.p3_text"),
      },
    ];
    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <Stack gap="md" style={{ maxWidth: "1100px", margin: "0 auto var(--wim-spacing-4xl)" }}>
          <Title tag="h2" size="xl">
            {t("testimonial.title")}
          </Title>
          <Text content={t("testimonial.subtitle")} color="text-secondary" />
        </Stack>
        <Grid
          cols={{ base: 1, md: 3 }}
          gap={32}
          style={{ maxWidth: "1100px", margin: "0 auto" }}
        >
          {people.map((p, i) => (
            <Card key={i} variant="outline" padding="xl">
              <Stack gap="xl">
                <Text
                  content={\`"\${p.text}"\`}
                  size="md"
                  style={{ lineHeight: 1.6 }}
                />
                {/* 同じ灰色の人型アイコンを 3 枚並べると「置き換え待ち」に見える
                    （DESIGN.md のセルフレビュー）。名前からイニシャルを出す。
                    名前は Persona が 1 回だけ読ませる（以前はアバターの alt にも名前を入れ、2 回読まれていた。T414） */}
                <Persona
                  name={p.name}
                  description={p.role}
                  avatar={{
                    initials: p.name
                      .split(" ")
                      .map((w) => w[0])
                      .join(""),
                  }}
                />
              </Stack>
            </Card>
          ))}
        </Grid>
      </Container>
    );
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const demoWrap: React.CSSProperties = {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      minHeight: "6rem",
      padding: "var(--wim-spacing-xl)",
    };
    // アイコンにトークン準拠の左右余白（8px = spacing-md）を持たせて窮屈さを解消。
    // 上に少し余白（4px = spacing-2xs）を足し、アイコン上端を右の見出し文字の上端に揃える。
    // itemTitle は line-height:normal・font-size 固定で言語別の上書きが無いため、
    // この固定値で en/ja/pt とも同様に揃う。
    const iconWrap: React.CSSProperties = {
      display: "inline-flex",
      paddingInline: "var(--wim-spacing-md)",
      paddingTop: "var(--wim-spacing-2xs)",
    };
    const items = [
      {
        title: t("feature.item_1_title"),
        desc: t("feature.item_1_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="ChartIcon" />
          </span>
        ),
        span: 2 as const,
        header: (
          <div style={demoWrap}>
            <Sparkline
              data={[9, 12, 11, 15, 13, 17, 16, 21, 19, 23, 26, 24]}
              type="area"
              color="var(--wim-color-primary)"
              width="100%"
              height={72}
              showLastDot
            />
          </div>
        ),
      },
      {
        title: t("feature.item_2_title"),
        desc: t("feature.item_2_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="LoadingIcon" />
          </span>
        ),
        span: 1 as const,
        header: (
          <div style={demoWrap}>
            <Progress value={72} label={t("feature.item_2_demo_label")} />
          </div>
        ),
      },
      {
        title: t("feature.item_3_title"),
        desc: t("feature.item_3_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="CheckIcon" />
          </span>
        ),
        span: 1 as const,
        header: (
          <div style={demoWrap}>
            <Group gap="sm" wrap="wrap" justify="center">
              <Badge
                intent="success"
                variant="subtle"
                content={t("feature.item_3_badge_1")}
              />
              <Badge
                intent="info"
                variant="subtle"
                content={t("feature.item_3_badge_2")}
              />
              <Badge
                intent="primary"
                variant="subtle"
                content={t("feature.item_3_badge_3")}
              />
            </Group>
          </div>
        ),
      },
      {
        title: t("feature.item_4_title"),
        desc: t("feature.item_4_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="UserIcon" />
          </span>
        ),
        span: 2 as const,
        header: (
          <div style={demoWrap}>
            <AvatarGroup size="md" max={4}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Avatar key={i} />
              ))}
            </AvatarGroup>
          </div>
        ),
      },
    ];
    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <Stack gap="md" style={{ marginBottom: "var(--wim-spacing-3xl)" }}>
          <Text content={t("feature.badge")} size="sm" color="text-secondary" />
          <Title tag="h2" size="xl">
            {t("feature.title")}
          </Title>
          <Text content={t("feature.subtitle")} color="text-secondary" />
        </Stack>
        <BentoGrid rowHeight="13rem">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.desc}
              header={item.header}
              span={item.span}
              icon={item.icon}
            />
          ))}
        </BentoGrid>
      </Container>
    );
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const stats = [
      { value: "205", label: t("cta.stat_1_label") },
      { value: "3", label: t("cta.stat_2_label") },
      { value: "AA", label: t("cta.stat_3_label") },
    ];
    return (
      <div
        style={{
          background: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)",
        }}
      >
        <Container>
          <Card padding="xl" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <Grid cols={{ base: 1, md: "3fr 2fr" }} gap={{ base: 32, lg: 64 }} align="center">
              <Stack gap="2xl">
                <Stack gap="md">
                  <Title tag="h2" size="xl">
                    {t("cta.title")}
                  </Title>
                  <Text content={t("cta.desc")} color="text-secondary" />
                </Stack>
                <Stack direction="row" align="center" gap="lg" wrap="wrap">
                  <Button variant="solid" size="md">
                    {t("cta.btn_primary")}
                  </Button>
                  <Button variant="ghost" size="md">
                    {t("cta.btn_secondary")}
                  </Button>
                </Stack>
              </Stack>
              <Grid cols={3} gap={{ base: 16, lg: 32 }}>
                {stats.map((s, i) => (
                  <Stack key={i} gap="xs">
                    <Text content={s.value} size="xl" weight="bold" />
                    <Text content={s.label} size="sm" color="text-secondary" />
                  </Stack>
                ))}
              </Grid>
            </Grid>
          </Card>
        </Container>
      </div>
    );
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const features = [
      {
        label: t("compare.feat_1"),
        free: true,
        pro: true,
        ent: true,
      },
      {
        label: t("compare.feat_2"),
        free: false,
        pro: true,
        ent: true,
      },
      {
        label: t("compare.feat_3"),
        free: false,
        pro: true,
        ent: true,
      },
      {
        label: t("compare.feat_4"),
        free: false,
        pro: false,
        ent: true,
      },
      {
        label: t("compare.feat_5"),
        free: false,
        pro: false,
        ent: true,
      },
      {
        label: t("compare.feat_6"),
        free: false,
        pro: true,
        ent: true,
      },
    ];
    const Check = () => (
      <Icon name="CheckIcon" size="sm" color="success" aria-label={t("docs_stories_recipes:feature_comparison.included")} />
    );
    // T205: 素の \`<span>\`（generic）に \`aria-label\` を付けても読まれる保証が
    // 無い（axe \`aria-prohibited-attr\`）。ダッシュは見た目だけにして、
    // 意味は読み上げ用テキストで渡す。
    const Dash = () => (
      <span style={{ color: "var(--wim-color-text-disabled)", fontWeight: 300 }}>
        <span aria-hidden="true">—</span>
        <VisuallyHidden>
          {t("docs_stories_recipes:feature_comparison.not_included")}
        </VisuallyHidden>
      </span>
    );
    const planCell = (included: boolean) => (included ? <Check /> : <Dash />);

    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <style>{\`
          .compare-wrap { max-width: 800px; margin-inline: auto; }
          .compare-cards { display: none; flex-direction: column; gap: var(--wim-spacing-sm); }
          .compare-pro-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            /* intent-surface-ok: same Pro emphasis band as the matrix column. */
            background: var(--wim-color-primary-muted);
            margin-inline: calc(var(--wim-spacing-md) * -1);
            padding-inline: var(--wim-spacing-md);
            padding-block: var(--wim-spacing-2xs);
            border-radius: var(--wim-radius-component);
          }
          @media (max-width: 767px) {
            .compare-matrix { display: none; }
            .compare-cards { display: flex; }
          }
        \`}</style>
        <Stack className="compare-wrap" gap="md" style={{ marginBottom: "var(--wim-spacing-3xl)" }}>
          <Title tag="h2" size="xl">
            {t("compare.title")}
          </Title>
          <Text content={t("compare.subtitle")} color="secondary" />
        </Stack>

        {/* Narrow: one card per feature — the 4-col matrix crushes below ~768. */}
        <div className="compare-wrap compare-cards">
          {features.map((f, i) => (
            <Card key={i} padding="md" variant="outline">
              <Stack gap="sm">
                <Text size="sm" weight="bold">
                  {f.label}
                </Text>
                <Group justify="between" align="center">
                  <Text size="sm" color="secondary">
                    {t("compare.col_free")}
                  </Text>
                  {planCell(f.free)}
                </Group>
                <div className="compare-pro-row">
                  <Text size="sm" weight="bold" color="text-accent">
                    {t("compare.col_pro")}
                  </Text>
                  {planCell(f.pro)}
                </div>
                <Group justify="between" align="center">
                  <Text size="sm" color="secondary">
                    {t("compare.col_enterprise")}
                  </Text>
                  {planCell(f.ent)}
                </Group>
              </Stack>
            </Card>
          ))}
        </div>

        <div
          className="compare-wrap compare-matrix"
          style={{
            overflow: "hidden",
            borderRadius: "var(--wim-radius-container)",
            border: "var(--wim-border-width-thin) solid var(--wim-color-border)",
            boxShadow: "var(--wim-shadow-sm)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "separate",
              borderSpacing: 0,
              background: "var(--wim-color-surface)",
            }}
          >
            <thead>
                <tr
                style={{
                  borderBottom: "var(--wim-border-width-thin) solid var(--wim-color-border)",
                }}
              >
                <th
                  style={{
                    padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                    textAlign: "left",
                    fontWeight: 600,
                    background: "var(--wim-color-surface-subtle)",
                    fontSize: "var(--wim-font-size-sm)",
                  }}
                >
                  {t("compare.col_feature")}
                </th>
                <th
                  style={{
                    padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                    textAlign: "center",
                    fontWeight: 600,
                    background: "var(--wim-color-surface-subtle)",
                    fontSize: "var(--wim-font-size-sm)",
                  }}
                >
                  {t("compare.col_free")}
                </th>
                <th
                  style={{
                    padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                    textAlign: "center",
                    fontWeight: 700,
                    // intent-surface-ok: 比較表で薦めるプランの列に帯を敷いている。
                    // 「列を通して強調する」形の部品はライブラリに無く、Badge に
                    // 寄せると帯ではなく点になって列の対応が読めなくなる。
                    background: "var(--wim-color-primary-muted)",
                    fontSize: "var(--wim-font-size-sm)",
                    color: "var(--wim-color-text-accent)",
                  }}
                >
                  {t("compare.col_pro")}
                </th>
                <th
                  style={{
                    padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                    textAlign: "center",
                    fontWeight: 600,
                    background: "var(--wim-color-surface-subtle)",
                    fontSize: "var(--wim-font-size-sm)",
                  }}
                >
                  {t("compare.col_enterprise")}
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((f, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottom:
                      i < features.length - 1
                        ? "1px solid var(--wim-color-border)"
                        : "none",
                  }}
                >
                  <td
                    style={{
                      padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                      fontSize: "var(--wim-font-size-sm)",
                    }}
                  >
                    {f.label}
                  </td>
                  <td style={{ padding: "var(--wim-spacing-md) var(--wim-spacing-xl)", textAlign: "center" }}>
                    {planCell(f.free)}
                  </td>
                  <td
                    style={{
                      padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                      textAlign: "center",
                      // intent-surface-ok: 上のヘッダセルと同じ帯の続き。
                      // ここで切れると強調が列にならない。
                      background: "var(--wim-color-primary-muted)",
                    }}
                  >
                    {planCell(f.pro)}
                  </td>
                  <td style={{ padding: "var(--wim-spacing-md) var(--wim-spacing-xl)", textAlign: "center" }}>
                    {planCell(f.ent)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    );
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation([...ALL_NAMESPACES, "docs_stories_recipes"]);

    const features = [
      {
        category: t("docs_stories_recipes:feature_comparison.cat_core"),
        items: [
          {
            name: t("docs_stories_recipes:feature_comparison.feat_components"),
            starter: true,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_updates"),
            starter: true,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_support"),
            starter: "Community",
            pro: "Email",
            enterprise: "24/7 Phone",
          },
        ],
      },
      {
        category: t("docs_stories_recipes:feature_comparison.cat_advanced"),
        items: [
          {
            name: t("docs_stories_recipes:feature_comparison.feat_patterns"),
            starter: false,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_custom"),
            starter: false,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_analytics"),
            starter: false,
            pro: false,
            enterprise: true,
          },
        ],
      },
      {
        category: t("docs_stories_recipes:feature_comparison.cat_security"),
        items: [
          {
            name: t("docs_stories_recipes:feature_comparison.feat_sso"),
            starter: false,
            pro: false,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_audit"),
            starter: false,
            pro: false,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_sla"),
            starter: false,
            pro: "99%",
            enterprise: "99.9%",
          },
        ],
      },
    ];

    const Check = () => (
      <Icon
        component={CheckIcon}
        color="success"
        size="sm"
        aria-label={t("docs_stories_recipes:feature_comparison.included")}
      />
    );
    const Cross = () => (
      <Icon
        component={CloseIcon}
        color="disabled"
        size="sm"
        aria-label={t("docs_stories_recipes:feature_comparison.not_included")}
      />
    );

    const renderValue = (val: boolean | string) => {
      if (typeof val === "boolean") {
        return val ? <Check /> : <Cross />;
      }
      return (
        <Text size="sm" weight="bold">
          {val}
        </Text>
      );
    };

    return (
      <Box py="3xl" px="xl" style={{ background: "var(--wim-color-surface-app)" }}>
        <style>{\`
          /* T216: 4 列の表は 768px を下回ると列が潰れる（実測 390px で機能名の
             列が 55.77px・1 行 116.53px。入れ子が深い Audit の一覧では
             列 26.08px・行 375.31px）。角丸のために表を overflow: hidden の箱へ
             直接入れているので横スクロールにも逃げられない。
             同じファイルの ComparisonTable と同じ「狭幅はカード」へ切り替える
             （DESIGN.md「テーブルは内部スクロールで済ませず狭幅モードを明示する」）。 */
          .fc-cards { display: none; flex-direction: column; gap: var(--wim-spacing-2xl); }
          .fc-card-group { display: flex; flex-direction: column; gap: var(--wim-spacing-sm); }
          .fc-card-row { display: flex; justify-content: space-between; align-items: center; }
          @media (max-width: 767px) {
            .fc-matrix { display: none; }
            .fc-cards { display: flex; }
          }
        \`}</style>
        <Container style={{ maxWidth: "1000px" }}>
          <Stack gap="md" style={{ marginBottom: "var(--wim-spacing-3xl)" }}>
            <Title tag="h2" size="xl">
              {t("docs_stories_recipes:feature_comparison.title")}
            </Title>
            <Text color="secondary" size="sm">
              {t("docs_stories_recipes:feature_comparison.subtitle")}
            </Text>
          </Stack>

          {/* 狭幅: 機能 1 つ = カード 1 枚。4 列の表は 768px 未満で列が潰れる。 */}
          <div className="fc-cards">
            {features.map((cat, i) => (
              <div className="fc-card-group" key={i}>
                <Text size="xs" weight="bold" color="primary">
                  {cat.category}
                </Text>
                {cat.items.map((item, j) => (
                  <Card key={j} padding="md" variant="outline">
                    <Stack gap="sm">
                      <Text size="sm" weight="bold">
                        {item.name}
                      </Text>
                      <div className="fc-card-row">
                        <Text size="sm" color="secondary">
                          {t("docs_stories_recipes:feature_comparison.col_starter")}
                        </Text>
                        {renderValue(item.starter)}
                      </div>
                      <div className="fc-card-row">
                        <Text size="sm" color="secondary">
                          {t("docs_stories_recipes:feature_comparison.col_pro")}
                        </Text>
                        {renderValue(item.pro)}
                      </div>
                      <div className="fc-card-row">
                        <Text size="sm" color="secondary">
                          {t("docs_stories_recipes:feature_comparison.col_enterprise")}
                        </Text>
                        {renderValue(item.enterprise)}
                      </div>
                    </Stack>
                  </Card>
                ))}
              </div>
            ))}

            {/* 表の tfoot にある申し込み導線。狭幅でも落とさない。 */}
            <Card padding="md" variant="outline">
              <Stack gap="sm">
                <div className="fc-card-row">
                  <Text size="sm" weight="bold">
                    {t("docs_stories_recipes:feature_comparison.col_starter")}
                  </Text>
                  <Button variant="outline" size="sm">
                    {t("docs_stories_recipes:feature_comparison.btn_started")}
                  </Button>
                </div>
                <div className="fc-card-row">
                  <Text size="sm" weight="bold">
                    {t("docs_stories_recipes:feature_comparison.col_pro")}
                  </Text>
                  <Button variant="solid" size="sm">
                    {t("docs_stories_recipes:feature_comparison.btn_started")}
                  </Button>
                </div>
                <div className="fc-card-row">
                  <Text size="sm" weight="bold">
                    {t("docs_stories_recipes:feature_comparison.col_enterprise")}
                  </Text>
                  <Button variant="outline" size="sm">
                    {t("docs_stories_recipes:pricing.contact")}
                  </Button>
                </div>
              </Stack>
            </Card>
          </div>

          <Box
            className="fc-matrix"
            radius="container"
            shadow="sm"
            style={{
              overflow: "hidden",
              border: "var(--wim-border-width-thin) solid var(--wim-color-border)",
            }}
          >
            <table
              className="wim-feature-comparison-table"
              style={{
                width: "100%",
                borderCollapse: "separate",
                borderSpacing: 0,
                background: "var(--wim-color-surface)",
              }}
            >
              <thead>
                <tr style={{ background: "var(--wim-color-surface-subtle)" }}>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                      borderBottom: "1px solid var(--wim-color-border)",
                    }}
                  >
                    <Text weight="bold" color="text-secondary" size="sm">
                      {t("docs_stories_recipes:feature_comparison.col_feature")}
                    </Text>
                  </th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                      borderBottom: "1px solid var(--wim-color-border)",
                    }}
                  >
                    <Text weight="bold" size="sm">
                      {t(
                        "docs_stories_recipes:feature_comparison.col_starter",
                      )}
                    </Text>
                  </th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                      borderBottom: "1px solid var(--wim-color-border)",
                    }}
                  >
                    <Text weight="bold" size="sm">
                      {t("docs_stories_recipes:feature_comparison.col_pro")}
                    </Text>
                  </th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                      borderBottom: "1px solid var(--wim-color-border)",
                    }}
                  >
                    <Text weight="bold" size="sm">
                      {t(
                        "docs_stories_recipes:feature_comparison.col_enterprise",
                      )}
                    </Text>
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((cat, i) => (
                  <React.Fragment key={i}>
                    <tr>
                      <td
                        colSpan={4}
                        style={{
                          padding: "var(--wim-feature-comparison-cat-padding, var(--wim-spacing-sm)) var(--wim-spacing-xl)",
                          background: "var(--wim-color-surface-variant)",
                          borderBottom: "1px solid var(--wim-color-border)",
                        }}
                      >
                        <Text size="xs" weight="bold" color="primary">
                          {cat.category}
                        </Text>
                      </td>
                    </tr>
                    {cat.items.map((item, j) => (
                      <tr key={j}>
                        <td
                          style={{
                            padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                            borderBottom: "1px solid var(--wim-color-border)",
                          }}
                        >
                          <Text size="sm">{item.name}</Text>
                        </td>
                        <td
                          style={{
                            textAlign: "center",
                            padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                            borderBottom: "1px solid var(--wim-color-border)",
                          }}
                        >
                          {renderValue(item.starter)}
                        </td>
                        <td
                          style={{
                            textAlign: "center",
                            padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                            borderBottom: "1px solid var(--wim-color-border)",
                          }}
                        >
                          {renderValue(item.pro)}
                        </td>
                        <td
                          style={{
                            textAlign: "center",
                            padding: "var(--wim-spacing-md) var(--wim-spacing-xl)",
                            borderBottom: "1px solid var(--wim-color-border)",
                          }}
                        >
                          {renderValue(item.enterprise)}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td
                    style={{
                      padding: "var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))",
                    }}
                  />
                  <td
                    style={{
                      textAlign: "center",
                      padding: "var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))",
                    }}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      style={{ width: "100%" }}
                    >
                      {t("docs_stories_recipes:feature_comparison.btn_started")}
                    </Button>
                  </td>
                  <td
                    style={{
                      textAlign: "center",
                      padding: "var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))",
                    }}
                  >
                    <Button variant="solid" size="sm" style={{ width: "100%" }}>
                      {t("docs_stories_recipes:feature_comparison.btn_started")}
                    </Button>
                  </td>
                  <td
                    style={{
                      textAlign: "center",
                      padding: "var(--wim-feature-comparison-footer-padding, var(--wim-spacing-xl))",
                    }}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      style={{ width: "100%" }}
                    >
                      {t("docs_stories_recipes:pricing.contact")}
                    </Button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </Box>
        </Container>
      </Box>
    );
  },
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as i,Z as n,nt as r,X as t};