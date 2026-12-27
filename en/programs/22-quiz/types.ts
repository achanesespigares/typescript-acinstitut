export type Question =
  | { kind: "choices"; text: string; choices: string[]; right: number }
  | { kind: "number"; text: string; right: number };

export type State =
  | { phase: "asking"; number: number; score: number }
  | { phase: "graded"; number: number; score: number; correct: boolean }
  | { phase: "finished"; score: number };

export type Action =
  | { kind: "answer"; answer: string }
  | { kind: "continue" }
  | { kind: "again" };
