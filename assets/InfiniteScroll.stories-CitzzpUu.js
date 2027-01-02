"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l,Bn as g,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./useWimTranslation-KoqX3-0w.js";import{n as f,t as p}from"./Stack-DvKwdXtM.js";import{n as m,t as h}from"./Card-DFtHEr78.js";import{i,n as _,t as v}from"./useAnnounce-DNYmxvVf.js";import{n as y,t as b}from"./data-display-Ce5zw3Cq.js";import{n as x,t as S}from"./Spinner-xxABxj6x.js";var C,w,T;function E(){return(E=n((()=>{C=`_root_m60k5_2`,w=`_loader_m60k5_5`,T={root:C,loader:w}})))()}var D,O,k,A;function j(){return(j=n((()=>{D=a(e(),1),O=a(t(),1),d(),y(),_(),x(),E(),k=l(),A=({children:a,hasMore:n=!1,loading:r=!1,onLoadMore:l,loader:g,threshold:e=250,className:o,container:s})=>{let c=D.useRef(null),{t}=u(b),{ref:d,region:f}=i(r),p=D.useCallback(a=>{let[g]=a;g.isIntersecting&&n&&!r&&l()},[n,r,l]);return D.useEffect(()=>{let a={root:s?.current||null,rootMargin:`0px 0px ${e}px 0px`,threshold:0},n=new IntersectionObserver(p,a),r=c.current;return r&&n.observe(r),()=>{r&&n.unobserve(r)}},[p,s,e]),k.jsxs(`div`,{className:(0,O.default)(`wim-infinite-scroll`,T.root,o),children:[f,a,r&&k.jsx(`div`,{ref:d,className:T.loader,children:k.jsx(v.Provider,{value:!0,children:g??k.jsx(S,{size:`sm`,label:t(`infinite_scroll.loading`)})})}),n&&k.jsx(`div`,{ref:c,className:T.loader})]})}})))()}var M=r({Default:()=>I,__namedExportsOrder:()=>L,default:()=>F}),N,P,F,I,L;function R(){return(R=n((()=>{N=a(e(),1),s(),g(),m(),j(),f(),P=l(),F={title:`Components/Utilities/InfiniteScroll`,component:A,parameters:{layout:`fullscreen`}},I={render:a=>{let{t:n}=o(c),[r,l]=N.useState(Array.from({length:20},(a,r)=>n(`story.infscroll_episode`,{index:r+1}))),[g,e]=N.useState(!1),[s,t]=N.useState(!0),u=()=>{!g&&s&&(e(!0),setTimeout(()=>{let a=Array.from({length:10},(a,l)=>n(`story.infscroll_episode`,{index:r.length+l+1}));l(n=>[...n,...a]),e(!1),r.length>50&&t(!1)},1e3))};return P.jsx(`div`,{tabIndex:0,style:{height:`400px`,overflowY:`auto`,padding:`20px`},children:P.jsx(A,{...a,loading:g,hasMore:s,onLoadMore:u,children:P.jsx(p,{gap:`md`,children:r.map(a=>P.jsx(h,{padding:`md`,children:a},a))})})})}},L=[`Default`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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