import type { ReactNode } from "react";
import {
  tokenAttribute,
  tokenComment,
  tokenKeyword,
  tokenNumber,
  tokenString,
  tokenTag,
} from "./style.css";

const TOKEN_PATTERN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b(?:export|function|return|const|let|type|interface|import|from|new|async|await)\b)|(<\/?[A-Za-z][\w.-]*|\/?>)|(\b[a-zA-Z-]+(?=\=))|(\b\d+(?:\.\d+)?\b)/g;

export function highlightTsx(code: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  let lastIndex = 0;

  const push = (value: string, className?: string) => {
    if (!value) return;
    tokens.push(
      <span key={tokens.length} className={className}>
        {value}
      </span>,
    );
  };

  for (const match of code.matchAll(TOKEN_PATTERN)) {
    const index = match.index ?? 0;
    push(code.slice(lastIndex, index));

    const className = match[1]
      ? tokenComment
      : match[2]
        ? tokenString
        : match[3]
          ? tokenKeyword
          : match[4]
            ? tokenTag
            : match[5]
              ? tokenAttribute
              : tokenNumber;
    push(match[0], className);
    lastIndex = index + match[0].length;
  }

  push(code.slice(lastIndex));
  return tokens;
}
