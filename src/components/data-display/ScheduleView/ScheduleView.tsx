import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getWimFormatLocale, getWimLocale, subscribeWimLocale } from "@/i18n/instance";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import { dataDisplayNs } from "@/i18n/generated/data-display";
import classNames from "classnames";
import FullCalendar from "@fullcalendar/react";
import type {
  CalendarRef,
  ButtonInfo,
  DayHeaderInfo,
  EventInput,
  EventClickInfo,
  EventDropInfo,
  DateSelectInfo,
  EventChangeInfo,
  EventApi,
} from "@fullcalendar/react";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { useEscapeLayer } from "../../_internal/escapeStack";
import { toIntlLocale } from "../../_internal/weekStart";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
// T451: 見た目の土台は同梱の classic テーマ（ユーザー判断）。色は classic の変数を
// schedule-view.module.scss で --wim-* に繋ぎ、wimui 独自の分（文字の大きさ・ボタン・フォーカス・当たり判定）だけを
// 差し口（*Class）に渡したクラスで上書きする。skeleton.css と theme.css はビルドで styles.css に入る
// （@xyflow/react/dist/style.css と同じ扱い。vite.config.ts の external は .css を外に出さない）。
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";

/**
 * v6 の名前（`EventClickArg` など）は、v7 で `*Info` に改名された。利用者の型が壊れないよう、
 * 古い名前を別名として残す（T451）。
 */
export type EventClickArg = EventClickInfo;
export type EventDropArg = EventDropInfo;
export type DateSelectArg = DateSelectInfo;
export type EventChangeArg = EventChangeInfo;
export type { EventInput, EventApi };
// 本ライブラリの対応言語（en / ja / pt-BR）のロケールのみ登録する。en は FullCalendar
// のビルトイン既定のため import 不要。全ロケール（@fullcalendar/react/locales-all）は同梱しない。
import jaLocale from "@fullcalendar/react/locales/ja";
import ptLocale from "@fullcalendar/react/locales/pt";
import ptBrLocale from "@fullcalendar/react/locales/pt-br";
import styles from "./schedule-view.module.scss";

const locales = [jaLocale, ptLocale, ptBrLocale];

export type ScheduleViewEvent = EventInput;

export type ScheduleViewView = "timeGridWeek" | "timeGridDay" | "dayGridMonth";

export interface ScheduleViewProps {
  /** List of calendar events */
  events?: ScheduleViewEvent[];
  /** Initial view mode */
  initialView?: ScheduleViewView;
  /** Whether events can be dragged to new times */
  editable?: boolean;
  /** Whether date ranges can be selected by clicking/dragging */
  selectable?: boolean;
  /** Called when an event is clicked */
  onEventClick?: (arg: EventClickArg) => void;
  /** Called when an event is dropped to a new time */
  onEventDrop?: (arg: EventDropArg) => void;
  /** Called when an event is resized */
  onEventChange?: (arg: EventChangeArg) => void;
  /** Called when a date/time range is selected */
  onDateSelect?: (arg: DateSelectArg) => void;
  /** First hour displayed in the time grid (e.g. "08:00:00") */
  slotMinTime?: string;
  /** Last hour displayed in the time grid (e.g. "20:00:00") */
  slotMaxTime?: string;
  /** Duration of each time slot, e.g. "00:30:00" */
  slotDuration?: string;
  /** Locale string, e.g. "ja", "pt". Defaults to the library's current locale. */
  locale?: string;
  /** Whether clicking elsewhere on the page will clear the current selection */
  unselectAuto?: boolean;
  /** Additional CSS class */
  className?: string;
  /** Accessible label for the schedule region */
  "aria-label"?: string;
}

const PLUGINS = [classicThemePlugin, timeGridPlugin, dayGridPlugin, interactionPlugin];

/**
 * 「Today」ボタンの名前を、見えている文字と揃える（T451）。v7 の既定は、今の期間を表示中に
 * 「This Week」などの説明を名前にし、見えている「Today」とずれる（axe の label-content-name-mismatch。
 * en と pt-BR で鳴り、ja はロケールが説明を持たないので鳴らない）。期間は見出しに出ているので、名前は文字に揃える。
 */
function todayTextFor(locale: string): string {
  // FullCalendar と同じ引き当て方: "ja-JP" は "ja" へ落ちる
  const code = locale.toLowerCase();
  const match = locales.find((l) => l.code === code) ?? locales.find((l) => l.code === code.split("-")[0]);
  return match?.todayText ?? "Today";
}

/**
 * `locale` を渡さないときは、ほかの部品と同じ表示言語に従う（T484）。内蔵の "pt" はブラジルの
 * ポルトガル語なので、FullCalendar でもそちらを引く（"pt" はポルトガル本国で、週が月曜から始まる）。
 */
const useDefaultLocale = () => {
  const requested = useSyncExternalStore(subscribeWimLocale, getWimFormatLocale, getWimFormatLocale);
  const locale = toIntlLocale(requested, getWimLocale());
  return locale === "pt" ? "pt-BR" : locale;
};

const buttonClass = (info: ButtonInfo) =>
  classNames(styles.button, info.isSelected && styles.buttonSelected);
const dayHeaderInnerClass = (info: DayHeaderInfo) =>
  classNames(styles.dayHeaderInner, info.isToday && styles.dayHeaderInnerToday);
const HEADER_TOOLBAR = {
  // i18n-ignore-next-line FullCalendar のツールバー指定（ボタン名の列挙）であって UI テキストではない
  left: "prev,next today",
  center: "title",
  right: "dayGridMonth,timeGridWeek,timeGridDay",
};

