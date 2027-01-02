"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Label-DWx_wDdq.js";import{n as d,t as f}from"./SearchInput-D2CYMaK5.js";var p=r({Default:()=>_,Ghost:()=>y,SmartSearchWithAI_Example:()=>v,__namedExportsOrder:()=>b,default:()=>g}),m,h,g,_,v,y,b;function x(){return(x=n((()=>{m=a(e(),1),s(),i(),l(),d(),h=u(),g={title:`Components/Basic Inputs/SearchInput`,component:f,tags:[],args:{disabled:!1},argTypes:{disabled:{control:`boolean`}}},_={render:function(a){let{t:n}=o(c);return h.jsx(t,{label:n(`doc.search`),children:h.jsx(f,{...a,placeholder:n(`story.searchinput_placeholder`)})})}},v={render:function(a){let{t:n}=o(c),[r,u]=m.useState(``),[i,e]=m.useState([]),[s,l]=m.useState(!1),d=async a=>{u(a),a.trim()?(l(!0),await new Promise(a=>setTimeout(a,800)),e([n(`components:smart.search_result_1`,{val:a}),n(`components:smart.search_result_2`,{val:a}),n(`components:smart.search_match`,{val:a})]),l(!1)):e([])};return h.jsxs(`div`,{style:{width:`min(400px, 100%)`},children:[h.jsx(t,{label:n(`components:smart.search_ai_title`),children:h.jsxs(`div`,{style:{position:`relative`},children:[h.jsx(f,{...a,width:400,value:r,onChange:a=>d(a.target.value),placeholder:n(`components:smart.search_placeholder`)}),s&&h.jsx(`div`,{style:{position:`absolute`,right:40,top:`50%`,transform:`translateY(-50%)`,fontSize:12,color:`var(--wim-color-text-secondary)`},children:n(`components:smart.search_thinking`)})]})}),i.length>0&&h.jsxs(`div`,{style:{marginTop:8,padding:12,border:`1px solid var(--wim-color-border)`,borderRadius:8,background:`var(--wim-color-surface-variant)`},children:[h.jsx(`div`,{style:{fontSize:12,fontWeight:`bold`,marginBottom:8,color:`var(--wim-color-text-accent)`},children:n(`components:smart.search_suggestions`)}),h.jsx(`ul`,{style:{margin:0,paddingLeft:20,fontSize:14},children:i.map((a,n)=>h.jsx(`li`,{style:{padding:`4px 0`},children:a},n))})]})]})}},y={..._,args:{..._.args,variant:`ghost`}},b=[`Default`,`SmartSearchWithAI_Example`,`Ghost`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("doc.search")}>
        <SearchInput {...args} placeholder={t("story.searchinput_placeholder")} />
      </Label>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [query, setQuery] = React.useState("");
    const [suggestions, setSuggestions] = React.useState<string[]>([]);
    const [isSearching, setIsSearching] = React.useState(false);

    // Simulated AI semantic search
    const handleSearch = async (val: string) => {
      setQuery(val);
      if (!val.trim()) {
        setSuggestions([]);
        return;
      }
      setIsSearching(true);
      // Simulate API call to Google Generative AI or embeddings search
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSuggestions([
        t("components:smart.search_result_1", { val }),
        t("components:smart.search_result_2", { val }),
        t("components:smart.search_match", { val }),
      ]);
      setIsSearching(false);
    };

    return (
      <div style={{ width: "min(400px, 100%)" }}>
        <Label label={t("components:smart.search_ai_title")}>
          <div style={{ position: "relative" }}>
            <SearchInput
              {...args}
              width={400}
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={t("components:smart.search_placeholder")}
            />
            {isSearching && (
              <div style={{ position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: "var(--wim-color-text-secondary)" }}>
                {t("components:smart.search_thinking")}
              </div>
            )}
          </div>
        </Label>
        {suggestions.length > 0 && (
          <div style={{ marginTop: 8, padding: 12, border: "1px solid var(--wim-color-border)", borderRadius: 8, background: "var(--wim-color-surface-variant)" }}>
            <div style={{ fontSize: 12, fontWeight: "bold", marginBottom: 8, color: "var(--wim-color-text-accent)" }}>
              {t("components:smart.search_suggestions")}
            </div>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14 }}>
              {suggestions.map((s, i) => (
                <li key={i} style={{ padding: "4px 0" }}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, variant: "ghost" },
}`,...y.parameters?.docs?.source}}}})))()}export{x as i,y as n,p as r,_ as t};