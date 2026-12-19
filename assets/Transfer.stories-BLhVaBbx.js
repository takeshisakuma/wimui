"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Fr as r,Ir as i,Ln as a,On as o,Pr as s,Rn as c,Vn as l,zn as u}from"./iframe-BH5xGdKt.js";import{n as d,t as f}from"./Transfer-g_WHGZDS.js";var p=n({Controlled:()=>w,CustomTitles:()=>E,Default:()=>S,Disabled:()=>O,LongText:()=>k,__namedExportsOrder:()=>A,default:()=>y}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=t((()=>{r(),m=e(s(),1),u(),c(),d(),h=o(),i(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Advanced Inputs/Transfer`,component:f,parameters:{layout:`padded`}},b=()=>{let{t:e}=l(`docs_stories_common`);return[{title:e(`story.transfer_col_order_id`),type:e(`story.transfer_type_text`),locked:!0},{title:e(`story.transfer_col_placed_at`),type:e(`story.transfer_type_timestamp`),locked:!0},{title:e(`story.transfer_col_customer`),type:e(`story.transfer_type_text`),locked:!0},{title:e(`story.transfer_col_tracking`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_total`),type:e(`story.transfer_type_money`)},{title:e(`story.transfer_col_email`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_payment_method`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_phone`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_ship_city`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_postcode`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_carrier`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_weight`),type:e(`story.transfer_type_number`)},{title:e(`story.transfer_col_items`),type:e(`story.transfer_type_number`)},{title:e(`story.transfer_col_subtotal`),type:e(`story.transfer_type_money`)},{title:e(`story.transfer_col_discount`),type:e(`story.transfer_type_money`)},{title:e(`story.transfer_col_tax`),type:e(`story.transfer_type_money`)},{title:e(`story.transfer_col_shipping_fee`),type:e(`story.transfer_type_money`)},{title:e(`story.transfer_col_refunded`),type:e(`story.transfer_type_flag`)},{title:e(`story.transfer_col_channel`),type:e(`story.transfer_type_text`)},{title:e(`story.transfer_col_warehouse`),type:e(`story.transfer_type_text`)}].map((e,t)=>({key:t.toString(),title:e.title,description:e.type,disabled:e.locked===!0}))},x=e=>{let{t}=l(`form`),n=b(),r={noData:t(`transfer.no_data`),moveToTarget:t(`transfer.move_to_target`),moveToSource:t(`transfer.move_to_source`),statusMovedToTarget:e=>t(`transfer.status_moved_to_target`,{count:e}),statusMovedToSource:e=>t(`transfer.status_moved_to_source`,{count:e})};return h.jsx(f,{...e,dataSource:n,targetKeys:[`1`,`3`,`5`],labels:r,titles:[t(`transfer.source`),t(`transfer.target`)]})},S={render:e=>h.jsx(x,{...e})},C=()=>{let{t:e}=l(`form`),t=b(),[n,r]=m.useState([`1`,`2`]),i={noData:e(`transfer.no_data`),moveToTarget:e(`transfer.move_to_target`),moveToSource:e(`transfer.move_to_source`),statusMovedToTarget:t=>e(`transfer.status_moved_to_target`,{count:t}),statusMovedToSource:t=>e(`transfer.status_moved_to_source`,{count:t})};return h.jsx(f,{dataSource:t,targetKeys:n,onChange:e=>r(e),labels:i,titles:[e(`transfer.source`),e(`transfer.target`)]})},w={render:()=>h.jsx(C,{}),play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`option`,{name:`Tracking number`});await _.click(n);let r=t.getByRole(`button`,{name:`Move to selected`});await _.click(r);let[i,a]=t.getAllByRole(`listbox`);await g(v(a).getByRole(`option`,{name:`Tracking number`})).toBeInTheDocument(),await g(v(i).queryByRole(`option`,{name:`Tracking number`})).not.toBeInTheDocument()}},T=e=>{let{t}=l([`docs_stories_common`,`form`]),n=b(),r={noData:t(`form:transfer.no_data`),moveToTarget:t(`form:transfer.move_to_target`),moveToSource:t(`form:transfer.move_to_source`),statusMovedToTarget:e=>t(`form:transfer.status_moved_to_target`,{count:e}),statusMovedToSource:e=>t(`form:transfer.status_moved_to_source`,{count:e})};return h.jsx(f,{...e,dataSource:n,titles:[t(`docs_stories_common:story.transfer_available`),t(`docs_stories_common:story.transfer_selected`)],targetKeys:[`10`,`11`],labels:r})},E={render:e=>h.jsx(T,{...e})},D=e=>{let t=b();return h.jsx(f,{...e,dataSource:t,disabled:!0,targetKeys:[`1`,`2`]})},O={render:e=>h.jsx(D,{...e})},k={render:function(e){let{t}=l(a),n=[{key:`1`,title:t(`story.transfer_long_title`),description:t(`story.transfer_long_desc`)},{key:`2`,title:t(`story.transfer_short_title`),description:t(`story.transfer_short_desc`)}];return h.jsx(f,{...e,dataSource:n,titles:[`Very Long Title for the Source Panel Header`,`Very Long Title for the Target Panel Header`]})}},A=[`Default`,`Controlled`,`CustomTitles`,`Disabled`,`LongText`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => <DefaultTransfer {...args} />,
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <TransferWrapper />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 左パネルに残っている最初の「外せる列」（dataSource の index 3）。
    // キー 1・2 は TransferWrapper の既定で target 側にある。
    // 文言の span は \`pointer-events: none\`（クリックは行＝option が受ける）なので、行を引いて押す。
    // 以前は span を \`getByText\` で引いており、userEvent が「押せない要素」として例外を投げていた
    // ── play はどの CI でも検査されていなかったので、黙って落ち続けていた。
    const trackingColumn = canvas.getByRole("option", { name: "Tracking number" });
    await userEvent.click(trackingColumn);

    // Move to right
    const moveToRightButton = canvas.getByRole("button", { name: "Move to selected" });
    await userEvent.click(moveToRightButton);

    // 右パネルへ移ったことの確認（"Target" という見出しは翻訳されるため、
    // パネル名ではなく列名の存在で見る）。
    // 以前は「文書のどこかにある」だけを見ていて、移動に失敗しても通っていた。
    // 左（1 つ目の listbox）から消え、右（2 つ目）に入ったことを見る。
    const [source, target] = canvas.getAllByRole("listbox");
    await expect(within(target).getByRole("option", { name: "Tracking number" })).toBeInTheDocument();
    await expect(within(source).queryByRole("option", { name: "Tracking number" })).not.toBeInTheDocument();
  },
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: (args) => <CustomTitlesTransfer {...args} />,
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (args) => <DisabledTransfer {...args} />,
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const dataSource = [
      {
        key: "1",
        title: t("story.transfer_long_title"),
        description: t("story.transfer_long_desc"),
      },
      {
        key: "2",
        title: t("story.transfer_short_title"),
        description: t("story.transfer_short_desc"),
      },
    ];
    return <Transfer {...args} dataSource={dataSource} titles={["Very Long Title for the Source Panel Header", "Very Long Title for the Target Panel Header"]} />;
  },
}`,...k.parameters?.docs?.source}}}})))()}export{p as a,O as i,E as n,j as o,S as r,w as t};