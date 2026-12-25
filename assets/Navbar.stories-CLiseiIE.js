"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./HamburgerMenu-BSyj5k1P.js";import{n as ee,t as te}from"./composeEventHandlers-CtMLX6ew.js";import{i as ne,r as f,u as p}from"./Drawer-DDHWpKRl.js";import{n as m,t as h}from"./Button-D-xQ7ihI.js";var g,_,v,y,re,b,x,S,C,w,ie,ae,oe,se,T,E,D,O,k,A,j,M;function N(){return(N=t((()=>{g=`_root_18lo8_4`,_=`_fixed_18lo8_15`,v=`_sticky_18lo8_21`,y=`_transparent_18lo8_26`,re=`_glass_18lo8_29`,b=`_bordered_18lo8_33`,x=`_container_18lo8_36`,S=`_fluid_18lo8_46`,C=`_brand_18lo8_49`,w=`_content_18lo8_58`,ie=`_start_18lo8_64`,ae=`_end_18lo8_67`,oe=`_center_18lo8_70`,se=`_hiddenMobile_18lo8_74`,T=`_item_18lo8_78`,E=`_active_18lo8_83`,D=`_link_18lo8_83`,O=`_toggle_18lo8_107`,k=`_menuFromLeft_18lo8_121`,A=`_menu_18lo8_121`,j=`_menuItem_18lo8_149`,M={root:g,fixed:_,sticky:v,transparent:y,glass:re,bordered:b,container:x,fluid:S,brand:C,content:w,start:ie,end:ae,center:oe,hiddenMobile:se,item:T,active:E,link:D,toggle:O,menuFromLeft:k,menu:A,menuItem:j}})))()}var P,F,I,L,R,z,B,V,H,U,W,G,K;function ce(){return(ce=t((()=>{P=e(a(),1),F=e(l(),1),u(),p(),N(),ee(),I=i(),L=P.createContext(void 0),R=P.forwardRef(({className:e,children:t,fixed:n,sticky:r,transparent:i,glass:a,bordered:o,fluid:s,defaultMenuOpen:c=!1,isMenuOpen:l,onMenuOpenChange:u,...d},ee)=>{let[te,ne]=P.useState(c),[f,p]=P.useState(),m=l??te;return I.jsx(L.Provider,{value:{isMenuOpen:m,setIsMenuOpen:e=>{ne(e),u?.(e)},setMenuPosition:p},children:I.jsx(`nav`,{ref:ee,className:(0,F.default)(`wim-navbar`,M.root,n&&M.fixed,r&&M.sticky,i&&M.transparent,a&&M.glass,o&&M.bordered,e),...d,children:I.jsx(`div`,{className:(0,F.default)(M.container,s&&M.fluid,f===`left`&&M.menuFromLeft),children:t})})})}),R.displayName=`Navbar`,z=P.forwardRef(({className:e,children:t,...n},r)=>I.jsx(`div`,{ref:r,className:(0,F.default)(M.brand,e),...n,children:t})),z.displayName=`Navbar.Brand`,B=P.forwardRef(({className:e,children:t,justify:n=`end`,hiddenOnMobile:r,...i},a)=>I.jsx(`div`,{ref:a,className:(0,F.default)(M.content,M[n],r&&M.hiddenMobile,e),...i,children:t})),B.displayName=`Navbar.Content`,V=P.forwardRef(({className:e,children:t,active:n,...r},i)=>I.jsx(`div`,{ref:i,className:(0,F.default)(M.item,n&&M.active,e),...r,children:t})),V.displayName=`Navbar.Item`,H=P.forwardRef(({className:e,children:t,active:n,...r},i)=>I.jsx(`a`,{ref:i,className:(0,F.default)(M.link,n&&M.active,e),...r,children:t})),H.displayName=`Navbar.Link`,U=P.forwardRef(({className:e,...t},n)=>{let r=P.useContext(L);if(!r)throw Error(`NavbarToggle must be used within a Navbar`);let{isMenuOpen:i,setIsMenuOpen:a}=r;return I.jsx(`div`,{className:M.toggle,children:I.jsx(d,{ref:n,open:i,onOpenChange:a,className:e,...t})})}),U.displayName=`Navbar.Toggle`,W=P.forwardRef(({className:e,children:t,position:n=`top`,...r},i)=>{let a=P.useContext(L);if(!a)throw Error(`NavbarMenu must be used within a Navbar`);let{isMenuOpen:o,setIsMenuOpen:s,setMenuPosition:c}=a;return P.useLayoutEffect(()=>(c(n),()=>c(void 0)),[n,c]),I.jsx(f,{open:o,onOpenChange:s,side:n,children:I.jsx(ne,{...r,className:(0,F.default)(M.menu,e),children:t})})}),W.displayName=`Navbar.Menu`,G=P.forwardRef(({className:e,children:t,active:n,...r},i)=>{let{setIsMenuOpen:a}=P.useContext(L)||{},o=e=>{a?.(!1),r.onClick?.(e)};return I.jsx(`div`,{ref:i,className:(0,F.default)(M.menuItem,n&&M.active,e),role:`button`,tabIndex:0,...r,onClick:o,onKeyDown:te(r.onKeyDown,e=>{(e.key===`Enter`||e.key===` `)&&e.currentTarget.click()}),children:t})}),G.displayName=`Navbar.MenuItem`,K=Object.assign(R,{Brand:z,Content:B,Item:V,Link:H,Toggle:U,Menu:W,MenuItem:G})})))()}var le=n({BuiltInResponsive:()=>$,CenteredLinks:()=>Q,Default:()=>J,GlassEffect:()=>Y,MenuFromLeft:()=>Z,WithMobileMenu:()=>X,__namedExportsOrder:()=>de,default:()=>ue}),q,ue,J,Y,X,Z,Q,$,de;function et(){return(et=t((()=>{a(),ce(),m(),c(),o(),q=i(),ue={title:`Components/Application Shell/Navbar`,component:K,parameters:{layout:`fullscreen`},argTypes:{fixed:{control:`boolean`},sticky:{control:`boolean`},transparent:{control:`boolean`},glass:{control:`boolean`},bordered:{control:`boolean`}}},J={render:e=>{let{t}=s(r);return q.jsxs(K,{...e,children:[q.jsx(K.Brand,{children:q.jsx(`span`,{children:t(`story.navbar_logo`)})}),q.jsxs(K.Content,{justify:`end`,hiddenOnMobile:!0,children:[q.jsx(K.Link,{href:`#`,active:!0,children:t(`story.navbar_home`)}),q.jsx(K.Link,{href:`#`,children:t(`story.navbar_features`)}),q.jsx(K.Link,{href:`#`,children:t(`story.navbar_pricing`)}),q.jsx(K.Link,{href:`#`,children:t(`story.navbar_about`)})]}),q.jsx(K.Content,{justify:`end`,hiddenOnMobile:!0,children:q.jsx(h,{variant:`outline`,size:`sm`,children:t(`story.navbar_login`)})}),q.jsx(K.Toggle,{}),q.jsxs(K.Menu,{children:[q.jsx(K.MenuItem,{active:!0,children:t(`story.navbar_home`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_features`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_pricing`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_about`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_login`)})]})]})},args:{bordered:!0}},Y={render:e=>{let{t}=s(r);return q.jsxs(`div`,{style:{height:`400px`,background:`var(--wim-color-glass-bg)`,position:`relative`},children:[q.jsxs(K,{...e,glass:!0,fixed:!0,fluid:!0,style:{position:`absolute`},children:[q.jsx(K.Brand,{children:q.jsx(`span`,{children:t(`story.navbar_glass_ui`)})}),q.jsxs(K.Content,{justify:`end`,hiddenOnMobile:!0,children:[q.jsx(K.Link,{href:`#`,children:t(`story.navbar_design`)}),q.jsx(K.Link,{href:`#`,children:t(`story.navbar_components`)}),q.jsx(K.Link,{href:`#`,children:t(`story.navbar_docs`)})]}),q.jsx(K.Toggle,{}),q.jsxs(K.Menu,{children:[q.jsx(K.MenuItem,{children:t(`story.navbar_design`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_components`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_docs`)})]})]}),q.jsxs(`div`,{style:{paddingTop:`80px`,paddingLeft:`var(--wim-spacing-xl)`,color:`var(--wim-color-text-primary)`},children:[q.jsx(`h1`,{children:t(`story.navbar_glass_title`)}),q.jsx(`p`,{children:t(`story.navbar_glass_desc`)})]})]})}},X={render:()=>{let{t:e}=s(r);return q.jsxs(K,{bordered:!0,children:[q.jsx(K.Brand,{children:q.jsx(`span`,{children:e(`story.navbar_mobile_app`)})}),q.jsxs(K.Content,{justify:`end`,hiddenOnMobile:!0,children:[q.jsx(K.Link,{href:`#`,children:e(`story.navbar_overview`)}),q.jsx(K.Link,{href:`#`,children:e(`story.navbar_activity`)})]}),q.jsx(K.Toggle,{}),q.jsxs(K.Menu,{children:[q.jsx(K.MenuItem,{children:e(`story.navbar_overview`)}),q.jsx(K.MenuItem,{children:e(`story.navbar_activity`)})]})]})}},Z={render:()=>{let{t:e}=s(r);return q.jsxs(K,{bordered:!0,children:[q.jsx(K.Brand,{children:q.jsx(`span`,{children:e(`story.navbar_mobile_app`)})}),q.jsxs(K.Content,{justify:`end`,hiddenOnMobile:!0,children:[q.jsx(K.Link,{href:`#`,children:e(`story.navbar_overview`)}),q.jsx(K.Link,{href:`#`,children:e(`story.navbar_activity`)})]}),q.jsx(K.Toggle,{}),q.jsxs(K.Menu,{position:`left`,children:[q.jsx(K.MenuItem,{children:e(`story.navbar_overview`)}),q.jsx(K.MenuItem,{children:e(`story.navbar_activity`)})]})]})}},Q={render:e=>{let{t}=s(r);return q.jsxs(K,{...e,bordered:!0,children:[q.jsx(K.Brand,{children:q.jsx(`span`,{children:t(`story.navbar_center`)})}),q.jsxs(K.Content,{justify:`center`,hiddenOnMobile:!0,children:[q.jsx(K.Link,{href:`#`,active:!0,children:t(`story.navbar_product`)}),q.jsx(K.Link,{href:`#`,children:t(`story.navbar_solutions`)}),q.jsx(K.Link,{href:`#`,children:t(`story.navbar_resources`)})]}),q.jsxs(K.Content,{justify:`end`,hiddenOnMobile:!0,children:[q.jsx(h,{variant:`ghost`,size:`sm`,children:t(`story.navbar_signin`)}),q.jsx(h,{variant:`solid`,size:`sm`,children:t(`story.navbar_signup`)})]}),q.jsx(K.Toggle,{}),q.jsxs(K.Menu,{children:[q.jsx(K.MenuItem,{active:!0,children:t(`story.navbar_product`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_solutions`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_resources`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_signin`)}),q.jsx(K.MenuItem,{children:t(`story.navbar_signup`)})]})]})}},$={render:()=>{let{t:e}=s(r);return q.jsxs(`div`,{style:{height:`400px`,position:`relative`,overflow:`hidden`,border:`1px solid var(--wim-color-border)`},children:[q.jsxs(K,{bordered:!0,style:{position:`absolute`,top:0,left:0,right:0},children:[q.jsx(K.Brand,{children:q.jsx(`span`,{children:e(`story.navbar_responsive`)})}),q.jsxs(K.Content,{justify:`end`,hiddenOnMobile:!0,children:[q.jsx(K.Link,{href:`#`,children:e(`story.navbar_dashboard`)}),q.jsx(K.Link,{href:`#`,children:e(`story.navbar_settings`)}),q.jsx(K.Link,{href:`#`,children:e(`story.navbar_profile`)})]}),q.jsx(K.Toggle,{}),q.jsxs(K.Menu,{children:[q.jsx(K.MenuItem,{children:e(`story.navbar_dashboard`)}),q.jsx(K.MenuItem,{children:e(`story.navbar_settings`)}),q.jsx(K.MenuItem,{children:e(`story.navbar_profile`)})]})]}),q.jsxs(`div`,{style:{padding:`80px 20px`},children:[q.jsx(`p`,{children:e(`story.navbar_responsive_info`)}),q.jsx(`p`,{children:e(`story.navbar_responsive_desc`)})]})]})}},de=[`Default`,`GlassEffect`,`WithMobileMenu`,`MenuFromLeft`,`CenteredLinks`,`BuiltInResponsive`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Navbar {...args}>
        <Navbar.Brand>
          <span>{t("story.navbar_logo")}</span>
        </Navbar.Brand>
        <Navbar.Content justify="end" hiddenOnMobile>
          <Navbar.Link href="#" active>
            {t("story.navbar_home")}
          </Navbar.Link>
          <Navbar.Link href="#">{t("story.navbar_features")}</Navbar.Link>
          <Navbar.Link href="#">{t("story.navbar_pricing")}</Navbar.Link>
          <Navbar.Link href="#">{t("story.navbar_about")}</Navbar.Link>
        </Navbar.Content>
        <Navbar.Content justify="end" hiddenOnMobile>
          <Button variant="outline" size="sm">
            {t("story.navbar_login")}
          </Button>
        </Navbar.Content>
        <Navbar.Toggle />
        <Navbar.Menu>
          <Navbar.MenuItem active>{t("story.navbar_home")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_features")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_pricing")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_about")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_login")}</Navbar.MenuItem>
        </Navbar.Menu>
      </Navbar>
    );
  },
  args: {
    bordered: true,
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          height: "400px",
          background:
            "var(--wim-color-glass-bg)",
          position: "relative",
        }}
      >
        <Navbar {...args} glass fixed fluid style={{ position: "absolute" }}>
          <Navbar.Brand>
            <span>{t("story.navbar_glass_ui")}</span>
          </Navbar.Brand>
          <Navbar.Content justify="end" hiddenOnMobile>
            <Navbar.Link href="#">{t("story.navbar_design")}</Navbar.Link>
            <Navbar.Link href="#">{t("story.navbar_components")}</Navbar.Link>
            <Navbar.Link href="#">{t("story.navbar_docs")}</Navbar.Link>
          </Navbar.Content>
          <Navbar.Toggle />
          <Navbar.Menu>
            <Navbar.MenuItem>{t("story.navbar_design")}</Navbar.MenuItem>
            <Navbar.MenuItem>{t("story.navbar_components")}</Navbar.MenuItem>
            <Navbar.MenuItem>{t("story.navbar_docs")}</Navbar.MenuItem>
          </Navbar.Menu>
        </Navbar>
        {/* fluid Navbar は左右パディング --wim-spacing-xl で全幅。hero も同じ
            トークンで揃え、ナビ内容と main 内容の左端を一致させる。 */}
        <div style={{ paddingTop: "80px", paddingLeft: "var(--wim-spacing-xl)", color: "var(--wim-color-text-primary)" }}>
          <h1>{t("story.navbar_glass_title")}</h1>
          <p>{t("story.navbar_glass_desc")}</p>
        </div>
      </div>
    );
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Navbar bordered>
        <Navbar.Brand>
          <span>{t("story.navbar_mobile_app")}</span>
        </Navbar.Brand>
        <Navbar.Content justify="end" hiddenOnMobile>
          <Navbar.Link href="#">{t("story.navbar_overview")}</Navbar.Link>
          <Navbar.Link href="#">{t("story.navbar_activity")}</Navbar.Link>
        </Navbar.Content>
        <Navbar.Toggle />
        <Navbar.Menu>
          <Navbar.MenuItem>{t("story.navbar_overview")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_activity")}</Navbar.MenuItem>
        </Navbar.Menu>
      </Navbar>
    );
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Navbar bordered>
        <Navbar.Brand>
          <span>{t("story.navbar_mobile_app")}</span>
        </Navbar.Brand>
        <Navbar.Content justify="end" hiddenOnMobile>
          <Navbar.Link href="#">{t("story.navbar_overview")}</Navbar.Link>
          <Navbar.Link href="#">{t("story.navbar_activity")}</Navbar.Link>
        </Navbar.Content>
        <Navbar.Toggle />
        <Navbar.Menu position="left">
          <Navbar.MenuItem>{t("story.navbar_overview")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_activity")}</Navbar.MenuItem>
        </Navbar.Menu>
      </Navbar>
    );
  },
}`,...Z.parameters?.docs?.source},description:{story:`左から出す面。引き金も左端へ寄る（composition.md の必須ルール 16）。狭い幅で確かめる。`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Navbar {...args} bordered>
        <Navbar.Brand>
          <span>{t("story.navbar_center")}</span>
        </Navbar.Brand>
        <Navbar.Content justify="center" hiddenOnMobile>
          <Navbar.Link href="#" active>
            {t("story.navbar_product")}
          </Navbar.Link>
          <Navbar.Link href="#">{t("story.navbar_solutions")}</Navbar.Link>
          <Navbar.Link href="#">{t("story.navbar_resources")}</Navbar.Link>
        </Navbar.Content>
        <Navbar.Content justify="end" hiddenOnMobile>
          <Button variant="ghost" size="sm">
            {t("story.navbar_signin")}
          </Button>
          <Button variant="solid" size="sm">
            {t("story.navbar_signup")}
          </Button>
        </Navbar.Content>
        <Navbar.Toggle />
        <Navbar.Menu>
          <Navbar.MenuItem active>{t("story.navbar_product")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_solutions")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_resources")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_signin")}</Navbar.MenuItem>
          <Navbar.MenuItem>{t("story.navbar_signup")}</Navbar.MenuItem>
        </Navbar.Menu>
      </Navbar>
    );
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          height: "400px",
          position: "relative",
          overflow: "hidden",
          border: "1px solid var(--wim-color-border)",
        }}
      >
        <Navbar
          bordered
          style={{ position: "absolute", top: 0, left: 0, right: 0 }}
        >
          <Navbar.Brand>
            <span>{t("story.navbar_responsive")}</span>
          </Navbar.Brand>
          <Navbar.Content justify="end" hiddenOnMobile>
            <Navbar.Link href="#">{t("story.navbar_dashboard")}</Navbar.Link>
            <Navbar.Link href="#">{t("story.navbar_settings")}</Navbar.Link>
            <Navbar.Link href="#">{t("story.navbar_profile")}</Navbar.Link>
          </Navbar.Content>
          <Navbar.Toggle />
          <Navbar.Menu>
            <Navbar.MenuItem>{t("story.navbar_dashboard")}</Navbar.MenuItem>
            <Navbar.MenuItem>{t("story.navbar_settings")}</Navbar.MenuItem>
            <Navbar.MenuItem>{t("story.navbar_profile")}</Navbar.MenuItem>
          </Navbar.Menu>
        </Navbar>
        <div style={{ padding: "80px 20px" }}>
          <p>{t("story.navbar_responsive_info")}</p>
          <p>{t("story.navbar_responsive_desc")}</p>
        </div>
      </div>
    );
  },
}`,...$.parameters?.docs?.source}}}})))()}export{et as a,le as i,Y as n,Z as r,Q as t};