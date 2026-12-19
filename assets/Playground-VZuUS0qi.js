"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t,Pr as n}from"./iframe-BH5xGdKt.js";import{n as r,t as i}from"./Box-CUnYNGuS.js";import{n as a,t as o}from"./Center-BXdX96S_.js";import{n as ee,t as s}from"./Divider-xy4pgUKI.js";import{n as c,t as l}from"./Grid-C9Yr0mxU.js";import{n as u,t as d}from"./Group-CgDJ0DP5.js";import{n as te,t as ne}from"./HamburgerMenu-DkgmFS6M.js";import{n as f,t as p}from"./Stack-D_NgbIL9.js";import{n as re,t as ie}from"./Sidebar-Dn59-xXE.js";import{n as m,t as h}from"./Button-BuF4krjw.js";import{n as g,t as _}from"./Card-DiDZWqdH.js";import{n as v,t as y}from"./Title-BjfI3FKL.js";import{n as b,t as x}from"./Badge-wCDquCv_.js";import{n as S,t as C}from"./Text-B5iCcMP8.js";import{n as ae,t as oe}from"./Checkbox-IRUtFxOn.js";import{n as se,t as ce}from"./Input-CKkn34sT.js";import{n as le,t as ue}from"./PasswordInput-DGcNFHj3.js";import{n as de,t as et}from"./SearchInput-6ZiUmSdC.js";import{n as tt,t as nt}from"./Select-Bl6vYJcZ.js";import{n as rt,t as it}from"./Switch-BqUshtv6.js";import{n as at,t as w}from"./Link-BwHzpCfD.js";import{n as ot,t as st}from"./Stepper-OVw-Ikco.js";import{n as T,t as E}from"./Table-Dp8eqF5H.js";import{n as ct,t as D}from"./Stats-WoBOukcU.js";import{n as lt,t as ut}from"./Code-CJ8muqa7.js";import{n as dt,t as en}from"./PromptInput-DDJ0yj18.js";import{n as O,r as tn,t as nn}from"./ThoughtProcess-DQbo5DdT.js";import{n as rn,t as an}from"./AIResponseFeedback-C9gZe9rr.js";import{n as on,r as sn}from"./SourceCitation-C7jKi1D5.js";import{n as cn,t as ln}from"./CodeBlock-DgYgiEXO.js";import{n as un,t as dn}from"./AgentStatus-0dXTJv-V.js";import{n as er,t as tr}from"./ModelSelector-V6W84kle.js";import{n as nr,t as rr}from"./ThreadList-B134p50p.js";import{n as ir,t as ar}from"./UsageMeter-Bp2OGAuu.js";import{a as k,i as or,l as sr,n as cr,o as lr}from"./ChatUI-BVif-MCo.js";var A;function j(){return(j=e((()=>{A=`0.93.1`})))()}function ur(){return M.jsxs(p,{gap:`lg`,children:[M.jsx(y,{tag:`h2`,size:`lg`,children:`Billing`}),M.jsxs(l,{cols:{base:1,sm:2,lg:3},gap:`md`,children:[M.jsxs(D,{variant:`outline`,children:[M.jsx(D.Label,{children:`MRR`}),M.jsx(D.Value,{children:`$48,210`}),M.jsx(D.Trend,{children:`+6.4% vs September`})]}),M.jsxs(D,{variant:`outline`,children:[M.jsx(D.Label,{children:`Active workspaces`}),M.jsx(D.Value,{children:`1,204`}),M.jsx(D.Description,{children:`176 idle over 30 days`})]}),M.jsxs(D,{variant:`outline`,children:[M.jsx(D.Label,{children:`Failed webhooks`}),M.jsx(D.Value,{children:`137`}),M.jsx(D.Trend,{direction:`up`,intent:`danger`,children:`+23 since yesterday`})]})]}),M.jsxs(E,{card:!0,hoverable:!0,fullWidth:!0,mobileCard:!0,children:[M.jsx(E.Header,{children:M.jsxs(E.Row,{children:[M.jsx(E.Head,{children:`Customer`}),M.jsx(E.Head,{children:`Plan`}),M.jsx(E.Head,{children:`Amount`}),M.jsx(E.Head,{children:`Status`})]})}),M.jsx(E.Body,{children:N.map(e=>M.jsxs(E.Row,{children:[M.jsx(E.Cell,{label:`Customer`,children:e.name}),M.jsx(E.Cell,{label:`Plan`,children:e.plan??M.jsx(C,{color:`text-tertiary`,children:`—`})}),M.jsx(E.Cell,{label:`Amount`,children:e.amount}),M.jsx(E.Cell,{label:`Status`,children:M.jsx(x,{variant:`subtle`,intent:P[e.status],children:e.status})})]},e.id))})]})]})}var M,N,P;function F(){return(F=e((()=>{f(),c(),ct(),T(),b(),v(),S(),M=t(),N=[{id:`in_9f2a`,name:`Marisol Okonkwo`,plan:`Scale`,amount:`$4,610`,status:`paid`},{id:`in_7b41`,name:`Dmitri Sørensen`,plan:`Enterprise`,amount:`$12,199`,status:`failed`},{id:`in_2a90`,name:`Thomas O'Reilly`,plan:null,amount:`$89`,status:`pending`}],P={paid:`success`,failed:`danger`,pending:`neutral`}})))()}var I;function L(){return(L=e((()=>{I=`import { Stack, Grid, Card, Stats, Table, Badge, Title, Text } from "wimui";

type Status = "paid" | "failed" | "pending";
type Row = {
  id: string;
  name: string;
  plan: string | null;
  amount: string;
  status: Status;
};

