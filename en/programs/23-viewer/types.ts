export type Step = { line: number; values: Record<string, string> };
export type Recording = { code: string[]; steps: Step[] };
