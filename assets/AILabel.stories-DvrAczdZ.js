"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as v,t}from"./Group-ClMzt99r.js";import{n as l,t as u}from"./Stack-DvKwdXtM.js";import{n as d,t as f}from"./Title-B3awPmsv.js";import{n as p,t as m}from"./Text-DakNlzSq.js";import{n as h,t as g}from"./Input-DIneHezY.js";import{r as _,s}from"./Table-1L8d3GUk.js";import{n as y,t as b}from"./AILabel-CzvEaYOb.js";var x=r({Default:()=>w,InField:()=>T,InTableCell:()=>E,Open:()=>O,Sizes:()=>D,__namedExportsOrder:()=>k,default:()=>C}),S,C,w,T,E,D,O,k;function A(){return(A=n((()=>{a(),c(),y(),h(),s(),v(),l(),d(),p(),S=e(),C={title:`Components/AI/AILabel`,component:b,parameters:{layout:`centered`},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},placement:{control:`select`,options:[`bottom-start`,`bottom`,`bottom-end`,`top-start`,`top`,`top-end`]}}},w={render:function(n){let{t:r}=i(o);return S.jsxs(u,{gap:`xs`,style:{maxWidth:`26rem`},children:[S.jsxs(f,{size:`md`,children:[r(`story.ai_label_heading`),` `,S.jsx(b,{...n,children:r(`story.ai_label_summary_explanation`)})]}),S.jsx(m,{size:`sm`,children:r(`story.ai_label_summary`)})]})}},T={render:function(){let{t:n}=i(o);return S.jsx(g,{label:n(`story.ai_label_field_label`),defaultValue:n(`story.ai_label_field_value`),width:`md`,suffix:S.jsx(b,{size:`sm`,children:n(`story.ai_label_field_explanation`)})})}},E={parameters:{layout:`padded`},render:function(){let{t:n}=i(o);return S.jsxs(_,{children:[S.jsx(_.Header,{children:S.jsxs(_.Row,{children:[S.jsx(_.Head,{children:n(`story.ai_label_col_merchant`)}),S.jsx(_.Head,{children:n(`story.ai_label_col_category`)}),S.jsx(_.Head,{children:n(`story.ai_label_col_amount`)})]})}),S.jsx(_.Body,{children:[{merchant:`ai_label_merchant_hotel`,category:`ai_label_cat_lodging`,amount:`¥8,900`,ai:!0},{merchant:`ai_label_merchant_rail`,category:`ai_label_cat_train`,amount:`¥11,210`,ai:!1},{merchant:`ai_label_merchant_cafe`,category:`ai_label_cat_meals`,amount:`¥1,340`,ai:!0}].map(r=>S.jsxs(_.Row,{children:[S.jsx(_.Cell,{children:n(`story.${r.merchant}`)}),S.jsxs(_.Cell,{children:[n(`story.${r.category}`),` `,r.ai&&S.jsx(b,{size:`sm`,children:n(`story.ai_label_cell_explanation`)})]}),S.jsx(_.Cell,{children:r.amount})]},r.merchant))})]})}},D={render:function(){let{t:n}=i(o);return S.jsxs(t,{gap:`md`,align:`center`,children:[S.jsx(b,{size:`sm`,children:n(`story.ai_label_summary_explanation`)}),S.jsx(b,{size:`md`,children:n(`story.ai_label_summary_explanation`)}),S.jsx(b,{size:`lg`,children:n(`story.ai_label_summary_explanation`)})]})}},O={...w,tags:[`!autodocs`],parameters:{docs:{disable:!0}},args:{defaultOpen:!0}},k=[`Default`,`InField`,`InTableCell`,`Sizes`,`Open`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack gap="xs" style={{ maxWidth: "26rem" }}>
        {/* 印は見出しの中に置く（Title は幅いっぱいの塊なので、横に並べると次の行へ落ちる） */}
        <Title size="md">
          {t("story.ai_label_heading")}{" "}
          <AILabel {...args}>{t("story.ai_label_summary_explanation")}</AILabel>
        </Title>
        <Text size="sm">{t("story.ai_label_summary")}</Text>
      </Stack>
    );
  },
}`,...w.parameters?.docs?.source},description:{story:`見出しの隣に置く。印は文章の中身より声量を下げ、押すと、何から何を作ったかが開く。`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Input
        label={t("story.ai_label_field_label")}
        defaultValue={t("story.ai_label_field_value")}
        width="md"
        suffix={<AILabel size="sm">{t("story.ai_label_field_explanation")}</AILabel>}
      />
    );
  },
}`,...T.parameters?.docs?.source},description:{story:"入力欄の中（`Input` の `suffix`）に置く。欄の説明として「AI が作成」も読まれる。",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "padded" },
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const rows = [
      { merchant: "ai_label_merchant_hotel", category: "ai_label_cat_lodging", amount: "¥8,900", ai: true },
      { merchant: "ai_label_merchant_rail", category: "ai_label_cat_train", amount: "¥11,210", ai: false },
      { merchant: "ai_label_merchant_cafe", category: "ai_label_cat_meals", amount: "¥1,340", ai: true },
    ];
    return (
      <Table>
        <Table.Header>
          <Table.Row>
            <Table.Head>{t("story.ai_label_col_merchant")}</Table.Head>
            <Table.Head>{t("story.ai_label_col_category")}</Table.Head>
            <Table.Head>{t("story.ai_label_col_amount")}</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((row) => (
            <Table.Row key={row.merchant}>
              <Table.Cell>{t(\`story.\${row.merchant}\`)}</Table.Cell>
              <Table.Cell>
                {t(\`story.\${row.category}\`)}{" "}
                {row.ai && <AILabel size="sm">{t("story.ai_label_cell_explanation")}</AILabel>}
              </Table.Cell>
              <Table.Cell>{row.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
}`,...E.parameters?.docs?.source},description:{story:`表のセルの中に置く。AI が埋めた値の行にだけ付ける（人が入れた値には付けない）。`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Group gap="md" align="center">
        <AILabel size="sm">{t("story.ai_label_summary_explanation")}</AILabel>
        <AILabel size="md">{t("story.ai_label_summary_explanation")}</AILabel>
        <AILabel size="lg">{t("story.ai_label_summary_explanation")}</AILabel>
      </Group>
    );
  },
}`,...D.parameters?.docs?.source},description:{story:"3 つの大きさ。`sm` は入力欄とセルの中、`md` は見出しの隣、`lg` は大きな見出しの隣。",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...Default,
  tags: ["!autodocs"],
  parameters: { docs: { disable: true } },
  args: { defaultOpen: true },
}`,...O.parameters?.docs?.source}}}})))()}export{D as a,E as i,w as n,A as o,T as r,x as t};