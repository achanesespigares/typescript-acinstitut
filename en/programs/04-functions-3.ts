const grades = [9, 4, 7];
const raised = grades.map((n) => {
  return n + 1;
});
const passed = grades.filter((n) => n >= 5);
console.log(raised, passed);
