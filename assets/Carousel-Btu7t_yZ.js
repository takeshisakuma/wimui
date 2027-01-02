"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as t}from"./iframe-D8bTw1uu.js";import{L as e,R as v,h,m,n as _,u}from"./blocks-DauLqfvo.js";import{n as p,t as f}from"./T-BXLsDS-i.js";import{n as y,t as d}from"./Docgen-BTjC-PyZ.js";import{a,c,i,l,n as g,o,r,s,t as b}from"./Carousel.stories-B-XHwESI.js";function x(n){let t={code:`code`,h2:`h2`,h3:`h3`,hr:`hr`,pre:`pre`,...v(),...n.components};return C.jsxs(C.Fragment,{children:[C.jsx(u,{of:i}),`
`,C.jsx(m,{}),`
`,C.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:C.jsx(f,{k:`doc.carousel_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_long_desc`})}),`
`,C.jsx(t.h2,{id:``,children:C.jsx(f,{k:`doc.design_intent_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_design_intent`})}),`
`,C.jsx(t.h2,{id:`-1`,children:C.jsx(f,{k:`doc.choice_matrix_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_choice_matrix_desc`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.component`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.usage_scenario`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:`Carousel`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_choice_carousel_when`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:`Gallery`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_choice_gallery_when`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:`Slider`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_choice_slider_when`})})]})]})]}),`
`,C.jsx(d,{componentName:`Carousel`,section:`anatomy`}),`
`,C.jsx(t.h2,{id:`-2`,children:C.jsx(f,{k:`doc.a11y_spec_title`})}),`
`,C.jsx(`ul`,{children:C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_a11y_spec`})})}),`
`,C.jsx(t.h2,{id:`-3`,children:C.jsx(f,{k:`doc.real_world_scenarios_title`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.usage_scenario`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.description`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:C.jsx(f,{k:`doc.scenario_hero_title`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_scenario_hero`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:C.jsx(f,{k:`doc.scenario_products_title`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_scenario_products`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:C.jsx(f,{k:`doc.scenario_gallery_title`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_scenario_gallery`})})]})]})]}),`
`,C.jsx(t.h2,{id:`-4`,children:C.jsx(f,{k:`doc.guidelines_title`})}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_guideline_1`})}),C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_guideline_2`})}),C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_best_practice_1`})}),C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_best_practice_2`})})]}),`
`,C.jsx(t.h2,{id:`-5`,children:C.jsx(f,{k:`doc.best_practices_title`})}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_best_practice_1`})}),C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_best_practice_2`})}),C.jsx(`li`,{children:C.jsx(f,{k:`doc.carousel_best_practice_3`})})]}),`
`,C.jsx(t.h2,{id:`-6`,children:C.jsx(f,{k:`doc.features`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_features_desc`})}),`
`,C.jsx(t.h2,{id:`-7`,children:C.jsx(f,{k:`doc.usage_examples`})}),`
`,C.jsx(t.h3,{id:`-8`,children:C.jsx(f,{k:`doc.basic_usage`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_basic_desc`})}),`
`,C.jsx(_,{of:r}),`
`,C.jsx(t.h3,{id:`-9`,children:C.jsx(f,{k:`doc.carousel_specify_slides`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_specify_slides_desc`})}),`
`,C.jsx(_,{of:a}),`
`,C.jsx(t.h3,{id:`-10`,children:C.jsx(f,{k:`doc.carousel_responsive`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_responsive_desc`})}),`
`,C.jsx(t.pre,{children:C.jsx(t.code,{className:`language-tsx`,children:`<Carousel
  slidesToShow={{
    base: 1, // Smartphone
    sm: 2, // Tablet
    md: 3, // PC
    lg: 4, // Wide
  }}
>
  {/* slides */}
</Carousel>
`})}),`
`,C.jsx(_,{of:s}),`
`,C.jsx(t.h3,{id:`-11`,children:C.jsx(f,{k:`doc.carousel_autoplay`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_autoplay_desc`})}),`
`,C.jsx(_,{of:g}),`
`,C.jsx(t.h3,{id:`-12`,children:C.jsx(f,{k:`doc.carousel_no_loop`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_no_loop_desc`})}),`
`,C.jsx(_,{of:o}),`
`,C.jsx(t.h3,{id:`-13`,children:C.jsx(f,{k:`doc.carousel_image_example`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_image_example_desc`})}),`
`,C.jsx(_,{of:c}),`
`,C.jsx(t.h3,{id:`-14`,children:C.jsx(f,{k:`doc.carousel_aspect_ratio`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_aspect_ratio_desc`})}),`
`,C.jsx(_,{of:b}),`
`,C.jsx(d,{componentName:`Carousel`,section:`props`}),`
`,C.jsx(t.h2,{id:`-15`,children:C.jsx(f,{k:`doc.accessibility`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_accessibility_desc`})}),`
`,C.jsx(t.h2,{id:`-16`,children:C.jsx(f,{k:`doc.carousel_what_is`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_what_is_desc`})}),`
`,C.jsx(t.h3,{id:`-17`,children:C.jsx(f,{k:`doc.carousel_differences`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_differences_intro`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_term_header`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_characteristic_header`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_term_carousel`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_char_carousel`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_term_slideshow`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_char_slideshow`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_term_slider`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_char_slider`})})]})]})]}),`
`,C.jsx(t.hr,{}),`
`,C.jsx(t.h2,{id:`-18`,children:C.jsx(f,{k:`doc.carousel_benefits`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_benefit_header`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.description`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_benefit_space`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_benefit_space_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_benefit_attention`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_benefit_attention_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_benefit_emphasis`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_benefit_emphasis_desc`})})]})]})]}),`
`,C.jsx(t.h2,{id:`-19`,children:C.jsx(f,{k:`doc.carousel_drawbacks`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_challenge_header`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.description`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_solution_header`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_challenge_unseen`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_challenge_unseen_desc`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_challenge_unseen_sol`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_challenge_perf`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_challenge_perf_desc`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_challenge_perf_sol`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_challenge_stress`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_challenge_stress_desc`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_challenge_stress_sol`})})]})]})]}),`
`,C.jsx(t.hr,{}),`
`,C.jsx(t.h2,{id:`-20`,children:C.jsx(f,{k:`doc.carousel_functional_reqs`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_req_header`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_details_header`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_req_nav`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_req_nav_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_req_touch`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_req_touch_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_req_indicator`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_req_indicator_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_req_auto`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_req_auto_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_req_loop`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_req_loop_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.keyboard_navigation`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_req_kbd_desc`})})]})]})]}),`
`,C.jsx(t.h2,{id:`-21`,children:C.jsx(f,{k:`doc.carousel_implementation_points`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_point_header`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.carousel_details_header`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_point_content`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_point_content_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_point_responsive`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_point_responsive_desc`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.carousel_point_affordance`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.carousel_point_affordance_desc`})})]})]})]}),`
`,C.jsx(d,{componentName:`Carousel`,section:`tokens`}),`
`,C.jsx(t.h2,{id:`-22`,children:C.jsx(f,{k:`doc.keyboard_nav_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.carousel_keyboard_desc`})}),`
`,C.jsx(d,{componentName:`Carousel`,section:`i18n`}),`
`,C.jsx(d,{componentName:`Carousel`,section:`test`})]})}function S(n={}){let{wrapper:t}={...v(),...n.components};return t?C.jsx(t,{...n,children:C.jsx(x,{...n})}):x(n)}var C;function w(){return(w=n((()=>{C=t(),e(),h(),l(),p(),y()})))()}w();export{S as default};