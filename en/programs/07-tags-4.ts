type Loading = { kind: "loading" };
type Ready = { kind: "ready"; grades: number[] };
type Failed = { kind: "failed"; reason: string };

function show(state: Loading | Ready | Failed): string {
  switch (state.kind) {
    case "loading":
      return "Just a moment…";
    case "ready":
      return state.grades.length + " grades";
    case "failed":
      return "It didn't work: " + state.reason;
  }
}

console.log(show({ kind: "loading" }));
console.log(show({ kind: "ready", grades: [9, 7] }));
