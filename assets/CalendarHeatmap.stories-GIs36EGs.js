"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Label-DWx_wDdq.js";import{n as d,t as f}from"./CalendarHeatmap-Dfl4nAsx.js";var p=r({Default:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=n((()=>{m=a(e(),1),s(),i(),d(),l(),h=u(),g={title:`Components/Visualization/CalendarHeatmap`,component:f,parameters:{layout:`centered`},argTypes:{asChild:{control:`boolean`}}},_=a=>{let n=[],r=new Date(Date.UTC(a,11,31));for(let u=new Date(Date.UTC(a,0,1));u<=r;u.setUTCDate(u.getUTCDate()+1))n.push({date:u.toISOString().split(`T`)[0],count:(u.getUTCDate()+u.getUTCMonth())%10});return n},v={render:function(a){let{t:n}=o(c),r=new Date().getFullYear(),u=m.useMemo(()=>_(r),[r]);return h.jsx(t,{label:n(`story.heatmap_label`),children:h.jsx(f,{...a,data:u,year:r})})}},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const currentYear = new Date().getFullYear();
    const mockData = React.useMemo(() => generateMockData(currentYear), [currentYear]);

    return (
      <Label label={t("story.heatmap_label")}>
        <CalendarHeatmap {...args} data={mockData} year={currentYear} />
      </Label>
    );
  },
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};