"use client";
import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l,Bn as _,Ir as y,Un as a,Vn as x,zn as C}from"./iframe-D8bTw1uu.js";import{n as v,t}from"./Box-BVsmZbhA.js";import{n as u,t as d}from"./Button-DQ0ARmtm.js";import{n as f,t as p}from"./Text-DakNlzSq.js";import{n as m,t as h}from"./DataGrid-BNuZrJtq.js";import{n as g,r}from"./Kanban-N-FAOs_w.js";import{c,i,n as b,o,r as S,s,t as w}from"./Timeline-B30-wbEB.js";import{n as T,t as E}from"./CalendarHeatmap-Dfl4nAsx.js";import{i as D,n as O,r as k,t as A}from"./AuditUtils-Ce0J9cEA.js";import{n as j,t as M}from"./GanttChart-2t0hOX-4.js";var N,P,F,I,L;function R(){return(R=n((()=>{N=e(y(),1),x(),_(),T(),r(),c(),m(),u(),f(),v(),j(),P=l(),D(),F={title:`Audit/ViewportFamily`,parameters:{layout:`fullscreen`}},I={render:()=>{let{t:e}=a([...C,`audit`]),n=[{id:`1`,label:e(`audit:viewport_project_planning`),startDate:new Date(2026,4,1),endDate:new Date(2026,4,5)},{id:`2`,label:e(`audit:viewport_design_phase`),startDate:new Date(2026,4,4),endDate:new Date(2026,4,15)},{id:`3`,label:`Implementation`,startDate:new Date(2026,4,12),endDate:new Date(2026,4,28),progress:45},{id:`4`,label:`Review`,startDate:new Date(2026,4,25),endDate:new Date(2026,5,5)}],l=[{date:`2026-05-01`,count:2},{date:`2026-05-05`,count:8},{date:`2026-05-10`,count:5},{date:`2026-05-15`,count:12}],[_,y]=N.useState({todo:[`c1`,`c2`,`c3`],doing:[`c4`],done:[`c5`,`c6`],backlog:[]}),x={c1:`Research UI Patterns`,c2:`Setup Audit Stories`,c3:`Review Tokens`,c4:`Implementing Viewport Audit`,c5:`Interaction Audit`,c6:`Input Audit`},v=(e,n,l)=>{y(_=>{let y={..._};return y[n]&&y[l]&&(y[n]=_[n].filter(n=>n!==e),y[l]=[..._[l],e]),y})},u=[{key:`id`,title:`ID`,width:100,fixed:`left`},{key:`name`,title:e(`audit:viewport_col_full_name`),width:250},{key:`email`,title:e(`audit:viewport_col_email`),width:300},{key:`role`,title:`Role`,width:150},{key:`status`,title:`Status`,width:120},{key:`lastLogin`,title:e(`audit:viewport_col_last_login`),width:200},{key:`action`,title:e(`audit:viewport_col_action`),width:100,fixed:`right`,render:(n,l)=>P.jsx(d,{size:`sm`,variant:`ghost`,"aria-label":e(`audit:viewport_action_edit_row`,{name:l.name}),children:e(`audit:viewport_action_edit`)})}],f=Array.from({length:30},(e,n)=>({id:`USR-${1e3+n}`,name:`User Name ${n+1}`,email:`user${n+1}@example.com`,role:n%3==0?`Admin`:`Editor`,status:n%2==0?`Active`:`Inactive`,lastLogin:`2026-05-05 14:20`}));return P.jsxs(A,{title:e(`audit:viewport_family_title`),children:[P.jsxs(O,{title:`${e(`audit:scrollbar_design_check`)} & ${e(`audit:masking_fade_check`)}`,children:[P.jsx(k,{label:e(`audit:label_gantt_chart`),noStack:!0,children:P.jsx(`div`,{style:{height:`320px`},children:P.jsx(M,{tasks:n,startDate:new Date(2026,4,1),endDate:new Date(2026,5,30),viewMode:`day`})})}),P.jsx(k,{label:e(`audit:label_calendar_heatmap`),noStack:!0,width:`fit-content`,children:P.jsx(E,{data:l,year:2026})}),P.jsx(k,{label:e(`audit:label_kanban`),noStack:!0,children:P.jsxs(g,{style:{maxWidth:`100%`},onCardMove:v,children:[P.jsx(g.Column,{id:`todo`,title:e(`audit:viewport_todo`),cardCount:_.todo.length,children:_.todo.map(e=>P.jsx(g.Card,{id:e,children:x[e]},e))}),P.jsx(g.Column,{id:`doing`,title:e(`audit:viewport_in_progress`),cardCount:_.doing.length,children:_.doing.map(e=>P.jsx(g.Card,{id:e,children:x[e]},e))}),P.jsx(g.Column,{id:`done`,title:e(`audit:viewport_col_done`),cardCount:_.done.length,children:_.done.map(e=>P.jsx(g.Card,{id:e,children:x[e]},e))}),P.jsx(g.Column,{id:`backlog`,title:e(`audit:viewport_backlog`),cardCount:_.backlog.length,children:_.backlog.map(e=>P.jsx(g.Card,{id:e,children:x[e]},e))})]})})]}),P.jsxs(O,{title:e(`audit:sticky_boundary_check`),children:[P.jsx(k,{label:e(`audit:label_viewport_grid`),noStack:!0,children:P.jsx(t,{style:{height:`400px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`},children:P.jsx(h,{columns:u,data:f,height:400,stickyHeader:!0})})}),P.jsx(k,{label:e(`audit:label_timeline`),noStack:!0,children:P.jsx(t,{style:{height:`350px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`,overflow:`auto`,padding:`var(--wim-spacing-lg)`,background:`var(--wim-color-surface)`},children:P.jsxs(w,{align:`left`,children:[P.jsxs(i,{children:[P.jsxs(s,{children:[P.jsx(o,{intent:`success`}),P.jsx(b,{})]}),P.jsxs(S,{children:[P.jsx(p,{weight:`bold`,children:e(`audit:viewport_req_analysis`)}),P.jsx(p,{size:`xs`,color:`text-secondary`,children:e(`audit:viewport_req_analysis_desc`)})]})]}),P.jsxs(i,{children:[P.jsxs(s,{children:[P.jsx(o,{intent:`primary`}),P.jsx(b,{})]}),P.jsxs(S,{children:[P.jsx(p,{weight:`bold`,children:e(`audit:viewport_design_spec`)}),P.jsx(p,{size:`xs`,color:`text-secondary`,children:e(`audit:viewport_design_spec_desc`)})]})]}),P.jsxs(i,{children:[P.jsxs(s,{children:[P.jsx(o,{intent:`primary`}),P.jsx(b,{})]}),P.jsxs(S,{children:[P.jsx(p,{weight:`bold`,children:e(`audit:viewport_dev_start`)}),P.jsx(p,{size:`xs`,color:`text-secondary`,children:e(`audit:viewport_dev_start_desc`)})]})]}),P.jsxs(i,{children:[P.jsx(s,{children:P.jsx(o,{})}),P.jsxs(S,{children:[P.jsx(p,{weight:`bold`,children:e(`audit:viewport_testing`)}),P.jsx(p,{size:`xs`,color:`text-secondary`,children:e(`audit:viewport_testing_desc`)})]})]})]})})})]})]})}},L=[`Overview`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    // Sample data for Gantt
    const ganttTasks = [
      { id: "1", label: t("audit:viewport_project_planning"), startDate: new Date(2026, 4, 1), endDate: new Date(2026, 4, 5) },
      { id: "2", label: t("audit:viewport_design_phase"), startDate: new Date(2026, 4, 4), endDate: new Date(2026, 4, 15) },
      { id: "3", label: "Implementation", startDate: new Date(2026, 4, 12), endDate: new Date(2026, 4, 28), progress: 45 },
      { id: "4", label: "Review", startDate: new Date(2026, 4, 25), endDate: new Date(2026, 5, 5) },
    ];

    // Sample data for Heatmap
    const heatmapData = [
      { date: "2026-05-01", count: 2 },
      { date: "2026-05-05", count: 8 },
      { date: "2026-05-10", count: 5 },
      { date: "2026-05-15", count: 12 },
    ];

    // Kanban state
    const [kanbanColumns, setKanbanColumns] = React.useState<Record<string, string[]>>({
      todo: ["c1", "c2", "c3"],
      doing: ["c4"],
      done: ["c5", "c6"],
      backlog: [],
    });

    const kanbanLabels: Record<string, string> = {
      c1: "Research UI Patterns",
      c2: "Setup Audit Stories",
      c3: "Review Tokens",
      c4: "Implementing Viewport Audit",
      c5: "Interaction Audit",
      c6: "Input Audit",
    };

    const handleKanbanMove = (cardId: string, fromCol: string, toCol: string) => {
      setKanbanColumns((prev) => {
        const next = { ...prev };
        if (next[fromCol] && next[toCol]) {
          next[fromCol] = prev[fromCol].filter((id) => id !== cardId);
          next[toCol] = [...prev[toCol], cardId];
        }
        return next;
      });
    };

    // Sample data for DataGrid
    const gridColumns = [
      { key: "id", title: "ID", width: 100, fixed: "left" as const },
      { key: "name", title: t("audit:viewport_col_full_name"), width: 250 },
      { key: "email", title: t("audit:viewport_col_email"), width: 300 },
      { key: "role", title: "Role", width: 150 },
      { key: "status", title: "Status", width: 120 },
      { key: "lastLogin", title: t("audit:viewport_col_last_login"), width: 200 },
      {
        key: "action",
        title: t("audit:viewport_col_action"),
        width: 100,
        fixed: "right" as const,
        render: (_: unknown, record: Record<string, unknown>) => (
          <Button
            size="sm"
            variant="ghost"
            aria-label={t("audit:viewport_action_edit_row", { name: record.name })}
          >
            {t("audit:viewport_action_edit")}
          </Button>
        ),
      },
    ];
    const gridData = Array.from({ length: 30 }, (_, i) => ({
      id: \`USR-\${1000 + i}\`,
      name: \`User Name \${i + 1}\`,
      email: \`user\${i + 1}@example.com\`,
      role: i % 3 === 0 ? "Admin" : "Editor",
      status: i % 2 === 0 ? "Active" : "Inactive",
      lastLogin: "2026-05-05 14:20",
    }));

    return (
      <AuditPage title={t("audit:viewport_family_title")}>
        {/* Scrollbar & Masking Audit */}
        <ComparisonGrid title={\`\${t("audit:scrollbar_design_check")} & \${t("audit:masking_fade_check")}\`}>
          <ComponentGroup label={t("audit:label_gantt_chart")} noStack>
             <div style={{ height: "320px" }}>
               <GanttChart
                 tasks={ganttTasks}
                 startDate={new Date(2026, 4, 1)}
                 endDate={new Date(2026, 5, 30)}
                 viewMode="day"
               />
             </div>
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_calendar_heatmap")} noStack width="fit-content">
            <CalendarHeatmap
              data={heatmapData}
              year={2026}
            />
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_kanban")} noStack>
            <KanbanBoard style={{ maxWidth: "100%" }} onCardMove={handleKanbanMove}>
              <KanbanBoard.Column id="todo" title={t("audit:viewport_todo")} cardCount={kanbanColumns.todo.length}>
                {kanbanColumns.todo.map((id) => (
                  <KanbanBoard.Card key={id} id={id}>{kanbanLabels[id]}</KanbanBoard.Card>
                ))}
              </KanbanBoard.Column>
              <KanbanBoard.Column id="doing" title={t("audit:viewport_in_progress")} cardCount={kanbanColumns.doing.length}>
                {kanbanColumns.doing.map((id) => (
                  <KanbanBoard.Card key={id} id={id}>{kanbanLabels[id]}</KanbanBoard.Card>
                ))}
              </KanbanBoard.Column>
              <KanbanBoard.Column id="done" title={t("audit:viewport_col_done")} cardCount={kanbanColumns.done.length}>
                {kanbanColumns.done.map((id) => (
                  <KanbanBoard.Card key={id} id={id}>{kanbanLabels[id]}</KanbanBoard.Card>
                ))}
              </KanbanBoard.Column>
              <KanbanBoard.Column id="backlog" title={t("audit:viewport_backlog")} cardCount={kanbanColumns.backlog.length}>
                {kanbanColumns.backlog.map((id) => (
                  <KanbanBoard.Card key={id} id={id}>{kanbanLabels[id]}</KanbanBoard.Card>
                ))}
              </KanbanBoard.Column>
            </KanbanBoard>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Sticky & Boundary Audit */}
        <ComparisonGrid title={t("audit:sticky_boundary_check")}>
          <ComponentGroup label={t("audit:label_viewport_grid")} noStack>
            <Box style={{ height: "400px", border: "1px solid var(--wim-color-border)", borderRadius: "var(--wim-radius-md)" }}>
              <DataGrid
                columns={gridColumns}
                data={gridData}
                height={400}
                stickyHeader
              />
            </Box>
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_timeline")} noStack>
             <Box style={{ height: "350px", border: "1px solid var(--wim-color-border)", borderRadius: "var(--wim-radius-md)", overflow: "auto", padding: "var(--wim-spacing-lg)", background: "var(--wim-color-surface)" }}>
                <Timeline align="left">
                  <TimelineItem>
                    <TimelineSeparator>
                      <TimelinePoint intent="success" />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Text weight="bold">{t("audit:viewport_req_analysis")}</Text>
                      <Text size="xs" color="text-secondary">{t("audit:viewport_req_analysis_desc")}</Text>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem>
                    <TimelineSeparator>
                      <TimelinePoint intent="primary" />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Text weight="bold">{t("audit:viewport_design_spec")}</Text>
                      <Text size="xs" color="text-secondary">{t("audit:viewport_design_spec_desc")}</Text>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem>
                    <TimelineSeparator>
                      <TimelinePoint intent="primary" />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Text weight="bold">{t("audit:viewport_dev_start")}</Text>
                      <Text size="xs" color="text-secondary">{t("audit:viewport_dev_start_desc")}</Text>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem>
                    <TimelineSeparator>
                      <TimelinePoint />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Text weight="bold">{t("audit:viewport_testing")}</Text>
                      <Text size="xs" color="text-secondary">{t("audit:viewport_testing_desc")}</Text>
                    </TimelineContent>
                  </TimelineItem>
                </Timeline>
             </Box>
          </ComponentGroup>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as Overview,L as __namedExportsOrder,F as default};