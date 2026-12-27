function request(who: string, delay: number): Promise<number> {
  return new Promise((done, fail) => {
    setTimeout(() => (who === "Leo" ? fail(new Error("Leo isn't answering")) : done(9)), delay);
  });
}

async function grades(): Promise<void> {
  try {
    const all = await Promise.all([request("Ana", 300), request("Leo", 100), request("Eva", 200)]);
    console.log(all);
  } catch (e) {
    console.log(e instanceof Error ? e.message : "Something odd");
  }
}

grades();
