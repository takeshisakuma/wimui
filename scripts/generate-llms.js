#!/usr/bin/env node
// Generate llms.txt / llms-full.txt — a machine-readable map of WIM UI for
// LLM coding agents (Cursor / Claude Code / etc.) so they compose real screens
// with the correct imports, CSS contract, and (crucially) WIM's anti-generic
// composition rules — instead of guessing.
//
// Sources of truth (all generated/authored elsewhere; this script only aggregates):
//   - package.json                       … name / version / peer deps
//   - src/data/components.json           … documented catalog + descriptions (by doc-category)
//   - src/data/docgen_index.json         … component name -> export category (import subpath)
//   - src/data/docgen_<category>.json    … props / tokens / anatomy per component
//   - public/locales/en/**.json          … English descriptions (descKey resolution)
//   - docs/design/composition.md          … anti-generic rules (condensed inline below)

import { readFileSync, writeFileSync, existsSync, rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { resolveLocale } from './lib/locale-keys.js';
import { literalTypeAliases } from './lib/prop-types.js';
import { publicHooks } from './lib/public-hooks.js';
import { compoundMemberChecker } from './lib/compound-members.js';
import { publicExports } from './lib/public-exports.js';
import { DOCS_ONLY_COMPONENTS } from './lib/docs-only-components.js';
import { globSync } from 'glob';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const readJSON = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

// docgen_*.json are generated artifacts (gitignored) — absent on a clean CI
// checkout until `vite build` runs. Since this script must run BEFORE vite
// build (so public/llms*.txt exist when vite copies public/ → dist/), generate
// them here.
//
// Always refresh, not just when missing: a stale docgen JSON would silently
// feed old props into llms.txt, so a local run could look consistent while CI
// (clean checkout → freshly derived) disagreed. The cache is content-hashed
// (T31), so a warm run costs ~0.6s.
const { generateDocgenData } = await import('./docgen-plugin.js');
await generateDocgenData();

const pkg = readJSON('package.json');
const catalog = readJSON('src/data/components.json');
const nameToExportCat = readJSON('src/data/docgen_index.json');
// AI-slop 機械強制辞書（SSOT）。check-slop.js と同じソースを読み、composition 節の
// 「machine-enforced vocabulary」行を生成する（辞書は scripts/slop-dictionary.json のみで管理）。
const slopDict = readJSON('scripts/slop-dictionary.json');

// export category -> import subpath. Root barrel ("wimui") always works too.
const EXPORT_CATS = new Set([
  'layout', 'form', 'feedback', 'navigation', 'data-display',
  'overlay', 'typography', 'media', 'charts', 'ai',
]);

// Load per-category docgen (props/tokens/anatomy), keyed by component name.
const docgen = {};
for (const cat of EXPORT_CATS) {
  try {
    Object.assign(docgen, readJSON(`src/data/docgen_${cat}.json`));
  } catch {
    /* category docgen not generated yet — skip */
  }
}

// descKey の解決は **i18next と同じ先勝ち**で行う（scripts/lib/locale-keys.js）。
//
// ここは以前 `readdirSync` の順に flatten して **後から来たファイルで上書き**していた。
// readdir はアルファベット順、`ALL_NAMESPACES` もアルファベット順なので、i18next が
// 「先に見つけたほう」を返すのに対しこちらは「最後に見つけたほう」を返す ──
// **複製されたキーでは必ず逆の値が勝つ。** その結果、出荷している llms.txt は
// docs サイトと違う説明文を載せていた（IconButton / NodeGraph / ScheduleView /
// PromptInput / StreamingText の 5 件で実測）。T229 の複製を消す過程で発覚。
const { values: i18n } = resolveLocale(ROOT, 'en');
const resolve = (key) => i18n[key] || '';

// --- helpers --------------------------------------------------------------

// 名前だけの型の別名（`FieldIntent` など）は、値を並べないと読んだ側が値を当て推量する
// （T376。T371 の測定で `intent="error"` と書かれた）。docgen は import した別名を辿らないので、
// 型チェッカーで作った表から値へ展開する。単独なら値の union、ほかと組んでいれば括弧で包む。
const { values: literalAliases } = await literalTypeAliases(ROOT);
const expandAliases = (input) => {
  // `Extract<ComponentSize, "sm" | "md" | "lg">` は受け付ける値が第 2 引数そのもの。
  // 第 1 引数を展開して並べると、答えが長い列の後ろに埋もれる
  const str = input.replace(
    /Extract<\s*[A-Za-z0-9]+\s*,\s*((?:"[^"]*"|\d+)(?:\s*\|\s*(?:"[^"]*"|\d+))*)\s*>/g,
    (_, values) => `(${values.replace(/\s*\|\s*/g, ' | ')})`,
  );
  if (str !== input && /^\([^()]*\)$/.test(str)) return str.slice(1, -1);
  if (literalAliases.has(str)) return literalAliases.get(str).join(' | ');
  return str.replace(/\b[A-Z][A-Za-z0-9]*\b/g, (name) =>
    literalAliases.has(name) ? `(${literalAliases.get(name).join(' | ')})` : name,
  );
};

// Render a docgen tsType into a compact one-line type string.
const typeStr = (t) => expandAliases(typeStrRaw(t));
const typeStrRaw = (t) => {
  if (!t) return 'unknown';
  const raw = t.raw ? t.raw.replace(/\s+/g, ' ').replace(/^\|\s*/, '').trim() : '';
  if (raw && raw.length <= 80) return raw;
  if (t.name === 'union' && Array.isArray(t.elements)) {
    const parts = t.elements
      .map((e) => {
        // 関数の枝はシグネチャのまま出す（react-docgen 8.0.5 から union の中の関数が
        // signature として返る。`object` と書くと、関数を渡す prop だと読めない）。
        if (e.name === 'signature' && e.type === 'function') {
          return e.raw ? `(${e.raw.replace(/\s+/g, ' ').trim()})` : 'function';
        }
        return e.name === 'signature' ? 'object' : (e.value ?? e.name ?? '?');
      })
      .filter((v, i, a) => a.indexOf(v) === i);
    return parts.join(' | ');
  }
  return raw || t.name || 'unknown';
};

