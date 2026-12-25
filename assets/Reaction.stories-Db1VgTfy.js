"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{B as r,Ln as i,On as a,Pr as o,Rn as s,Vn as c,a as l,g as u,un as d,v as f,w as p,zn as m}from"./iframe-CvmJBRe3.js";import{t as h}from"./classnames-CNnCuON2.js";import{n as g,t as _}from"./useWimTranslation-BXM5aynp.js";import{n as v,t as y}from"./common-DqOVU_Fh.js";var b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=t((()=>{b=`_root_8pwv2_4`,x=`_sm_8pwv2_9`,S=`_item_8pwv2_9`,C=`_md_8pwv2_14`,w=`_lg_8pwv2_17`,T=`_active_8pwv2_49`,E=`_icon_8pwv2_77`,D=`_count_8pwv2_86`,O=`_addButton_8pwv2_90`,k=`_addIcon_8pwv2_96`,A={root:b,sm:x,item:S,md:C,lg:w,active:T,icon:E,count:D,addButton:O,addIcon:k}})))()}var M,N,P,F;function I(){return(I=t((()=>{M=e(o(),1),N=e(h(),1),_(),v(),l(),j(),P=a(),F=M.forwardRef(({reactions:e,onReact:t,showAddButton:n=!1,onAdd:i,size:a=`md`,disabled:o=!1,className:s,...c},l)=>{let{t:u}=g(y);return P.jsxs(`div`,{ref:l,role:`group`,"aria-label":u(`reaction.aria_label`),className:(0,N.default)(`wim-reaction`,A.root,A[a],s),...c,children:[e.map(e=>P.jsxs(`button`,{type:`button`,disabled:o,"aria-pressed":e.active??!1,"aria-label":u(`reaction.react_with`,{emoji:e.label,count:e.count}),className:(0,N.default)(A.item,e.active&&A.active),onClick:()=>t?.(e.id,!e.active),children:[P.jsx(`span`,{className:A.icon,"aria-hidden":`true`,children:e.icon}),P.jsx(`span`,{className:A.count,children:e.count})]},e.id)),n&&P.jsx(`button`,{type:`button`,disabled:o,"aria-label":u(`reaction.add_reaction`),className:(0,N.default)(A.item,A.addButton),onClick:i,children:P.jsx(r,{className:A.addIcon,"aria-hidden":`true`})})]})}),F.displayName=`Reaction`})))()}var L=n({Default:()=>H,Disabled:()=>K,Interactive:()=>q,Large:()=>G,Small:()=>W,WithAddButton:()=>U,__namedExportsOrder:()=>J,default:()=>V});function R(){let{t:e}=c(i);return[{id:`thumbs-up`,icon:B.jsx(u,{}),label:e(`story.reaction_thumbs_up`),count:12,active:!1},{id:`star`,icon:B.jsx(p,{}),label:e(`story.reaction_star`),count:5,active:!0},{id:`check`,icon:B.jsx(d,{}),label:e(`story.reaction_check`),count:3,active:!1},{id:`thumbs-down`,icon:B.jsx(f,{}),label:e(`story.reaction_thumbs_down`),count:1,active:!1}]}var z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=t((()=>{z=o(),m(),s(),l(),I(),B=a(),V={title:`Components/Data Indicators/Reaction`,component:F,parameters:{layout:`centered`},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},disabled:{control:`boolean`},showAddButton:{control:`boolean`}}},H={render:function(e){return B.jsx(F,{...e,reactions:R(),size:`md`})}},U={render:function(e){return B.jsx(F,{...e,reactions:R(),showAddButton:!0,size:`md`})}},W={render:function(e){return B.jsx(F,{...e,reactions:R(),size:`sm`})}},G={render:function(e){return B.jsx(F,{...e,reactions:R(),size:`lg`})}},K={render:function(e){return B.jsx(F,{...e,reactions:R(),disabled:!0})}},q={render:function(){let e=R(),[t,n]=z.useState(e);return B.jsx(F,{reactions:t,onReact:(e,t)=>{n(n=>n.map(n=>n.id===e?{...n,active:t,count:t?n.count+1:n.count-1}:n))},showAddButton:!0})}},J=[`Default`,`WithAddButton`,`Small`,`Large`,`Disabled`,`Interactive`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <Reaction {...args} reactions={useReactions()} size="md" />;
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <Reaction {...args} reactions={useReactions()} showAddButton size="md" />;
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <Reaction {...args} reactions={useReactions()} size="sm" />;
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <Reaction {...args} reactions={useReactions()} size="lg" />;
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <Reaction {...args} reactions={useReactions()} disabled />;
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const initial = useReactions();
    const [reactions, setReactions] = useState<ReactionItem[]>(initial);
    const handleReact = (id: string, active: boolean) => {
      setReactions((prev) =>
        prev.map((r) =>
          r.id === id
            ? { ...r, active, count: active ? r.count + 1 : r.count - 1 }
            : r,
        ),
      );
    };
    return (
      <Reaction
        reactions={reactions}
        onReact={handleReact}
        showAddButton
      />
    );
  },
}`,...q.parameters?.docs?.source}}}})))()}export{L as a,Y as c,G as i,K as n,W as o,q as r,U as s,H as t};