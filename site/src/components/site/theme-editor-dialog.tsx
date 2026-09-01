"use client";

import * as React from "react";
import { Check, Plus, RotateCcw, Shuffle } from "lucide-react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { ThemePreview } from "@/components/site/home/theme-preview";
import {
  ALL_COLOR_TOKENS,
  FONTS,
  FONT_TARGETS,
  PRESETS,
  TOKEN_GROUPS,
  formatHsl,
  hexToHsl,
  hslToHex,
  parseHsl,
  type FontOption,
} from "@/lib/theme-tokens";

type Overrides = Record<string, string>;
type Mode = "light" | "dark";

const RADIUS_VAR = "--radius";
/**
 * Tokens kineto ships UNSET, resolved through a `var(--x, var(--fallback))` fallback at the point
 * of use (see the gradient note in `kineto.css`). Reading them off the page gives an empty string,
 * so the editor shows — and previews — the token they fall back to until someone pins them.
 */
const DERIVED_TOKENS: Record<string, string> = {
  "--gradient-from": "--brand",
  "--gradient-to": "--chart-3",
};
const EDITABLE_VARIABLE_COUNT = ALL_COLOR_TOKENS.length + 4;
const DEFAULT_FONTS = {
  display: "fraunces",
  body: "inter",
  mono: "jetbrains",
};