// import の案内は、公開の入口に在る名前から引く（置き場のカテゴリから組み立てない。lib/public-exports.js）。
const { importPathOf, exportsOfFile } = await publicExports(ROOT);
const peerImports = readJSON('src/data/peer-imports.json');
/** その部品のページで import する名前と場所。`Confirm` のように同じ名前の export が無いものは、中身の名前を並べる。 */
const importInfoOf = (name) => {
  const cat = nameToExportCat[name];
  const own = importPathOf(name, cat);
  if (own) return { names: [name], from: own };
  const [file] = globSync(`src/components/*/${name}/${name}.tsx`, { cwd: ROOT, posix: true });
  const names = file ? exportsOfFile(file) : [];
  if (names.length === 0) return null;
  return { names, from: importPathOf(names[0], cat) };
};
const peersOf = (name) => peerImports[name]?.peers ?? (nameToExportCat[name] === 'charts' ? ['recharts'] : []);

// Top-level components only: skip dotted sub-parts (Card.Header) and internals.
const isTopLevel = (name) =>
  !name.includes('.') && nameToExportCat[name] !== '_internal';

// --- component grouping (needed for the header count too) -----------------

// Group the documented catalog by export category (for import correctness),
// carrying each component's English description.
const byExportCat = new Map([...EXPORT_CATS].map((c) => [c, []]));
const rootOnly = [];
const seen = new Set();
for (const group of catalog) {
  for (const comp of group.components) {
    if (!isTopLevel(comp.name) || seen.has(comp.name) || DOCS_ONLY_COMPONENTS.has(comp.name)) continue;
    seen.add(comp.name);
    const importInfo = importInfoOf(comp.name);
    if (!importInfo) {
      console.error(`✗ ${comp.name}: カタログに在るのに、どの公開の入口からも import できません。`);
      console.error('  src/<category>.ts に export を足すか、配らない名前なら scripts/lib/docs-only-components.js に書いてください。');
      process.exit(1);
    }
    // `aliases` は「他所の語彙で来た読者/エージェントが辿り着けるようにする」ためのもの
    // （T46）。外部の実在する体系が使っている語だけを載せる規約なので、そのまま流す。
    const entry = {
      name: comp.name,
      importInfo,
      desc: resolve(comp.descKey),
      aliases: comp.aliases,
      // `disambiguation` は「同じ語が他所では別物を指す」ことの警告（T46）。
      // 別名にすると 1 語が 2 つを指すので分けてある。エージェントが取り違える
      // のはまさにこの手の語なので、llms.txt には必ず出す。
      disambiguation: comp.disambiguation,
    };
    const cat = nameToExportCat[comp.name];
    if (byExportCat.has(cat)) byExportCat.get(cat).push(entry);
    else rootOnly.push(entry);
  }
}

// --- shared header --------------------------------------------------------

const setup = `## What this is

**${pkg.name}** v${pkg.version} — a React 19 component library: ${seen.size} documented components across ${EXPORT_CATS.size} categories, with design tokens, dark mode, i18n (en/ja/pt-BR) and WAI-ARIA compliant a11y. Peer deps: react ^19, react-dom ^19 (plus optional peers for specific components — see package.json).

## Install & required setup

\`\`\`bash
npm i ${pkg.name}
\`\`\`

\`\`\`ts
// 1. CSS contract — styles.css is REQUIRED (design tokens + component styles).
import "${pkg.name}/styles.css";
import "${pkg.name}/reset.css"; // optional base reset

// 2. Components — import from the root barrel or a category subpath (tree-shakeable).
import { Button, Card } from "${pkg.name}";
import { Stack, Grid } from "${pkg.name}/layout";
\`\`\`

- **Theme**: wrap the app in \`WimProvider\` (recommended) or set \`data-theme="light|dark"\` on \`<html>\` (omit to follow OS).
- **Density**: \`data-density="comfortable|compact"\`, or \`WimProvider\` / \`setWimDensity()\`.
- **Never hardcode** colors / spacing / sizes in consumer code — use the \`--wim-*\` CSS custom properties (tokens) that styles.css defines.
- **Form + RHF** helpers live in \`${pkg.name}/rhf\` (react-hook-form + zod), not the root barrel.
- **Fonts are NOT bundled** and styles.css requests none. The tokens name \`"Noto Sans"\` (default/en/pt), \`"Noto Sans JP"\` (ja) and \`"Noto Sans Mono"\` (mono) first, then fall back to system faces — so omitting fonts is valid and renders fine. To match the documentation site, have the app load those families itself (weights 400/500/700), e.g. \`npm i @fontsource/noto-sans @fontsource/noto-sans-mono\` then \`import "@fontsource/noto-sans/latin-400.css"\` before styles.css. Do not invent a \`wimui/fonts.css\` — it does not exist. To use different fonts, override \`--wim-font-family-*\` instead.

## Import paths

The root barrel \`"${pkg.name}"\` exports every component that needs no optional peer. Each category also has its own subpath:

${[...EXPORT_CATS].map((c) => `- \`${pkg.name}/${c}\`${c === 'charts' ? ' — not on the root barrel; needs `recharts`' : ''}`).join('\n')}

