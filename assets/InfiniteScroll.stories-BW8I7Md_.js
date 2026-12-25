"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./useWimTranslation-BXM5aynp.js";import{n as f,t as p}from"./Stack-CClPRfWx.js";import{n as m,t as h}from"./Card-O721pBic.js";import{i as g,n as _,t as v}from"./useAnnounce-CR4r8yrZ.js";import{n as y,t as b}from"./data-display-bQYcNrjG.js";import{n as x,t as S}from"./Spinner-Q_WgUfOt.js";var C,w,T;function E(){return(E=t((()=>{C=`_root_m60k5_2`,w=`_loader_m60k5_5`,T={root:C,loader:w}})))()}var D,O,k,A;function j(){return(j=t((()=>{D=e(a(),1),O=e(l(),1),d(),y(),_(),x(),E(),k=i(),A=({children:e,hasMore:t=!1,loading:n=!1,onLoadMore:r,loader:i,threshold:a=250,className:o,container:s})=>{let c=D.useRef(null),{t:l}=u(b),{ref:d,region:f}=g(n),p=D.useCallback(e=>{let[n]=e;n.isIntersecting&&t&&r()},[t,r]);return D.useEffect(()=>{let e={root:s?.current||null,rootMargin:`0px 0px ${a}px 0px`,threshold:0},t=new IntersectionObserver(p,e),n=c.current;return n&&t.observe(n),()=>{n&&t.unobserve(n)}},[p,s,a]),k.jsxs(`div`,{className:(0,O.default)(`wim-infinite-scroll`,T.root,o),children:[f,e,n&&k.jsx(`div`,{ref:d,className:T.loader,children:k.jsx(v.Provider,{value:!0,children:i??k.jsx(S,{size:`sm`,label:l(`infinite_scroll.loading`)})})}),t&&k.jsx(`div`,{ref:c,className:T.loader})]})}})))()}var M=n({Default:()=>I,__namedExportsOrder:()=>L,default:()=>F}),N,P,F,I,L;function R(){return(R=t((()=>{N=e(a(),1),c(),o(),m(),j(),f(),P=i(),F={title:`Components/Utilities/InfiniteScroll`,component:A,parameters:{layout:`fullscreen`}},I={render:e=>{let{t}=s(r),[n,i]=N.useState(Array.from({length:20},(e,n)=>t(`story.infscroll_episode`,{index:n+1}))),[a,o]=N.useState(!1),[c,l]=N.useState(!0),u=()=>{!a&&c&&(o(!0),setTimeout(()=>{let e=Array.from({length:10},(e,r)=>t(`story.infscroll_episode`,{index:n.length+r+1}));i(t=>[...t,...e]),o(!1),n.length>50&&l(!1)},1e3))};return P.jsx(`div`,{tabIndex:0,style:{height:`400px`,overflowY:`auto`,padding:`20px`},children:P.jsx(A,{...e,loading:a,hasMore:c,onLoadMore:u,children:P.jsx(p,{gap:`md`,children:n.map(e=>P.jsx(h,{padding:`md`,children:e},e))})})})}},L=[`Default`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [items, setItems] = useState(
      Array.from({ length: 20 }, (_, i) => t("story.infscroll_episode", { index: i + 1 })),
    );
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadMore = () => {
      if (loading || !hasMore) return;
      setLoading(true);
      setTimeout(() => {
        const newItems = Array.from(
          { length: 10 },
          (_, i) => t("story.infscroll_episode", { index: items.length + i + 1 }),
        );
        setItems((prev) => [...prev, ...newItems]);
        setLoading(false);
        if (items.length > 50) {
          setHasMore(false);
        }
      }, 1000);
    };

    return (
      <div tabIndex={0} style={{ height: "400px", overflowY: "auto", padding: "20px" }}>
        <InfiniteScroll
          {...args}
          loading={loading}
          hasMore={hasMore}
          onLoadMore={loadMore}
        >
          <Stack gap="md">
            {items.map((item) => (
              <Card key={item} padding="md">
                {item}
              </Card>
            ))}
          </Stack>
        </InfiniteScroll>
      </div>
    );
  },
}`,...I.parameters?.docs?.source}}}})))()}export{M as n,R as r,I as t};