"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Label-CIu_yimF.js";import{n as d,t as f}from"./CalendarHeatmap-DpEuJaJi.js";var p=n({Default:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=t((()=>{m=e(a(),1),c(),o(),d(),l(),h=i(),g={title:`Components/Visualization/CalendarHeatmap`,component:f,parameters:{layout:`centered`},argTypes:{asChild:{control:`boolean`}}},_=e=>{let t=[],n=new Date(Date.UTC(e,11,31));for(let r=new Date(Date.UTC(e,0,1));r<=n;r.setUTCDate(r.getUTCDate()+1))t.push({date:r.toISOString().split(`T`)[0],count:(r.getUTCDate()+r.getUTCMonth())%10});return t},v={render:function(e){let{t}=s(r),n=new Date().getFullYear(),i=m.useMemo(()=>_(n),[n]);return h.jsx(u,{label:t(`story.heatmap_label`),children:h.jsx(f,{...e,data:i,year:n})})}},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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