Components that need an optional peer are **only** on their own subpath — not on the root, not on the category. Install the peers with them:

${Object.entries(peerImports).map(([n, p]) => `- \`${n}\` — \`${p.packagePath}\` (${p.peers.map((x) => `\`${x}\``).join(', ')})`).join('\n')}
`;

// 合成ルールは SSOT から引く（T39）。以前はここに本文を書き写しており、
// 規範 / judge-slop.mjs と手で同期していたため、既にドリフトが起きていた
// （「エレベーションのスタンス」「intent を省略しない」は llms.txt に 1 度も届いていなかった）。
const compositionRules = readJSON('scripts/composition-rules.json');
const mustRules = compositionRules.rules
  .filter((r) => r.en)
  .map((r, i) => `${i + 1}. ${r.en}`)
  .join("\n");

// Condensed, agent-actionable version of docs/design/composition.md.
// The full authored source is docs/design/composition.md.
const composition = `## Composition rules — build screens that don't look AI-generated

Single components are judged by state/a11y/token compliance. **Composed screens** are judged by hierarchy, rhythm, asymmetry and real-feeling content. Apply these whenever combining components into a screen, page, pattern or demo — **and also when you write a single component on its own**, because the way it renders with no props is judged by the same rules (rule 22). That split is about what is being judged, not about where the problem lives: a default that emits a banned pattern emits it into every screen that uses the component.

**Before laying out**: pick exactly ONE visual protagonist for the screen. If every element has the same volume, it reads as AI-generated.

**Banned patterns (the "AI signature" — do not emit):**
- \`linear-gradient(135deg, …)\` hero backgrounds → use surface-hierarchy tokens (\`surface\` / \`surface-raised\`) to separate planes.
- The stock hero (badge → big heading → subtext → two solid/outline buttons) → asymmetric composition led by one protagonist.
- "Rule of three" equal feature cards (icon + short heading + one line, ×3) → let the count follow content (2 or 5 is fine); vary card size and copy length.
- Emoji used as UI icons (☰ ★ ✓) → use \`src/icon/\` components. (Emoji as functional markers in docs/README is fine; as UI icons it is not.)
- Skeleton used as anything but loading (fake screenshots) → real-looking content or an actual mini UI.
- Every section center-aligned → default to left-aligned; at most one centered section per page.
- Round numbers ("1000+", "99%") + generic copy ("Get started") → jagged realistic numbers (4,281) and product-specific voice.
- Sequential/alphabetical dummy names (Alice/Bob/Charlie, User 1/2) → culturally diverse, unordered, real-feeling names.
- Rainbow color-per-category → color carries state only (success/warning/danger); everything else neutral.
- Perfectly even grids (2×2, 3×3 all same size) → break the grid (span the protagonist cell, size differences, hero+sidebar asymmetry).
- Filling every slot / uniform gaps everywhere → leave whitespace; group by proximity (tight within a group, loose between groups).

**Machine-enforced banned vocabulary** (a linter, \`check:slop\`, fails builds that use these in demo copy — say concrete actions/numbers instead):
- Hype adjectives/verbs: ${slopDict.hypeWords.join(', ')}.
- Hype phrases: ${slopDict.hypePhrases.map((p) => `"${p}"`).join(', ')}.
- Stock placeholder names: ${slopDict.placeholderNames.join(', ')} (a realistic example name in an input placeholder is fine).

**Must rules:**
${mustRules}
`;

// Copy-paste starting points. Unlike Storybook story snippets, these are
// APP-shaped: no story-only scaffolding (no fn(), no useTranslation/t()), the
// CSS contract is explicit, spacing/size come from tokens via props, and the
// composition follows the rules above (one protagonist, jagged data, a wobble
// row). Every symbol/prop below is verified against the real API.
const recipes = `## Recipes — copy-paste starting points

### 1. Required setup (the contract)

Without \`styles.css\` nothing is styled — this is the one step Storybook hides from you. Import it once at the app entry, wrap the tree in \`WimProvider\`, then build screens inside.

\`\`\`tsx
// main.tsx — app entry
import { createRoot } from "react-dom/client";
import "${pkg.name}/styles.css"; // REQUIRED: design tokens + component styles
import "${pkg.name}/reset.css";  // optional base reset
import { WimProvider } from "${pkg.name}";
import { App } from "./App";

// theme: "light" | "dark" | "system" (default). density: "comfortable" | "compact".
createRoot(document.getElementById("root")!).render(
  <WimProvider theme="system" density="comfortable">
    <App />
  </WimProvider>,
);
\`\`\`

\`\`\`tsx
// App.tsx — app frame. AppShell wires header/sidebar; page content is children.
import { AppShell, Header, Sidebar, Stack, Title, Text, Button } from "${pkg.name}";

export function App() {
  return (
    <AppShell
      header={<Header sticky bordered><Title tag="h1" size="md">Larkfield</Title></Header>}
      sidebar={
        <Sidebar width={240}>
          <Stack gap="2xs" p="md">
            <Button variant="ghost" justify="start" fullWidth>Overview</Button>
            <Button variant="ghost" justify="start" fullWidth>Customers</Button>
            <Button variant="ghost" justify="start" fullWidth>Settings</Button>
          </Stack>
        </Sidebar>
      }
    >
      <Stack gap="lg">
        <Title tag="h2" size="lg">Overview</Title>
        <Text color="secondary">Spacing/size/color come from --wim-* tokens via props — never hardcode px/hex.</Text>
      </Stack>
    </AppShell>
  );
}
\`\`\`

### 2. A composed content screen

One protagonist (the KPI row), a dense table below, tokens via props, jagged real data, and one deliberately incomplete row. Note the compound components (\`Stats.Value\`, \`Table.Head\`) and that \`Grid\` uses \`cols\` (not \`columns\`).

\`\`\`tsx
import { Stack, Grid, Card, Stats, Table, Badge, Title, Text } from "${pkg.name}";

const rows = [
  { id: "in_9f2a", name: "Marisol Okonkwo", plan: "Scale", amount: "$4,610.50", status: "paid" },
  { id: "in_7b41", name: "Dmitri Sørensen", plan: "Enterprise", amount: "$12,199.00", status: "failed" },
  { id: "in_2a90", name: "Thomas O'Reilly", plan: null, amount: "$89.00", status: "pending" }, // incomplete row
] as const;
const intent = { paid: "success", failed: "danger", pending: undefined } as const;

export function BillingOverview() {
  return (
    <Stack gap="lg">
      <Title tag="h2" size="lg">Billing</Title>

      {/* Protagonist: KPI row. Uneven content per tile — not three clones. */}
      <Grid cols={{ base: 1, sm: 2, lg: 3 }} gap="md">
        <Stats><Stats.Label>MRR</Stats.Label><Stats.Value>$48,210</Stats.Value><Stats.Trend>+6.4%</Stats.Trend></Stats>
        <Stats><Stats.Label>Active workspaces</Stats.Label><Stats.Value>1,204</Stats.Value><Stats.Description>176 idle over 30 days</Stats.Description></Stats>
        <Stats><Stats.Label>Failed webhooks</Stats.Label><Stats.Value>137</Stats.Value><Stats.Trend intent="danger">+23 today</Stats.Trend></Stats>
      </Grid>

      {/* Dense data region */}
      <Card padding="none">
        <Table hoverable fullWidth>
          <Table.Header>
            <Table.Row>
              <Table.Head>Customer</Table.Head><Table.Head>Plan</Table.Head>
              <Table.Head>Amount</Table.Head><Table.Head>Status</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {rows.map((r) => (
              <Table.Row key={r.id}>
                <Table.Cell>{r.name}</Table.Cell>
                <Table.Cell>{r.plan ?? <Text color="tertiary">—</Text>}</Table.Cell>
                <Table.Cell>{r.amount}</Table.Cell>
                <Table.Cell><Badge variant="subtle" intent={intent[r.status]}>{r.status}</Badge></Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Card>
    </Stack>
  );
}
\`\`\`
`;

