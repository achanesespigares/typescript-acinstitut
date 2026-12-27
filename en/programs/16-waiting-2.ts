const GRADES = { Ana: 9, Leo: 7, Eva: 8 };

function request(who: keyof typeof GRADES, delay: number): Promise<number> {
  return new Promise((done) => {
    setTimeout(() => done(GRADES[who]), delay);
  });
}

async function average(): Promise<void> {
  const ana = await request("Ana", 300);
  const leo = await request("Leo", 500);
  const eva = await request("Eva", 200);
  console.log("Average:", (ana + leo + eva) / 3);
}

average();
