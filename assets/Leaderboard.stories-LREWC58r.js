"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{t as l}from"./classnames-CNnCuON2.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=t((()=>{u=`_root_9dy8y_3`,d=`_sm_9dy8y_13`,f=`_item_9dy8y_13`,p=`_rank_9dy8y_17`,m=`_avatar_9dy8y_17`,h=`_lg_9dy8y_21`,g=`_highlight_9dy8y_39`,_=`_rank1_9dy8y_43`,v=`_rank2_9dy8y_55`,y=`_rank3_9dy8y_59`,b=`_name_9dy8y_84`,x=`_score_9dy8y_92`,S=`_scoreValue_9dy8y_98`,C=`_unit_9dy8y_103`,w={root:u,sm:d,item:f,rank:p,avatar:m,lg:h,highlight:g,rank1:_,rank2:v,rank3:y,name:b,score:x,scoreValue:S,unit:C}})))()}var E,D,O,k;function A(){return(A=t((()=>{E=e(a(),1),D=e(l(),1),T(),O=i(),k=E.forwardRef(({entries:e,unit:t,size:n=`md`,showMedals:r=!1,className:i,...a},o)=>O.jsx(`ol`,{ref:o,className:(0,D.default)(`wim-leaderboard`,w.root,w[n],i),...a,children:e.map((e,n)=>{let i=n+1;return O.jsxs(`li`,{"aria-current":e.highlight?!0:void 0,className:(0,D.default)(w.item,r&&i<=3&&w[`rank${i}`],e.highlight&&w.highlight),children:[O.jsx(`span`,{className:w.rank,"aria-hidden":`true`,children:i}),e.avatar&&O.jsx(`img`,{src:e.avatar,alt:``,className:w.avatar,"aria-hidden":`true`}),O.jsx(`span`,{className:w.name,children:e.name}),O.jsxs(`span`,{className:w.score,children:[O.jsx(`span`,{className:w.scoreValue,children:e.score}),t&&O.jsx(`span`,{className:w.unit,children:t})]})]},e.id)})})),k.displayName=`Leaderboard`})))()}var j=n({Default:()=>F,Large:()=>B,Small:()=>z,WithHighlight:()=>L,WithMedals:()=>R,WithUnit:()=>I,__namedExportsOrder:()=>V,default:()=>P});function M(){let{t:e}=s(r);return[{id:`1`,name:e(`story.lb_alice`),score:2450},{id:`2`,name:e(`story.lb_bob`),score:2100},{id:`3`,name:e(`story.lb_charlie`),score:1900},{id:`4`,name:e(`story.lb_diana`),score:1650},{id:`5`,name:e(`story.lb_eve`),score:1400}]}var N,P,F,I,L,R,z,B,V;function H(){return(H=t((()=>{c(),o(),A(),N=i(),P={title:`Components/Data Indicators/Leaderboard`,component:k,parameters:{layout:`centered`},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},F={render:function(e){let t=M();return N.jsx(k,{...e,entries:t,size:`md`})}},I={render:function(e){let{t}=s(r),n=M();return N.jsx(k,{...e,entries:n,unit:t(`story.lb_unit_pts`),size:`md`})}},L={render:function(e){let{t}=s(r),n=[{id:`1`,name:t(`story.lb_alice`),score:2450},{id:`2`,name:t(`story.lb_bob`),score:2100},{id:`3`,name:t(`story.lb_charlie`),score:1900},{id:`4`,name:t(`story.lb_diana`),score:1650,highlight:!0},{id:`5`,name:t(`story.lb_eve`),score:1400}];return N.jsx(k,{...e,entries:n,unit:t(`story.lb_unit_pts`),size:`md`})}},R={render:function(e){let{t}=s(r),n=M();return N.jsx(k,{...e,entries:n,unit:t(`story.lb_unit_pts`),size:`md`,showMedals:!0})}},z={render:function(e){let{t}=s(r),n=M();return N.jsx(k,{...e,entries:n,unit:t(`story.lb_unit_pts`),size:`sm`})}},B={render:function(e){let{t}=s(r),n=M();return N.jsx(k,{...e,entries:n,unit:t(`story.lb_unit_pts`),size:`lg`})}},V=[`Default`,`WithUnit`,`WithHighlight`,`WithMedals`,`Small`,`Large`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const entries = useEntries();
    return <Leaderboard {...args} entries={entries} size="md" />;
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const entries = useEntries();
    return <Leaderboard {...args} entries={entries} unit={t("story.lb_unit_pts")} size="md" />;
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const entries: LeaderboardEntry[] = [
      { id: "1", name: t("story.lb_alice"), score: 2450 },
      { id: "2", name: t("story.lb_bob"), score: 2100 },
      { id: "3", name: t("story.lb_charlie"), score: 1900 },
      { id: "4", name: t("story.lb_diana"), score: 1650, highlight: true },
      { id: "5", name: t("story.lb_eve"), score: 1400 },
    ];
    return <Leaderboard {...args} entries={entries} unit={t("story.lb_unit_pts")} size="md" />;
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const entries = useEntries();
    return <Leaderboard {...args} entries={entries} unit={t("story.lb_unit_pts")} size="md" showMedals />;
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const entries = useEntries();
    return <Leaderboard {...args} entries={entries} unit={t("story.lb_unit_pts")} size="sm" />;
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const entries = useEntries();
    return <Leaderboard {...args} entries={entries} unit={t("story.lb_unit_pts")} size="lg" />;
  },
}`,...B.parameters?.docs?.source}}}})))()}export{L as a,H as c,z as i,B as n,R as o,j as r,I as s,F as t};