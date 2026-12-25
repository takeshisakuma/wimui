"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,h as i,m as a,n as o,u as s}from"./blocks-DFWf2lBb.js";import{n as c,t as l}from"./T-C7G-Yh5N.js";import{n as u,t as d}from"./Docgen-p3t3bncE.js";import{a as f,i as p,n as m,r as h,t as g}from"./TreeView.stories-DuJIyxNv.js";function _(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...r(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(s,{of:p}),`
`,y.jsx(a,{}),`
`,y.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:y.jsx(l,{k:`doc.treeview_title`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_long_desc`})}),`
`,y.jsx(t.h2,{id:``,children:y.jsx(l,{k:`doc.features`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_features_desc`})}),`
`,y.jsxs(`ul`,{children:[y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_features_1`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_features_2`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_features_3`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_features_4`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_features_5`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_features_6`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_features_7`})})]}),`
`,y.jsx(t.h2,{id:`-1`,children:y.jsx(l,{k:`doc.design_intent_title`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_design_intent`})}),`
`,y.jsx(t.h2,{id:`-2`,children:y.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(l,{k:`doc.component`})}),y.jsx(`th`,{children:y.jsx(l,{k:`doc.usage_scenario`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`TreeView`})}),y.jsx(`td`,{children:y.jsx(l,{k:`doc.treeview_choice_self_when`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`List`})}),y.jsx(`td`,{children:y.jsx(l,{k:`doc.treeview_choice_alt_when`})})]})]})]}),`
`,y.jsx(d,{componentName:`TreeView`,section:`anatomy`}),`
`,y.jsx(t.h2,{id:`-3`,children:y.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_a11y_desc`})}),`
`,y.jsx(t.h2,{id:`-4`,children:y.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(l,{k:`doc.usage_scenario`})}),y.jsx(`th`,{children:y.jsx(l,{k:`doc.table_header_description`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(l,{k:`doc.scenario_files_title`})})}),y.jsx(`td`,{children:y.jsx(l,{k:`doc.treeview_scenario_1`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(l,{k:`doc.scenario_admin_title`})})}),y.jsx(`td`,{children:y.jsx(l,{k:`doc.treeview_scenario_2`})})]})]})]}),`
`,y.jsx(t.h2,{id:`-5`,children:y.jsx(l,{k:`doc.best_practices_title`})}),`
`,y.jsxs(`ul`,{children:[y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_best_practice_1`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_best_practice_2`})})]}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`import { TreeView, Icon } from "wimui";

const MyTree = () => (
  <TreeView defaultExpandedValues={["root"]}>
    <TreeView.Item
      value="root"
      label="Documents"
      icon={<Icon name="CircleIcon" />}
    >
      <TreeView.Item value="child1" label="Work" />
      <TreeView.Item value="child2" label="Personal" />
    </TreeView.Item>
  </TreeView>
);
`})}),`
`,y.jsx(t.h2,{id:`-6`,children:y.jsx(l,{k:`doc.usage_examples`})}),`
`,y.jsx(o,{of:g}),`
`,y.jsx(o,{of:h}),`
`,y.jsx(t.h2,{id:`-7`,children:y.jsx(l,{k:`doc.advanced_features`})}),`
`,y.jsx(t.h3,{id:`-8`,children:y.jsx(l,{k:`doc.treeview_checkbox_mode`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_checkbox_mode_desc`})}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`const [checked, setChecked] = useState<string[]>([]);

<TreeView checkable defaultCheckedValues={checked} onCheckedChange={setChecked}>
  <TreeView.Item value="1" label="System">
    <TreeView.Item value="1-1" label="Logs" />
    <TreeView.Item value="1-2" label="Configuration" />
  </TreeView.Item>
  <TreeView.Item value="2" label="Users" />
</TreeView>;
`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_use_cases`})}),`
`,y.jsxs(`ul`,{children:[y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_use_cases_item_1`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_use_cases_item_2`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_use_cases_item_3`})})]}),`
`,y.jsx(t.h3,{id:`-9`,children:y.jsx(l,{k:`doc.treeview_search_filter`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_search_filter_desc`})}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`<TreeView searchable>
  <TreeView.Item value="documents" label="Documents">
    <TreeView.Item value="work" label="Work">
      <TreeView.Item value="projects" label="Projects" />
      <TreeView.Item value="reports" label="Reports" />
    </TreeView.Item>
    <TreeView.Item value="personal" label="Personal" />
  </TreeView.Item>
</TreeView>
`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_search_filter_note`})}),`
`,y.jsx(t.h3,{id:`-10`,children:y.jsx(l,{k:`doc.treeview_multi_select`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_multi_select_desc`})}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`<TreeView multiSelect defaultSelectedValues={["item1", "item2"]}>
  {/* Tree items */}
</TreeView>
`})}),`
`,y.jsx(t.h3,{id:`-11`,children:y.jsx(l,{k:`doc.treeview_custom_icons`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_custom_icons_desc`})}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`<TreeView>
  <TreeView.Item
    value="folder1"
    label="Documents"
    icon={<Icon name="CircleIcon" />}
  >
    <TreeView.Item
      value="file1"
      label="Report.pdf"
      icon={<Icon name="SquareIcon" />}
    />
  </TreeView.Item>
</TreeView>
`})}),`
`,y.jsx(t.h3,{id:`-12`,children:y.jsx(l,{k:`doc.treeview_combined_features`})}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`const [checked, setChecked] = useState<string[]>([]);

<TreeView
  multiSelect
  checkable
  searchable
  defaultExpandedValues={["root"]}
  defaultCheckedValues={checked}
  onCheckedChange={setChecked}
  width={400}
>
  <TreeView.Item value="root" label="Root">
    <TreeView.Item value="child1" label="Child 1" />
    <TreeView.Item value="child2" label="Child 2">
      <TreeView.Item value="grandchild1" label="Grandchild 1" />
    </TreeView.Item>
  </TreeView.Item>
</TreeView>;
`})}),`
`,y.jsx(d,{componentName:`TreeView`,section:`props`}),`
`,y.jsx(t.h3,{id:`-13`,children:y.jsx(l,{k:`doc.treeview_item_props`})}),`
`,y.jsx(d,{componentName:`TreeView.Item`,section:`props`}),`
`,y.jsx(t.h2,{id:`-14`,children:y.jsx(l,{k:`doc.keyboard_navigation`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(l,{k:`doc.treeview_api_key_header`})}),y.jsx(`th`,{children:y.jsx(l,{k:`doc.treeview_api_action_header`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsxs(t.p,{children:[y.jsx(`code`,{children:`Enter`}),` / `,y.jsx(`code`,{children:`Space`})]})}),y.jsx(`td`,{children:y.jsx(l,{k:`doc.treeview_api_key_enter`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`code`,{children:`ArrowRight`})}),y.jsx(`td`,{children:y.jsx(l,{k:`doc.treeview_api_key_arrowright`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`code`,{children:`ArrowLeft`})}),y.jsx(`td`,{children:y.jsx(l,{k:`doc.treeview_api_key_arrowleft`})})]})]})]}),`
`,y.jsx(t.h2,{id:`-15`,children:y.jsx(l,{k:`doc.treeview_overflow_title`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_overflow_desc`})}),`
`,y.jsx(o,{of:m}),`
`,y.jsx(t.h2,{id:`-16`,children:y.jsx(l,{k:`doc.accessibility`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_accessibility_desc`})}),`
`,y.jsxs(`ul`,{children:[y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_accessibility_1`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_accessibility_2`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_accessibility_3`})}),y.jsx(`li`,{children:y.jsx(l,{k:`doc.treeview_accessibility_4`})})]}),`
`,y.jsx(t.h2,{id:`-17`,children:y.jsx(l,{k:`doc.table_ts_support`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_ts_support_desc`})}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`import { TreeView } from "wimui";

<TreeView
  multiSelect
  checkable
  defaultCheckedValues={["item1"]}
  onCheckedChange={(checked: string[]) => {
    console.log("Checked items:", checked);
  }}
>
  {/* Items */}
</TreeView>;
`})}),`
`,y.jsx(d,{componentName:`TreeView`,section:`tokens`}),`
`,y.jsx(t.h2,{id:`-18`,children:y.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,y.jsx(`p`,{children:y.jsx(l,{k:`doc.treeview_keyboard_desc`})}),`
`,y.jsx(d,{componentName:`TreeView`,section:`i18n`}),`
`,y.jsx(d,{componentName:`TreeView`,section:`test`})]})}function v(e={}){let{wrapper:t}={...r(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),n(),i(),f(),c(),u()})))()}b();export{v as default};