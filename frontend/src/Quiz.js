import React, { useState, useEffect } from "react";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  // answers holds the selected option index for each question (null if not answered)
  const [answers, setAnswers] = useState([]);
  const [showScore, setShowScore] = useState(false);
  const [loading, setLoading] = useState(true);


  // fetch questions from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/questions")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setAnswers(Array(data.length).fill(null));  // initialize answers
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching questions:", err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return <h3 className="text-center mt-12 text-lg font-semibold text-gray-600">Loading questions...</h3>;
  if (!questions.length)
    return <h3 className="text-center mt-12 text-lg font-semibold text-red-500">No questions found.</h3>;

  const q = questions[current];

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[current] = optionIndex;
      return copy;
    });
  };

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent((c) => c + 1);
  };

  const handlePrev = () => {
    if (current > 0) setCurrent((c) => c - 1);
  };

  const handleSubmit = () => {
    setShowScore(true);
  };

  const handleRestart = () => {
    setAnswers(Array(questions.length).fill(null));
    setCurrent(0);
    setShowScore(false);
  };

  // compute score when showing results
  const computedScore = questions.reduce((acc, ques, idx) => {
    if (answers[idx] === ques.answerIndex) return acc + 1;
    return acc;
  }, 0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-white to-blue-100 p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">🧠 Computer Quiz</h1>

        {showScore ? (
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Your Score:{" "}
              <span className="text-indigo-700">
                {computedScore} / {questions.length}
              </span>
            </h3>
            <button
              onClick={handleRestart}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <div className="text-gray-600 font-medium mb-4">
              Question {current + 1} of {questions.length}
            </div>

            <h2 className="text-xl font-semibold text-gray-800 mb-6">{q.question}</h2>

            <div className="space-y-3">
              {q.options.map((opt, idx) => {
                const selected = answers[current] === idx;
                return (
                  <label
                    key={idx}
                    className={`flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer transition 
                      ${
                        selected
                          ? "bg-indigo-100 border-indigo-500"
                          : "hover:bg-gray-100 border-gray-300"
                      }`}
                  >
                    <input
                      type="radio"
                      name={`q-${current}`}
                      checked={selected}
                      onChange={() => handleSelectOption(idx)}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-gray-800">{opt}</span>
                  </label>
                );
              })}
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={handlePrev}
                disabled={current === 0}
                className={`px-6 py-3 rounded-xl font-semibold transition ${
                  current === 0
                    ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                Previous
              </button>

              {current < questions.length - 1 ? (
                <button
                  onClick={handleNext}
                  disabled={answers[current] === null}
                  className={`px-6 py-3 rounded-xl font-semibold transition ${
                    answers[current] === null
                      ? "bg-indigo-300 cursor-not-allowed text-white"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={answers[current] === null}
                  className={`px-6 py-3 rounded-xl font-semibold transition ${
                    answers[current] === null
                      ? "bg-green-300 cursor-not-allowed text-white"
                      : "bg-green-600 hover:bg-green-700 text-white"
                  }`}
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

