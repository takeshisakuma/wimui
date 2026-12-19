"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./Button-BuF4krjw.js";import{i as d,n as f,r as p,t as m}from"./audiosample-DEYhph5s.js";var h=n({AutoPlay:()=>x,CustomControls:()=>C,Default:()=>y,FullFeatured:()=>w,PremiumFeatures:()=>T,Rounded:()=>S,WithCaption:()=>b,__namedExportsOrder:()=>E,default:()=>v}),g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{g=e(a(),1),f(),c(),o(),d(),l(),_=i(),v={title:`Components/Media/Audio`,component:p,parameters:{layout:`centered`},argTypes:{radius:{control:`select`,options:[`none`,`sm`,`md`,`lg`,`full`]}}},y={args:{src:m,controls:!0,radius:`none`}},b={render:function(e){let{t}=s(r);return _.jsx(p,{...e,caption:t(`story.audio_caption`)})},args:{src:m,controls:!0,radius:`none`}},x={args:{src:m,controls:!0,autoPlay:!0,muted:!0}},S={args:{src:m,customControls:!0,controls:!1,radius:`full`,shadow:!0,border:!0}},C={name:`Custom Design`,args:{customControls:!0,showMetadata:!0,radius:`md`,shadow:!0,border:!0},render:function(e){let{t}=s(r);return _.jsx(p,{...e,src:{src:m,title:t(`story.audio_custom_player`),artist:`Wim UI`}})}},w={args:{customControls:!0,radius:`md`,shadow:!0,border:!0,visualizer:!0,showMetadata:!0,fadeIn:1500,fadeOut:1500,crossfade:2e3,playbackRate:!0,hotkeys:!0,presets:!0,sleepTimer:!0},render:function(e){let{t}=s(r);return _.jsx(p,{...e,src:[{src:m,title:t(`story.audio_sample_web_api`),artist:`Wim UI`},{src:m,title:t(`story.audio_track_2`),artist:`Wim UI`}]})}},T={render:function(e){let{t}=s(r),[n,i]=g.useState(0);return _.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2rem`},children:_.jsxs(`div`,{children:[_.jsx(`p`,{style:{marginBottom:`1rem`,fontWeight:`bold`},children:t(`story.audio_premium_features_lazy_load`)}),_.jsx(`div`,{style:{marginBottom:`1rem`},children:_.jsx(u,{variant:`solid`,onClick:()=>i(e=>e+1),icon:`RefreshIcon`,children:t(`story.audio_premium_features_reload`)})}),g.createElement(p,{...e,key:n,src:m,customControls:!0,showMetadata:!0,demoDelay:2e3,radius:`md`,shadow:!0,caption:t(`story.audio_premium_features_caption`)})]})})}},E=[`Default`,`WithCaption`,`AutoPlay`,`Rounded`,`CustomControls`,`FullFeatured`,`PremiumFeatures`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    src: audioSample,
    controls: true,
    radius: "none",
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Audio {...args} caption={t("story.audio_caption")} />;
  },
  args: {
    src: audioSample,
    controls: true,
    radius: "none",
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    src: audioSample,
    controls: true,
    autoPlay: true,
    muted: true,
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    src: audioSample,
    customControls: true,
    controls: false,
    radius: "full",
    shadow: true,
    border: true,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Custom Design",
  args: {
    customControls: true,
    showMetadata: true,
    radius: "md",
    shadow: true,
    border: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Audio {...args} src={{ src: audioSample, title: t("story.audio_custom_player"), artist: "Wim UI" }} />;
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    customControls: true,
    radius: "md",
    shadow: true,
    border: true,
    visualizer: true,
    showMetadata: true,
    fadeIn: 1500,
    fadeOut: 1500,
    crossfade: 2000,
    playbackRate: true,
    hotkeys: true,
    presets: true,
    sleepTimer: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Audio
        {...args}
        src={[
          { src: audioSample, title: t("story.audio_sample_web_api"), artist: "Wim UI" },
          { src: audioSample, title: t("story.audio_track_2"), artist: "Wim UI" },
        ]}
      />
    );
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [audioKey, setAudioKey] = React.useState(0);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div>
          <p style={{ marginBottom: "1rem", fontWeight: "bold" }}>{t("story.audio_premium_features_lazy_load")}</p>
          <div style={{ marginBottom: "1rem" }}>
            <Button
              variant="solid"
              onClick={() => setAudioKey((prev) => prev + 1)}
              icon="RefreshIcon"

            >{t("story.audio_premium_features_reload")}</Button>
          </div>
          <Audio
            {...args}
            key={audioKey}
            src={audioSample}
            customControls
            showMetadata
            demoDelay={2000}
            radius="md"
            shadow
            caption={t("story.audio_premium_features_caption")}
          />
        </div>
      </div>
    );
  },
}`,...T.parameters?.docs?.source}}}})))()}export{w as a,D as c,y as i,x as n,T as o,C as r,S as s,h as t};