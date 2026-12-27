function wait(ms: number): Promise<void> {
  return new Promise((done) => {
    setTimeout(() => done(), ms);
  });
}

async function save(): Promise<void> {
  await wait(300);
  console.log("Really saved");
}

async function button(): Promise<void> {
  save();
  console.log("Everything saved!");
}

button();
