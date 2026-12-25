"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,h as i,n as a,u as o}from"./blocks-DFWf2lBb.js";import{n as s,t as c}from"./T-C7G-Yh5N.js";import{n as l,t as u}from"./Docgen-p3t3bncE.js";import{a as d,i as f,n as p,r as m,t as h}from"./Calendar.stories-zFxsuQLH.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,pre:`pre`,...r(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(o,{of:h}),`
`,v.jsx(t.h1,{id:``,children:v.jsx(c,{k:`doc.calendar_title`})}),`
`,v.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:v.jsx(c,{k:`doc.calendar_title`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_long_desc`})}),`
`,v.jsx(t.h2,{id:`-1`,children:v.jsx(c,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_design_intent`})}),`
`,v.jsx(t.h2,{id:`-2`,children:v.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(c,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(c,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Calendar`})}),v.jsx(`td`,{children:v.jsx(c,{k:`doc.calendar_choice_self_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`DatePicker`})}),v.jsx(`td`,{children:v.jsx(c,{k:`doc.calendar_choice_alt_when`})})]})]})]}),`
`,v.jsx(u,{componentName:`Calendar`,section:`anatomy`}),`
`,v.jsx(t.h2,{id:`-3`,children:v.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_a11y_desc`})}),`
`,v.jsx(t.h2,{id:`-4`,children:v.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(c,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(c,{k:`doc.table_header_description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(c,{k:`doc.scenario_form_title`})})}),v.jsx(`td`,{children:v.jsx(c,{k:`doc.calendar_scenario_1`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(c,{k:`doc.scenario_admin_title`})})}),v.jsx(`td`,{children:v.jsx(c,{k:`doc.calendar_scenario_2`})})]})]})]}),`
`,v.jsx(t.h2,{id:`-5`,children:v.jsx(c,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(c,{k:`doc.calendar_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(c,{k:`doc.calendar_best_practice_2`})})]}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-tsx`,children:`import { Calendar } from "wimui";

<Calendar onChange={(date) => console.log(date)} />;
`})}),`
`,v.jsx(t.h2,{id:`-6`,children:v.jsx(c,{k:`doc.example`})}),`
`,v.jsx(t.h3,{id:`-7`,children:v.jsx(c,{k:`doc.default`})}),`
`,v.jsx(a,{of:p}),`
`,v.jsx(t.h3,{id:`-8`,children:v.jsx(c,{k:`doc.calendar_selected_date`})}),`
`,v.jsx(a,{of:f}),`
`,v.jsx(t.h3,{id:`-9`,children:v.jsx(c,{k:`doc.disabled_state`})}),`
`,v.jsx(a,{of:m}),`
`,v.jsx(t.h2,{id:`-10`,children:v.jsx(c,{k:`doc.calendar_advanced_features`})}),`
`,v.jsx(t.h3,{id:`-11`,children:v.jsx(c,{k:`doc.calendar_range_mode`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_range_mode_desc`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-tsx`,children:`const [range, setRange] = useState<CalendarRange>({ start: null, end: null });

<Calendar rangeMode range={range} onRangeChange={setRange} />;
`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.behavior_colon`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_behavior_1`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_behavior_2`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_behavior_3`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_behavior_4`})}),`
`,v.jsx(t.h3,{id:`-12`,children:v.jsx(c,{k:`doc.calendar_disabled_dates`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_disabled_dates_desc`})}),`
`,v.jsx(t.h4,{id:`-13`,children:v.jsx(c,{k:`doc.calendar_disabled_by_array`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`const disabledDates = [
  new Date(2024, 11, 25), // Christmas
  new Date(2025, 0, 1), // New Year's Day
];

<Calendar
  disabledDates={disabledDates}
  onChange={(date) => console.log(date)}
/>;
`})}),`
`,v.jsx(t.h4,{id:`-14`,children:v.jsx(c,{k:`doc.calendar_disabled_by_function`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_disabled_by_function_desc`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`// Disable weekends
<Calendar
  isDateDisabled={(date) => {
    const day = date.getDay();
    return day === 0 || day === 6; // Sunday or Saturday
  }}
  onChange={(date) => console.log(date)}
/>
`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`// Disable past dates
<Calendar
  isDateDisabled={(date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  }}
  onChange={(date) => console.log(date)}
/>
`})}),`
`,v.jsx(t.h3,{id:`-15`,children:v.jsx(c,{k:`doc.calendar_min_max_dates`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_min_max_dates_desc`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`const today = new Date();
const nextMonth = new Date();
nextMonth.setMonth(today.getMonth() + 1);

<Calendar
  minDate={today}
  maxDate={nextMonth}
  onChange={(date) => console.log(date)}
/>;
`})}),`
`,v.jsx(t.h3,{id:`-16`,children:v.jsx(c,{k:`doc.calendar_week_start`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_week_start_desc`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`{/* Sunday first */}
<Calendar weekStartsOn={0} onChange={(date) => console.log(date)} />

{/* Monday first */}
<Calendar weekStartsOn={1} onChange={(date) => console.log(date)} />

{/* Omitted: follows the locale (setWimLocale("en-GB") starts on Monday) */}
<Calendar onChange={(date) => console.log(date)} />
`})}),`
`,v.jsx(t.h3,{id:`-17`,children:v.jsx(c,{k:`doc.calendar_combine_features`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-tsx`,children:`const [range, setRange] = useState<CalendarRange>({ start: null, end: null });

<Calendar
  rangeMode
  range={range}
  onRangeChange={setRange}
  minDate={new Date()}
  isDateDisabled={(date) => date.getDay() === 0} // Disable Sundays
/>;
`})}),`
`,v.jsx(t.h2,{id:`-18`,children:v.jsx(c,{k:`doc.calendar_controlled_uncontrolled`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_controlled_uncontrolled_desc`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.uncontrolled`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`<Calendar defaultValue={new Date()} onChange={(date) => console.log(date)} />
`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.controlled_colon`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`const [date, setDate] = useState(new Date());

<Calendar value={date} onChange={setDate} />;
`})}),`
`,v.jsx(u,{componentName:`Calendar`,section:`props`}),`
`,v.jsx(t.h2,{id:`-19`,children:v.jsx(c,{k:`doc.accessibility`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_a11y_1`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_a11y_2`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_a11y_3`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_a11y_4`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_a11y_5`})}),`
`,v.jsx(t.h2,{id:`-20`,children:v.jsx(c,{k:`doc.calendar_integration_datepicker`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_integration_datepicker_desc`})}),`
`,v.jsx(t.h2,{id:`-21`,children:v.jsx(c,{k:`doc.typescript_support`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.typescript_support_desc`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-tsx`,children:`import { Calendar } from "wimui";

<>
  {/* Single date selection */}
  <Calendar value={new Date()} onChange={(date: Date) => console.log(date)} />

  {/* Range selection */}
  <Calendar
    rangeMode
    range={{ start: new Date(), end: null }}
    onRangeChange={(range: { start: Date | null; end: Date | null }) => {
      console.log(range);
    }}
  />
</>;
`})}),`
`,v.jsx(u,{componentName:`Calendar`,section:`tokens`}),`
`,v.jsx(t.h2,{id:`-22`,children:v.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(c,{k:`doc.calendar_keyboard_desc`})}),`
`,v.jsx(u,{componentName:`Calendar`,section:`i18n`}),`
`,v.jsx(u,{componentName:`Calendar`,section:`test`})]})}function _(e={}){let{wrapper:t}={...r(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),n(),i(),d(),s(),l()})))()}y();export{_ as default};