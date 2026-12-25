"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Group-pHKWxQy3.js";import{n as u,t as d}from"./Stack-CClPRfWx.js";import{n as f,t as p}from"./Button-D-xQ7ihI.js";import{a as m,i as h,n as g,r as _,t as v}from"./Card-O721pBic.js";import{n as y,t as b}from"./Text-BEOToWRc.js";var x=t({Default:()=>w,Elevated:()=>T,Flat:()=>D,LinkCard:()=>k,Outline:()=>E,WithHeaderAndFooter:()=>O,__namedExportsOrder:()=>A,default:()=>C}),S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{i(),s(),a(),f(),g(),c(),u(),y(),m(),S=r(),C={title:`Components/Data Containers/Card`,component:v,tags:[],parameters:{layout:`padded`},decorators:[e=>S.jsx(`div`,{style:{display:`flex`,justifyContent:`center`,padding:`32px`},children:S.jsx(e,{})})],argTypes:{variant:{control:`select`,options:[`elevated`,`outline`,`flat`]},padding:{control:`select`,options:[..._]},radius:{control:`select`,options:[...h]}}},w={render:function(e){let{t}=o(n);return S.jsx(v,{...e,children:S.jsxs(v.Body,{children:[S.jsx(`h3`,{children:t(`story.card_default_title`)}),S.jsx(`p`,{children:t(`story.card_default_desc`)})]})})},args:{style:{width:`300px`}}},T={render:function(e){let{t}=o(n);return S.jsx(v,{...e,children:S.jsxs(v.Body,{children:[S.jsx(`h3`,{children:t(`story.card_elevated_title`)}),S.jsx(`p`,{children:t(`story.card_elevated_desc`)})]})})},args:{variant:`elevated`,style:{width:`300px`}}},E={render:function(e){let{t}=o(n);return S.jsx(v,{...e,children:S.jsxs(v.Body,{children:[S.jsx(`h3`,{children:t(`story.card_outline_title`)}),S.jsx(`p`,{children:t(`story.card_outline_desc`)})]})})},args:{variant:`outline`,style:{width:`300px`}}},D={render:function(e){let{t}=o(n);return S.jsx(v,{...e,children:S.jsxs(v.Body,{children:[S.jsx(`h3`,{children:t(`story.card_flat_title`)}),S.jsx(`p`,{children:t(`story.card_flat_desc`)})]})})},args:{variant:`flat`,style:{width:`300px`}}},O={render:function(e){let{t}=o(n);return S.jsxs(v,{...e,style:{width:`400px`},children:[S.jsx(v.Header,{children:S.jsx(`h4`,{style:{margin:0},children:t(`story.card_header_title`)})}),S.jsx(v.Body,{children:S.jsx(`p`,{children:t(`story.card_body_text`)})}),S.jsx(v.Footer,{children:S.jsxs(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:`8px`},children:[S.jsx(p,{variant:`outline`,size:`sm`,children:t(`story.card_cancel`)}),S.jsx(p,{variant:`solid`,size:`sm`,children:t(`story.card_save`)})]})})]})},args:{variant:`elevated`}},k={render:function(){let{t:e}=o(n);return S.jsxs(d,{gap:`sm`,children:[S.jsx(v,{interactive:!0,children:S.jsxs(l,{justify:`between`,align:`center`,gap:`md`,children:[S.jsxs(d,{gap:`2xs`,children:[S.jsx(v.Link,{href:`#order-4281`,children:e(`story.card_link_order_1`)}),S.jsx(b,{size:`sm`,color:`text-secondary`,children:e(`story.card_link_order_1_meta`)})]}),S.jsx(p,{variant:`outline`,size:`sm`,children:e(`story.card_link_buy_again`)})]})}),S.jsx(v,{interactive:!0,children:S.jsxs(d,{gap:`2xs`,children:[S.jsx(v.Link,{href:`#order-4307`,children:e(`story.card_link_order_2`)}),S.jsx(b,{size:`sm`,color:`text-secondary`,children:e(`story.card_link_order_2_meta`)})]})})]})}},A=[`Default`,`Elevated`,`Outline`,`Flat`,`WithHeaderAndFooter`,`LinkCard`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Card {...args}>
        <Card.Body>
          <h3>{t("story.card_default_title")}</h3>
          <p>{t("story.card_default_desc")}</p>
        </Card.Body>
      </Card>
    );
  },
  args: {
    style: { width: "300px" },
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Card {...args}>
        <Card.Body>
          <h3>{t("story.card_elevated_title")}</h3>
          <p>{t("story.card_elevated_desc")}</p>
        </Card.Body>
      </Card>
    );
  },
  args: {
    variant: "elevated",
    style: { width: "300px" },
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Card {...args}>
        <Card.Body>
          <h3>{t("story.card_outline_title")}</h3>
          <p>{t("story.card_outline_desc")}</p>
        </Card.Body>
      </Card>
    );
  },
  args: {
    variant: "outline",
    style: { width: "300px" },
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Card {...args}>
        <Card.Body>
          <h3>{t("story.card_flat_title")}</h3>
          <p>{t("story.card_flat_desc")}</p>
        </Card.Body>
      </Card>
    );
  },
  args: {
    variant: "flat",
    style: { width: "300px" },
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Card {...args} style={{ width: "400px" }}>
        <Card.Header>
          <h4 style={{ margin: 0 }}>{t("story.card_header_title")}</h4>
        </Card.Header>
        <Card.Body>
          <p>{t("story.card_body_text")}</p>
        </Card.Body>
        <Card.Footer>
          <div
            style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}
          >
            <Button variant="outline" size="sm">{t("story.card_cancel")}</Button>
            <Button variant="solid" size="sm">{t("story.card_save")}</Button>
          </div>
        </Card.Footer>
      </Card>
    );
  },
  args: {
    variant: "elevated",
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack gap="sm">
        <Card interactive>
          <Group justify="between" align="center" gap="md">
            <Stack gap="2xs">
              <Card.Link href="#order-4281">{t("story.card_link_order_1")}</Card.Link>
              <Text size="sm" color="text-secondary">
                {t("story.card_link_order_1_meta")}
              </Text>
            </Stack>
            <Button variant="outline" size="sm">
              {t("story.card_link_buy_again")}
            </Button>
          </Group>
        </Card>
        <Card interactive>
          <Stack gap="2xs">
            <Card.Link href="#order-4307">{t("story.card_link_order_2")}</Card.Link>
            <Text size="sm" color="text-secondary">
              {t("story.card_link_order_2_meta")}
            </Text>
          </Stack>
        </Card>
      </Stack>
    );
  },
}`,...k.parameters?.docs?.source},description:{story:"カード全体が押せるリンク（T365・`Card.Link`）。題のリンクがカード全体に広がり、\n「もう一度買う」は別に押せる（リンクの中にボタンを入れ子にしない）。2 枚目はボタンを持たない。",...k.parameters?.docs?.description}}}})))()}export{k as a,j as c,D as i,w as n,E as o,T as r,O as s,x as t};