// Additional full-screen patterns — the "templates" people ask for. Kept in
// llms-full.txt only (llms.txt stays a lean index). Every symbol/prop verified.
const recipesExtra = `### 3. Auth — sign-in screen

A focused single-protagonist screen: one centered card, a left-aligned form. Not the generic badge→heading→two-buttons hero. Real product context in the copy.

\`\`\`tsx
import { Center, Card, Stack, Group, Title, Text, Input, PasswordInput, Checkbox, Button, Link } from "${pkg.name}";

export function SignIn() {
  return (
    <Center h="100dvh" p="lg">
      <Card padding="lg" style={{ width: "min(380px, 100%)" }}>
        <Stack gap="lg">
          <Stack gap="2xs">
            <Title tag="h1" size="lg">Sign in to Larkfield</Title>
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
          <Text size="sm" color="tertiary">No account? <Link href="#">Start a 14-day trial</Link></Text>
        </Stack>
      </Card>
    </Center>
  );
}
\`\`\`

### 4. Settings — sectioned form

Dense label-left / control-right rows grouped in one card, separated by \`Divider\`. Density comes from token gaps, not hardcoded spacing. Actions right-aligned at the bottom.

\`\`\`tsx
import { Stack, Group, Title, Text, Card, Divider, Select, Switch, Button } from "${pkg.name}";

export function NotificationSettings() {
  return (
    <Stack gap="lg" style={{ maxWidth: 720 }}>
      <Stack gap="2xs">
        <Title tag="h1" size="lg">Notifications</Title>
        <Text color="secondary">Control what Larkfield emails you about. Changes apply immediately.</Text>
      </Stack>

      <Card padding="lg">
        <Stack gap="md">
          <SettingRow label="Deliverability alerts" hint="Bounce-rate spikes and blocklist hits.">
            <Switch aria-label="Deliverability alerts" defaultChecked />
          </SettingRow>
          <Divider />
          <SettingRow label="Weekly summary" hint="Every Monday, 09:00 in your timezone.">
            <Switch aria-label="Weekly summary" />
          </SettingRow>
          <Divider />
          <SettingRow label="Digest timezone">
            <Select
              aria-label="Digest timezone"
              defaultValue="jst"
              options={[
                { label: "Asia/Tokyo (JST)", value: "jst" },
                { label: "Europe/Berlin (CET)", value: "cet" },
                { label: "UTC", value: "utc" },
              ]}
            />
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

// Local helper: label-left / control-right row. One protagonist per row = the control.
function SettingRow({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <Group justify="between" align="center" gap="md">
      <Stack gap="3xs">
        <Text weight="medium">{label}</Text>
        {hint ? <Text size="sm" color="secondary">{hint}</Text> : null}
      </Stack>
      {children}
    </Group>
  );
}
\`\`\`

### 5. Empty state — a real zero state, not a shrug

One protagonist (the primary action), calm copy that says *why* it's empty and what happens next. Reuse the \`EmptyState\` component instead of hand-rolling centered divs.

\`\`\`tsx
import { Center, EmptyState, Button } from "${pkg.name}";
import { DocumentIcon } from "${pkg.name}/icons";

export function NoInvoices() {
  return (
    <Center h="60dvh" p="lg">
      <EmptyState
        icon={<DocumentIcon />}
        title="No invoices yet"
        description="Invoices show up here after your first billing cycle closes. Nothing is due today."
        extra={<Button variant="solid">Create a manual invoice</Button>}
      />
    </Center>
  );
}
\`\`\`

### 6. Filtered data table — toolbar + table

A search/filter toolbar as the sparse region above a dense table. Filtering is client-side here; swap in your query. Note the deliberately jagged data: a failed row, a member with no team (incomplete), and a long name.

\`\`\`tsx
import { Stack, Group, SearchInput, Select, Table, Badge, Text } from "${pkg.name}";
import { useMemo, useState } from "react";

const members = [
  { id: "u_1", name: "Marisol Okonkwo", team: "Growth", role: "admin", status: "active" },
  { id: "u_2", name: "Dmitri Sørensen", team: "Platform", role: "member", status: "invited" },
  { id: "u_3", name: "Aleksandra Wiśniewska-Nowak", team: null, role: "member", status: "active" }, // no team
  { id: "u_4", name: "Thomas O'Reilly", team: "Growth", role: "member", status: "suspended" }, // non-happy path
] as const;
const roleIntent = { admin: "primary", member: undefined } as const;
const statusIntent = { active: "success", invited: undefined, suspended: "danger" } as const;

export function MembersTable() {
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

      {/* Dense data region */}
      <Table hoverable fullWidth>
        <Table.Header>
          <Table.Row>
            <Table.Head>Member</Table.Head><Table.Head>Team</Table.Head>
            <Table.Head>Role</Table.Head><Table.Head>Status</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((m) => (
            <Table.Row key={m.id}>
              <Table.Cell>{m.name}</Table.Cell>
              <Table.Cell>{m.team ?? <Text color="tertiary">No team</Text>}</Table.Cell>
              <Table.Cell><Badge variant="subtle" intent={roleIntent[m.role]}>{m.role}</Badge></Table.Cell>
              <Table.Cell><Badge variant="subtle" intent={statusIntent[m.status]}>{m.status}</Badge></Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Stack>
  );
}
\`\`\`

### 7. Onboarding — a stepper flow

The \`Stepper\` shows where you are; the card is the single focused task for the current step. Starts mid-flow (step 1) so it reads like a real session, not a fresh render.

\`\`\`tsx
import { Stack, Card, Stepper, Title, Text, Group, Button, Input } from "${pkg.name}";
import { useState } from "react";

const steps = [
  { title: "Account", description: "Your details" },
  { title: "Workspace", description: "Name & URL" },
  { title: "Invite", description: "Optional" },
];

export function Onboarding() {
  const [current, setCurrent] = useState(1); // mid-flow
  const back = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(steps.length - 1, c + 1));

  return (
    <Stack gap="lg" style={{ maxWidth: 640 }}>
      <Stepper steps={steps} current={current} onChange={setCurrent} />

      <Card padding="lg">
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
\`\`\`
`;

