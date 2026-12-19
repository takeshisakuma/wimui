"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Fr as n,Ir as r}from"./iframe-BH5xGdKt.js";import{n as i,t as a}from"./CodeDiffViewer-gbodZ8u1.js";var o=t({Applied:()=>h,Applying:()=>m,Default:()=>l,LargeDiff:()=>p,UnifiedView:()=>f,WithActions:()=>d,WithFilename:()=>u,__namedExportsOrder:()=>g,default:()=>c}),s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),r(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/AI/CodeDiffViewer`,component:a,parameters:{layout:`padded`},args:{before:`function greet(name) {
  console.log("Hello, " + name);
  return name;
}`,after:`function greet(name: string): string {
  console.log(\`Hello, \${name}!\`);
  return name.trim();
}`,language:`ts`}},l={},u={args:{filename:`greet.ts`}},d={args:{filename:`greet.ts`,onApply:s(),onReject:s()}},f={args:{filename:`greet.ts`,view:`unified`,onApply:s(),onReject:s()}},p={args:{filename:`utils.ts`,onApply:s(),onReject:s(),before:`import { useState } from "react";

export function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  return { count, increment, decrement };
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}`,after:`import { useState, useCallback } from "react";

export function useCounter(initial = 0, step = 1) {
  const [count, setCount] = useState(initial);
  const increment = useCallback(() => setCount(c => c + step), [step]);
  const decrement = useCallback(() => setCount(c => c - step), [step]);
  const reset = useCallback(() => setCount(initial), [initial]);
  return { count, increment, decrement, reset };
}

export function clamp(value: number, min: number, max: number): number {
  if (min > max) throw new RangeError("min must be <= max");
  return Math.min(Math.max(value, min), max);
}`}},m={args:{filename:`greet.ts`,onApply:s(),onReject:s(),isApplying:!0}},h={args:{filename:`greet.ts`,onApply:s(),onReject:s(),isApplied:!0}},g=[`Default`,`WithFilename`,`WithActions`,`UnifiedView`,`LargeDiff`,`Applying`,`Applied`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    filename: "greet.ts",
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    filename: "greet.ts",
    onApply: fn(),
    onReject: fn(),
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    filename: "greet.ts",
    view: "unified",
    onApply: fn(),
    onReject: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    filename: "utils.ts",
    onApply: fn(),
    onReject: fn(),
    // i18n-ignore-start — before/after はコードサンプルの内容のため翻訳対象外
    before: \`import { useState } from "react";

export function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  return { count, increment, decrement };
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}\`,
    after: \`import { useState, useCallback } from "react";

export function useCounter(initial = 0, step = 1) {
  const [count, setCount] = useState(initial);
  const increment = useCallback(() => setCount(c => c + step), [step]);
  const decrement = useCallback(() => setCount(c => c - step), [step]);
  const reset = useCallback(() => setCount(initial), [initial]);
  return { count, increment, decrement, reset };
}

export function clamp(value: number, min: number, max: number): number {
  if (min > max) throw new RangeError("min must be <= max");
  return Math.min(Math.max(value, min), max);
}\`,
    // i18n-ignore-end
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    filename: "greet.ts",
    onApply: fn(),
    onReject: fn(),
    isApplying: true,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    filename: "greet.ts",
    onApply: fn(),
    onReject: fn(),
    isApplied: true,
  },
}`,...h.parameters?.docs?.source}}}})))()}export{d as a,f as i,l as n,u as o,p as r,_ as s,o as t};