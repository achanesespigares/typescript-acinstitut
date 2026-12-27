type Join = { kind: "join"; who: string };
type Write = { kind: "write"; who: string; text: string };
type Photo = { kind: "photo"; who: string; text: string; width: number };
type Leave = { kind: "leave"; who: string };
type Message = Join | Write | Photo | Leave;

type Only<T, U> = T extends U ? T : never;
type WithText = Only<Message, { text: string }>;

function isShouting(m: WithText): boolean {
  return m.text === m.text.toUpperCase();
}

console.log(isShouting({ kind: "write", who: "Leo", text: "GOAL" }));
