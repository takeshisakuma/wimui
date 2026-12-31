import React, { useRef, useState } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { Icon } from "../../media/Icon/Icon";
import { InteractiveArea, InteractiveAreaProps } from "../../layout/InteractiveArea/InteractiveArea";
import { FieldTemplate } from "../FieldTemplate";
import { VisuallyHidden } from "../../layout/VisuallyHidden/VisuallyHidden";
import styles from "./dropzone.module.scss";
import { useRequiredHint } from "../../_internal/useRequiredHint";

type DropzoneProps = {
  /** Field label. */
  label?: React.ReactNode;
  /** Description text shown in the drag-and-drop area. */
  description?: React.ReactNode;
  /** Accepted file types (e.g. ".jpg,.png"). */
  accept?: string;
  /** Whether multiple files can be selected. */
  multiple?: boolean;
  /** Whether the component is disabled. */
  disabled?: boolean;
  /**
   * Names of the files the area should list — typically ones that already
   * exist on the server, from an earlier session or an earlier step.
   *
   * Controlled: while this is set, it is what the area lists, and dropping or
   * picking a file only fires `onChange`. Pass the new names back to show
   * them. Leave it undefined to let the area track its own selection.
   */
  value?: string[];
  /** Callback when files are selected. */
  onChange?: (files: FileList | null) => void;
  /** Additional class names. */
  className?: string;
  /** Icon name shown in the drop area. */
  iconName?: React.ComponentProps<typeof Icon>["name"];
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** Size of the drop area */
  size?: InteractiveAreaProps["size"];
  /** ID of the drop area, the element that takes focus */
  id?: string;
  /** Accessible name for the drop area when no visible `label` is provided. */
  "aria-label"?: string;
  /** ID of the element that labels the drop area when no visible `label` is provided. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the drop area. Announced together with the error message. */
  "aria-describedby"?: string;
};

/**
 * Component for uploading files by drag and drop or by clicking.
 */
export const Dropzone = ({
  label,
  description,
  accept,
  multiple = false,
  disabled = false,
  value,
  onChange,
  className,
  iconName = "UploadIcon",
  error,
  required,
  layout = "vertical",
  size = "md",
  id: customId,
  // 見えるラベルを置かないときに、操作要素へ名前と説明を付ける口（T340）。以前は受ける口が無く、
  // 渡しても黙って捨てられていた。
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
}: DropzoneProps) => {
  const { t } = useWimTranslation(formNs);
  const resolvedDescription = description ?? t("dropzone.description");
  const generatedId = React.useId();
  const id = `wim-dropzone-${generatedId}`;
  const labelId = label ? `${id}-label` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const [requiredId, requiredHint] = useRequiredHint(required, id);
  // ラベルや aria-label で名前を付けるときも、領域に見えている文字（説明と選んだファイル名）を名前の後ろに
  // 残す。それだけを名前にすると、見えている文字で音声操作できない（WCAG 2.5.3 /
  // axe: label-content-name-mismatch）。aria-label の文字は、見えない要素に置いて参照する。
  const descriptionId = `${id}-description`;
  const fileListId = `${id}-files`;
  const nameId = `${id}-name`;
  const nameSource = labelId ?? ariaLabelledBy ?? (ariaLabel ? nameId : undefined);

  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);

  const handleClick = () => {
    if (disabled) return;
    inputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (disabled) return;
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // 中の文字やアイコンの上へ移っただけ。外へは出ていない
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    let droppedFiles = e.dataTransfer.files;
    // 文字やリンクを落とした。選んであるファイルを消さない
    if (droppedFiles.length === 0) return;
    if (!multiple && droppedFiles.length > 1) {
      // 1 つだけ受ける欄では、最初の 1 つにする（標準の file の欄と同じ）
      const first = new DataTransfer();
      first.items.add(droppedFiles[0]);
      droppedFiles = first.files;
    }
    setFiles(droppedFiles);
    if (onChange) {
      onChange(droppedFiles);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    setFiles(selectedFiles);
    if (onChange) {
      onChange(selectedFiles);
    }
  };

  // value が渡っていればそれが表示のすべて。マウント時点で反映されることが
  // 要点で、そこを差分でしか見ないと「保存済みのファイルが消える」になる
  // （OtpInput が踏んだのと同じ形）。
  const displayNames =
    value !== undefined
      ? value
      : files
        ? Array.from(files).map((file) => file.name)
        : [];

  return (
    <FieldTemplate
      label={label}
      error={error}
      required={required}
      layout={layout}
      labelId={labelId}
      errorId={errorId}
      className={classNames("wim-dropzone", styles.container, className)}
    >
      <input
        type="file"
        ref={inputRef}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleFileChange}
        style={{ display: "none" }}
        aria-hidden="true"
        tabIndex={-1}
      />
      {requiredHint}
      {nameSource === nameId && <VisuallyHidden id={nameId}>{ariaLabel}</VisuallyHidden>}
      <InteractiveArea
        id={customId}
        size={size}
        isDragging={isDragging}
        disabled={disabled}
        isClickable={!disabled}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        aria-labelledby={
          nameSource
            ? [nameSource, descriptionId, displayNames.length > 0 && fileListId].filter(Boolean).join(" ")
            : undefined
        }
        aria-describedby={[ariaDescribedBy, errorId, requiredId].filter(Boolean).join(" ") || undefined}
        aria-invalid={!!error}
        icon={
          iconName && (
            <Icon
              name={iconName}
              color={disabled ? "disabled" : "primary"}
            />
          )
        }
        description={<span id={descriptionId}>{resolvedDescription}</span>}
      >
        {displayNames.length > 0 ? (
          <div id={fileListId} className={styles.fileList}>
            {displayNames.map((name, index) => (
              <span key={index} className={styles.fileName}>
                {name}
              </span>
            ))}
          </div>
        ) : null}
      </InteractiveArea>
    </FieldTemplate>
  );
};
