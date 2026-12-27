function areStrings(data) {
    return Array.isArray(data) && data.every((d) => typeof d === "string");
}
function readQuestion(data, n) {
    const wrong = (what) => new Error("Question " + n + ": " + what);
    if (typeof data !== "object" || data === null)
        throw wrong("not a card");
    if (!("text" in data) || typeof data.text !== "string")
        throw wrong("the text is missing");
    if (!("right" in data) || typeof data.right !== "number")
        throw wrong("the right answer is missing");
    const { text, right } = data;
    if (!("choices" in data))
        return { kind: "number", text, right };
    if (!areStrings(data.choices))
        throw wrong("the choices have to be strings");
    if (data.choices[right] === undefined)
        throw wrong("the right answer is not in the list");
    return { kind: "choices", text, choices: data.choices, right };
}
export function readQuestions(data) {
    if (!Array.isArray(data) || data.length === 0)
        throw new Error("There are no questions");
    return data.map((d, i) => readQuestion(d, i + 1));
}
