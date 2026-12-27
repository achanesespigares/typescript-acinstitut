type Student = { name: string; email: string; grade: number };
type Alerts<T> = {
  [K in keyof T as `change${Capitalize<string & K>}`]: (value: T[K]) => void;
};

const alerts: Alerts<Student> = {
  changeName: (value) => console.log("Is now called", value),
  changeEmail: (value) => console.log("Write to", value),
  changeGrade: (value) => console.log("Goes up to", value.toFixed(1)),
};
alerts.changeGrade(9);
