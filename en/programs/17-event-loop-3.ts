const nothing = Promise.resolve();

async function cook(): Promise<void> {
  console.log("Put the water on");
  await nothing;
  console.log("Add the pasta");
}

cook();
console.log("Set the table");
