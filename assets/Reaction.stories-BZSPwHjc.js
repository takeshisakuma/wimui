"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as h,Bn as i,H,Ir as o,Un as s,Vn as c,a,g,un as d,v,w,zn as m}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{n as u,t as _}from"./useWimTranslation-KoqX3-0w.js";import{n as f,t as y}from"./common-BD5aKCKy.js";var b,x,S,C,p,T,E,D,O,k,A;function j(){return(j=n((()=>{b=`_root_rpzab_7`,x=`_sm_rpzab_12`,S=`_item_rpzab_12`,C=`_md_rpzab_17`,p=`_lg_rpzab_20`,T=`_active_rpzab_52`,E=`_icon_rpzab_80`,D=`_count_rpzab_89`,O=`_addButton_rpzab_93`,k=`_addIcon_rpzab_99`,A={root:b,sm:x,item:S,md:C,lg:p,active:T,icon:E,count:D,addButton:O,addIcon:k}})))()}var M,N,P,F;function I(){return(I=n((()=>{M=e(o(),1),N=e(t(),1),_(),f(),a(),j(),P=h(),F=M.forwardRef(({reactions:e,onReact:n,showAddButton:r=!1,onAdd:h,size:i=`md`,disabled:o=!1,className:s,...c},a)=>{let{t:g}=u(y);return P.jsxs(`div`,{ref:a,role:`group`,"aria-label":g(`reaction.aria_label`),className:(0,N.default)(`wim-reaction`,A.root,A[i],s),...c,children:[e.map(e=>P.jsxs(`button`,{type:`button`,disabled:o,"aria-pressed":e.active??!1,"aria-label":g(`reaction.react_with`,{emoji:e.label,count:e.count}),className:(0,N.default)(A.item,e.active&&A.active),onClick:()=>n?.(e.id,!e.active),children:[P.jsx(`span`,{className:A.icon,"aria-hidden":`true`,children:e.icon}),P.jsx(`span`,{className:A.count,children:e.count})]},e.id)),r&&P.jsx(`button`,{type:`button`,disabled:o,"aria-label":g(`reaction.add_reaction`),className:(0,N.default)(A.item,A.addButton),onClick:h,children:P.jsx(H,{className:A.addIcon,"aria-hidden":`true`})})]})}),F.displayName=`Reaction`})))()}var L=r({Default:()=>l,Disabled:()=>K,Interactive:()=>q,Large:()=>G,Small:()=>W,WithAddButton:()=>U,__namedExportsOrder:()=>J,default:()=>V});function R(){let{t:e}=s(m);return[{id:`thumbs-up`,icon:B.jsx(g,{}),label:e(`story.reaction_thumbs_up`),count:12,active:!1},{id:`star`,icon:B.jsx(w,{}),label:e(`story.reaction_star`),count:5,active:!0},{id:`check`,icon:B.jsx(d,{}),label:e(`story.reaction_check`),count:3,active:!1},{id:`thumbs-down`,icon:B.jsx(v,{}),label:e(`story.reaction_thumbs_down`),count:1,active:!1}]}var z,B,V,l,U,W,G,K,q,J;function Y(){return(Y=n((()=>{z=o(),c(),i(),a(),I(),B=h(),V={title:`Components/Data Indicators/Reaction`,component:F,parameters:{layout:`centered`},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},disabled:{control:`boolean`},showAddButton:{control:`boolean`}}},l={render:function(e){return B.jsx(F,{...e,reactions:R(),size:`md`})}},U={render:function(e){return B.jsx(F,{...e,reactions:R(),showAddButton:!0,size:`md`})}},W={render:function(e){return B.jsx(F,{...e,reactions:R(),size:`sm`})}},G={render:function(e){return B.jsx(F,{...e,reactions:R(),size:`lg`})}},K={render:function(e){return B.jsx(F,{...e,reactions:R(),disabled:!0})}},q={render:function(){let e=R(),[n,r]=z.useState(e);return B.jsx(F,{reactions:n,onReact:(e,n)=>{r(r=>r.map(r=>r.id===e?{...r,active:n,count:n?r.count+1:r.count-1}:r))},showAddButton:!0})}},J=[`Default`,`WithAddButton`,`Small`,`Large`,`Disabled`,`Interactive`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <Reaction {...args} reactions={useReactions()} size="md" />;
  },
}`,...l.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}}})))()}export{L as a,Y as c,G as i,K as n,W as o,q as r,U as s,l as t};