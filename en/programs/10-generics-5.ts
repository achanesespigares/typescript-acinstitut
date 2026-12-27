type Result<T> = { ok: true; value: T } | { ok: false; reason: string };

function readGrade(text: string): Result<number> {
  const n = Number(text.replace(",", "."));
  if (Number.isNaN(n)) {
    return { ok: false, reason: "Not a number" };
  }
  return { ok: true, value: n };
}

const r = readGrade("7,5");
if (r.ok) {
  console.log(r.value + 1);
} else {
  console.log(r.reason);
}
