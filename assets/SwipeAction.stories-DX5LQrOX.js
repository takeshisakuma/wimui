"use client";
import{a as e,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as y,Bn as v,Ir as _,Un as x,Vn as C,zn as c}from"./iframe-D8bTw1uu.js";import{n,t as u}from"./Stack-DvKwdXtM.js";import{n as d,t as f}from"./Button-DQ0ARmtm.js";import{n as p,t as m}from"./Card-DFtHEr78.js";import{n as h,t as g}from"./Text-DakNlzSq.js";import{a,i,l,n as b,o,r as S,s}from"./Dialog-BY5hmmpi.js";import{r as w,t as T}from"./List-C6hf86LX.js";import{i as E,n as D,r as O,t as k}from"./SwipeAction-PInJX2LB.js";var A=r({Default:()=>F,ExclusiveList:()=>R,FullSwipe:()=>L,MultipleActions:()=>I,__namedExportsOrder:()=>z,default:()=>N}),j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{j=e(_(),1),C(),v(),D(),E(),w(),p(),h(),n(),l(),d(),M=y(),N={title:`Components/Utilities/SwipeAction`,component:k},P=({title:e,subtitle:t})=>M.jsx(m,{padding:`md`,style:{borderRadius:0,border:`none`,borderBottom:`1px solid var(--wim-color-border)`},children:M.jsxs(u,{gap:`xs`,children:[M.jsx(g,{weight:`bold`,children:e}),M.jsx(g,{size:`sm`,color:`text-tertiary`,children:t})]})}),F={render:function(){let{t:e}=x(c),[t,r]=j.useState(!1),[y,v]=j.useState(``),_=j.useRef(null),C=e=>{v(e),r(!0)};return M.jsxs(M.Fragment,{children:[M.jsx(k,{ref:_,closeOnAction:!1,leftActions:[{icon:`CheckIcon`,label:e(`common.done`),intent:`success`,onClick:()=>C(`Done`)}],rightActions:[{icon:`EditIcon`,label:e(`action.edit`),intent:`primary`,onClick:()=>C(`Edit`)},{icon:`TrashIcon`,label:e(`action.delete`),intent:`danger`,onClick:()=>C(`Delete`)}],children:M.jsx(P,{title:e(`story.swipeaction_swipe_me`),subtitle:e(`story.swipeaction_subtitle`)})}),M.jsx(b,{open:t,onOpenChange:r,children:M.jsxs(S,{children:[M.jsxs(o,{children:[M.jsx(s,{children:e(`story.swipe_confirm_title`)}),M.jsx(i,{children:e(`story.swipe_confirm_desc`,{action:y})})]}),M.jsx(a,{children:M.jsxs(u,{direction:`row`,gap:`sm`,justify:`end`,style:{width:`100%`},children:[M.jsx(f,{variant:`ghost`,onClick:()=>r(!1),children:e(`action.close`)}),M.jsx(f,{variant:`solid`,intent:`default`,onClick:()=>{_.current?.close(),r(!1)},children:`OK`})]})})]})})]})}},I={render:function(){let{t:e}=x(c),[t,r]=j.useState(!1),[y,v]=j.useState(``),_=j.useRef(null),C=e=>{v(e),r(!0)};return M.jsxs(M.Fragment,{children:[M.jsx(k,{ref:_,closeOnAction:!1,leftActions:[{icon:`BellIcon`,label:`Alert`,intent:`warning`,onClick:()=>C(`Alert`)},{icon:`EmailIcon`,label:`Archive`,intent:`neutral`,onClick:()=>C(`Archive`)}],rightActions:[{icon:`TrashIcon`,label:e(`action.delete`),intent:`danger`,onClick:()=>C(`Delete`)}],children:M.jsx(P,{title:e(`story.swipeaction_multiple`),subtitle:e(`story.swipe_subtitle_both`)})}),M.jsx(b,{open:t,onOpenChange:r,children:M.jsxs(S,{children:[M.jsxs(o,{children:[M.jsx(s,{children:e(`story.swipe_exec_title`)}),M.jsx(i,{children:e(`story.swipe_exec_desc`,{action:y})})]}),M.jsx(a,{children:M.jsxs(u,{direction:`row`,gap:`sm`,justify:`end`,style:{width:`100%`},children:[M.jsx(f,{variant:`ghost`,onClick:()=>r(!1),children:e(`action.cancel`)}),M.jsx(f,{variant:`solid`,intent:`default`,onClick:()=>{_.current?.close(),r(!1)},children:e(`action.confirm`)})]})})]})})]})}},L={render:function(){let{t:e}=x(c),t=[1,2,3,4].map(t=>({id:t,subject:e(`story.swipe_full_msg_${t}`)})),[r,y]=j.useState(t),[v,_]=j.useState([]),[C,n]=j.useState(null),d=(e,t)=>{let v=r.findIndex(e=>e.id===t);v<0||(n({kind:e,item:r[v],index:v}),y(r.filter(e=>e.id!==t)))};return M.jsxs(u,{gap:`md`,children:[M.jsx(O,{children:M.jsx(T,{children:r.map(t=>M.jsx(k,{as:`li`,fullSwipe:`both`,leftActions:[{icon:`EmailIcon`,label:e(`story.swipe_full_archive`),intent:`success`,onClick:()=>d(`archived`,t.id)}],rightActions:[{icon:`StarIcon`,label:e(`story.swipe_full_star`),intent:`warning`,onClick:()=>_(e=>e.includes(t.id)?e.filter(e=>e!==t.id):[...e,t.id])},{icon:`TrashIcon`,label:e(`action.delete`),intent:`danger`,onClick:()=>d(`deleted`,t.id)}],children:M.jsx(P,{title:t.subject,subtitle:e(v.includes(t.id)?`story.swipe_full_starred`:`story.swipe_full_subtitle`)})},t.id))})}),M.jsxs(u,{direction:`row`,gap:`sm`,align:`center`,"aria-live":`polite`,children:[C&&M.jsxs(M.Fragment,{children:[M.jsx(g,{size:`sm`,children:e(C.kind===`archived`?`story.swipe_full_archived`:`story.swipe_full_deleted`,{subject:C.item.subject})}),M.jsx(f,{size:`sm`,variant:`ghost`,onClick:()=>{if(!C)return;let e=[...r];e.splice(C.index,0,C.item),y(e),n(null)},children:e(`story.swipe_full_undo`)})]}),!C&&r.length===0&&M.jsx(g,{size:`sm`,children:e(`story.swipe_full_empty`)})]})]})}},R={render:function(){let{t:e}=x(c),[t,r]=j.useState(!1),[y,v]=j.useState(null),_=j.useRef({}),C=(e,t)=>{v({id:e,action:t}),r(!0)};return M.jsxs(M.Fragment,{children:[M.jsx(O,{exclusive:!0,children:M.jsx(T,{children:[1,2,3,4,5].map(t=>M.jsx(k,{as:`li`,ref:e=>{_.current[t]=e},closeOnAction:!1,leftActions:[{icon:`CheckIcon`,label:`Start`,onClick:()=>C(t,`In Progress`),intent:`success`}],rightActions:[{icon:`BellIcon`,label:`Hold`,onClick:()=>C(t,`On Hold`),intent:`warning`},{icon:`TrashIcon`,label:`Cancel`,onClick:()=>C(t,`Cancelled`),intent:`danger`}],children:M.jsx(P,{title:`Task ${t}`,subtitle:e(`story.swipe_subtitle_exclusive`)})},t))})}),M.jsx(b,{open:t,onOpenChange:r,children:M.jsxs(S,{children:[M.jsxs(o,{children:[M.jsx(s,{children:e(`story.swipe_update_title`)}),M.jsx(i,{children:e(`story.swipe_update_desc`,{id:y?.id,action:y?.action})})]}),M.jsx(a,{children:M.jsxs(u,{direction:`row`,gap:`sm`,justify:`end`,style:{width:`100%`},children:[M.jsx(f,{variant:`ghost`,onClick:()=>r(!1),children:e(`action.cancel`)}),M.jsx(f,{variant:`solid`,intent:y?.action===`Cancelled`?`danger`:`default`,onClick:()=>{y&&(console.log(`Updated Task ${y.id} to ${y.action}`),_.current[y.id]?.close()),r(!1)},children:e(`action.confirm`)})]})})]})})]})}},z=[`Default`,`MultipleActions`,`FullSwipe`,`ExclusiveList`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedAction, setSelectedAction] = useState<string>("");
    const swipeActionRef = useRef<SwipeActionRef>(null);

    const handleAction = (label: string) => {
      setSelectedAction(label);
      setDialogOpen(true);
    };

    return (
      <>
        <SwipeAction
          ref={swipeActionRef}
          closeOnAction={false}
          leftActions={[
            { icon: "CheckIcon", label: t("common.done"), intent: "success", onClick: () => handleAction("Done") },
          ]}
          rightActions={[
            { icon: "EditIcon", label: t("action.edit"), intent: "primary", onClick: () => handleAction("Edit") },
            { icon: "TrashIcon", label: t("action.delete"), intent: "danger", onClick: () => handleAction("Delete") },
          ]}
        >
          <ListItem title={t("story.swipeaction_swipe_me")} subtitle={t("story.swipeaction_subtitle")} />
        </SwipeAction>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("story.swipe_confirm_title")}</DialogTitle>
              <DialogDescription>
                {t("story.swipe_confirm_desc", { action: selectedAction })}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Stack direction="row" gap="sm" justify="end" style={{ width: "100%" }}>
                <Button variant="ghost" onClick={() => setDialogOpen(false)}>
                  {t("action.close")}
                </Button>
                <Button variant="solid" intent="default" onClick={() => {
                  swipeActionRef.current?.close();
                  setDialogOpen(false);
                }}>
                  OK
                </Button>
              </Stack>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedAction, setSelectedAction] = useState<string>("");
    const swipeActionRef = useRef<SwipeActionRef>(null);

    const handleAction = (label: string) => {
      setSelectedAction(label);
      setDialogOpen(true);
    };

    return (
      <>
        <SwipeAction
          ref={swipeActionRef}
          closeOnAction={false}
          leftActions={[
            { icon: "BellIcon", label: "Alert", intent: "warning", onClick: () => handleAction("Alert") },
            { icon: "EmailIcon", label: "Archive", intent: "neutral", onClick: () => handleAction("Archive") },
          ]}
          rightActions={[
            { icon: "TrashIcon", label: t("action.delete"), intent: "danger", onClick: () => handleAction("Delete") },
          ]}
        >
          <ListItem title={t("story.swipeaction_multiple")} subtitle={t("story.swipe_subtitle_both")} />
        </SwipeAction>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("story.swipe_exec_title")}</DialogTitle>
              <DialogDescription>
                {t("story.swipe_exec_desc", { action: selectedAction })}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Stack direction="row" gap="sm" justify="end" style={{ width: "100%" }}>
                <Button variant="ghost" onClick={() => setDialogOpen(false)}>
                  {t("action.cancel")}
                </Button>
                <Button variant="solid" intent="default" onClick={() => {
                  swipeActionRef.current?.close();
                  setDialogOpen(false);
                }}>
                  {t("action.confirm")}
                </Button>
              </Stack>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const initial = [1, 2, 3, 4].map((i) => ({ id: i, subject: t(\`story.swipe_full_msg_\${i}\`) }));
    const [messages, setMessages] = useState(initial);
    const [starred, setStarred] = useState<number[]>([]);
    const [last, setLast] = useState<{ kind: "archived" | "deleted"; item: (typeof initial)[number]; index: number } | null>(null);

    const remove = (kind: "archived" | "deleted", id: number) => {
      const index = messages.findIndex((m) => m.id === id);
      if (index < 0) return;
      setLast({ kind, item: messages[index], index });
      setMessages(messages.filter((m) => m.id !== id));
    };

    const undo = () => {
      if (!last) return;
      const next = [...messages];
      next.splice(last.index, 0, last.item);
      setMessages(next);
      setLast(null);
    };

    return (
      <Stack gap="md">
        <SwipeableList>
          <List>
            {messages.map((m) => (
              <SwipeAction
                key={m.id}
                as="li"
                fullSwipe="both"
                leftActions={[
                  { icon: "EmailIcon", label: t("story.swipe_full_archive"), intent: "success", onClick: () => remove("archived", m.id) },
                ]}
                rightActions={[
                  {
                    icon: "StarIcon",
                    label: t("story.swipe_full_star"),
                    intent: "warning",
                    onClick: () => setStarred((s) => (s.includes(m.id) ? s.filter((x) => x !== m.id) : [...s, m.id])),
                  },
                  { icon: "TrashIcon", label: t("action.delete"), intent: "danger", onClick: () => remove("deleted", m.id) },
                ]}
              >
                <ListItem
                  title={m.subject}
                  subtitle={t(starred.includes(m.id) ? "story.swipe_full_starred" : "story.swipe_full_subtitle")}
                />
              </SwipeAction>
            ))}
          </List>
        </SwipeableList>

        <Stack direction="row" gap="sm" align="center" aria-live="polite">
          {last && (
            <>
              <Text size="sm">
                {t(last.kind === "archived" ? "story.swipe_full_archived" : "story.swipe_full_deleted", { subject: last.item.subject })}
              </Text>
              <Button size="sm" variant="ghost" onClick={undo}>
                {t("story.swipe_full_undo")}
              </Button>
            </>
          )}
          {!last && messages.length === 0 && <Text size="sm">{t("story.swipe_full_empty")}</Text>}
        </Stack>
      </Stack>
    );
  },
}`,...L.parameters?.docs?.source},description:{story:"引き切ると外側の端の操作（左は `leftActions[0]`、右は `rightActions` の最後）が\nボタンを押さずに走る。消した行は「元に戻す」で戻せる ── 勢いで消えても取り返せる形にしておく。",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<{ id: number; action: string } | null>(null);
    const swipeActionRefs = useRef<Record<number, SwipeActionRef | null>>({});

    const handleAction = (id: number, action: string) => {
      setSelectedItem({ id, action });
      setDialogOpen(true);
    };

    const confirmAction = () => {
      if (selectedItem) {
        console.log(\`Updated Task \${selectedItem.id} to \${selectedItem.action}\`);
        swipeActionRefs.current[selectedItem.id]?.close();
      }
      setDialogOpen(false);
    };

    return (
      <>
        <SwipeableList exclusive>
          <List>
            {[1, 2, 3, 4, 5].map((i) => (
              <SwipeAction
                key={i}
                as="li"
                ref={(el) => { swipeActionRefs.current[i] = el; }}
                closeOnAction={false}
                leftActions={[
                  {
                    icon: "CheckIcon",
                    label: "Start",
                    onClick: () => handleAction(i, "In Progress"),
                    intent: "success",
                  },
                ]}
                rightActions={[
                  {
                    icon: "BellIcon",
                    label: "Hold",
                    onClick: () => handleAction(i, "On Hold"),
                    intent: "warning",
                  },
                  {
                    icon: "TrashIcon",
                    label: "Cancel",
                    onClick: () => handleAction(i, "Cancelled"),
                    intent: "danger",
                  },
                ]}
              >
                <ListItem title={\`Task \${i}\`} subtitle={t("story.swipe_subtitle_exclusive")} />
              </SwipeAction>
            ))}
          </List>
        </SwipeableList>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("story.swipe_update_title")}</DialogTitle>
              <DialogDescription>
                {t("story.swipe_update_desc", { id: selectedItem?.id, action: selectedItem?.action })}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Stack direction="row" gap="sm" justify="end" style={{ width: "100%" }}>
                <Button variant="ghost" onClick={() => setDialogOpen(false)}>
                  {t("action.cancel")}
                </Button>
                <Button 
                  variant="solid"
                  intent={selectedItem?.action === "Cancelled" ? "danger" : "default"}
                  onClick={confirmAction}
                >
                  {t("action.confirm")}
                </Button>
              </Stack>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    );
  },
}`,...R.parameters?.docs?.source}}}})))()}export{B as a,A as i,R as n,L as r,F as t};