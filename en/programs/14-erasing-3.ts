type Student = { name: string; grade: number };

function greet(x: unknown): void {
  if (x instanceof Student) {
    console.log("Hello");
  }
}
