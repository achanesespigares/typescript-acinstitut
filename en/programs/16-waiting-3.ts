const GRADES = { Ana: 9, Leo: 7, Eva: 8 };

function request(who: keyof typeof GRADES, delay: number): Promise<number> {
  return new Promise((done) => {
    setTimeout(() => done(GRADES[who]), delay);
  });
}

async function average(): Promise<void> {
  const [ana, leo, eva] = await Promise.all([
    request("Ana", 300),
    request("Leo", 500),
    request("Eva", 200),
  ]);
  console.log("Average:", (ana + leo + eva) / 3);
}

average();
