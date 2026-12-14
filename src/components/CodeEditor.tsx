import React, { useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import type { Extension } from '@codemirror/state';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  onRunShortcut?: () => void;
  darkMode: boolean;
  height?: string;
  minHeight?: string;
  readOnly?: boolean;
  className?: string;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  onRunShortcut,
  darkMode,
  height,
  minHeight = '180px',
  readOnly = false,
  className = '',
}) => {
  const extensions = useMemo(() => {
    const exts: Extension[] = [python()];
    if (onRunShortcut) {
      exts.push(
        keymap.of([
          {
            key: 'Mod-Enter',
            run: () => {
              onRunShortcut();
              return true;
            },
          },
        ])
      );
    }
    return exts;
  }, [onRunShortcut]);

  return (
    <div
      className={`overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#282c34] ${className}`}
    >
      <CodeMirror
        value={value}
        height={height}
        minHeight={minHeight}
        theme={darkMode ? oneDark : 'light'}
        extensions={extensions}
        onChange={onChange}
        readOnly={readOnly}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightActiveLine: true,
          foldGutter: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          indentOnInput: true,
          tabSize: 4,
        }}
      />
    </div>
  );
};
