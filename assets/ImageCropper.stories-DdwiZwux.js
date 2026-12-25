"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Stack-CClPRfWx.js";import{n as u,t as d}from"./Text-BEOToWRc.js";import{n as f,t as p}from"./ImageCropper-DYJJ5Fi0.js";var m=t({Circular:()=>b,CropResult:()=>x,Default:()=>v,Landscape:()=>y,__namedExportsOrder:()=>S,default:()=>_}),h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{h=i(),s(),c(),u(),f(),a(),g=r(),_={title:`Components/Advanced Inputs/ImageCropper`,component:p,parameters:{layout:`centered`},argTypes:{showApplyButton:{control:`boolean`},showRotation:{control:`boolean`},showZoom:{control:`boolean`},aspectRatio:{control:`number`}}},v={args:{src:`./images/sample-landscape.png`,aspectRatio:1,onCrop:e=>console.log(`Cropped data:`,e),onApply:e=>console.log(`Applied crop:`,e)}},y={args:{src:`./images/sample-landscape.png`,aspectRatio:16/9,onApply:e=>console.log(`Applied landscape crop:`,e)}},b={args:{src:`./images/sample-landscape.png`,aspectRatio:1,circular:!0,onApply:e=>console.log(`Applied circular crop:`,e)}},x={args:{src:`./images/sample-landscape.png`,aspectRatio:1},render:function(e){let{t}=o(n),[r,i]=h.useState(null);return g.jsxs(l,{gap:`md`,children:[g.jsx(p,{...e,onApply:(e,t)=>i({dataUrl:e,detail:t})}),r&&g.jsxs(l,{gap:`sm`,children:[g.jsx(`img`,{src:r.dataUrl,alt:t(`story.imagecropper_result_alt`),"data-testid":`crop-output`}),g.jsx(d,{size:`sm`,"data-testid":`crop-detail`,"data-detail":JSON.stringify(r.detail),children:t(`story.imagecropper_result_size`,{width:r.detail.width,height:r.detail.height})})]})]})}},S=[`Default`,`Landscape`,`Circular`,`CropResult`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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