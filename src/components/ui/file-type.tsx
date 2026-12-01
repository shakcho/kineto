import type { HTMLAttributes } from "react";
import {
  Archive, Code, File, FileAudio, FileImage, FileSpreadsheet, FileText, FileVideo, Folder,
} from "lucide-react";

import { cn } from "@/lib/cn";

const families = {
  file: { icon: File, color: "text-muted-foreground", extensions: "" },
  folder: { icon: Folder, color: "text-brand", extensions: "" },
  document: { icon: FileText, color: "text-info", extensions: "doc docx dotx epub md odt pages pdf rtf txt" },
  spreadsheet: { icon: FileSpreadsheet, color: "text-success", extensions: "csv numbers ods tsv xls xlsm xlsx" },
  presentation: { icon: FileText, color: "text-brand", extensions: "key odp ppt pptx" },
  image: { icon: FileImage, color: "text-warning", extensions: "ai avif bmp gif heic heif ico jpeg jpg png psd svg tif tiff webp" },
  audio: { icon: FileAudio, color: "text-brand", extensions: "aac aiff flac m4a midi mp3 ogg opus wav" },
  video: { icon: FileVideo, color: "text-info", extensions: "avi m4v mkv mov mp4 mpeg webm wmv" },
  archive: { icon: Archive, color: "text-muted-foreground", extensions: "7z bz2 gz rar tar tgz xz zip" },
  code: { icon: Code, color: "text-success", extensions: "c cpp cs css dockerfile env go h htm html java js json jsx kt php py rb rs sh sql swift toml ts tsx vue xml yaml yml" },
};

export type FileTypeCategory = keyof typeof families;

const extensions = new Map<string, FileTypeCategory>();
function isCategory(value: string): value is FileTypeCategory {
  return Object.prototype.hasOwnProperty.call(families, value);
}

for (const category in families) {
  if (!isCategory(category)) continue;
  for (const extension of families[category].extensions.split(" ").filter(Boolean)) {
    extensions.set(extension, category);
  }
}

const mimeTypes = new Map([
  ["application/gzip", "gz"],
  ["application/msword", "doc"],
  ["application/pdf", "pdf"],
  ["application/vnd.ms-excel", "xls"],
  ["application/vnd.ms-powerpoint", "ppt"],
  ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", "docx"],
  ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "xlsx"],
  ["application/vnd.openxmlformats-officedocument.presentationml.presentation", "pptx"],
  ["application/x-7z-compressed", "7z"],
  ["application/x-rar-compressed", "rar"],
  ["application/x-tar", "tar"],
  ["audio/mpeg", "mp3"],
  ["audio/mp4", "m4a"],
  ["image/jpeg", "jpg"],
  ["image/svg+xml", "svg"],
  ["text/plain", "txt"],
  ["text/xml", "xml"],
]);

function normalizeType(type: string): string {
  return type.trim().toLowerCase().replace(/^\./, "");
}

export function getFileType(reference: string): string {
  const value = reference.trim().toLowerCase();
  const [mediaType = ""] = value.split(";", 1);
  const mime = mediaType.match(/^(application|audio|font|image|text|video)\/([\w+.-]+)$/);
  if (mime) {
    const subtype = mime[2] ?? "";
    const extension = mimeTypes.get(mediaType) ?? subtype;
    if (extensions.has(extension)) return extension;
    if (subtype.endsWith("+json")) return "json";
    if (subtype.endsWith("+xml")) return "xml";
    if (subtype.startsWith("vnd.") || mediaType === "application/octet-stream") return "";
  }

  const path = value.split(/[?#]/, 1)[0] ?? "";
  if (/[\\/]$/.test(path)) return "folder";
  const name = path.split(/[\\/]/).pop() ?? "";
  if (name === "dockerfile" || name.startsWith("dockerfile.")) return "dockerfile";
  if (name === ".env" || name.startsWith(".env.")) return "env";

  const dot = name.lastIndexOf(".");
  if (dot > 0 && dot < name.length - 1) return name.slice(dot + 1);
  const extension = normalizeType(name);
  return extensions.has(extension) || isCategory(extension) ? extension : "";
}

export function getFileTypeCategory(type: string): FileTypeCategory {
  const normalized = normalizeType(type);
  if (isCategory(normalized)) return normalized;
  return extensions.get(normalized) ?? "file";
}

const sizes = {
  mini: "size-5 rounded-sm text-[7px]",
  sm: "size-7 rounded-md text-[8px]",
  md: "size-9 rounded-lg text-[9px]",
  lg: "size-11 rounded-lg text-[10px]",
  xl: "size-14 rounded-xl text-xs",
};

const variants = {
  outline: "border border-current/25 bg-card",
  light: "bg-current/10",
  solid: "bg-foreground text-background",
  mono: "border border-border bg-muted text-muted-foreground",
};

export interface FileTypeProps extends HTMLAttributes<HTMLSpanElement> {
  type?: string;
  label?: string;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
  glyph?: boolean;
}

export function FileType({
  type = "",
  label,
  size = "md",
  variant = "light",
  glyph = false,
  className,
  ...props
}: FileTypeProps) {
  const normalized = normalizeType(type);
  const category = getFileTypeCategory(normalized);
  const family = families[category];
  const Icon = family.icon;
  const extension = isCategory(normalized) ? "" : normalized.toUpperCase();
  const text = glyph ? "" : label ?? extension;
  const categoryName = category === "file" || category === "folder" ? category : `${category} file`;
  const name = extension ? `${extension} file` : categoryName;

  return (
    <span
      role="img"
      aria-label={text && text !== extension ? `${text}, ${name}` : name}
      className={cn(
        "inline-flex shrink-0 select-none flex-col items-center justify-center gap-px align-middle",
        sizes[size],
        variant === "outline" || variant === "light" ? family.color : undefined,
        variants[variant],
        className,
      )}
      {...props}
    >
      <Icon aria-hidden className={text ? "size-[38%]" : "size-[52%]"} />
      {text && (
        <span aria-hidden className="max-w-full truncate px-0.5 font-mono font-semibold leading-none">
          {text}
        </span>
      )}
    </span>
  );
}
