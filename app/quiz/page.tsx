"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Question {
  category: "psychological" | "health" | "interest";
  question: string;
  options: { text: string; value: number }[];
}

const questions: Question[] = [
  // Psychological
  {
    category: "psychological",
    question: "How do you usually handle stress?",
    options: [
      { text: "I stay calm and think it through", value: 3 },
      { text: "I seek comfort or distraction", value: 2 },
      { text: "I get easily overwhelmed", value: 1 },
    ],
  },
  {
    category: "psychological",
    question: "How would you describe your personality?",
    options: [
      { text: "Bold and confident", value: 3 },
      { text: "Sweet and friendly", value: 2 },
      { text: "Calm and introverted", value: 1 },
    ],
  },
  {
    category: "psychological",
    question: "What brings you the most joy?",
    options: [
      { text: "Achieving goals", value: 3 },
      { text: "Making others happy", value: 2 },
      { text: "Peace and relaxation", value: 1 },
    ],
  },

  // Health
  {
    category: "health",
    question: "How often do you eat sweets?",
    options: [
      { text: "Rarely", value: 3 },
      { text: "Sometimes", value: 2 },
      { text: "Every day!", value: 1 },
    ],
  },
  {
    category: "health",
    question: "How do you usually start your day?",
    options: [
      { text: "With a workout or healthy meal", value: 3 },
      { text: "Coffee or tea", value: 2 },
      { text: "Chocolate or sweet snack", value: 1 },
    ],
  },
  {
    category: "health",
    question: "Which best describes your energy level?",
    options: [
      { text: "High and focused", value: 3 },
      { text: "Balanced", value: 2 },
      { text: "Low but calm", value: 1 },
    ],
  },

  // Interest
  {
    category: "interest",
    question: "What’s your favorite activity?",
    options: [
      { text: "Exploring new experiences", value: 3 },
      { text: "Socializing with friends", value: 2 },
      { text: "Relaxing at home", value: 1 },
    ],
  },
  {
    category: "interest",
    question: "Which chocolate treat would you grab first?",
    options: [
      { text: "Dark chocolate bar", value: 3 },
      { text: "Milk chocolate truffle", value: 2 },
      { text: "White chocolate cookie", value: 1 },
    ],
  },
  {
    category: "interest",
    question: "What describes your perfect weekend?",
    options: [
      { text: "Adventure and exploration", value: 3 },
      { text: "Hanging out with loved ones", value: 2 },
      { text: "Quiet and cozy moments", value: 1 },
    ],
  },
];

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const router = useRouter();

  const handleAnswer = (value: number) => {
    const next = current + 1;
    setScore(score + value);
    if (next < questions.length) {
      setCurrent(next);
    } else {
      router.push(`/result?score=${score + value}`);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#fff8f2] p-6 text-center">
      <h2 className="text-3xl font-bold text-[#5a3e2b] mb-6">
        {questions[current].question}
      </h2>
      <div className="flex flex-col gap-4">
        {questions[current].options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(opt.value)}
            className="bg-[#d2a679] text-white py-3 px-6 rounded-xl hover:bg-[#b88550] transition"
          >
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-8 text-gray-600">
        Question {current + 1} of {questions.length}
      </p>
    </main>
  );
}