// Per-category idioms — smaller than a full-screen recipe: the everyday
// combination inside one category (a validated field, a nav skeleton, a
// toast/alert split, a dialog form). Full-only, like recipesExtra. Every
// symbol/prop verified against docgen.
const idioms = `## Idioms — per-category minimal combinations

Smaller than the full-screen recipes above: the canonical way to wire one
category together. Same rules apply (tokens via props, real copy, show a
non-happy-path state).

### Form — field + validation + submit

The field owns its own label and error: pass \`error\` a **string** to render the message and the danger state together. No wrapper component needed.

\`\`\`tsx
import { Stack, Input, Textarea, Button } from "${pkg.name}";
import { useState } from "react";

export function ContactForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(email.includes("@") ? undefined : "Enter a valid work email.");
  }

  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="md" style={{ maxWidth: 420 }}>
        <Input
          label="Work email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}          // string → message + danger intent
          fullWidth
        />
        <Textarea label="What do you need help with?" fullWidth />
        <Button type="submit" variant="solid">Send</Button>
      </Stack>
    </form>
  );
}
\`\`\`

### Navigation — sidebar (desktop) ⇄ tab bar (mobile)

Same destinations, two shells. \`AppShell\` takes a \`sidebar\` for wide viewports; \`TabBar\` (fixed, bottom) is the mobile equivalent — show/hide each with your breakpoint CSS. Active state is data, not duplicated markup.

\`\`\`tsx
import { AppShell, Sidebar, Stack, Button, TabBar } from "${pkg.name}";
import { HomeIcon, UserIcon, SettingsIcon } from "${pkg.name}/icons";

const nav = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  { id: "people", label: "People", icon: <UserIcon /> },
  { id: "settings", label: "Settings", icon: <SettingsIcon /> },
];

export function Shell({
  tab,
  onTab,
  children,
}: {
  tab: string;
  onTab: (id: string) => void;
  children: React.ReactNode;
}) {
  return (
    <AppShell
      sidebar={
        <Sidebar width={240}>
          <Stack gap="2xs" p="md">
            {nav.map((n) => (
              <Button
                key={n.id}
                variant={tab === n.id ? "solid" : "ghost"}
                justify="start"
                icon={n.icon}
                fullWidth
                onClick={() => onTab(n.id)}
              >
                {n.label}
              </Button>
            ))}
          </Stack>
        </Sidebar>
      }
    >
      {children}
      {/* Mobile: same destinations as a fixed bottom bar */}
      <TabBar>
        {nav.map((n) => (
          <TabBar.Item
            key={n.id}
            active={tab === n.id}
            icon={n.icon}
            label={n.label}
            onClick={() => onTab(n.id)}
          />
        ))}
      </TabBar>
    </AppShell>
  );
}
\`\`\`

### Feedback — persistent Alert vs. transient toast

Use an inline \`Alert\` for state that stays true (a limit, an outage); use a toast (\`useToast().show\`) for a one-off confirmation. Wrap the app once in \`ToastProvider\`.

\`\`\`tsx
import { ToastProvider, useToast, Alert, Button, Stack } from "${pkg.name}";

// once, at the app root
export function Providers({ children }: { children: React.ReactNode }) {
  return <ToastProvider position="top-right">{children}</ToastProvider>;
}

export function InvitePanel() {
  const { show } = useToast();
  return (
    <Stack gap="md" style={{ maxWidth: 480 }}>
      <Alert
        intent="warning"
        title="Seat limit reached"
        description="Your plan includes 5 seats. Remove a member or upgrade to invite more."
      />
      <Button
        variant="solid"
        onClick={() =>
          show({
            intent: "success",
            title: "Invitation sent",
            description: "We emailed marisol@okonkwo.dev.",
          })
        }
      >
        Resend invite
      </Button>
    </Stack>
  );
}
\`\`\`

### Overlay — Dialog wrapping a form

\`Dialog\` is compound: a \`DialogTrigger asChild\` around your own button, and \`DialogClose asChild\` around the cancel action so it dismisses without wiring state. Keep the form inside \`DialogContent\`.

\`\`\`tsx
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter, DialogClose, Button, Stack, Input,
} from "${pkg.name}";

export function RenameWorkspace() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Rename workspace</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename workspace</DialogTitle>
          <DialogDescription>
            This changes the URL. Existing links keep working via a redirect.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={(e) => e.preventDefault()}>
          <Stack gap="md" p="md">
            <Input label="Workspace name" defaultValue="Larkfield" fullWidth />
          </Stack>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit" variant="solid">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
\`\`\`
`;