export function ThemeEditorDialog() {
  const [open, setOpen] = React.useState(false);
  const [base, setBase] = React.useState<Overrides>({});
  const [baseMode, setBaseMode] = React.useState<Mode>("light");
  const [draft, setDraft] = React.useState<Overrides>({});
  const [applied, setApplied] = React.useState(false);
  const [activePreset, setActivePreset] = React.useState<string | null>(null);
  const [pendingMode, setPendingMode] = React.useState<Mode | null>(null);
  const [fontSel, setFontSel] = React.useState({ ...DEFAULT_FONTS });
  const [customName, setCustomName] = React.useState("");
  const [customValue, setCustomValue] = React.useState("");
  const [customError, setCustomError] = React.useState("");
  const [tokenQuery, setTokenQuery] = React.useState("");

  const promoted = React.useRef<Set<string>>(new Set());

  const readCurrentTheme = React.useCallback(() => {
    const root = document.documentElement;
    const inlineVariables = Array.from(root.style).filter((name) =>
      name.startsWith("--")
    );
    inlineVariables.forEach((name) => promoted.current.add(name));

    const styles = getComputedStyle(root);
    const next: Overrides = {};
    const knownNames = new Set([
      ...ALL_COLOR_TOKENS.map((token) => token.name),
      RADIUS_VAR,
      ...Object.values(FONT_TARGETS).flat(),
      ...promoted.current,
    ]);
    knownNames.forEach((name) => {
      next[name] = styles.getPropertyValue(name).trim();
    });

    setBase(next);
    setBaseMode(root.classList.contains("dark") ? "dark" : "light");
    setApplied(inlineVariables.length > 0 || root.classList.contains("dark"));
  }, []);

  React.useEffect(() => {
    readCurrentTheme();
    const observer = new MutationObserver(readCurrentTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [readCurrentTheme]);

  React.useEffect(() => {
    if (open) readCurrentTheme();
  }, [open, readCurrentTheme]);

  const selectedMode = pendingMode ?? baseMode;
  const modeChanged = pendingMode !== null && pendingMode !== baseMode;
  const dirtyCount = Object.keys(draft).length;
  const hasDraftChanges = dirtyCount > 0 || modeChanged;
  const canApply = hasDraftChanges;
  const activePresetMeta = PRESETS.find((preset) => preset.id === activePreset) ?? null;
  const visibleTokenGroups = React.useMemo(() => {
    const query = tokenQuery.trim().toLowerCase();
    if (!query) return TOKEN_GROUPS;

    return TOKEN_GROUPS.map((group) => ({
      ...group,
      tokens: group.tokens.filter(
        (token) =>
          token.label.toLowerCase().includes(query) ||
          token.name.toLowerCase().includes(query)
      ),
    })).filter((group) => group.tokens.length > 0);
  }, [tokenQuery]);

  const valueOf = (name: string): string => {
    const own = draft[name] ?? base[name];
    if (own) return own;
    const fallback = DERIVED_TOKENS[name];
    return fallback ? (draft[fallback] ?? base[fallback] ?? "") : "";
  };

  const setVar = (name: string, value: string) => {
    setDraft((current) => ({ ...current, [name]: value }));
    setActivePreset(null);
  };

  const selectMode = (mode: Mode) => {
    setPendingMode(mode);
    if (activePreset) {
      const preset = PRESETS.find((item) => item.id === activePreset);
      if (preset) {
        setDraft((current) => ({ ...current, ...preset[mode] }));
      }
    }
  };

  const applyPreset = (id: string) => {
    const preset = PRESETS.find((item) => item.id === id);
    if (!preset) return;

    const next: Overrides = {
      ...preset[preset.mode],
      [RADIUS_VAR]: preset.radius,
    };

    (Object.keys(FONT_TARGETS) as Array<keyof typeof FONT_TARGETS>).forEach(
      (slot) => {
        const option = FONTS[slot].find((item) => item.id === preset.fonts[slot]);
        if (!option) return;
        for (const target of FONT_TARGETS[slot]) next[target] = option.value;
      }
    );

    setDraft((current) => ({ ...current, ...next }));
    setFontSel({ ...preset.fonts });
    setPendingMode(preset.mode);
    setActivePreset(id);
  };

  const shuffleTheme = () => {
    const choices = PRESETS.filter((preset) => preset.id !== activePreset);
    const pool = choices.length ? choices : PRESETS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) applyPreset(picked.id);
  };

  const selectFont = (slot: keyof typeof FONT_TARGETS, option: FontOption) => {
    setFontSel((current) => ({ ...current, [slot]: option.id }));
    setDraft((current) => {
      const next = { ...current };
      for (const target of FONT_TARGETS[slot]) next[target] = option.value;
      return next;
    });
    setActivePreset(null);
  };

  const addCustom = () => {
    const rawName = customName.trim();
    const name = rawName.startsWith("--") ? rawName : `--${rawName}`;
    const value = customValue.trim();

    if (!/^--[a-z0-9_-]+$/i.test(name) || !value) {
      setCustomError("Enter a variable such as --shadow-color and a value.");
      return;
    }

    setVar(name, value);
    setCustomName("");
    setCustomValue("");
    setCustomError("");
  };

  const applyToPage = () => {
    const root = document.documentElement;
    root.classList.toggle("dark", selectedMode === "dark");

    try {
      localStorage.setItem("theme", selectedMode);
    } catch {
      // The class still updates for this session when storage is unavailable.
    }

    Object.entries(draft).forEach(([name, value]) => {
      root.style.setProperty(name, value);
      promoted.current.add(name);
    });

    readCurrentTheme();
    setDraft({});
    setBaseMode(selectedMode);
    setPendingMode(null);
    setApplied(true);
    setOpen(false);
  };

  const resetTheme = () => {
    const root = document.documentElement;
    promoted.current.forEach((name) => root.style.removeProperty(name));
    promoted.current.clear();
    root.classList.remove("dark");
    try {
      localStorage.setItem("theme", "light");
    } catch {
      // The default class still resets for this session.
    }
    setDraft({});
    setActivePreset(null);
    setPendingMode(null);
    setFontSel({ ...DEFAULT_FONTS });
    setCustomError("");
    setApplied(false);
    queueMicrotask(readCurrentTheme);
  };

  const radiusRem = React.useMemo(() => {
    const parsed = parseFloat(valueOf(RADIUS_VAR));
    return Number.isFinite(parsed) ? parsed : 0.85;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, draft]);

  const previewStyle = React.useMemo(() => {
    const next: Overrides = { ...base, ...draft };
    // The preview is a subtree, not the page, so it carries every token as an inline override.
    // An unpinned gradient stop has no value to copy — point it at whatever its fallback token is
    // *in this draft*, or the ramp would keep painting the accent the theme just replaced.
    for (const [name, fallback] of Object.entries(DERIVED_TOKENS)) {
      if (name in draft) continue;
      const value = draft[fallback] ?? base[fallback];
      if (value) next[name] = value;
      else delete next[name];
    }
    return next as React.CSSProperties;
  }, [base, draft]);

  const cssExport = React.useMemo(() => {
    if (!dirtyCount) return ":root {\n  /* no token overrides */\n}";
    const lines = Object.entries(draft)
      .map(([name, value]) => `  ${name}: ${value};`)
      .join("\n");
    return `:root {\n${lines}\n}`;
  }, [dirtyCount, draft]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="size-2.5 rounded-full bg-brand" aria-hidden />
          Theme
        </button>
      </DialogTrigger>

      <DialogContent className="flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-6xl flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b border-border px-5 py-5 pr-14 sm:px-7 sm:py-6 sm:pr-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <DialogTitle className="text-2xl">Edit the theme</DialogTitle>
              <DialogDescription className="mt-2 max-w-2xl leading-6">
                All {EDITABLE_VARIABLE_COUNT} supported variables are listed below with
                their current values. Edit, preview, then apply the result to the page.
              </DialogDescription>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={shuffleTheme}>
                <Shuffle />
                Shuffle
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={resetTheme}
                disabled={!dirtyCount && !applied && !modeChanged}
              >
                <RotateCcw />
                Reset
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)]">
            <div className="p-5 sm:p-7">
              <ControlBlock
                label="Quick themes"
                hint={
                  <span className="text-xs text-muted-foreground">
                    {activePresetMeta?.note ?? "Color, type, radius, and mode"}
                  </span>
                }
              >
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      aria-pressed={activePreset === preset.id}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-md border px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        activePreset === preset.id
                          ? "border-brand bg-brand/10 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      <span
                        className="size-3 rounded-sm border border-foreground/10"
                        style={{ background: preset.swatch }}
                        aria-hidden
                      />
                      {preset.label}
                    </button>
                  ))}
                </div>
              </ControlBlock>

              <ControlBlock label="Mode">
                <div className="grid grid-cols-2 gap-2">
                  {(["light", "dark"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => selectMode(mode)}
                      aria-pressed={selectedMode === mode}
                      className={cn(
                        "rounded-md border px-3 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selectedMode === mode
                          ? "border-brand bg-brand/10 text-foreground"
                          : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </ControlBlock>

              <ControlBlock
                label="All color variables"
                hint={
                  <span className="text-xs text-muted-foreground">
                    {ALL_COLOR_TOKENS.length} variables
                  </span>
                }
              >
                <Input
                  type="search"
                  value={tokenQuery}
                  onChange={(event) => setTokenQuery(event.target.value)}
                  placeholder="Search by name, for example --popover"
                  aria-label="Search color variables"
                  className="mb-5 bg-background"
                />

                {visibleTokenGroups.length ? (
                  <div className="space-y-7">
                    {visibleTokenGroups.map((group) => (
                      <section key={group.id} aria-labelledby={`token-group-${group.id}`}>
                        <div className="mb-2.5 flex items-center justify-between border-b border-border pb-2">
                          <h4
                            id={`token-group-${group.id}`}
                            className="text-xs font-semibold text-foreground"
                          >
                            {group.label}
                          </h4>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {group.tokens.length}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {group.tokens.map((token) => (
                            <ColorRow
                              key={token.name}
                              name={token.name}
                              label={token.label}
                              value={valueOf(token.name)}
                              dirty={token.name in draft}
                              onChange={(value) => setVar(token.name, value)}
                            />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed border-border px-4 py-8 text-center">
                    <p className="text-sm font-medium text-foreground">No variable found</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Try a label such as “border” or a CSS name such as “--ring”.
                    </p>
                  </div>
                )}
              </ControlBlock>

              <ControlBlock
                label="Corner radius"
                hint={
                  <code className="font-mono text-[10px] text-muted-foreground">
                    --radius
                  </code>
                }
              >
                <div className="flex items-center gap-3">
                  <Slider
                    value={[radiusRem]}
                    min={0}
                    max={1.75}
                    step={0.05}
                    aria-label="Corner radius"
                    onValueChange={([value]) =>
                      setVar(RADIUS_VAR, `${(value ?? 0).toFixed(2)}rem`)
                    }
                  />
                  <div className="relative shrink-0">
                    <Input
                      type="number"
                      value={radiusRem}
                      min={0}
                      max={1.75}
                      step={0.05}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        if (Number.isFinite(value)) {
                          setVar(
                            RADIUS_VAR,
                            `${Math.min(1.75, Math.max(0, value)).toFixed(2)}rem`
                          );
                        }
                      }}
                      aria-label="Corner radius in rem"
                      className="h-9 w-24 pr-9 font-mono text-xs"
                    />
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-[10px] text-muted-foreground">
                      rem
                    </span>
                  </div>
                  <span
                    aria-hidden
                    className="size-9 shrink-0 border-2 border-brand"
                    style={{ borderRadius: `${radiusRem}rem` }}
                  />
                </div>
              </ControlBlock>

              <ControlBlock label="Typography">
                <div className="space-y-4">
                  <FontRow
                    slot="display"
                    label="Display"
                    options={FONTS.display}
                    selected={fontSel.display}
                    onSelect={selectFont}
                  />
                  <FontRow
                    slot="body"
                    label="Body"
                    options={FONTS.body}
                    selected={fontSel.body}
                    onSelect={selectFont}
                  />
                  <FontRow
                    slot="mono"
                    label="Mono"
                    options={FONTS.mono}
                    selected={fontSel.mono}
                    onSelect={selectFont}
                  />
                </div>
              </ControlBlock>

              <ControlBlock
                label="Add another variable"
                hint={
                  <span className="text-xs text-muted-foreground">
                    For variables not listed above
                  </span>
                }
              >
                <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                  <Input
                    value={customName}
                    onChange={(event) => {
                      setCustomName(event.target.value);
                      setCustomError("");
                    }}
                    placeholder="--variable"
                    className="h-9 font-mono text-xs"
                    spellCheck={false}
                    aria-label="CSS variable name"
                  />
                  <Input
                    value={customValue}
                    onChange={(event) => {
                      setCustomValue(event.target.value);
                      setCustomError("");
                    }}
                    onKeyDown={(event) => event.key === "Enter" && addCustom()}
                    placeholder="value"
                    className="h-9 font-mono text-xs"
                    spellCheck={false}
                    aria-label="CSS variable value"
                  />
                  <Button
                    size="icon"
                    variant="outline"
                    className="size-9"
                    onClick={addCustom}
                    aria-label="Add CSS variable"
                  >
                    <Plus />
                  </Button>
                </div>
                {customError ? (
                  <p role="alert" className="mt-2 text-xs text-destructive">
                    {customError}
                  </p>
                ) : null}
              </ControlBlock>
            </div>

            <aside className="border-t border-border bg-muted/25 p-5 lg:border-l lg:border-t-0 sm:p-7">
              <div className="sticky top-0">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">Live preview</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Changes stay here until you apply them.
                    </p>
                  </div>
                  <span className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase text-muted-foreground">
                    {selectedMode}
                  </span>
                </div>
                <div
                  style={previewStyle}
                  className={cn(
                    "rounded-xl border border-border bg-background p-4 text-foreground shadow-soft",
                    selectedMode === "dark" && "dark"
                  )}
                >
                  <ThemePreview />
                </div>
              </div>
            </aside>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border bg-background px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">
              {dirtyCount} pending {dirtyCount === 1 ? "change" : "changes"}
            </span>
            {dirtyCount ? <CopyButton value={cssExport} /> : null}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Close
            </Button>
            <Button variant="brand" onClick={applyToPage} disabled={!canApply}>
              <Check />
              Apply to page
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ControlBlock({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-7 border-b border-border pb-7 last:mb-0 last:border-b-0 last:pb-0">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3 className="text-sm font-semibold text-foreground">{label}</h3>
        {hint}
      </div>
      {children}
    </section>
  );
}

function ColorRow({
  name,
  label,
  value,
  dirty,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  dirty: boolean;
  onChange: (value: string) => void;
}) {
  const parsed = parseHsl(value);
  const hex = parsed ? hslToHex(parsed[0], parsed[1], parsed[2]) : "#000000";
  const inputId = `theme-token-${name.replace(/^--/, "")}`;
  const [hexDraft, setHexDraft] = React.useState(hex);
  const validHex = /^#[0-9a-f]{6}$/i.test(hexDraft);

  React.useEffect(() => {
    setHexDraft(hex);
  }, [hex]);

  const commitHex = () => {
    if (!validHex) {
      setHexDraft(hex);
      return;
    }
    const [hue, saturation, lightness] = hexToHsl(hexDraft);
    onChange(formatHsl(hue, saturation, lightness));
  };

  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-md border px-3 py-2.5 transition-colors",
        dirty
          ? "border-brand/45 bg-brand/[0.06]"
          : "border-border/65 bg-background hover:border-border"
      )}
    >
      <div className="min-w-0">
        <label htmlFor={inputId} className="block truncate text-sm font-medium text-foreground">
          {label}
        </label>
        <code className="mt-0.5 block truncate font-mono text-[10px] text-muted-foreground">
          {name}
        </code>
      </div>

      <div className="flex items-center gap-2">
        <input
          id={inputId}
          type="color"
          value={hex}
          onChange={(event) => {
            setHexDraft(event.target.value);
            const [hue, saturation, lightness] = hexToHsl(event.target.value);
            onChange(formatHsl(hue, saturation, lightness));
          }}
          title={`Choose ${label} color`}
          className="size-9 cursor-pointer rounded-md border border-border bg-transparent p-1"
        />
        <Input
          value={hexDraft}
          onChange={(event) => setHexDraft(event.target.value.slice(0, 7))}
          onBlur={commitHex}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              commitHex();
              event.currentTarget.blur();
            }
            if (event.key === "Escape") {
              setHexDraft(hex);
              event.currentTarget.blur();
            }
          }}
          maxLength={7}
          spellCheck={false}
          aria-label={`${label} hex value`}
          aria-invalid={!validHex}
          className={cn(
            "h-9 w-24 bg-card px-2.5 font-mono text-xs uppercase",
            !validHex && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30"
          )}
        />
      </div>
    </div>
  );
}

function FontRow({
  slot,
  label,
  options,
  selected,
  onSelect,
}: {
  slot: keyof typeof FONT_TARGETS;
  label: string;
  options: FontOption[];
  selected: string;
  onSelect: (slot: keyof typeof FONT_TARGETS, option: FontOption) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">{label}</p>
        <code className="font-mono text-[10px] text-muted-foreground">
          {FONT_TARGETS[slot][0]}
        </code>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(slot, option)}
            aria-pressed={selected === option.id}
            style={{
              fontFamily: `${option.value}, ui-sans-serif, system-ui, sans-serif`,
            }}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              selected === option.id
                ? "border-brand bg-brand/10 text-foreground"
                : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