const rows: Row[] = [
  { id: "in_9f2a", name: "Marisol Okonkwo", plan: "Scale", amount: "$4,610", status: "paid" },
  { id: "in_7b41", name: "Dmitri Sørensen", plan: "Enterprise", amount: "$12,199", status: "failed" },
  { id: "in_2a90", name: "Thomas O'Reilly", plan: null, amount: "$89", status: "pending" }, // incomplete row
];

// Colour carries state only: paid and failed earn an intent, pending is the
// ordinary case. Leaving the intent undefined would fall back to primary and
// paint the ordinary case as loudly as the exceptions.
const statusIntent: Record<Status, "success" | "danger" | "neutral"> = {
  paid: "success",
  failed: "danger",
  pending: "neutral",
};

// One protagonist (the KPI row), a dense table below, tokens via props,
// jagged real data, and one deliberately incomplete row.
export default function BillingOverview() {
  return (
    <Stack gap="lg">
      <Title tag="h2" size="lg">Billing</Title>

      {/* Protagonist: KPI row. Uneven content per tile — not three clones.
          \`outline\` everywhere: one elevation stance per screen, and the table
          below is framed by a border too. Stats defaults to \`elevated\`. */}
      <Grid cols={{ base: 1, sm: 2, lg: 3 }} gap="md">
        <Stats variant="outline">
          <Stats.Label>MRR</Stats.Label>
          <Stats.Value>$48,210</Stats.Value>
          <Stats.Trend>+6.4% vs September</Stats.Trend>
        </Stats>
        <Stats variant="outline">
          <Stats.Label>Active workspaces</Stats.Label>
          <Stats.Value>1,204</Stats.Value>
          <Stats.Description>176 idle over 30 days</Stats.Description>
        </Stats>
        <Stats variant="outline">
          <Stats.Label>Failed webhooks</Stats.Label>
          <Stats.Value>137</Stats.Value>
          {/* Rising failures are bad: the arrow points up, the colour says danger.
              \`intent\` decides the colour separately from \`direction\` (T250). */}
          <Stats.Trend direction="up" intent="danger">+23 since yesterday</Stats.Trend>
        </Stats>
      </Grid>

      {/* Dense data region. \`card\` frames the table itself — wrapping it in a
          Card instead would stack the table's border on the last row's and put
          a 4px radius inside a 12px one. \`mobileCard\` + Cell \`label\` keep the
          four columns readable when the Playground card is narrow (T97). */}
      <Table card hoverable fullWidth mobileCard>
        <Table.Header>
          <Table.Row>
            <Table.Head>Customer</Table.Head>
            <Table.Head>Plan</Table.Head>
            <Table.Head>Amount</Table.Head>
            <Table.Head>Status</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((r) => (
            <Table.Row key={r.id}>
              <Table.Cell label="Customer">{r.name}</Table.Cell>
              <Table.Cell label="Plan">
                {r.plan ?? <Text color="text-tertiary">—</Text>}
              </Table.Cell>
              <Table.Cell label="Amount">{r.amount}</Table.Cell>
              <Table.Cell label="Status">
                <Badge variant="subtle" intent={statusIntent[r.status]}>{r.status}</Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Stack>
  );
}
`})))()}function dr(){return R.jsx(o,{h:`100%`,p:`lg`,children:R.jsx(_,{padding:`lg`,variant:`outline`,style:{width:`min(380px, 100%)`},children:R.jsxs(p,{gap:`lg`,children:[R.jsxs(p,{gap:`2xs`,children:[R.jsx(y,{tag:`h1`,size:`md`,children:`Sign in to Larkfield`}),R.jsx(C,{color:`secondary`,children:`Use your work email — SSO is enabled for Enterprise workspaces.`})]}),R.jsx(`form`,{onSubmit:e=>e.preventDefault(),children:R.jsxs(p,{gap:`md`,children:[R.jsx(ce,{label:`Work email`,type:`email`,placeholder:`you@company.com`,fullWidth:!0}),R.jsx(ue,{label:`Password`,fullWidth:!0}),R.jsxs(d,{justify:`between`,align:`center`,children:[R.jsx(oe,{children:`Keep me signed in`}),R.jsx(w,{href:`#`,priority:`secondary`,children:`Forgot password?`})]}),R.jsx(h,{type:`submit`,variant:`solid`,fullWidth:!0,children:`Sign in`})]})}),R.jsxs(C,{size:`sm`,color:`text-tertiary`,children:[`No account? `,R.jsx(w,{href:`#`,children:`Start a 14-day trial`})]})]})})})}var R;function z(){return(z=e((()=>{a(),g(),f(),u(),v(),S(),se(),le(),ae(),m(),at(),R=t()})))()}var B;function V(){return(V=e((()=>{B=`import { Center, Card, Stack, Group, Title, Text, Input, PasswordInput, Checkbox, Button, Link } from "wimui";

// A focused single-protagonist screen: one centered card, a left-aligned form.
// Not the generic badge → heading → two-buttons hero. Real product context.
export default function SignIn() {
  // \`h="100%"\` fills the host container when it has a height (the sandbox app
  // shell) and hugs its content when it does not (the docs preview).
  return (
    <Center h="100%" p="lg">
      <Card padding="lg" variant="outline" style={{ width: "min(380px, 100%)" }}>
        <Stack gap="lg">
          <Stack gap="2xs">
            <Title tag="h1" size="md">Sign in to Larkfield</Title>
            <Text color="secondary">Use your work email — SSO is enabled for Enterprise workspaces.</Text>
          </Stack>
          <form onSubmit={(e) => e.preventDefault()}>
            <Stack gap="md">
              <Input label="Work email" type="email" placeholder="you@company.com" fullWidth />
              <PasswordInput label="Password" fullWidth />
              <Group justify="between" align="center">
                <Checkbox>Keep me signed in</Checkbox>
                <Link href="#" priority="secondary">Forgot password?</Link>
              </Group>
              <Button type="submit" variant="solid" fullWidth>Sign in</Button>
            </Stack>
          </form>
          <Text size="sm" color="text-tertiary">
            No account? <Link href="#">Start a 14-day trial</Link>
          </Text>
        </Stack>
      </Card>
    </Center>
  );
}
`})))()}function ei(){return W.jsxs(p,{gap:`lg`,style:{maxWidth:720},children:[W.jsxs(p,{gap:`2xs`,children:[W.jsx(y,{tag:`h1`,size:`lg`,children:`Notifications`}),W.jsx(C,{color:`secondary`,children:`Control what Larkfield emails you about. Changes apply immediately.`})]}),W.jsx(_,{padding:`lg`,variant:`outline`,children:W.jsxs(p,{gap:`md`,children:[W.jsx(H,{label:`Deliverability alerts`,hint:`Bounce-rate spikes and blocklist hits.`,children:e=>W.jsx(it,{defaultChecked:!0,...e})}),W.jsx(s,{}),W.jsx(H,{label:`Weekly summary`,hint:`Every Monday, 09:00 in your timezone.`,children:e=>W.jsx(it,{...e})}),W.jsx(s,{}),W.jsx(H,{label:`Digest timezone`,children:e=>W.jsx(nt,{...e,value:`jst`,options:[{label:`Asia/Tokyo (JST)`,value:`jst`},{label:`Europe/Berlin (CET)`,value:`cet`},{label:`UTC`,value:`utc`}]})})]})}),W.jsxs(d,{justify:`end`,gap:`sm`,children:[W.jsx(h,{variant:`ghost`,children:`Reset`}),W.jsx(h,{variant:`solid`,children:`Save changes`})]})]})}function H({label:e,hint:t,children:n}){let r=U.useId(),i=`${r}-label`,a=`${r}-hint`;return W.jsxs(d,{justify:`between`,align:`center`,gap:`md`,children:[W.jsxs(p,{gap:`3xs`,children:[W.jsx(C,{id:i,weight:`medium`,children:e}),t?W.jsx(C,{id:a,size:`sm`,color:`secondary`,children:t}):null]}),n({"aria-labelledby":i,"aria-describedby":t?a:void 0})]})}var U,W;function ti(){return(ti=e((()=>{U=n(),f(),u(),v(),S(),g(),ee(),tt(),rt(),m(),W=t()})))()}var ni;function ri(){return(ri=e((()=>{ni=`import { useId } from "react";
import type React from "react";
import { Stack, Group, Title, Text, Card, Divider, Select, Switch, Button } from "wimui";

// Dense label-left / control-right rows grouped in one card, separated by
// Divider. Density comes from token gaps, not hardcoded spacing.
export default function NotificationSettings() {
  return (
    <Stack gap="lg" style={{ maxWidth: 720 }}>
      <Stack gap="2xs">
        <Title tag="h1" size="lg">Notifications</Title>
        <Text color="secondary">Control what Larkfield emails you about. Changes apply immediately.</Text>
      </Stack>

      <Card padding="lg" variant="outline">
        <Stack gap="md">
          <SettingRow label="Deliverability alerts" hint="Bounce-rate spikes and blocklist hits.">
            {(ids) => <Switch defaultChecked {...ids} />}
          </SettingRow>
          <Divider />
          <SettingRow label="Weekly summary" hint="Every Monday, 09:00 in your timezone.">
            {(ids) => <Switch {...ids} />}
          </SettingRow>
          <Divider />
          <SettingRow label="Digest timezone">
            {(ids) => (
              <Select
                {...ids}
                value="jst"
                options={[
                  { label: "Asia/Tokyo (JST)", value: "jst" },
                  { label: "Europe/Berlin (CET)", value: "cet" },
                  { label: "UTC", value: "utc" },
                ]}
              />
            )}
          </SettingRow>
        </Stack>
      </Card>

      <Group justify="end" gap="sm">
        <Button variant="ghost">Reset</Button>
        <Button variant="solid">Save changes</Button>
      </Group>
    </Stack>
  );
}

// Local helper: label-left / control-right row. One protagonist per row = the
// control. The row *looks* labelled, but nothing associates the text with the
// control — so the row wires it up itself: the child is called with the ids to
// put on \`aria-labelledby\` / \`aria-describedby\`. Without this the switches are
// unlabelled to a screen reader (axe \`label\`, critical).
function SettingRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: (ids: { "aria-labelledby": string; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = useId();
  const labelId = \`\${id}-label\`;
  const hintId = \`\${id}-hint\`;

  return (
    <Group justify="between" align="center" gap="md">
      <Stack gap="3xs">
        <Text id={labelId} weight="medium">{label}</Text>
        {hint ? <Text id={hintId} size="sm" color="secondary">{hint}</Text> : null}
      </Stack>
      {children({
        "aria-labelledby": labelId,
        "aria-describedby": hint ? hintId : undefined,
      })}
    </Group>
  );
}
`})))()}function ii(){let[e,t]=G.useState(``),[n,r]=G.useState(`all`),i=G.useMemo(()=>ai.filter(t=>(n===`all`||t.role===n)&&t.name.toLowerCase().includes(e.trim().toLowerCase())),[e,n]);return K.jsxs(p,{gap:`md`,children:[K.jsxs(d,{justify:`between`,align:`center`,gap:`md`,children:[K.jsx(et,{placeholder:`Search members`,value:e,onChange:e=>t(e.target.value),allowClear:!0,width:280}),K.jsx(nt,{"aria-label":`Filter by role`,value:n,onChange:r,options:[{label:`All roles`,value:`all`},{label:`Admins`,value:`admin`},{label:`Members`,value:`member`}]})]}),K.jsxs(E,{card:!0,hoverable:!0,fullWidth:!0,mobileCard:!0,children:[K.jsx(E.Header,{children:K.jsxs(E.Row,{children:[K.jsx(E.Head,{children:`Member`}),K.jsx(E.Head,{children:`Team`}),K.jsx(E.Head,{children:`Role`}),K.jsx(E.Head,{children:`Status`})]})}),K.jsx(E.Body,{children:i.map(e=>K.jsxs(E.Row,{children:[K.jsx(E.Cell,{label:`Member`,children:e.name}),K.jsx(E.Cell,{label:`Team`,children:e.team??K.jsx(C,{color:`text-tertiary`,children:`No team`})}),K.jsx(E.Cell,{label:`Role`,children:K.jsx(x,{variant:`subtle`,intent:oi[e.role],children:e.role})}),K.jsx(E.Cell,{label:`Status`,children:K.jsx(x,{variant:`subtle`,intent:si[e.status],children:e.status})})]},e.id))})]})]})}var G,K,ai,oi,si;function ci(){return(ci=e((()=>{G=n(),f(),u(),de(),tt(),T(),b(),S(),K=t(),ai=[{id:`u_1`,name:`Marisol Okonkwo`,team:`Growth`,role:`admin`,status:`active`},{id:`u_2`,name:`Dmitri Sørensen`,team:`Platform`,role:`member`,status:`invited`},{id:`u_3`,name:`Aleksandra Wiśniewska-Nowak`,team:null,role:`member`,status:`active`},{id:`u_4`,name:`Thomas O'Reilly`,team:`Growth`,role:`member`,status:`suspended`}],oi={admin:`primary`,member:`neutral`},si={active:`success`,invited:`neutral`,suspended:`danger`}})))()}var li;function ui(){return(ui=e((()=>{li=`import { useMemo, useState } from "react";
import { Stack, Group, SearchInput, Select, Table, Badge, Text } from "wimui";

type Role = "admin" | "member";
type MemberStatus = "active" | "invited" | "suspended";
type Member = {
  id: string;
  name: string;
  team: string | null;
  role: Role;
  status: MemberStatus;
};

const members: Member[] = [
  { id: "u_1", name: "Marisol Okonkwo", team: "Growth", role: "admin", status: "active" },
  { id: "u_2", name: "Dmitri Sørensen", team: "Platform", role: "member", status: "invited" },
  { id: "u_3", name: "Aleksandra Wiśniewska-Nowak", team: null, role: "member", status: "active" }, // no team
  { id: "u_4", name: "Thomas O'Reilly", team: "Growth", role: "member", status: "suspended" }, // non-happy path
];

// Only the exceptional value is coloured — an undefined intent falls back to
// primary, which would paint every row and tell the reader nothing.
const roleIntent: Record<Role, "primary" | "neutral"> = { admin: "primary", member: "neutral" };
const statusIntent: Record<MemberStatus, "success" | "danger" | "neutral"> = {
  active: "success",
  invited: "neutral",
  suspended: "danger",
};

// A search/filter toolbar as the sparse region above a dense table.
export default function MembersTable() {
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");

  const rows = useMemo(
    () =>
      members.filter(
        (m) =>
          (role === "all" || m.role === role) &&
          m.name.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [q, role],
  );

  return (
    <Stack gap="md">
      {/* Sparse toolbar */}
      <Group justify="between" align="center" gap="md">
        <SearchInput
          placeholder="Search members"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          allowClear
          width={280}
        />
        <Select
          aria-label="Filter by role"
          value={role}
          onChange={setRole}
          options={[
            { label: "All roles", value: "all" },
            { label: "Admins", value: "admin" },
            { label: "Members", value: "member" },
          ]}
        />
      </Group>

      {/* Dense data region. \`mobileCard\` stacks rows as labelled cards below
          the md container breakpoint (same shape as Captions / T97) — without
          it a wide table is clipped or scrolled inside the Playground card. */}
      <Table card hoverable fullWidth mobileCard>
        <Table.Header>
          <Table.Row>
            <Table.Head>Member</Table.Head>
            <Table.Head>Team</Table.Head>
            <Table.Head>Role</Table.Head>
            <Table.Head>Status</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((m) => (
            <Table.Row key={m.id}>
              <Table.Cell label="Member">{m.name}</Table.Cell>
              <Table.Cell label="Team">
                {m.team ?? <Text color="text-tertiary">No team</Text>}
              </Table.Cell>
              <Table.Cell label="Role">
                <Badge variant="subtle" intent={roleIntent[m.role]}>{m.role}</Badge>
              </Table.Cell>
              <Table.Cell label="Status">
                <Badge variant="subtle" intent={statusIntent[m.status]}>{m.status}</Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Stack>
  );
}
`})))()}function di(){let[e,t]=ea.useState(1);return q.jsxs(p,{gap:`lg`,style:{maxWidth:640},children:[q.jsx(st,{steps:J,current:e,onChange:t}),q.jsx(_,{padding:`lg`,variant:`outline`,children:q.jsxs(p,{gap:`md`,children:[q.jsxs(p,{gap:`2xs`,children:[q.jsx(y,{tag:`h2`,size:`md`,children:`Name your workspace`}),q.jsx(C,{color:`secondary`,children:`You can change this later in Settings — existing links keep working.`})]}),q.jsx(ce,{label:`Workspace name`,placeholder:`Acme Inc.`,fullWidth:!0})]})}),q.jsxs(d,{justify:`between`,align:`center`,children:[q.jsx(h,{variant:`ghost`,onClick:()=>t(e=>Math.max(0,e-1)),"aria-disabled":e===0||void 0,children:`Back`}),q.jsx(h,{variant:`solid`,onClick:()=>t(e=>Math.min(J.length-1,e+1)),children:`Continue`})]})]})}var ea,q,J;function ta(){return(ta=e((()=>{ea=n(),f(),g(),ot(),v(),S(),u(),m(),se(),q=t(),J=[{title:`Account`,description:`Your details`},{title:`Workspace`,description:`Name & URL`},{title:`Invite`,description:`Optional`}]})))()}var na;function ra(){return(ra=e((()=>{na=`import { useState } from "react";
import { Stack, Card, Stepper, Title, Text, Group, Button, Input } from "wimui";

const steps = [
  { title: "Account", description: "Your details" },
  { title: "Workspace", description: "Name & URL" },
  { title: "Invite", description: "Optional" },
];

// The Stepper shows where you are; the card is the single focused task for the
// current step. Starts mid-flow so it reads like a real session.
export default function Onboarding() {
  const [current, setCurrent] = useState(1); // mid-flow
  const back = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(steps.length - 1, c + 1));

  return (
    <Stack gap="lg" style={{ maxWidth: 640 }}>
      <Stepper steps={steps} current={current} onChange={setCurrent} />

      <Card padding="lg" variant="outline">
        <Stack gap="md">
          <Stack gap="2xs">
            <Title tag="h2" size="md">Name your workspace</Title>
            <Text color="secondary">You can change this later in Settings — existing links keep working.</Text>
          </Stack>
          <Input label="Workspace name" placeholder="Acme Inc." fullWidth />
        </Stack>
      </Card>

      <Group justify="between" align="center">
        {/* aria-disabled, not disabled: pressing Back onto the first step must not drop keyboard focus. */}
        <Button variant="ghost" onClick={back} aria-disabled={current === 0 || undefined}>Back</Button>
        <Button variant="solid" onClick={next}>Continue</Button>
      </Group>
    </Stack>
  );
}
`})))()}function ia(){let[e,t]=Y.useState(`t_8f2c`),[n,r]=Y.useState(``),[a,o]=Y.useState(!1);return X.jsxs(p,{gap:`xl`,children:[X.jsxs(d,{gap:`md`,align:`center`,children:[X.jsx(ne,{size:`sm`,visibleBelow:`md`,open:a,onClick:()=>o(e=>!e)}),X.jsx(y,{tag:`h1`,size:`sm`,children:`Deploy assistant`})]}),X.jsx(i,{position:`relative`,style:{"--wim-sidebar-drawer-position":`absolute`},children:X.jsxs(l,{cols:{base:`1fr`,lg:`auto 1fr`},gap:`xl`,align:`start`,children:[X.jsx(ie,{bordered:!0,mobileOpen:a,onOverlayClick:()=>o(!1),children:X.jsx(i,{py:`lg`,children:X.jsxs(p,{gap:`lg`,children:[X.jsx(rr,{threads:aa,activeId:e,onSelect:e=>{t(e),o(!1)}}),X.jsx(i,{px:`md`,children:X.jsxs(p,{gap:`md`,children:[X.jsx(tr,{models:oa,value:`sonnet`}),X.jsx(ar,{used:128400,max:2e5,size:`sm`,labels:{label:`Context`,unit:`tokens`}})]})})]})})}),X.jsxs(cr,{children:[X.jsxs(lr,{children:[X.jsx(k,{position:`right`,senderName:`You`,timestamp:`14:04`,children:`8f2c1ad has rolled back twice in prod. Health checks pass in the pod logs, so why does the rollout never finish?`}),X.jsx(k,{position:`left`,senderName:`Assistant`,timestamp:`14:05`,actions:X.jsx(an,{showRegenerate:!0}),children:X.jsxs(p,{gap:`lg`,children:[X.jsxs(nn,{children:[X.jsx(O,{status:`completed`,label:`Read the rollout events`,children:`Both attempts stopped at 3 of 5 replicas ready.`}),X.jsx(O,{status:`completed`,label:`Compared against the last good deploy`,children:`7c41e90 used the same image and finished in 12.4s.`}),X.jsx(O,{status:`completed`,label:`Checked the mesh sidecar`,isLast:!0,children:`The sidecar reports the pod unhealthy for 30s after the container is ready.`})]}),X.jsx(C,{children:`Kubernetes considers the pod ready before the mesh does. Your probe waits 5 seconds and fails after 3 checks, so the rollout gives up at second 35 — while the sidecar is still holding the pod out of the pool.`}),X.jsx(ln,{code:sa,language:`yaml`,filename:`k8s/deployment.yaml`,showLineNumbers:!0}),X.jsxs(C,{children:[`Raising `,X.jsx(`code`,{children:`initialDelaySeconds`}),` past the sidecar's own warm-up is the smaller change. Raising `,X.jsx(`code`,{children:`failureThreshold`}),` hides the symptom on every future deploy.`]}),X.jsx(on,{sources:ca})]})}),X.jsx(k,{position:`right`,senderName:`You`,timestamp:`14:08`,children:`Is that the same thing that hit us last Thursday?`}),X.jsx(k,{position:`left`,senderName:`Assistant`,timestamp:`14:09`,isTyping:!0,children:X.jsx(dn,{status:`running`,message:`Reading 6 incidents from the last 30 days`})})]}),X.jsx(i,{px:`2xl`,py:`2xl`,children:X.jsxs(p,{gap:`md`,children:[X.jsxs(d,{gap:`md`,align:`center`,children:[X.jsx(x,{intent:`danger`,children:`No answer`}),X.jsx(C,{size:`sm`,color:`text-secondary`,children:`Search over incident history timed out`})]}),X.jsx(d,{gap:`sm`,children:X.jsx(h,{variant:`outline`,size:`sm`,children:`Search without history`})})]})}),X.jsx(or,{children:X.jsx(en,{value:n,onChange:r,onSubmit:()=>r(``),placeholder:`Ask about this deploy`,showAttach:!0,maxRows:6,fullWidth:!0})})]})]})})]})}var Y,X,aa,oa,sa,ca;function la(){return(la=e((()=>{Y=n(),un(),rn(),b(),r(),m(),sr(),cn(),c(),u(),te(),er(),dt(),re(),sn(),f(),S(),tn(),nr(),v(),ir(),X=t(),aa=[{id:`t_8f2c`,title:`Deploy 8f2c1ad rolled back twice`,preview:`Health checks pass but the pods never take traffic`,timestamp:`14:09`},{id:`t_pool`,title:`Postgres connection pool exhausted after the 14:02 restart — same as last Thursday?`,preview:`341 connections against a max of 200`,timestamp:`13:51`,unread:!0},{id:`t_queue`,title:`Staging queue draining slowly`,preview:`Backlog sat at 4,281 for most of the morning`,timestamp:`Yesterday`},{id:`t_tf`,title:`Terraform plan diff on the eu-west module`,timestamp:`Jul 29`}],oa=[{id:`sonnet`,name:`Sonnet`,description:`Fast enough to keep up with a live incident`,contextLength:2e5,badge:`Default`},{id:`opus`,name:`Opus`,description:`Slower, better at reading unfamiliar stack traces`,contextLength:2e5}],sa=`readinessProbe:
  httpGet:
    path: /healthz
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 10
  failureThreshold: 3`,ca=[{title:`Rollout stuck: pods ready but not receiving traffic`,url:`https://runbooks.internal/deploys/rollout-stuck`,domain:`runbooks.internal`,description:`Covers the readiness gate the service mesh adds on top of Kubernetes.`},{title:`Deploy 8f2c1ad — build log`,url:`https://ci.internal/builds/8f2c1ad`,domain:`ci.internal`}]})))()}var ua;function da(){return(da=e((()=>{ua=`import { useState } from "react";
import type React from "react";
import {
  AgentStatus,
  AIResponseFeedback,
  Badge,
  Box,
  Button,
  ChatContainer,
  ChatInputArea,
  ChatMessage,
  ChatMessageList,
  CodeBlock,
  Grid,
  Group,
  HamburgerMenu,
  ModelSelector,
  PromptInput,
  Sidebar,
  SourceCitationList,
  Stack,
  Text,
  ThoughtProcess,
  ThoughtStep,
  ThreadList,
  Title,
  UsageMeter,
} from "wimui";

// An assistant a support engineer opens while a deploy is on fire. The screen
// is the conversation; everything else is chrome and stays quieter than it.
//
// AppShell would be the obvious frame, but its root is \`position: fixed;
// inset: 0\` — it takes the whole viewport and cannot sit inside a gallery, a
// docs preview, or anything else. Two columns and a header row instead;
// \`Sidebar\` brings its own width, so no size is written here.

const threads = [
  {
    id: "t_8f2c",
    title: "Deploy 8f2c1ad rolled back twice",
    preview: "Health checks pass but the pods never take traffic",
    timestamp: "14:09",
  },
  {
    id: "t_pool",
    // Long on purpose: a real thread title is a sentence someone typed in a
    // hurry, and the list has to survive it.
    title: "Postgres connection pool exhausted after the 14:02 restart — same as last Thursday?",
    preview: "341 connections against a max of 200",
    timestamp: "13:51",
    unread: true,
  },
  {
    id: "t_queue",
    title: "Staging queue draining slowly",
    preview: "Backlog sat at 4,281 for most of the morning",
    timestamp: "Yesterday",
  },
  {
    id: "t_tf",
    title: "Terraform plan diff on the eu-west module",
    // No preview: opened and abandoned before a reply came back.
    timestamp: "Jul 29",
  },
];

const models = [
  {
    id: "sonnet",
    name: "Sonnet",
    description: "Fast enough to keep up with a live incident",
    contextLength: 200000,
    badge: "Default",
  },
  {
    id: "opus",
    name: "Opus",
    description: "Slower, better at reading unfamiliar stack traces",
    contextLength: 200000,
  },
];

const readinessProbe = \`readinessProbe:
  httpGet:
    path: /healthz
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 10
  failureThreshold: 3\`;

const sources = [
  {
    title: "Rollout stuck: pods ready but not receiving traffic",
    url: "https://runbooks.internal/deploys/rollout-stuck",
    domain: "runbooks.internal",
    description: "Covers the readiness gate the service mesh adds on top of Kubernetes.",
  },
  {
    title: "Deploy 8f2c1ad — build log",
    url: "https://ci.internal/builds/8f2c1ad",
    domain: "ci.internal",
  },
];

export default function DeployAssistant() {
  const [activeThread, setActiveThread] = useState("t_8f2c");
  const [draft, setDraft] = useState("");
  const [railOpen, setRailOpen] = useState(false);

  return (
    <Stack gap="xl">
      {/* Chrome: which model, how much budget is left, nothing else. No primary
          surface here — the page's one accent belongs to Send. */}
      {/* Chrome: the page title alone. UsageMeter and ModelSelector are
          \`width: 100%\` column fillers (ModelSelector even sets \`min-width: 0\`),
          so a flex row squeezes them to one character per line — measured 12px
          wide and 272px tall before they moved. They live in the rail, which is
          a column and the size they expect. Filed as T59. */}
      <Group gap="md" align="center">
        {/* Sidebar retreats off-canvas below md and does not bring its own way
            back: without this the rail — threads, model, budget — is simply
            unreachable on a phone. visibleBelow keeps the control out of the
            way at desktop widths, where the rail is already on screen. */}
        <HamburgerMenu
          size="sm"
          visibleBelow="md"
          open={railOpen}
          onClick={() => setRailOpen((o) => !o)}
        />
        <Title tag="h1" size="sm">
          Deploy assistant
        </Title>
      </Group>

      {/* AppShell の外なので、Sidebar のドロワーは既定では画面全体を基準に出て、上の見出しと
          ハンバーガーを暗幕で覆う。見出しの下の箱を基準にすると、ハンバーガーは覆われず、
          その場で閉じるボタンになる（composition.md 必須ルール 16）。 */}
      <Box
        position="relative"
        style={{ "--wim-sidebar-drawer-position": "absolute" } as React.CSSProperties}
      >
        <Grid cols={{ base: "1fr", lg: "auto 1fr" }} gap="xl" align="start">
          <Sidebar bordered mobileOpen={railOpen} onOverlayClick={() => setRailOpen(false)}>
            {/* Sidebar has no padding of its own (measured 0 on all four sides),
                so the rail states its own. Without it the thread list sits on the
                top edge and the meter on the bottom one. */}
            <Box py="lg">
              <Stack gap="lg">
                <ThreadList threads={threads} activeId={activeThread} onSelect={(id) => {
                    setActiveThread(id);
                    setRailOpen(false);
                  }} />
                <Box px="md">
                  <Stack gap="md">
                    <ModelSelector models={models} value="sonnet" />
                    <UsageMeter
                      used={128400}
                      max={200000}
                      size="sm"
                      labels={{ label: "Context", unit: "tokens" }}
                    />
                  </Stack>
                </Box>
              </Stack>
            </Box>
          </Sidebar>

          <ChatContainer>
            <ChatMessageList>
              <ChatMessage position="right" senderName="You" timestamp="14:04">
                8f2c1ad has rolled back twice in prod. Health checks pass in the pod logs, so why does
                the rollout never finish?
              </ChatMessage>

              <ChatMessage
                position="left"
                senderName="Assistant"
                timestamp="14:05"
                actions={<AIResponseFeedback showRegenerate />}
              >
                <Stack gap="lg">
                  <ThoughtProcess>
                    <ThoughtStep status="completed" label="Read the rollout events">
                      Both attempts stopped at 3 of 5 replicas ready.
                    </ThoughtStep>
                    <ThoughtStep status="completed" label="Compared against the last good deploy">
                      7c41e90 used the same image and finished in 12.4s.
                    </ThoughtStep>
                    <ThoughtStep status="completed" label="Checked the mesh sidecar" isLast>
                      The sidecar reports the pod unhealthy for 30s after the container is ready.
                    </ThoughtStep>
                  </ThoughtProcess>

                  <Text>
                    Kubernetes considers the pod ready before the mesh does. Your probe waits 5
                    seconds and fails after 3 checks, so the rollout gives up at second 35 — while the
                    sidecar is still holding the pod out of the pool.
                  </Text>

                  <CodeBlock
                    code={readinessProbe}
                    language="yaml"
                    filename="k8s/deployment.yaml"
                    showLineNumbers
                  />

                  <Text>
                    Raising <code>initialDelaySeconds</code> past the sidecar&apos;s own warm-up is the
                    smaller change. Raising <code>failureThreshold</code> hides the symptom on every
                    future deploy.
                  </Text>

                  <SourceCitationList sources={sources} />
                </Stack>
              </ChatMessage>

              <ChatMessage position="right" senderName="You" timestamp="14:08">
                Is that the same thing that hit us last Thursday?
              </ChatMessage>


              <ChatMessage position="left" senderName="Assistant" timestamp="14:09" isTyping>
                <AgentStatus status="running" message="Reading 6 incidents from the last 30 days" />
              </ChatMessage>
            </ChatMessageList>

            {/* Not a happy path: the answer never arrived. Deliberately *not* a
                ChatMessage — nothing was said, so a speech bubble would be a lie,
                and the retry belongs next to the failure rather than in a
                page-level banner.

                The danger colour here is solid, not subtle, and the failure is
                written as text rather than an \`AgentStatus status="error"\`.
                Both of those are workarounds for a real defect, measured while
                building this screen: on dark, \`text-danger\` (#ffa3a3) is
                6.06:1 over \`surface\` but only 4.30:1 over \`surface-variant\` /
                \`surface-tertiary\`, and 3.10–3.63:1 once a \`subtle\` tint
                composites on top. \`check:contrast\` stays green because it tests
                three of the eleven surface tokens. Filed as T56. */}
            {/* ChatMessageList pads its own children; a sibling of the list gets
                nothing, so the padding is stated here rather than left to chance.
                2xl (16px) rather than the list's own md (8px): the sender labels
                inside sit 14px from the list edge, so md left this block visibly
                tighter than everything above it. */}
            <Box px="2xl" py="2xl">
              <Stack gap="md">
                <Group gap="md" align="center">
                  <Badge intent="danger">No answer</Badge>
                  <Text size="sm" color="text-secondary">
                    Search over incident history timed out
                  </Text>
                </Group>
                <Group gap="sm">
                  <Button variant="outline" size="sm">
                    Search without history
                  </Button>
                </Group>
              </Stack>
            </Box>

            <ChatInputArea>
              <PromptInput
                value={draft}
                onChange={setDraft}
                onSubmit={() => setDraft("")}
                placeholder="Ask about this deploy"
                showAttach
                maxRows={6}
                fullWidth
              />
            </ChatInputArea>
          </ChatContainer>
        </Grid>
      </Box>
    </Stack>
  );
}
`})))()}function eo(e){return{"index.html":lo,"package.json":co,"tsconfig.json":ts,"vite.config.ts":es,"src/main.tsx":uo,"src/App.tsx":e}}function to(e){let t=document.createElement(`form`);t.method=`POST`,t.action=`https://stackblitz.com/run?file=src/App.tsx`,t.target=`_blank`,t.rel=`noopener`,t.style.display=`none`;let n=(e,n)=>{let r=document.createElement(`input`);r.type=`hidden`,r.name=e,r.value=n,t.appendChild(r)};n(`project[title]`,`wimui — ${e.title}`),n(`project[description]`,e.description??`A wimui recipe: ${e.title}.`),n(`project[template]`,`node`);for(let[t,r]of Object.entries(eo(e.source)))n(`project[files][${t}]`,r);document.body.appendChild(t),t.submit(),t.remove()}function no({Component:e,pad:t}){return Z.jsx(`div`,{style:{padding:t,background:`var(--wim-color-surface-app)`,overflow:`auto`},children:Z.jsx(e,{})})}function ro({source:e}){return Z.jsxs(`details`,{style:{borderTop:Q},children:[Z.jsx(`summary`,{style:{padding:`var(--wim-spacing-xl) var(--wim-spacing-2xl)`,cursor:`pointer`,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:`View source`}),Z.jsx(`div`,{style:{padding:`0 var(--wim-spacing-2xl)`},children:Z.jsx(ut,{block:!0,language:`tsx`,code:e})})]})}function io({recipe:e}){return Z.jsxs(p,{gap:`xl`,children:[Z.jsxs(d,{justify:`between`,align:`end`,gap:`2xl`,children:[Z.jsxs(p,{gap:`2xs`,style:{maxWidth:`58ch`},children:[Z.jsx(y,{tag:`h2`,size:`md`,children:e.title}),Z.jsx(C,{color:`secondary`,children:e.description})]}),Z.jsx(h,{variant:`solid`,onClick:()=>to(e),children:`Open in StackBlitz`})]}),Z.jsx(_,{padding:`none`,variant:`outline`,style:{overflow:`hidden`},children:Z.jsxs(p,{gap:0,children:[Z.jsx(no,{Component:e.Component,pad:`var(--wim-spacing-4xl)`}),Z.jsx(ro,{source:e.source})]})})]})}function ao({recipe:e}){return Z.jsx(_,{padding:`none`,variant:`outline`,style:{overflow:`hidden`},children:Z.jsxs(p,{gap:0,children:[Z.jsx(no,{Component:e.Component,pad:`var(--wim-spacing-3xl)`}),Z.jsxs(d,{justify:`between`,align:`center`,gap:`xl`,style:{padding:`var(--wim-spacing-2xl) var(--wim-spacing-3xl)`,borderTop:Q},children:[Z.jsxs(p,{gap:`3xs`,children:[Z.jsx(C,{weight:`medium`,children:e.title}),e.description?Z.jsx(C,{size:`sm`,color:`secondary`,children:e.description}):null]}),Z.jsx(h,{variant:`ghost`,size:`sm`,"aria-label":`Open ${e.title} in StackBlitz`,onClick:()=>to(e),children:`Open`})]}),Z.jsx(ro,{source:e.source})]})})}function oo(){let[e,...t]=so,n=e=>t.filter(t=>t.column===e).map(e=>Z.jsx(ao,{recipe:e},e.id));return Z.jsxs(p,{gap:`5xl`,"data-host-canary":!0,children:[Z.jsx(io,{recipe:e}),Z.jsxs(l,{cols:{base:1,md:`minmax(0, 7fr) minmax(0, 5fr)`},gap:`2xl`,align:`start`,children:[Z.jsx(p,{gap:`2xl`,children:n(`wide`)}),Z.jsx(p,{gap:`2xl`,children:n(`narrow`)})]})]})}var Z,so,co,lo,uo,es,ts,Q;function $(){return($=e((()=>{m(),g(),lt(),c(),u(),f(),S(),v(),j(),F(),L(),z(),V(),ti(),ri(),ci(),ui(),ta(),ra(),la(),da(),Z=t(),so=[{id:`billing-overview`,title:`Billing overview`,description:`A KPI row over a dense invoice table. One customer has no plan and one payment failed — the two rows a billing screen actually has to survive.`,Component:ur,source:I},{id:`deploy-assistant`,title:`Deploy assistant`,description:`A conversation mid-incident: one answer with its reasoning and sources, one that failed and offers a retry, one still being written.`,column:`wide`,Component:ia,source:ua},{id:`members-table`,title:`Members`,description:`A search and role filter over a table that narrows as you type.`,column:`wide`,Component:ii,source:li},{id:`sign-in`,title:`Sign in`,description:`One card, 380px, form left-aligned.`,column:`narrow`,Component:dr,source:B},{id:`onboarding`,title:`Workspace onboarding`,description:`Opened at step 2, the way you would find it after a reload.`,column:`wide`,Component:di,source:na},{id:`notification-settings`,title:`Notification settings`,column:`narrow`,Component:ei,source:ni}],co=JSON.stringify({name:`wimui-recipe`,private:!0,type:`module`,scripts:{dev:`vite`,build:`vite build`},dependencies:{wimui:`^${A}`,react:`^19.0.0`,"react-dom":`^19.0.0`},devDependencies:{"@vitejs/plugin-react":`^4.3.4`,"@types/react":`^19.0.0`,"@types/react-dom":`^19.0.0`,typescript:`^5.7.0`,vite:`^6.0.0`}},null,2),lo=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>wimui recipe</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"><\/script>
  </body>
</html>
`,uo=`import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "wimui/styles.css"; // REQUIRED: design tokens + component styles
import { WimProvider } from "wimui";
import Recipe from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WimProvider theme="system">
      <div
        style={{
          height: "100dvh",
          boxSizing: "border-box",
          padding: "var(--wim-spacing-4xl)",
          background: "var(--wim-color-surface-app)",
        }}
      >
        <Recipe />
      </div>
    </WimProvider>
  </StrictMode>,
);
`,es=`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({ plugins: [react()] });
`,ts=JSON.stringify({compilerOptions:{target:`ESNext`,module:`ESNext`,moduleResolution:`bundler`,jsx:`react-jsx`,strict:!0,esModuleInterop:!0,skipLibCheck:!0},include:[`src`]},null,2),Q=`1px solid var(--wim-color-border-secondary)`})))()}export{$ as n,oo as t};