// --- component sections ---------------------------------------------------

const catalogSection = (withProps) => {
  const lines = ['## Components'];
  for (const [cat, comps] of byExportCat) {
    if (!comps.length) continue;
    comps.sort((a, b) => a.name.localeCompare(b.name));
    lines.push(`\n### ${cat} — \`import { … } from "${pkg.name}/${cat}"\`\n`);
    for (const { name, desc, aliases, disambiguation, importInfo } of comps) {
      // "aka" は語彙の橋渡し。利用者やエージェントが別の体系の名前（Overflow Menu /
      // Kebab / Waffle 等）で探しても、実装名に辿り着けるようにする。
      const aka = aliases?.length ? ` (aka ${aliases.join(', ')})` : '';
      lines.push(`- **${name}**${desc ? ` — ${desc}` : ''}${aka}`);
      // 取り違え注意は箇条書きの子として出す。別名と同じ行に混ぜると
      // 「その語で呼んでよい」と読めてしまうため、明示的に分ける。
      if (disambiguation) lines.push(`  - ⚠️ Not the same as elsewhere: ${disambiguation}`);
      // 見出しの場所からは import できないものと、別の名前で配っているものは、その場で断る
      if (importInfo.from !== `${pkg.name}/${cat}` || importInfo.names[0] !== name) {
        lines.push(`  - Import: \`import { ${importInfo.names.join(', ')} } from "${importInfo.from}"\``);
      }
      if (!withProps) continue;
      const dg = docgen[name];
      if (!dg?.props) continue;
      const props = Object.entries(dg.props)
        .filter(([, p]) => p.description || p.required)
        .slice(0, 40)
        .map(([pn, p]) => {
          const req = p.required ? ' (required)' : '';
          const def = p.defaultValue ? ` = ${p.defaultValue.value}` : '';
          const d = p.description ? ` — ${p.description}` : '';
          return `    - \`${pn}: ${typeStr(p.tsType)}\`${req}${def}${d}`;
        });
      if (props.length) lines.push(props.join('\n'));
    }
  }
  return lines.join('\n');
};

// --- hooks (T380) ------------------------------------------------------------
//
// 公開している hooks を、型チェッカーで入口から数えて、JSDoc から書く（写しは持たない）。
// 以前は `useToast` だけがレシピの中に出て、残りの 9 個は llms のどこにも無かった ──
// 読んだエージェントは、無いと思って `matchMedia` などを自前で書く。
// 文書ページ（docs/Hooks.mdx）と JSDoc の欠けは `check:hooks-docs` が落とす。
const hooks = await publicHooks(ROOT);
const hooksSection = (withDetails) => {
  const lines = [
    '## Hooks',
    '',
    'Exported hooks. Prefer them over hand-rolled equivalents (`matchMedia` listeners, textarea height math, sort state).',
    '',
  ];
  for (const h of hooks) {
    lines.push(`- **${h.name}** — \`import { ${h.name} } from "${h.importPath}"\` — ${h.summary}`);
    if (!withDetails) continue;
    lines.push(`  - Signature: \`${h.signature}\``);
    if (h.example) lines.push('', '  ```tsx', ...h.example.split('\n').map((l) => `  ${l}`), '  ```', '');
  }
  return lines.join('\n');
};

// --- not in scope (T47⑤) --------------------------------------------------
//
// 「カタログに無い」は「まだ実装していない」と読まれる。読んだエージェントは
// 素直に自作して埋めるので、**採らないと決めたものは決めたと書く**しかない。
// 理由と代替を必ず添えるのは、判断を再検討できる形で残すため（`check:aliases` が
// 空を落とす）。SSOT は `src/data/not-planned.json`。
const notPlannedList = readJSON('src/data/not-planned.json').notPlanned;
const notPlanned = [
  `## Not in scope — deliberately not provided`,
  ``,
  `These exist in other systems' vocabularies and are **decisions, not gaps**. Do not hand-roll them into a ${pkg.name} screen; the alternative given is the supported way to express the same intent.`,
  ``,
  ...notPlannedList.map(
    (n) =>
      `- **${n.name}**${n.aka?.length ? ` (aka ${n.aka.join(', ')})` : ''} — ${n.en} Use \`${n.instead}\` instead.`,
  ),
].join('\n');

