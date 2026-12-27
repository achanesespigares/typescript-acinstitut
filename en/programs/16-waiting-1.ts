const GRADES = { Ana: 9, Leo: 7, Eva: 8 };

function request(who: keyof typeof GRADES, delay: number): Promise<number> {
  return new Promise((done) => {
    setTimeout(() => done(GRADES[who]), delay);
  });
}

const grade = request("Ana", 300);
console.log(grade + 1);
