"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Stack-CClPRfWx.js";import{n as u,t as d}from"./Text-BEOToWRc.js";import{n as f,t as p}from"./Avatar-mnHkyenH.js";import{n as m,t as h}from"./Presence-BX37AQXu.js";var g=t({Default:()=>y,OnAvatar:()=>b,Positions:()=>T,Realistic:()=>w,Shapes:()=>C,Sizes:()=>S,Statuses:()=>x,__namedExportsOrder:()=>E,default:()=>v}),_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{s(),i(),a(),f(),m(),c(),u(),_=r(),v={title:`Components/Data Indicators/Presence`,component:h,parameters:{layout:`centered`},argTypes:{status:{control:`radio`,options:[`online`,`away`,`busy`,`offline`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]},position:{control:`select`,options:[`top-right`,`top-left`,`bottom-right`,`bottom-left`]},showLabel:{control:`boolean`}}},y={args:{status:`online`,showLabel:!0}},b={render:function(e){let{t}=o(n);return _.jsx(h,{...e,children:_.jsx(p,{initials:`AF`,alt:t(`story.presence_name_1`)})})},args:{status:`online`}},x={render:e=>_.jsxs(l,{direction:`row`,gap:`lg`,align:`center`,children:[_.jsx(h,{...e,status:`online`,showLabel:!0}),_.jsx(h,{...e,status:`away`,showLabel:!0}),_.jsx(h,{...e,status:`busy`,showLabel:!0}),_.jsx(h,{...e,status:`offline`,showLabel:!0})]})},S={render:e=>_.jsxs(l,{direction:`row`,gap:`lg`,align:`center`,children:[_.jsx(h,{...e,status:`online`,size:`sm`,children:_.jsx(p,{initials:`AF`,size:`sm`,intent:`neutral`})}),_.jsx(h,{...e,status:`online`,size:`md`,children:_.jsx(p,{initials:`TB`,size:`md`,intent:`neutral`})}),_.jsx(h,{...e,status:`online`,size:`lg`,children:_.jsx(p,{initials:`NO`,size:`lg`,intent:`neutral`})})]})},C={render:e=>_.jsx(l,{gap:`md`,children:[`sm`,`md`,`lg`].map(t=>_.jsxs(l,{direction:`row`,gap:`lg`,align:`center`,children:[_.jsx(h,{...e,status:`online`,size:t}),_.jsx(h,{...e,status:`away`,size:t}),_.jsx(h,{...e,status:`busy`,size:t}),_.jsx(h,{...e,status:`offline`,size:t})]},t))})},w={render:function(){let{t:e}=o(n),t=[{initials:`AF`,name:e(`story.presence_name_1`),status:`online`,note:e(`story.presence_role_editing`)},{initials:`NO`,name:e(`story.presence_name_3`),status:`busy`,note:e(`story.presence_role_comment`)},{initials:`TB`,name:e(`story.presence_name_2`),status:`away`,note:e(`story.presence_role_viewing`)},{initials:`KV`,name:e(`story.presence_name_4`),status:`offline`,note:e(`story.presence_last_seen`)}];return _.jsxs(l,{gap:`md`,w:`18rem`,children:[_.jsx(d,{size:`sm`,color:`text-secondary`,children:e(`story.presence_panel_title`)}),_.jsx(l,{gap:`sm`,children:t.map(e=>_.jsxs(l,{direction:`row`,gap:`sm`,align:`center`,children:[_.jsx(h,{status:e.status,children:_.jsx(p,{initials:e.initials,size:`sm`,intent:`neutral`})}),_.jsxs(l,{gap:`3xs`,children:[_.jsx(d,{size:`sm`,truncate:!0,children:e.name}),_.jsx(d,{size:`xs`,color:`text-secondary`,children:e.note})]})]},e.initials))})]})}},T={render:function(e){let{t}=o(n);return _.jsxs(l,{direction:`row`,gap:`lg`,align:`center`,children:[_.jsx(h,{...e,status:`online`,position:`top-left`,children:_.jsx(p,{initials:`AF`,alt:t(`story.presence_name_1`),intent:`neutral`})}),_.jsx(h,{...e,status:`online`,position:`top-right`,children:_.jsx(p,{initials:`TB`,alt:t(`story.presence_name_2`),intent:`neutral`})}),_.jsx(h,{...e,status:`online`,position:`bottom-left`,children:_.jsx(p,{initials:`NO`,alt:t(`story.presence_name_3`),intent:`neutral`})})]})}},E=[`Default`,`OnAvatar`,`Statuses`,`Sizes`,`Shapes`,`Realistic`,`Positions`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    status: "online",
    showLabel: true,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Presence {...args}>
        <Avatar initials="AF" alt={t("story.presence_name_1")} />
      </Presence>
    );
  },
  args: {
    status: "online",
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args: PresenceProps) => (
    <Stack direction="row" gap="lg" align="center">
      <Presence {...args} status="online" showLabel />
      <Presence {...args} status="away" showLabel />
      <Presence {...args} status="busy" showLabel />
      <Presence {...args} status="offline" showLabel />
    </Stack>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args: PresenceProps) => (
    <Stack direction="row" gap="lg" align="center">
      <Presence {...args} status="online" size="sm">
        <Avatar initials="AF" size="sm" intent="neutral" />
      </Presence>
      <Presence {...args} status="online" size="md">
        <Avatar initials="TB" size="md" intent="neutral" />
      </Presence>
      <Presence {...args} status="online" size="lg">
        <Avatar initials="NO" size="lg" intent="neutral" />
      </Presence>
    </Stack>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args: PresenceProps) => (
    <Stack gap="md">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Stack key={size} direction="row" gap="lg" align="center">
          <Presence {...args} status="online" size={size} />
          <Presence {...args} status="away" size={size} />
          <Presence {...args} status="busy" size={size} />
          <Presence {...args} status="offline" size={size} />
        </Stack>
      ))}
    </Stack>
  ),
}`,...C.parameters?.docs?.source},description:{story:`4 つの状態を、ラベルなしで 3 つの大きさに並べる。色を除いても形で見分けられるかを
見るためのストーリー（T397）── 塗りの丸・右半分を抜いた丸・横棒を抜いた丸・輪。`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const people = [
      { initials: "AF", name: t("story.presence_name_1"), status: "online" as const, note: t("story.presence_role_editing") },
      { initials: "NO", name: t("story.presence_name_3"), status: "busy" as const, note: t("story.presence_role_comment") },
      { initials: "TB", name: t("story.presence_name_2"), status: "away" as const, note: t("story.presence_role_viewing") },
      { initials: "KV", name: t("story.presence_name_4"), status: "offline" as const, note: t("story.presence_last_seen") },
    ];

    return (
      <Stack gap="md" w="18rem">
        <Text size="sm" color="text-secondary">
          {t("story.presence_panel_title")}
        </Text>
        <Stack gap="sm">
          {people.map((person) => (
            <Stack key={person.initials} direction="row" gap="sm" align="center">
              <Presence status={person.status}>
                <Avatar initials={person.initials} size="sm" intent="neutral" />
              </Presence>
              <Stack gap="3xs">
                <Text size="sm" truncate>
                  {person.name}
                </Text>
                <Text size="xs" color="text-secondary">
                  {person.note}
                </Text>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Stack>
    );
  },
}`,...w.parameters?.docs?.source},description:{story:`共同編集中のドキュメントの参加者一覧。**在席は名前の隣ではなくアバターの角**に付き、
説明文の側は「いま何をしているか」を持つ。オフラインの行だけ最終アクセスに変わり、
長い名前は 1 行に収まらない ── 揃っていない行が混ざるのが実際の一覧。`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args: PresenceProps) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack direction="row" gap="lg" align="center">
        <Presence {...args} status="online" position="top-left">
          <Avatar initials="AF" alt={t("story.presence_name_1")} intent="neutral" />
        </Presence>
        <Presence {...args} status="online" position="top-right">
          <Avatar initials="TB" alt={t("story.presence_name_2")} intent="neutral" />
        </Presence>
        <Presence {...args} status="online" position="bottom-left">
          <Avatar initials="NO" alt={t("story.presence_name_3")} intent="neutral" />
        </Presence>
      </Stack>
    );
  },
}`,...T.parameters?.docs?.source}}}})))()}export{C as a,D as c,w as i,b as n,S as o,g as r,x as s,y as t};