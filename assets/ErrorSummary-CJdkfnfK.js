"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as a,h,m,n as o,u}from"./blocks-DauLqfvo.js";import{n as c,t as l}from"./T-BXLsDS-i.js";import{n as s,t}from"./Docgen-BTjC-PyZ.js";import{i,n as p,r,t as f}from"./ErrorSummary.stories-DzqhjRWk.js";function g(n){let d={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...a(),...n.components};return v.jsxs(v.Fragment,{children:[v.jsx(u,{of:p}),`
`,v.jsx(m,{}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorSummary_desc`})}),`
`,v.jsx(o,{of:f}),`
`,v.jsx(d.h2,{id:``,children:v.jsx(l,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorsummary_design_intent`})}),`
`,v.jsx(d.h2,{id:`-1`,children:v.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorsummary_choice_matrix_desc`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`ErrorSummary`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorsummary_choice_self_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`FieldError`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorsummary_choice_fielderror_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Alert`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorsummary_choice_alert_when`})})]})]})]}),`
`,v.jsx(t,{componentName:`ErrorSummary`,section:`anatomy`}),`
`,v.jsx(d.h2,{id:`-2`,children:v.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorsummary_a11y_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorsummary_a11y_2`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorsummary_a11y_3`})})]}),`
`,v.jsx(d.h2,{id:`-3`,children:v.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.table_header_description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_form_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorsummary_scenario_1`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_admin_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorsummary_scenario_2`})})]})]})]}),`
`,v.jsx(d.h2,{id:`-4`,children:v.jsx(l,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorsummary_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorsummary_best_practice_2`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorsummary_best_practice_3`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorsummary_best_practice_4`})})]}),`
`,v.jsx(d.h2,{id:`-5`,children:v.jsx(l,{k:`doc.usage`})}),`
`,v.jsx(d.pre,{children:v.jsx(d.code,{className:`language-tsx`,children:`import { useState } from "react";
import { Button, ErrorSummary, Input } from "wimui";

export function SignUp() {
  const [mail, setMail] = useState("");
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setError(mail ? undefined : "Enter your email address");
        setAttempt((count) => count + 1);
      }}
    >
      <ErrorSummary attempt={attempt} errors={error ? [{ targetId: "mail", message: error }] : []} />
      <Input id="mail" label="Email" value={mail} onChange={(e) => setMail(e.target.value)} error={error} />
      <Button type="submit">Sign up</Button>
    </form>
  );
}
`})}),`
`,v.jsx(d.h3,{id:`-6`,children:v.jsx(l,{k:`doc.errorsummary_rhf_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorsummary_rhf_desc`})}),`
`,v.jsx(d.pre,{children:v.jsx(d.code,{className:`language-tsx`,children:`import { useForm } from "react-hook-form";
import { Button, ErrorSummary, Input } from "wimui";
import { getFieldErrorMessage } from "wimui/rhf";

type Values = { shop: string; mail: string };
// In the order the fields appear on the page
const fields = ["shop", "mail"] as const;

export function Application({ onSave }: { onSave: (values: Values) => void }) {
  const { register, handleSubmit, formState } = useForm<Values>({ shouldFocusError: false });
  const { errors, submitCount } = formState;
  const errorOf = (name: keyof Values) => getFieldErrorMessage(errors[name]);

  return (
    <form noValidate onSubmit={handleSubmit(onSave)}>
      <ErrorSummary
        attempt={submitCount}
        errors={fields.flatMap((name) => {
          const message = errorOf(name);
          return message ? [{ targetId: name, message }] : [];
        })}
      />
      <Input id="shop" label="Shop name" error={errorOf("shop")} {...register("shop", { required: "Enter the shop name" })} />
      <Input id="mail" label="Email" error={errorOf("mail")} {...register("mail", { required: "Enter your email address" })} />
      <Button type="submit">Apply</Button>
    </form>
  );
}
`})}),`
`,v.jsx(t,{componentName:`ErrorSummary`,section:`props`}),`
`,v.jsx(d.h2,{id:`-7`,children:v.jsx(l,{k:`doc.variations`})}),`
`,v.jsx(d.h3,{id:`-8`,children:v.jsx(l,{k:`doc.errorsummary_submitted_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorsummary_submitted_desc`})}),`
`,v.jsx(o,{of:r}),`
`,v.jsx(t,{componentName:`ErrorSummary`,section:`tokens`}),`
`,v.jsx(d.h2,{id:`-9`,children:v.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorsummary_keyboard_desc`})}),`
`,v.jsx(t,{componentName:`ErrorSummary`,section:`i18n`}),`
`,v.jsx(t,{componentName:`ErrorSummary`,section:`test`})]})}function _(n={}){let{wrapper:d}={...a(),...n.components};return d?v.jsx(d,{...n,children:v.jsx(g,{...n})}):g(n)}var v;function y(){return(y=n((()=>{v=d(),e(),h(),i(),c(),s()})))()}y();export{_ as default};