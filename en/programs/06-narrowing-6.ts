const box: { treat: string | null } = { treat: "fudge" };

function haveSnack(): void {
  box.treat = null;
}

if (box.treat !== null) {
  haveSnack();
  console.log(box.treat.toUpperCase());
}
