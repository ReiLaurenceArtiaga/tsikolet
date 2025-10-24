"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#fdf6f0] text-center p-6">
      <h1 className="text-5xl font-bold text-[#5a3e2b] mb-4">🍫 Chocolate Personality Quiz</h1>
      <p className="text-lg text-gray-700 max-w-xl mb-8">
        Discover what kind of chocolate matches your personality! Answer 9 fun
        questions about your health, mind, and interests, and find your perfect chocolate type.
      </p>
      <button
        onClick={() => router.push("/quiz")}
        className="bg-[#8b4513] text-white py-3 px-8 rounded-xl text-lg hover:bg-[#6f3b0d] transition"
      >
        Start Quiz
      </button>
    </main>
  );
}
