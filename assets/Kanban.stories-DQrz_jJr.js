"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,r as u}from"./Kanban-laQJXrRa.js";var d=n({Default:()=>h,MobileUI:()=>_,WithDisabledCard:()=>g,__namedExportsOrder:()=>v,default:()=>m}),f,p,m,h,g,_,v;function y(){return(y=t((()=>{f=e(a(),1),c(),o(),u(),p=i(),m={title:`Components/Data Structures/Kanban`,component:l},h={render:function(){let{t:e}=s(r),t={"card-1":e(`story.kanban_card_design`),"card-2":e(`story.kanban_card_research`),"card-3":e(`story.kanban_card_develop`),"card-4":e(`story.kanban_card_review`),"card-5":e(`story.kanban_card_deploy`),"card-6":e(`story.kanban_card_done1`)},[n,i]=f.useState({todo:[`card-1`,`card-2`],inProgress:[`card-3`],review:[`card-4`],done:[`card-5`,`card-6`]});return p.jsxs(l,{onCardMove:(e,t,n)=>{i(r=>{let i={...r};return i[t]=r[t].filter(t=>t!==e),i[n]=[...r[n],e],i})},children:[p.jsx(l.Column,{id:`todo`,title:e(`story.kanban_col_todo`),cardCount:n.todo.length,children:n.todo.map(e=>p.jsx(l.Card,{id:e,children:t[e]},e))}),p.jsx(l.Column,{id:`inProgress`,title:e(`story.kanban_col_in_progress`),cardCount:n.inProgress.length,children:n.inProgress.map(e=>p.jsx(l.Card,{id:e,children:t[e]},e))}),p.jsx(l.Column,{id:`review`,title:e(`story.kanban_col_review`),cardCount:n.review.length,children:n.review.map(e=>p.jsx(l.Card,{id:e,children:t[e]},e))}),p.jsx(l.Column,{id:`done`,title:e(`story.kanban_col_done`),cardCount:n.done.length,children:n.done.map(e=>p.jsx(l.Card,{id:e,children:t[e]},e))})]})}},g={render:function(){let{t:e}=s(r),t={"card-1":e(`story.kanban_card_design`),"card-2":e(`story.kanban_card_locked`),"card-3":e(`story.kanban_card_done1`)},[n,i]=f.useState({todo:[`card-1`,`card-2`],done:[`card-3`]});return p.jsxs(l,{onCardMove:(e,t,n)=>{i(r=>{let i={...r};return i[t]=r[t].filter(t=>t!==e),i[n]=[...r[n],e],i})},children:[p.jsx(l.Column,{id:`todo`,title:e(`story.kanban_col_todo`),cardCount:n.todo.length,children:n.todo.map(e=>p.jsx(l.Card,{id:e,disabled:e===`card-2`,children:t[e]},e))}),p.jsx(l.Column,{id:`done`,title:e(`story.kanban_col_done`),cardCount:n.done.length,children:n.done.map(e=>p.jsx(l.Card,{id:e,disabled:e===`card-2`,children:t[e]},e))})]})}},_={render:function(){let{t:e}=s(r),[t,n]=f.useState({todo:[`card-1`,`card-2`],inProgress:[`card-3`],done:[`card-4`]}),i={"card-1":e(`story.kanban_card_design`),"card-2":e(`story.kanban_card_research`),"card-3":e(`story.kanban_card_develop`),"card-4":e(`story.kanban_card_done1`)};return p.jsxs(l,{onCardMove:(e,t,r)=>{n(n=>{let i={...n};return i[t]=n[t].filter(t=>t!==e),i[r]=[...n[r],e],i})},forceMobileUI:!0,children:[p.jsx(l.Column,{id:`todo`,title:e(`story.kanban_col_todo`),cardCount:t.todo.length,children:t.todo.map(e=>p.jsx(l.Card,{id:e,children:i[e]},e))}),p.jsx(l.Column,{id:`inProgress`,title:e(`story.kanban_col_in_progress`),cardCount:t.inProgress.length,children:t.inProgress.map(e=>p.jsx(l.Card,{id:e,children:i[e]},e))}),p.jsx(l.Column,{id:`done`,title:e(`story.kanban_col_done`),cardCount:t.done.length,children:t.done.map(e=>p.jsx(l.Card,{id:e,children:i[e]},e))})]})}},v=[`Default`,`WithDisabledCard`,`MobileUI`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    const cardLabels: Record<string, string> = {
      "card-1": t("story.kanban_card_design"),
      "card-2": t("story.kanban_card_research"),
      "card-3": t("story.kanban_card_develop"),
      "card-4": t("story.kanban_card_review"),
      "card-5": t("story.kanban_card_deploy"),
      "card-6": t("story.kanban_card_done1"),
    };

    const [columns, setColumns] = useState<Columns>({
      todo: ["card-1", "card-2"],
      inProgress: ["card-3"],
      review: ["card-4"],
      done: ["card-5", "card-6"],
    });

    const handleCardMove = (
      cardId: string,
      fromColumnId: string,
      toColumnId: string,
    ) => {
      setColumns((prev) => {
        const next = { ...prev };
        next[fromColumnId] = prev[fromColumnId].filter((id) => id !== cardId);
        next[toColumnId] = [...prev[toColumnId], cardId];
        return next;
      });
    };

    return (
      <KanbanBoard onCardMove={handleCardMove}>
        <KanbanBoard.Column
          id="todo"
          title={t("story.kanban_col_todo")}
          cardCount={columns.todo.length}
        >
          {columns.todo.map((id) => (
            <KanbanBoard.Card key={id} id={id}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
        <KanbanBoard.Column
          id="inProgress"
          title={t("story.kanban_col_in_progress")}
          cardCount={columns.inProgress.length}
        >
          {columns.inProgress.map((id) => (
            <KanbanBoard.Card key={id} id={id}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
        <KanbanBoard.Column
          id="review"
          title={t("story.kanban_col_review")}
          cardCount={columns.review.length}
        >
          {columns.review.map((id) => (
            <KanbanBoard.Card key={id} id={id}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
        <KanbanBoard.Column
          id="done"
          title={t("story.kanban_col_done")}
          cardCount={columns.done.length}
        >
          {columns.done.map((id) => (
            <KanbanBoard.Card key={id} id={id}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
      </KanbanBoard>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    const cardLabels: Record<string, string> = {
      "card-1": t("story.kanban_card_design"),
      "card-2": t("story.kanban_card_locked"),
      "card-3": t("story.kanban_card_done1"),
    };

    const [columns, setColumns] = useState<Columns>({
      todo: ["card-1", "card-2"],
      done: ["card-3"],
    });

    const handleCardMove = (
      cardId: string,
      fromColumnId: string,
      toColumnId: string,
    ) => {
      setColumns((prev) => {
        const next = { ...prev };
        next[fromColumnId] = prev[fromColumnId].filter((id) => id !== cardId);
        next[toColumnId] = [...prev[toColumnId], cardId];
        return next;
      });
    };

    return (
      <KanbanBoard onCardMove={handleCardMove}>
        <KanbanBoard.Column
          id="todo"
          title={t("story.kanban_col_todo")}
          cardCount={columns.todo.length}
        >
          {columns.todo.map((id) => (
            <KanbanBoard.Card key={id} id={id} disabled={id === "card-2"}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
        <KanbanBoard.Column
          id="done"
          title={t("story.kanban_col_done")}
          cardCount={columns.done.length}
        >
          {columns.done.map((id) => (
            <KanbanBoard.Card key={id} id={id} disabled={id === "card-2"}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
      </KanbanBoard>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    const [columns, setColumns] = useState<Columns>({
      todo: ["card-1", "card-2"],
      inProgress: ["card-3"],
      done: ["card-4"],
    });

    const cardLabels: Record<string, string> = {
      "card-1": t("story.kanban_card_design"),
      "card-2": t("story.kanban_card_research"),
      "card-3": t("story.kanban_card_develop"),
      "card-4": t("story.kanban_card_done1"),
    };

    const handleCardMove = (
      cardId: string,
      fromColumnId: string,
      toColumnId: string,
    ) => {
      setColumns((prev) => {
        const next = { ...prev };
        next[fromColumnId] = prev[fromColumnId].filter((id) => id !== cardId);
        next[toColumnId] = [...prev[toColumnId], cardId];
        return next;
      });
    };

    return (
      <KanbanBoard onCardMove={handleCardMove} forceMobileUI>
        <KanbanBoard.Column
          id="todo"
          title={t("story.kanban_col_todo")}
          cardCount={columns.todo.length}
        >
          {columns.todo.map((id) => (
            <KanbanBoard.Card key={id} id={id}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
        <KanbanBoard.Column
          id="inProgress"
          title={t("story.kanban_col_in_progress")}
          cardCount={columns.inProgress.length}
        >
          {columns.inProgress.map((id) => (
            <KanbanBoard.Card key={id} id={id}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
        <KanbanBoard.Column
          id="done"
          title={t("story.kanban_col_done")}
          cardCount={columns.done.length}
        >
          {columns.done.map((id) => (
            <KanbanBoard.Card key={id} id={id}>
              {cardLabels[id]}
            </KanbanBoard.Card>
          ))}
        </KanbanBoard.Column>
      </KanbanBoard>
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}export{y as i,d as n,g as r,h as t};