/**
 * ScheduleView renders a time-grid calendar (week/day/month) powered by FullCalendar.
 *
 * Composition Contract:
 * - Managed by: App consumption; FullCalendar manages its own DOM
 * - Scroll lock: No
 */
export const ScheduleView = React.forwardRef<HTMLDivElement, ScheduleViewProps>(
  (
    {
      events = [],
      initialView = "timeGridWeek",
      editable = true,
      selectable = true,
      onEventClick,
      onEventDrop,
      onEventChange,
      onDateSelect,
      unselectAuto = true,
      slotMinTime = "08:00:00",
      slotMaxTime = "20:00:00",
      slotDuration = "00:30:00",
      locale: localeProp,
      className,
      "aria-label": ariaLabelProp,
      ...props
    },
    ref
  ) => {
    const { t, i18n } = useWimTranslation([commonNs, dataDisplayNs]);
    const defaultLocale = useDefaultLocale();
    const locale = localeProp ?? defaultLocale;
    const ariaLabel = ariaLabelProp ?? t("scheduleView.label");
    // 時刻の欄の読み上げ。FullCalendar の訳は en にしか無く、ほかの言語でも「Timed」と読まれる（T489）。
    // カレンダーだけ別の言語にしたときは、表示言語の訳を混ぜない
    const sameLanguage = locale.split("-")[0].toLowerCase() === i18n.language.split("-")[0].toLowerCase();
    const timed = sameLanguage ? { timedText: t("schedule_view.timed") } : undefined;
    const calendarRef = useRef<CalendarRef>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRef(ref, rootRef);

    // 「+N more」の一覧は FullCalendar が自分で Escape を拾って閉じる。開いている間は重なりに積んで、
    // 外側の Dialog まで同じ Escape で閉じないようにする（閉じるのは FullCalendar に任せる）
    const [moreOpen, setMoreOpen] = useState(false);
    useEscapeLayer(moreOpen, () => {});

    // FullCalendar 内部 DOM の axe 違反を補正する（T189）:
    // - 時刻グリッドのスクロールする枠は overflow: auto なのに tabindex が無い
    //   → scrollable-region-focusable（親が短いと格子が内側スクロールする）
    // v7 は枠にクラスを付けない（skeleton のクラスはハッシュ）ので、FullCalendar が style 属性に書く
    // overflow で引く。v6 で補正していたほかの 3 つ（ボタンのアイコンの role="img"・「+N more」の
    // aria-expanded・月表示の日のセルの名前）は、v7 で鳴らなくなったので外した（T451 で axe を実測）。
    // ビュー切替やイベント再描画で再生成されるため MutationObserver で追従する。
    useEffect(() => {
      const root = rootRef.current;
      if (!root) return;
      const patch = () => {
        root.querySelectorAll<HTMLElement>('[style*="overflow"]').forEach((node) => {
          const overflows =
            node.scrollHeight > node.clientHeight + 1 ||
            node.scrollWidth > node.clientWidth + 1;
          if (overflows) {
            node.setAttribute("tabindex", "0");
          } else if (node.getAttribute("tabindex") === "0") {
            node.removeAttribute("tabindex");
          }
        });
        // 開いたままビューを切り替えると、引き金ごと消えて属性の変化は届かない。子の増減でも見直す
        setMoreOpen(root.querySelector('[aria-haspopup="dialog"][aria-expanded="true"]') !== null);
      };
      patch();
      const observer = new MutationObserver(patch);
      observer.observe(root, { childList: true, subtree: true, attributeFilter: ["aria-expanded"] });
      const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(patch);
      ro?.observe(root);
      return () => {
        observer.disconnect();
        ro?.disconnect();
      };
    }, []);

    return (
      <div
        ref={mergedRef}
        className={classNames("wim-schedule-view", styles.root, className)}
        role="region"
        aria-label={ariaLabel}
        {...props}
      >
        <FullCalendar
          ref={calendarRef}
          plugins={PLUGINS}
          initialView={initialView}
          headerToolbar={HEADER_TOOLBAR}
          events={events}
          editable={editable}
          selectable={selectable}
          selectMirror
          unselectAuto={unselectAuto}
          dayMaxEvents
          weekends
          slotMinTime={slotMinTime}
          slotMaxTime={slotMaxTime}
          slotDuration={slotDuration}
          locale={locale}
          locales={locales}
          eventColor="var(--wim-color-primary)"
          eventContrastColor="var(--wim-color-text-on-primary)"
          todayHint={() => todayTextFor(locale)}
          {...timed}
          className={styles.calendar}
          toolbarClass={styles.toolbar}
          toolbarSectionClass={styles.toolbarSection}
          toolbarTitleClass={styles.toolbarTitle}
          buttonGroupClass={styles.buttonGroup}
          buttonClass={buttonClass}
          dayHeaderInnerClass={dayHeaderInnerClass}
          slotHeaderInnerClass={styles.slotHeaderInner}
          eventClass={styles.event}
          listItemEventClass={styles.rowEvent}
          rowEventClass={styles.rowEvent}
          rowMoreLinkClass={styles.moreLink}
          eventClick={onEventClick}
          eventDrop={onEventDrop}
          eventChange={onEventChange}
          select={onDateSelect}
          // 親が auto のとき height 100% は 0 になり、格子もイベントも描かれない。
          // catalog は 600px の style で隠していた。min-height は wrapper にしか効かない（T189）。
          height="auto"
        />
      </div>
    );
  }
);

ScheduleView.displayName = "ScheduleView";
