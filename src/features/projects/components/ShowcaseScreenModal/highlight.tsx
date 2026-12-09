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

const KOTLIN_TOKEN_PATTERN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|(@[A-Za-z_]\w*)|(\b(?:package|import|fun|val|var|class|object|interface|data|sealed|abstract|open|override|private|public|internal|protected|companion|init|constructor|typealias|suspend|inline|when|if|else|for|while|do|return|break|continue|this|super|null|true|false|is|in|as|by|try|catch|finally|throw)\b)|(\b\d+(?:\.\d+)?\b)/g;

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

export function highlightKotlin(code: string): ReactNode[] {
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

  for (const match of code.matchAll(KOTLIN_TOKEN_PATTERN)) {
    const index = match.index ?? 0;
    push(code.slice(lastIndex, index));

    const className = match[1]
      ? tokenComment
      : match[2]
        ? tokenString
        : match[3]
          ? tokenTag
          : match[4]
            ? tokenKeyword
            : tokenNumber;
    push(match[0], className);
    lastIndex = index + match[0].length;
  }

  push(code.slice(lastIndex));
  return tokens;
}
