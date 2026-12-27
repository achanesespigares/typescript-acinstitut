function units(saved: number | undefined): void {
  const withOr = saved || 10;
  const withMarks = saved ?? 10;
  console.log(withOr, withMarks);
}

units(undefined);
units(0);
