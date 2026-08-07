import { createHighlighter, type Highlighter } from "shiki";

/**
 * Build-time syntax highlighting. A single cached highlighter is reused across all docs
 * pages so grammars/themes load once. Dual themes ("github-light" + "github-dark") are
 * emitted as CSS variables and switched via the `.dark` class (see globals.css) — so the
 * code blocks follow the theme toggle with zero client-side highlighter.
 */
let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-light", "github-dark"],
      langs: ["tsx", "jsx", "typescript", "css", "bash", "json"],
    });
  }
  return highlighterPromise;
}

export async function highlightCode(code: string, lang = "tsx"): Promise<string> {
  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
  });
}
