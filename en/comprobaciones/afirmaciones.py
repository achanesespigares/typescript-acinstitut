"""afirmaciones.py · lo que dicen el texto y las respuestas en inglés fuera de los bloques de código: qué compila, qué no,
qué mensaje sale y qué escribe Node. (Los bloques los compara bloques.py y los programas, datos.py.)

    python3 en/comprobaciones/afirmaciones.py
"""
import re, subprocess, sys, tempfile
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]
PROG = RAIZ / "en" / "programs"
IGUAL = "type Eq<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false; type Flat<T> = { [K in keyof T]: T[K] }; function ok<_T extends true>(): void {}\n"
S = "type Student = { name: string; grade: number };\n"
S3 = "type Student = { name: string; email: string; grade: number };\n"
TALLA = 'type Size = "S" | "M" | "L"; function price(size: Size): number { return size === "L" ? 12 : 10; }\n'


def programa(n):                                                                    # sin las llamadas del final
    return re.sub(r"(?m)^console\.log.*\n", "", (PROG / n).read_text(encoding="utf-8"))


# capítulo, programa, trozo que tiene que salir del compilador (None: compila sin una queja)
TSC = [
    ("1 ex1", 'const bread = { name: "Baguette", price: 1.5 }; bread.prices;', "Property 'prices' does not exist"), ("1 ex1", "10 / 0;", None),
    ("2 ex3", "let x = 5; x = 5.5;", None), ("2 ex3", 'let x = 5; x = "5";', "Type 'string' is not assignable to type 'number'"), ("2 ex3", "const y = 1; y = 2;", "Cannot assign to 'y' because it is a constant"),
    ("2 ex1", IGUAL + 'let a = 3.5, b = "3.5", c = 3 > 5; const d = 10; ok<Eq<typeof a, number>>(); ok<Eq<typeof b, string>>(); ok<Eq<typeof c, boolean>>(); ok<Eq<typeof d, 10>>();', None),
    ("2 ex5", IGUAL + 'let a = "Vic"; const b = "Vic"; ok<Eq<typeof a, string>>(); ok<Eq<typeof b, "Vic">>();', None),
    ("3 · 2", S + 'const e: Student = { name: "Eva", grade: 7, group: "2B" };', "'group' does not exist in type 'Student'"),
    ("3 · 2", S + 'const p: Student = { name: "Pol", grrade: 7 };', "Did you mean to write 'grade'?"),
    ("3 · 3", 'const grades = [9]; grades.push("8");', "not assignable to parameter of type 'number'"),
    ("4 · 1", programa("04-functions-1.ts") + 'withVat("100");', "not assignable to parameter of type 'number'"), ("4 · 1", programa("04-functions-1.ts") + "withVat();", "Expected 1-2 arguments, but got 0"), ("4 · 1", programa("04-functions-1.ts") + "withVat(1, 2, 3);", "Expected 1-2 arguments, but got 3"),
    ("5 · 4", "function f(x: string | string[]) { x.length; x.includes('a'); }", None), ("5 · 4", "function f(x: string | string[]) { x.toUpperCase(); }", "toUpperCase"), ("5 · 4", "function f(x: string | string[]) { x.push('a'); }", "push"),
    ("5 · 5", TALLA + 'const order: { size: Size } = { size: "M" }; price(order.size); order.size = "S";', None), ("5 · 5", TALLA + 'const order = { size: "M" } as const; price(order.size);', None),
    ("5 ex5", TALLA + 'const order = { size: "M" } as const; order.size = "S";', "Cannot assign to 'size' because it is a read-only property."),
    ("6 ex2", 'function shout(text: string | undefined): string { return text.toUpperCase() + "!"; }', "'text' is possibly 'undefined'"),
    ("6 ex3", IGUAL + 'function g(name: string | null): string { if (name) { return "Hello, " + name; } ok<Eq<typeof name, string | null>>(); return "Hello"; }', None),
    ("6 ex8", IGUAL + "function g(x: string[] | null | number): void { if (typeof x === 'object') { const y = x; ok<Eq<typeof y, string[] | null>>(); } }", None),
    ("7 · 4", 'type State = { loading: boolean; grades?: number[]; reason?: string }; const s: State = { loading: true, grades: [9], reason: "no connection" };', None),
    ("7 · 4", programa("07-tags-4.ts") + 'const s: Loading | Ready | Failed = { kind: "loading", grades: [9], reason: "no connection" };', "does not exist in type"),
    ("7 ex3", IGUAL + 'type Dog = { kind: string; breed: string }; type Cat = { kind: string; color: string }; function w(x: Dog | Cat) { if (x.kind === "dog") { ok<Eq<typeof x, Dog | Cat>>(); } }', None),
    ("8 ex4", IGUAL + 'type Group = { delegate?: { name: string; email?: string } }; const f = (g: Group) => g.delegate?.email ?? "no email"; ok<Eq<ReturnType<typeof f>, string>>();', None),
    ("9 ex3", IGUAL + "ok<Eq<number | never, number>>(); ok<Eq<number | unknown, unknown>>(); ok<Eq<string | never, string>>(); ok<Eq<string | unknown, unknown>>();", None),
    ("9 ex4", "function impossible(x: never): never { throw x; }\n" + (PROG / "07-tags-3.ts").read_text(encoding="utf-8").replace("      return \"Sent to \" + payment.phone;\n", "      return \"Sent to \" + payment.phone;\n    default:\n      return impossible(payment);\n"), "Argument of type 'Voucher' is not assignable to parameter of type 'never'."),
    ("10 ex2", IGUAL + 'function times<T>(x: T, n: number): T[] { return Array(n).fill(x); } const a = times("ha", 3), b = times(0, 5), c = times([1], 2); ok<Eq<typeof a, string[]>>(); ok<Eq<typeof b, number[]>>(); ok<Eq<typeof c, number[][]>>();', None),
    ("10 ex3", 'function same<T>(a: T, b: T): boolean { return a === b; } same(1, "1");', "not assignable to parameter of type 'number'"),
    ("11 · 1", S3 + programa("11-derived-1.ts").split("\n", 1)[1] + "update(ana, { grades: 9 });", "'grades' does not exist in type"),
    ("11 · 2", programa("11-derived-2.ts") + 'const x: Public = { name: "Ana", grade: 9, email: "x" };', "'email' does not exist in type"),
    ("11 ex", IGUAL + 'type Book = { title: string; author: string; pages: number; read: boolean }; ok<Eq<Flat<Omit<Book, "read">>, { title: string; author: string; pages: number }>>(); ok<Eq<Pick<Book, "title" | "author">, { title: string; author: string }>>(); ok<Eq<Book["pages"], number>>(); ok<Eq<keyof Book, "title" | "author" | "pages" | "read">>(); ok<Eq<Book["title" | "read"], string | boolean>>();', None),
    ("11 ex3", 'type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday"; const t: Record<Day, string[]> = { Monday: [], Tuesday: [], Wednesday: [], Friday: [] };', "Property 'Thursday' is missing"),
    ("11 ex4", IGUAL + 'const A = ["hearts", "diamonds", "clubs", "spades"] as const, B = ["hearts", "clubs"]; ok<Eq<(typeof A)[number], "hearts" | "diamonds" | "clubs" | "spades">>(); ok<Eq<(typeof B)[number], string>>();', None),
    ("11 ex5", 'function withField<T, K extends keyof T>(card: T, field: K, value: T[K]): T { return { ...card, [field]: value }; } const ana = { name: "Ana", grade: 9 }; withField(ana, "grade", "ten");', "not assignable to parameter of type 'number'"),
    ("12", IGUAL + 'type Something<T> = T extends null | undefined ? never : T; type Only<T, U> = T extends U ? T : never; type Minus<T, U> = T extends U ? never : T; type List<T> = T extends unknown ? T[] : never; type Whole<T> = [T] extends [unknown] ? T[] : never; type Returns<F> = F extends (...args: never[]) => infer R ? R : never; type Result<T> = { ok: true; value: T } | { ok: false; reason: string }; type Value<R> = R extends { ok: true; value: infer X } ? X : never;'
           'ok<Eq<Something<string | null>, string>>(); ok<Eq<Something<null>, never>>(); ok<Eq<Something<boolean>, boolean>>(); ok<Eq<Minus<"S" | "M" | "L", "M">, "S" | "L">>(); ok<Eq<Value<Result<number>>, number>>(); ok<Eq<List<boolean>, false[] | true[]>>(); ok<Eq<Whole<string | number>, (string | number)[]>>(); ok<Eq<Returns<(a: number) => boolean>, boolean>>(); ok<Eq<Only<"a" | 1, string>, Extract<"a" | 1, string>>>();', None),
    ("13", IGUAL + S3 + 'type Point = { x: number; y: number }; type YesNo<T> = { [K in keyof T]: boolean }; type Complete<T> = { [K in keyof T]-?: T[K] }; type Choose<T, K extends keyof T> = { [C in K]: T[C] }; type Numbers<T> = { [K in keyof T as T[K] extends number ? K : never]: T[K] };'
           'ok<Eq<{ [K in keyof Point]: string }, { x: string; y: string }>>(); ok<Eq<{ [K in keyof Point]?: Point[K] }, { x?: number; y?: number }>>(); ok<Eq<YesNo<Point>, { x: boolean; y: boolean }>>(); ok<Eq<Complete<{ name: string; guardian?: string }>, { name: string; guardian: string }>>(); ok<Eq<Choose<Student, "grade">, Pick<Student, "grade">>>(); ok<Eq<Numbers<Student>, { grade: number }>>();', None),
    ("13 · 2", programa("13-mapped-2.ts").replace("Number(f.grade)", "f.grade"), "Type 'string' is not assignable to type 'number'"),
    ("14 ex2", 'const x: unknown = 1; typeof x === "Student";', "have no overlap"),
    ("16 ex4", 'async function isSchoolDay(day: string): Promise<boolean> { return day !== "Sunday"; } async function notify(): Promise<void> { const open = isSchoolDay("Sunday"); console.log(open ? "There is class" : "No class"); }', "This condition will always return true since this 'Promise<boolean>' is always defined."),
    ("20 · 6", programa("20-testing/readGrade.ts") + '// @ts-expect-error · a grade may be missing\nconst double: number = readGrade("7") * 2;', None), ("20 · 6", "// @ts-expect-error\nconst double: number = 7 * 2;", "Unused '@ts-expect-error' directive"),
]
# capítulo, archivos, el que se ejecuta, lo que tiene que salir
NODE = [
    ("2", {"a.ts": 'console.log(Number("12"), Number("1.5"), Number("1,5"), Number("12 €"), Number(""), 7 / 2, 0.1 + 0.2, 9007199254740992 + 1, Math.trunc(7 / 2), 7 % 2, 2 + "12");'}, "12 1.5 NaN NaN 0 3.5 0.30000000000000004 9007199254740992 3 1 212"),
    ("6 · 6", {"a.ts": (PROG / "06-narrowing-1.ts").read_text().replace('price.replace', '(price as string).replace').replace('"1,20"', "3.5")}, "price.replace is not a function"),
    ("8 ex3", {"a.ts": 'const n = (x: unknown): any => x; console.log(n(null) ?? 5, n(0) ?? 5, n("") || "nothing", n(false) ?? true);'}, "5 0 nothing false"),
    ("14 · 4", {"a.ts": "enum Size { S, M, L }\nconsole.log(Size.M);"}, "SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode"),
    ("14 ex3", {"a.ts": 'const n = "5" as unknown as number; console.log(n + n);'}, "55"), ("15 · 5", {"a.ts": 'console.log(Number(""), Number("two"));'}, "0 NaN"),
    ("18 · 2", {"a.ts": 'import { average } from "./grades"; average;', "grades.ts": "export const average = 7;"}, "Cannot find module"),
    ("18 · 3", {"a.ts": 'import { average, Student } from "./grades.ts"; average;', "grades.ts": "export type Student = { grade: number }; export const average = 7;"}, "SyntaxError: The requested module './grades.ts' does not provide an export named 'Student'"),
    ("18 ex1", {"a.ts": 'import "./b.ts"; import "./c.ts"; console.log("a");', "b.ts": 'import "./d.ts"; console.log("b");', "c.ts": 'console.log("c");', "d.ts": 'console.log("d");'}, "d\nb\nc\na"),
    ("18 · 5", {"a.ts": 'import { price } from "./prices.ts"; console.log("Coffee:", price(2));', "prices.ts": (PROG / "18-modules-2/prices.ts").read_text().replace("menu", "currency"), "currency.ts": 'export const currency = "euros";'}, "Coffee: 2 euros"),
    ("22 ex5", {"a.ts": "console.log([0.33, 0.3].map((n) => Math.abs(n - 0.333) <= 0.005));"}, "[ true, false ]"),
]
mal = n = 0
with tempfile.TemporaryDirectory(dir=RAIZ) as d:
    d = Path(d); (d / "package.json").write_text('{ "type": "module" }')
    casos = TSC
    for i, (_, t, _) in enumerate(casos):
        (d / f"t{i}.ts").write_text(t + "\nexport {};\n", encoding="utf-8")
    r = subprocess.run([RAIZ / "node_modules/.bin/tsc", "--ignoreConfig", "--noEmit", "--strict", "--pretty", "false", "--target", "es2024", "--module", "nodenext", "--lib", "es2024,dom",
                        "--types", "node", *[f"t{i}.ts" for i in range(len(casos))]], cwd=d, capture_output=True, text=True).stdout
    for i, (cap, t, sale) in enumerate(casos):
        n += 1; dice = "\n".join(re.findall(rf"(?m)^t{i}\.ts\(.*(?:\n .*)*", r))
        if (dice if sale is None else sale not in dice):
            print("✗", cap, "·", sale, "\n   ", dice or "compila"); mal += 1
    for i, (cap, archivos, sale) in enumerate(NODE):
        n += 1; e = d / f"n{i}"; e.mkdir()
        for f, t in archivos.items():
            (e / f).write_text(t, encoding="utf-8")
        s = subprocess.run(["node", "--disable-warning=ExperimentalWarning", "a.ts"], cwd=e, capture_output=True, text=True)
        if sale not in s.stdout + s.stderr:
            print("✗", cap, "·", sale, "\n   ", (s.stdout + s.stderr)[:400]); mal += 1
print(n, "afirmaciones comprobadas;", mal, "fallos")
sys.exit(bool(mal))