// --- composable from existing components (2026-11-21) ---------------------
//
// カタログに無い名前は、採らないものだけではない。既存の部品で組めるもの（選べるカード・
// 単体の Collapsible など）も、書かなければ「無いから自作する」と読まれ、既存の部品を
// 使わない手書きの実装になる。組み方を名前と一緒に書く。SSOT は `src/data/composable.json`。
const composableList = readJSON('src/data/composable.json').composable;
const composable = [
  `## Not a component — compose it from existing ones`,
  ``,
  `These names exist in other systems' vocabularies. ${pkg.name} does not ship them as components because existing components already express them; build them from the components named here instead of hand-rolling new markup.`,
  ``,
  ...composableList.map(
    (c) => `- **${c.name}**${c.aka?.length ? ` (aka ${c.aka.join(', ')})` : ''} — ${c.en}`,
  ),
].join('\n');

// --- assemble & write -----------------------------------------------------

const banner = `# WIM UI — LLM guide (llms.txt)\n\n> Machine-readable map of the ${pkg.name} React component library for coding agents. Read this before generating any UI with ${pkg.name}: it defines the required CSS/setup, the correct import paths, the full component list, and the composition rules that keep screens from looking AI-generated.\n`;

// 部品ごとのファイル（下の T368）への道案内。公開サイトの llms.txt は main を追うので、
// 入れた版の情報はパッケージの中を読むよう、ここで案内する。
const perComponentPointer = `**One component, matching your installed version:** the package ships \`dist/llms/<Component>.md\` — every prop with its type and default, its sub-components, and the design tokens it reads (e.g. \`node_modules/${pkg.name}/dist/llms/Select.md\`, also exported as \`${pkg.name}/llms/Select.md\`). The hosted copy of this file tracks main and can be ahead of the release you installed.`;

const concise = [
  banner,
  setup,
  composition,
  recipes,
  `> More verified full-screen recipes (auth sign-in, settings form, empty state, filtered data table, onboarding) and per-category idioms (form, navigation, feedback, overlay) are in \`llms-full.txt\`.`,
  catalogSection(false),
  `\n${hooksSection(false)}`,
  `\n${composable}`,
  `\n${notPlanned}`,
  `\n---\nFor per-component props, types and defaults, see \`llms-full.txt\`.\n\n${perComponentPointer}`,
].join('\n');

const full = [
  banner.replace('llms.txt', 'llms-full.txt'),
  setup,
  composition,
  recipes,
  recipesExtra,
  idioms,
  catalogSection(true),
  `\n${hooksSection(true)}`,
  `\n${composable}`,
  `\n${notPlanned}`,
  `\n---\n${perComponentPointer}`,
].join('\n');

// --check: 生成せず、コミット済みの内容と一致するかだけを見る。
// `llms:build` は `npm run build` の一部なので dist（＝npm 公開分）は常に最新だが、
// **`public/` のコミット済みコピーは誰かがビルド結果をコミットしない限り古いまま**になる。
// これが GitHub Pages で配信され、ドキュメントが AI エージェントに案内している URL
// （https://takeshisakuma.github.io/wimui/llms.txt）の中身になる。実際 v0.3.0 の内容が
// 0.5.1 まで残っていた（2026-07-26 に発見）。generate-intents.js の --check と同じ運用。
// 行末は LF に正規化してから書く/比較する。出力にはソースから読んだ断片（コード例など）が
// 埋め込まれるため、Windows のワーキングコピーから生成すると CRLF が混ざる（実測 46 行）。
// `.gitattributes` は `* text=auto eol=lf` なのでコミットされる中身は常に LF になり、
// **バイト厳密比較の --check が Windows でだけ落ちる**（git 的には差分ゼロなのに）。
const lf = (s) => s.replace(/\r\n/g, '\n');

const outputs = [
  { file: join(ROOT, 'public/llms.txt'), content: lf(concise) },
  { file: join(ROOT, 'public/llms-full.txt'), content: lf(full) },
];

