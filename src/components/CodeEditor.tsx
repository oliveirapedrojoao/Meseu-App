import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { EditorView, keymap } from "@codemirror/view";
import { Prec } from "@codemirror/state";
import { useMemo } from "react";

const theme = EditorView.theme({
  "&": { fontSize: "14px", backgroundColor: "var(--code-bg)" },
  ".cm-content": { fontFamily: "var(--font-mono)", padding: "12px 0" },
  ".cm-gutters": { backgroundColor: "var(--code-bg)", color: "var(--ink-faint)", border: "none" },
  ".cm-activeLine": { backgroundColor: "rgba(29, 53, 87, 0.04)" },
  ".cm-activeLineGutter": { backgroundColor: "transparent", color: "var(--ink-soft)" },
  "&.cm-focused": { outline: "none" },
  ".cm-highlightLine": { backgroundColor: "rgba(244, 211, 94, 0.35)" },
});

interface Props {
  value: string;
  onChange?: (v: string) => void;
  onRun?: () => void;
  readOnly?: boolean;
  minHeight?: string;
  label?: string;
}

export function CodeEditor({ value, onChange, onRun, readOnly, minHeight = "160px", label = "Editor de código Python" }: Props) {
  const extensions = useMemo(
    () => [
      python(),
      theme,
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({ "aria-label": label }),
      Prec.highest(
        keymap.of([
          {
            key: "Mod-Enter",
            run: () => {
              onRun?.();
              return true;
            },
          },
          {
            key: "Shift-Enter",
            run: () => {
              onRun?.();
              return true;
            },
          },
        ])
      ),
    ],
    [onRun, label]
  );
  return (
    <div className="code-editor">
      <CodeMirror
        value={value}
        onChange={onChange}
        extensions={extensions}
        editable={!readOnly}
        readOnly={readOnly}
        minHeight={minHeight}
        basicSetup={{ foldGutter: false, highlightActiveLine: !readOnly, autocompletion: true, tabSize: 4 }}
        indentWithTab
      />
    </div>
  );
}
