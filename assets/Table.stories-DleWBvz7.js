"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as r,Bn as i,Ir as a,Un as o,Vn as g,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t as u}from"./IconButton-Bq_W5p-k.js";import{n as d,t as f}from"./Badge-G7Cd6rks.js";import{n as p,t as m}from"./Checkbox-Cf45IPi4.js";import{r as h,s}from"./Table-1L8d3GUk.js";var _=n({Bordered:()=>T,Default:()=>C,FullWidth:()=>D,HiddenScrollbar:()=>N,Hoverable:()=>E,MobileCard:()=>P,MobileCardWithCaption:()=>L,MobileCardWithFooter:()=>I,RowSelection:()=>A,Sortable:()=>k,StickyHeader:()=>j,Striped:()=>w,SubtleScrollbar:()=>M,WithActions:()=>O,WithFooter:()=>F,__namedExportsOrder:()=>R,default:()=>b}),v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=t((()=>{v=e(a(),1),g(),i(),d(),p(),l(),s(),y=r(),b={title:`Components/Data Structures/Table`,component:h,tags:[],argTypes:{striped:{control:`boolean`},bordered:{control:`boolean`},hoverable:{control:`boolean`},fullWidth:{control:`boolean`},stickyHeader:{control:`boolean`},scrollbar:{control:`select`,options:[`default`,`subtle`,`hidden`]},height:{control:`text`},maxHeight:{control:`text`}}},x=()=>{let{t:e}=o(c);return[{id:1,name:`Priya Nair`,email:`priya@example.com`,intent:e(`story.table_active`),role:e(`story.table_admin`)},{id:2,name:`Marcus Bell`,email:`marcus@example.com`,intent:e(`story.table_inactive`),role:e(`story.table_user`)},{id:3,name:`Yuki Tanaka`,email:`yuki@example.com`,intent:e(`story.table_active`),role:e(`story.table_editor`)},{id:4,name:`Sofia Rossi`,email:`sofia@example.com`,intent:e(`story.table_pending`),role:e(`story.table_user`)}]},S=()=>{let{t:e}=o(c);return Array.from({length:30}).map((t,n)=>({id:n+1,name:`${e(`story.table_user`)} ${n+1}`,email:`user${n+1}@example.com`,role:n%3==0?e(`story.table_admin`):e(`story.table_member`),intent:n%2==0?e(`story.table_active`):e(`story.table_inactive`)}))},C={render:function(e){let{t}=o(c),n=x();return y.jsxs(h,{...e,children:[y.jsx(h.Header,{children:y.jsxs(h.Row,{children:[y.jsx(h.Head,{children:t(`story.table_name`)}),y.jsx(h.Head,{children:t(`story.table_email`)}),y.jsx(h.Head,{children:t(`story.table_role`)}),y.jsx(h.Head,{children:t(`story.table_status`)})]})}),y.jsx(h.Body,{children:n.map(e=>y.jsxs(h.Row,{children:[y.jsx(h.Cell,{label:t(`story.table_name`),children:e.name}),y.jsx(h.Cell,{label:t(`story.table_email`),children:e.email}),y.jsx(h.Cell,{label:t(`story.table_role`),children:e.role}),y.jsx(h.Cell,{label:t(`story.table_status`),children:y.jsx(f,{content:e.intent,size:`sm`,color:e.intent===t(`story.table_active`)?`primary`:`neutral`})})]},e.id))})]})}},w={...C,args:{striped:!0}},T={...C,args:{bordered:!0}},E={...C,args:{hoverable:!0}},D={...C,args:{fullWidth:!0}},O={render:function(e){let{t}=o(c),n=x();return y.jsxs(h,{...e,fullWidth:!0,children:[y.jsx(h.Header,{children:y.jsxs(h.Row,{children:[y.jsx(h.Head,{children:t(`story.table_name`)}),y.jsx(h.Head,{children:t(`story.table_email`)}),y.jsx(h.Head,{style:{width:`1%`,whiteSpace:`nowrap`},children:t(`story.table_actions`)})]})}),y.jsx(h.Body,{children:n.slice(0,2).map(e=>y.jsxs(h.Row,{children:[y.jsx(h.Cell,{label:t(`story.table_name`),children:e.name}),y.jsx(h.Cell,{label:t(`story.table_email`),children:e.email}),y.jsx(h.Cell,{label:t(`story.table_actions`),children:y.jsxs(`div`,{style:{display:`flex`,gap:`4px`,justifyContent:`flex-start`},children:[y.jsx(u,{iconName:`EditIcon`,"aria-label":t(`story.dropdown_edit`),size:`sm`,variant:`ghost`}),y.jsx(u,{iconName:`TrashIcon`,"aria-label":t(`story.dropdown_delete`),size:`sm`,variant:`ghost`,intent:`danger`})]})})]},e.id))})]})}},k={render:function(e){let{t}=o(c),n=S(),[r,i]=v.useState({key:`id`,direction:`asc`}),[a,g]=v.useState(n),l=e=>{let t=`asc`;if(r.key===e&&(r.direction===`asc`?t=`desc`:r.direction===`desc`&&(t=`none`)),i({key:e,direction:t}),t===`none`)g(n);else{let r=[...n].sort((n,r)=>{let i=n[e],a=r[e];return String(i)<String(a)?t===`asc`?-1:1:String(i)>String(a)?t===`asc`?1:-1:0});g(r)}};return y.jsxs(h,{...e,fullWidth:!0,children:[y.jsx(h.Header,{children:y.jsxs(h.Row,{children:[y.jsx(h.Head,{sortable:!0,sortDirection:r.key===`id`?r.direction:`none`,onSort:()=>l(`id`),children:t(`story.table_id`)}),y.jsx(h.Head,{sortable:!0,sortDirection:r.key===`name`?r.direction:`none`,onSort:()=>l(`name`),children:t(`story.table_name`)}),y.jsx(h.Head,{sortable:!0,sortDirection:r.key===`email`?r.direction:`none`,onSort:()=>l(`email`),children:t(`story.table_email`)}),y.jsx(h.Head,{children:t(`story.table_role`)})]})}),y.jsx(h.Body,{children:a.slice(0,10).map(e=>y.jsxs(h.Row,{children:[y.jsx(h.Cell,{label:t(`story.table_id`),children:e.id}),y.jsx(h.Cell,{label:t(`story.table_name`),children:e.name}),y.jsx(h.Cell,{label:t(`story.table_email`),children:e.email}),y.jsx(h.Cell,{label:t(`story.table_role`),children:e.role})]},e.id))})]})}},A={render:function(e){let{t}=o(c),n=S(),[r,i]=v.useState([]),a=r.length===5,g=r.length>0&&r.length<5,l=()=>{i(a?[]:[1,2,3,4,5])},u=e=>{r.includes(e)?i(r.filter(t=>t!==e)):i([...r,e])};return y.jsxs(h,{...e,fullWidth:!0,children:[y.jsx(h.Header,{children:y.jsxs(h.Row,{children:[y.jsx(h.Head,{selection:!0,"aria-label":t(`story.table_select_all`),children:y.jsx(m,{checked:a,indeterminate:g,onChange:l,"aria-label":t(`story.table_select_all`)})}),y.jsx(h.Head,{children:t(`story.table_id`)}),y.jsx(h.Head,{children:t(`story.table_name`)}),y.jsx(h.Head,{children:t(`story.table_email`)})]})}),y.jsx(h.Body,{children:n.slice(0,5).map(e=>y.jsxs(h.Row,{selected:r.includes(e.id),children:[y.jsx(h.Cell,{selection:!0,children:y.jsx(m,{checked:r.includes(e.id),onChange:()=>u(e.id),"aria-label":t(`story.table_select_row_named`,{name:e.name})})}),y.jsx(h.Cell,{label:t(`story.table_id`),children:e.id}),y.jsx(h.Cell,{label:t(`story.table_name`),children:e.name}),y.jsx(h.Cell,{label:t(`story.table_email`),children:e.email})]},e.id))})]})}},j={render:function(e){let{t}=o(c),n=S();return y.jsxs(h,{...e,stickyHeader:!0,fullWidth:!0,maxHeight:`300px`,children:[y.jsx(h.Header,{children:y.jsxs(h.Row,{children:[y.jsx(h.Head,{children:t(`story.table_id`)}),y.jsx(h.Head,{children:t(`story.table_name`)}),y.jsx(h.Head,{children:t(`story.table_email`)}),y.jsx(h.Head,{children:t(`story.table_role`)})]})}),y.jsx(h.Body,{children:n.map(e=>y.jsxs(h.Row,{children:[y.jsx(h.Cell,{label:t(`story.table_id`),children:e.id}),y.jsx(h.Cell,{label:t(`story.table_name`),children:e.name}),y.jsx(h.Cell,{label:t(`story.table_email`),children:e.email}),y.jsx(h.Cell,{label:t(`story.table_role`),children:e.role})]},e.id))})]})}},M={...j,args:{scrollbar:`subtle`}},N={...j,args:{scrollbar:`hidden`}},P={render:function(e){let{t}=o(c),n=x();return y.jsxs(h,{...e,mobileCard:!0,fullWidth:!0,children:[y.jsx(h.Header,{children:y.jsxs(h.Row,{children:[y.jsx(h.Head,{children:t(`story.table_id`)}),y.jsx(h.Head,{children:t(`story.table_name`)}),y.jsx(h.Head,{children:t(`story.table_email`)}),y.jsx(h.Head,{children:t(`story.table_role`)}),y.jsx(h.Head,{children:t(`story.table_status`)})]})}),y.jsx(h.Body,{children:n.map(e=>y.jsxs(h.Row,{children:[y.jsx(h.Cell,{label:t(`story.table_id`),children:e.id}),y.jsx(h.Cell,{label:t(`story.table_name`),children:e.name}),y.jsx(h.Cell,{label:t(`story.table_email`),children:e.email}),y.jsx(h.Cell,{label:t(`story.table_role`),children:e.role}),y.jsx(h.Cell,{label:t(`story.table_status`),children:y.jsx(f,{content:e.intent,size:`sm`,color:e.intent===t(`story.table_active`)?`primary`:`neutral`})})]},e.id))})]})},globals:{viewport:{value:`mobile1`}}},F={args:{fullWidth:!0},render:function(e){let{t}=o(c),n=[t(`story.pivottable_product`),t(`story.pivottable_q1`),t(`story.pivottable_q2`)],r=[[t(`story.pivottable_drip`),412,388],[t(`story.pivottable_latte`),286,301]],i=e=>e===0?void 0:{textAlign:`right`};return y.jsxs(h,{...e,children:[y.jsx(h.Header,{children:y.jsx(h.Row,{children:n.map((e,t)=>y.jsx(h.Head,{style:i(t),children:e},e))})}),y.jsx(h.Body,{children:r.map(e=>y.jsx(h.Row,{children:e.map((e,t)=>y.jsx(h.Cell,{label:n[t],style:i(t),children:e},n[t]))},e[0]))}),y.jsx(h.Footer,{children:y.jsx(h.Row,{children:[t(`story.selectionbar_col_total`),698,689].map((e,t)=>y.jsx(h.Cell,{label:n[t],style:i(t),children:e},n[t]))})})]})}},I={...F,args:{fullWidth:!0,mobileCard:!0},decorators:[e=>y.jsx(`div`,{style:{maxWidth:360},children:y.jsx(e,{})})]},L={args:{fullWidth:!0,mobileCard:!0},decorators:I.decorators,render:function(e){let{t}=o(c);return y.jsxs(h,{...e,children:[y.jsx(`caption`,{children:t(`story.pivottable_caption`)}),y.jsx(h.Header,{children:y.jsxs(h.Row,{children:[y.jsx(h.Head,{children:t(`story.pivottable_product`)}),y.jsx(h.Head,{children:t(`story.pivottable_q1`)})]})}),y.jsx(h.Body,{children:y.jsxs(h.Row,{children:[y.jsx(h.Cell,{label:t(`story.pivottable_product`),children:t(`story.pivottable_drip`)}),y.jsx(h.Cell,{label:t(`story.pivottable_q1`),children:`412`})]})})]})}},R=[`Default`,`Striped`,`Bordered`,`Hoverable`,`FullWidth`,`WithActions`,`Sortable`,`RowSelection`,`StickyHeader`,`SubtleScrollbar`,`HiddenScrollbar`,`MobileCard`,`WithFooter`,`MobileCardWithFooter`,`MobileCardWithCaption`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const sampleData = useSampleData();
    return (
      <Table {...args}>
        <Table.Header>
          <Table.Row>
            <Table.Head>{t("story.table_name")}</Table.Head>
            <Table.Head>{t("story.table_email")}</Table.Head>
            <Table.Head>{t("story.table_role")}</Table.Head>
            <Table.Head>{t("story.table_status")}</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {sampleData.map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell label={t("story.table_name")}>{row.name}</Table.Cell>
              <Table.Cell label={t("story.table_email")}>
                {row.email}
              </Table.Cell>
              <Table.Cell label={t("story.table_role")}>{row.role}</Table.Cell>
              <Table.Cell label={t("story.table_status")}>
                <Badge
                  content={row.intent}
                  size="sm"
                  color={
                    row.intent === t("story.table_active")
                      ? "primary"
                      : "neutral"
                  }
                />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    striped: true,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    bordered: true,
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    hoverable: true,
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    fullWidth: true,
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const sampleData = useSampleData();
    return (
      <Table {...args} fullWidth={true}>
        <Table.Header>
          <Table.Row>
            <Table.Head>{t("story.table_name")}</Table.Head>
            <Table.Head>{t("story.table_email")}</Table.Head>
            <Table.Head style={{ width: "1%", whiteSpace: "nowrap" }}>
              {t("story.table_actions")}
            </Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {sampleData.slice(0, 2).map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell label={t("story.table_name")}>{row.name}</Table.Cell>
              <Table.Cell label={t("story.table_email")}>
                {row.email}
              </Table.Cell>
              <Table.Cell label={t("story.table_actions")}>
                <div
                  style={{
                    display: "flex",
                    gap: "4px",
                    justifyContent: "flex-start",
                  }}
                >
                  <IconButton
                    iconName="EditIcon"
                    aria-label={t("story.dropdown_edit")}
                    size="sm"
                    variant="ghost"
                  />
                  <IconButton
                    iconName="TrashIcon"
                    aria-label={t("story.dropdown_delete")}
                    size="sm"
                    variant="ghost"
                    intent="danger"
                  />
                </div>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const manyRows = useManyRows();
    const [sortConfig, setSortConfig] = React.useState<{
      key: string;
      direction: "asc" | "desc" | "none";
    }>({ key: "id", direction: "asc" });

    const [data, setData] = React.useState(manyRows);

    const handleSort = (key: string) => {
      let direction: "asc" | "desc" | "none" = "asc";
      if (sortConfig.key === key) {
        if (sortConfig.direction === "asc") direction = "desc";
        else if (sortConfig.direction === "desc") direction = "none";
      }

      setSortConfig({ key, direction });

      if (direction === "none") {
        setData(manyRows);
      } else {
        const sortedData = [...manyRows].sort((a, b) => {
          const aValue = (a as unknown as Record<string, unknown>)[key];
          const bValue = (b as unknown as Record<string, unknown>)[key];
          if (String(aValue) < String(bValue)) return direction === "asc" ? -1 : 1;
          if (String(aValue) > String(bValue)) return direction === "asc" ? 1 : -1;
          return 0;
        });
        setData(sortedData);
      }
    };

    return (
      <Table {...args} fullWidth>
        <Table.Header>
          <Table.Row>
            <Table.Head
              sortable
              sortDirection={
                sortConfig.key === "id" ? sortConfig.direction : "none"
              }
              onSort={() => handleSort("id")}
            >
              {t("story.table_id")}
            </Table.Head>
            <Table.Head
              sortable
              sortDirection={
                sortConfig.key === "name" ? sortConfig.direction : "none"
              }
              onSort={() => handleSort("name")}
            >
              {t("story.table_name")}
            </Table.Head>
            <Table.Head
              sortable
              sortDirection={
                sortConfig.key === "email" ? sortConfig.direction : "none"
              }
              onSort={() => handleSort("email")}
            >
              {t("story.table_email")}
            </Table.Head>
            <Table.Head>{t("story.table_role")}</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {data.slice(0, 10).map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell label={t("story.table_id")}>{row.id}</Table.Cell>
              <Table.Cell label={t("story.table_name")}>{row.name}</Table.Cell>
              <Table.Cell label={t("story.table_email")}>
                {row.email}
              </Table.Cell>
              <Table.Cell label={t("story.table_role")}>{row.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const manyRows = useManyRows();
    const [selectedIds, setSelectedIds] = React.useState<number[]>([]);

    const allSelected = selectedIds.length === 5;
    const indeterminate = selectedIds.length > 0 && selectedIds.length < 5;

    const toggleAll = () => {
      if (allSelected) {
        setSelectedIds([]);
      } else {
        setSelectedIds([1, 2, 3, 4, 5]);
      }
    };

    const toggleRow = (id: number) => {
      if (selectedIds.includes(id)) {
        setSelectedIds(selectedIds.filter((sid) => sid !== id));
      } else {
        setSelectedIds([...selectedIds, id]);
      }
    };

    return (
      <Table {...args} fullWidth>
        <Table.Header>
          <Table.Row>
            <Table.Head selection aria-label={t("story.table_select_all")}>
              <Checkbox
                checked={allSelected}
                indeterminate={indeterminate}
                onChange={toggleAll}
                aria-label={t("story.table_select_all")}
              />
            </Table.Head>
            <Table.Head>{t("story.table_id")}</Table.Head>
            <Table.Head>{t("story.table_name")}</Table.Head>
            <Table.Head>{t("story.table_email")}</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {manyRows.slice(0, 5).map((row) => (
            <Table.Row key={row.id} selected={selectedIds.includes(row.id)}>
              <Table.Cell selection>
                <Checkbox
                  checked={selectedIds.includes(row.id)}
                  onChange={() => toggleRow(row.id)}
                  aria-label={t("story.table_select_row_named", { name: row.name })}
                />
              </Table.Cell>
              <Table.Cell label={t("story.table_id")}>{row.id}</Table.Cell>
              <Table.Cell label={t("story.table_name")}>{row.name}</Table.Cell>
              <Table.Cell label={t("story.table_email")}>
                {row.email}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const manyRows = useManyRows();
    return (
      <Table {...args} stickyHeader={true} fullWidth={true} maxHeight="300px">
        <Table.Header>
          <Table.Row>
            <Table.Head>{t("story.table_id")}</Table.Head>
            <Table.Head>{t("story.table_name")}</Table.Head>
            <Table.Head>{t("story.table_email")}</Table.Head>
            <Table.Head>{t("story.table_role")}</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {manyRows.map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell label={t("story.table_id")}>{row.id}</Table.Cell>
              <Table.Cell label={t("story.table_name")}>{row.name}</Table.Cell>
              <Table.Cell label={t("story.table_email")}>
                {row.email}
              </Table.Cell>
              <Table.Cell label={t("story.table_role")}>{row.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...StickyHeader,
  args: {
    scrollbar: "subtle",
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...StickyHeader,
  args: {
    scrollbar: "hidden",
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const sampleData = useSampleData();
    return (
      <Table {...args} mobileCard={true} fullWidth={true}>
        <Table.Header>
          <Table.Row>
            <Table.Head>{t("story.table_id")}</Table.Head>
            <Table.Head>{t("story.table_name")}</Table.Head>
            <Table.Head>{t("story.table_email")}</Table.Head>
            <Table.Head>{t("story.table_role")}</Table.Head>
            <Table.Head>{t("story.table_status")}</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {sampleData.map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell label={t("story.table_id")}>{row.id}</Table.Cell>
              <Table.Cell label={t("story.table_name")}>{row.name}</Table.Cell>
              <Table.Cell label={t("story.table_email")}>
                {row.email}
              </Table.Cell>
              <Table.Cell label={t("story.table_role")}>{row.role}</Table.Cell>
              <Table.Cell label={t("story.table_status")}>
                <Badge
                  content={row.intent}
                  size="sm"
                  color={
                    row.intent === t("story.table_active")
                      ? "primary"
                      : "neutral"
                  }
                />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
  globals: { viewport: { value: "mobile1" } },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { fullWidth: true },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const columns = [t("story.pivottable_product"), t("story.pivottable_q1"), t("story.pivottable_q2")];
    const rows = [
      [t("story.pivottable_drip"), 412, 388],
      [t("story.pivottable_latte"), 286, 301],
    ];
    const align = (i: number) => (i === 0 ? undefined : { textAlign: "right" as const });
    return (
      <Table {...args}>
        <Table.Header>
          <Table.Row>
            {columns.map((column, i) => (
              <Table.Head key={column} style={align(i)}>
                {column}
              </Table.Head>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((row) => (
            <Table.Row key={row[0]}>
              {row.map((value, i) => (
                <Table.Cell key={columns[i]} label={columns[i]} style={align(i)}>
                  {value}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            {[t("story.selectionbar_col_total"), 698, 689].map((value, i) => (
              <Table.Cell key={columns[i]} label={columns[i]} style={align(i)}>
                {value}
              </Table.Cell>
            ))}
          </Table.Row>
        </Table.Footer>
      </Table>
    );
  },
}`,...F.parameters?.docs?.source},description:{story:`合計の行。数字の列は、見出しごと右に揃える`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...WithFooter,
  args: { fullWidth: true, mobileCard: true },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
}`,...I.parameters?.docs?.source},description:{story:`狭い幅では、合計の行も本文と同じカードになる。文書と比較画像でもカードになるよう、置く幅を狭める`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { fullWidth: true, mobileCard: true },
  decorators: MobileCardWithFooter.decorators,
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Table {...args}>
        <caption>{t("story.pivottable_caption")}</caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>{t("story.pivottable_product")}</Table.Head>
            <Table.Head>{t("story.pivottable_q1")}</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell label={t("story.pivottable_product")}>{t("story.pivottable_drip")}</Table.Cell>
            <Table.Cell label={t("story.pivottable_q1")}>412</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    );
  },
}`,...L.parameters?.docs?.source},description:{story:`表題があるとき。カードになっても、表題は 1 行の幅を使う`,...L.parameters?.docs?.description}}}})))()}export{L as a,k as c,M as d,_ as f,z as h,E as i,j as l,F as m,C as n,I as o,O as p,D as r,A as s,T as t,w as u};