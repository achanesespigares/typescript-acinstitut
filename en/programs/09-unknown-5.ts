function read(text: string): string {
  try {
    const data: unknown = JSON.parse(text);
    return "Read: " + typeof data;
  } catch (e) {
    if (e instanceof Error) {
      return "Makes no sense: " + e.name;
    }
    return "Something odd";
  }
}

console.log(read("[9, 7]"));
console.log(read("[9, 7"));
