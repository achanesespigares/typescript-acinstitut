export const START = { phase: "asking", number: 0, score: 0 };
export function isRight(question, answer) {
    switch (question.kind) {
        case "choices":
            return question.choices[question.right] === answer;
        case "number":
            return answer.trim() !== "" && Number(answer.replace(",", ".")) === question.right;
    }
}
export function next(questions, state, action) {
    switch (action.kind) {
        case "answer": {
            if (state.phase !== "asking")
                return state;
            const question = questions[state.number];
            if (question === undefined)
                return state;
            const correct = isRight(question, action.answer);
            const score = state.score + (correct ? 1 : 0);
            return { phase: "graded", number: state.number, score, correct };
        }
        case "continue": {
            if (state.phase !== "graded")
                return state;
            const number = state.number + 1;
            const more = number < questions.length;
            return more
                ? { phase: "asking", number, score: state.score }
                : { phase: "finished", score: state.score };
        }
        case "again":
            return START;
    }
}