// 型の欄に、値へ展開できるはずの別名が名前のまま残っていないか（T376）。typeStr を通らない
// 経路（新しい節が型を直に書く等）で名前が戻ると、読んだエージェントがまた値を当て推量する。
// 見るのは型の欄（`- \`prop: 型\``）だけ。説明文の中の名前は数えない
const leftoverAliases = (text) => {
  const hits = new Set();
  for (const m of text.matchAll(/^\s*- `[\w.]+\??: ([^`]+)`/gm)) {
    for (const name of m[1].match(/\b[A-Z][A-Za-z0-9]*\b/g) ?? []) {
      if (literalAliases.has(name)) hits.add(name);
    }
  }
  return [...hits];
};
const failOnLeftoverAliases = (label, text) => {
  const hits = leftoverAliases(text);
  if (hits.length === 0) return;
  console.error(`✗ ${label}: 値に展開できる型の別名が、名前のまま残っています: ${hits.join(', ')}`);
  console.error('  型の欄は typeStr() を通して書いてください（T376）。');
  process.exit(1);
};
for (const o of outputs) failOnLeftoverAliases(o.file.replace(ROOT, '').replace(/\\/g, '/'), o.content);

// 部品ごとのファイルに載せる「親.子」が、公開している親の型で本当に書けるか（T377）。
// docgen の名前は displayName から来るので、親に子が無くても「List.Item」の節が立つ
{
  const canWrite = await compoundMemberChecker(ROOT, [...EXPORT_CATS]);
  const notWritable = Object.keys(docgen)
    .filter((k) => k.includes('.') && seen.has(k.split('.')[0]))
    .filter((k) => canWrite(k) !== true);
  if (notWritable.length > 0) {
    console.error(`✗ 部品ごとのファイルに載る「親.子」のうち、親の型で書けないもの: ${notWritable.join(', ')}`);
    console.error('  親に子を付け、型にも載せてください（例: `export const List = ListRoot as typeof ListRoot & { Item: typeof ListItem }`。T377）。');
    process.exit(1);
  }
}

if (process.argv.includes('--check')) {
  const stale = outputs.filter(
    // 読み出し側も正規化する（既存のコミット済みファイルが CRLF で入っている場合に備えて）
    (o) => !existsSync(o.file) || lf(readFileSync(o.file, 'utf8')) !== o.content,
  );
  if (stale.length > 0) {
    console.error('✗ public/llms*.txt がソースと一致しません（コミット済みの内容が古い）:');
    for (const o of stale) console.error(`  - ${o.file.replace(ROOT, '').replace(/\\/g, '/')}`);
    console.error('  `npm run llms:build` を実行して差分をコミットしてください。');
    process.exit(1);
  }
  console.log('✓ public/llms*.txt はソースと一致しています。');
  process.exit(0);
}

for (const o of outputs) writeFileSync(o.file, o.content);

// --- per-component files (T368) -------------------------------------------
//
// llms-full.txt は 1 枚に全部品を載せる（約 270 KB）。1 つの部品だけ知りたいエージェントに、
// その部品の分だけを渡すため、部品ごとに 1 ファイルを書く（dist/llms/<Name>.md）。
// 公開サイトの llms.txt は main を追うので、入れた版とずれる。tarball に入るこのファイルは
// 入れた版そのもの。版の番号は書かない（Version PR のたびに全ファイルが書き換わるのを避ける。
// 版との一致は「tarball に入っている」ことで決まる）。
//
// 置き場は gitignore した public/llms/（vite が dist/ へ写す）。コミットしないので --check は見ない。
// 消えた部品のファイルが残らないよう、毎回ディレクトリごと作り直す。
const PER_COMPONENT_DIR = join(ROOT, 'public/llms');
const propLines = (props) =>
  Object.entries(props ?? {}).map(([pn, p]) => {
    const req = p.required ? ' (required)' : '';
    const def = p.defaultValue ? ` = ${p.defaultValue.value}` : '';
    const d = p.description ? ` — ${p.description.replace(/\s*\n\s*/g, ' ')}` : '';
    return `- \`${pn}: ${typeStr(p.tsType)}\`${req}${def}${d}`;
  });
const componentDoc = ({ name, desc, aliases, disambiguation, importInfo }) => {
  const lines = [`# ${name} — ${pkg.name}`, ''];
  if (desc) lines.push(`> ${desc}`, '');
  if (aliases?.length) lines.push(`Also known as: ${aliases.join(', ')}`, '');
  if (disambiguation) lines.push(`⚠️ Not the same as elsewhere: ${disambiguation}`, '');
  lines.push(
    '## Import',
    '',
    '```ts',
    `import "${pkg.name}/styles.css"; // once per app — required`,
    `import { ${importInfo.names.join(', ')} } from "${importInfo.from}";`,
    '```',
  );
  const peers = peersOf(name);
  if (peers.length) lines.push('', `Needs these optional peers installed: ${peers.map((p) => `\`${p}\``).join(', ')}.`);
  const dg = docgen[name];
  const props = propLines(dg?.props);
  if (props.length) lines.push('', '## Props', '', ...props);
  const siblings = importInfo.names.filter((n) => n !== name && docgen[n]);
  for (const sub of [...siblings, ...Object.keys(docgen).filter((k) => k.startsWith(`${name}.`)).sort()]) {
    const subProps = propLines(docgen[sub].props);
    lines.push('', `## ${sub}`, '', ...(subProps.length ? subProps : ['(no props of its own)']));
  }
  if (dg?.tokens?.length) {
    lines.push('', '## Design tokens it reads', '', dg.tokens.map((t) => `\`${t}\``).join(', '));
  }
  // 部位名（data-part。T384）。利用者が CSS で内側の要素を狙う、変えない約束
  if (dg?.parts?.length) {
    lines.push(
      '',
      '## Parts (data-part)',
      '',
      'Style an inner element from your own CSS written outside any `@layer` (it wins over the component layer): ' +
        dg.parts.map((p) => `\`[data-part="${p}"]\``).join(', '),
    );
  }
  lines.push(
    '',
    '---',
    'Setup, composition rules and the full catalog: `llms.txt` / `llms-full.txt` in the same package.',
    '',
  );
  return lf(lines.join('\n'));
};
rmSync(PER_COMPONENT_DIR, { recursive: true, force: true });
mkdirSync(PER_COMPONENT_DIR, { recursive: true });
const perComponent = [...[...byExportCat.values()].flat(), ...rootOnly];
for (const entry of perComponent) {
  const doc = componentDoc(entry);
  failOnLeftoverAliases(`public/llms/${entry.name}.md`, doc);
  writeFileSync(join(PER_COMPONENT_DIR, `${entry.name}.md`), doc);
}

const unresolved = catalog
  .flatMap((g) => g.components)
  .filter((c) => isTopLevel(c.name) && c.descKey && !resolve(c.descKey)).length;

console.log(`✓ public/llms.txt          (${(concise.length / 1024).toFixed(1)} KB)`);
console.log(`✓ public/llms-full.txt     (${(full.length / 1024).toFixed(1)} KB)`);
console.log(`✓ public/llms/<Name>.md     (${perComponent.length} files)`);
console.log(`  ${seen.size} components, ${unresolved} descriptions unresolved`);
