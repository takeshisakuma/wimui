"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Stack-DvKwdXtM.js";import{n as u,t as d}from"./Text-DakNlzSq.js";import{n as f,t as p}from"./ImageCropper-Bd5ezl4G.js";var m=r({Circular:()=>b,CropResult:()=>x,Default:()=>v,Landscape:()=>y,__namedExportsOrder:()=>S,default:()=>_}),h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{h=i(),o(),c(),u(),f(),l(),g=e(),_={title:`Components/Advanced Inputs/ImageCropper`,component:p,parameters:{layout:`centered`},argTypes:{showApplyButton:{control:`boolean`},showRotation:{control:`boolean`},showZoom:{control:`boolean`},aspectRatio:{control:`number`}}},v={args:{src:`./images/sample-landscape.png`,aspectRatio:1,onCrop:n=>console.log(`Cropped data:`,n),onApply:n=>console.log(`Applied crop:`,n)}},y={args:{src:`./images/sample-landscape.png`,aspectRatio:16/9,onApply:n=>console.log(`Applied landscape crop:`,n)}},b={args:{src:`./images/sample-landscape.png`,aspectRatio:1,circular:!0,onApply:n=>console.log(`Applied circular crop:`,n)}},x={args:{src:`./images/sample-landscape.png`,aspectRatio:1},render:function(n){let{t:r}=a(s),[e,l]=h.useState(null);return g.jsxs(t,{gap:`md`,children:[g.jsx(p,{...n,onApply:(n,r)=>l({dataUrl:n,detail:r})}),e&&g.jsxs(t,{gap:`sm`,children:[g.jsx(`img`,{src:e.dataUrl,alt:r(`story.imagecropper_result_alt`),"data-testid":`crop-output`}),g.jsx(d,{size:`sm`,"data-testid":`crop-detail`,"data-detail":JSON.stringify(e.detail),children:r(`story.imagecropper_result_size`,{width:e.detail.width,height:e.detail.height})})]})]})}},S=[`Default`,`Landscape`,`Circular`,`CropResult`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    src: "./images/sample-landscape.png",
    aspectRatio: 1,
    onCrop: (data) => console.log("Cropped data:", data),
    onApply: (data) => console.log("Applied crop:", data),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    src: "./images/sample-landscape.png",
    aspectRatio: 16 / 9,
    onApply: (data) => console.log("Applied landscape crop:", data),
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    src: "./images/sample-landscape.png",
    aspectRatio: 1,
    circular: true,
    onApply: (data) => console.log("Applied circular crop:", data),
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    src: "./images/sample-landscape.png",
    aspectRatio: 1,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [result, setResult] = useState<{ dataUrl: string; detail: ImageCropDetail } | null>(null);
    return (
      <Stack gap="md">
        <ImageCropper {...args} onApply={(dataUrl, detail) => setResult({ dataUrl, detail })} />
        {result && (
          <Stack gap="sm">
            <img src={result.dataUrl} alt={t("story.imagecropper_result_alt")} data-testid="crop-output" />
            <Text size="sm" data-testid="crop-detail" data-detail={JSON.stringify(result.detail)}>
              {t("story.imagecropper_result_size", { width: result.detail.width, height: result.detail.height })}
            </Text>
          </Stack>
        )}
      </Stack>
    );
  },
}`,...x.parameters?.docs?.source},description:{story:"切り抜いた結果を、その場に出す。`onApply` には、切り抜いた画像（data URL）と、切り抜きの数値が渡る。\n出力は元の画像の解像度で、`maxOutputSize` で長いほうの辺の上限を決められる。",...x.parameters?.docs?.description}}}})))()}export{y as a,m as i,x as n,C as o,v as r,b as t};