"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as o,Ir as i}from"./iframe-D8bTw1uu.js";import{n as e,t}from"./Pagination-6_D92zNL.js";var s=r({Default:()=>d,FullFeatures:()=>g,Interactive:()=>h,LargeSiblingCount:()=>m,ManyPages:()=>p,WidePages:()=>f,__namedExportsOrder:()=>_,default:()=>u}),c,l,u,d,f,p,m,h,g,_;function v(){return(v=n((()=>{c=a(i(),1),e(),l=o(),u={title:`Components/Navigation Elements/Pagination`,component:t,parameters:{layout:`padded`},tags:[],argTypes:{total:{control:`number`},pageSize:{control:`number`},current:{control:`number`},siblingCount:{control:`number`},hideOnSinglePage:{control:`boolean`}}},d={render:a=>l.jsx(t,{...a}),args:{total:50,current:1,pageSize:10}},f={render:a=>l.jsx(t,{...a}),args:{total:47,current:3,pageSize:8}},p={render:a=>l.jsx(t,{...a}),args:{total:1e3,current:5,pageSize:10}},m={render:a=>l.jsx(t,{...a}),args:{total:1e3,current:10,pageSize:10,siblingCount:2}},h={render:a=>{let[n,r]=c.useState(1);return l.jsx(t,{...a,current:n,onChange:a=>r(a)})},args:{total:100,pageSize:10}},g={render:a=>{let[n,r]=c.useState(1),[o,i]=c.useState(10);return l.jsx(t,{...a,current:n,pageSize:o,onChange:a=>r(a),onPageSizeChange:a=>i(a)})},args:{total:100,showSizeChanger:!0,showQuickJumper:!0,showTotal:a=>`Total ${a} items`}},_=[`Default`,`WidePages`,`ManyPages`,`LargeSiblingCount`,`Interactive`,`FullFeatures`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    return <Pagination {...args} />;
  },
  args: {
    total: 50,
    current: 1,
    pageSize: 10,
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    return <Pagination {...args} />;
  },
  args: {
    total: 47,
    current: 3,
    pageSize: 8,
  },
}`,...f.parameters?.docs?.source},description:{story:`Wide: page numbers, not the mobile "1 / 2" (T188).`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    return <Pagination {...args} />;
  },
  args: {
    total: 1000,
    current: 5,
    pageSize: 10,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    return <Pagination {...args} />;
  },
  args: {
    total: 1000,
    current: 10,
    pageSize: 10,
    siblingCount: 2,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const [currentPage, setCurrentPage] = useState(1);
    return (
      <Pagination
        {...args}
        current={currentPage}
        onChange={(page) => setCurrentPage(page)}
      />
    );
  },
  args: {
    total: 100,
    pageSize: 10,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const [current, setCurrent] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    return (
      <Pagination
        {...args}
        current={current}
        pageSize={pageSize}
        onChange={(page) => setCurrent(page)}
        onPageSizeChange={(size) => setPageSize(size)}
      />
    );
  },
  args: {
    total: 100,
    showSizeChanger: true,
    showQuickJumper: true,
    showTotal: (total) => \`Total \${total} items\`,
  },
}`,...g.parameters?.docs?.source}}}})))()}export{s as a,p as i,h as n,v as o,m as r,d as t};