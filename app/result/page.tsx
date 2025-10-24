"use client";
import { useSearchParams, useRouter } from "next/navigation";

export default function ResultPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const score = Number(searchParams.get("score"));

  const getChocolateType = () => {
    if (score >= 23) return { type: "🍫 Dark Chocolate", desc: "Strong, bold, and mature. You have a deep sense of purpose and love intensity." };
    if (score >= 16) return { type: "🍫 Milk Chocolate", desc: "Warm, kind, and balanced. You’re comforting and loved by many." };
    if (score >= 10) return { type: "🍫 White Chocolate", desc: "Creative, sweet, and gentle. You bring light and positivity wherever you go." };
    return { type: "🍫 Ruby Chocolate", desc: "Unique and vibrant. You love to surprise people with your originality." };
  };

  const result = getChocolateType();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#fdf6f0] text-center p-6">
      <h1 className="text-4xl font-bold text-[#5a3e2b] mb-4">{result.type}</h1>
      <p className="text-lg text-gray-700 max-w-md mb-8">{result.desc}</p>
      <button
        onClick={() => router.push("/")}
        className="bg-[#8b4513] text-white py-3 px-8 rounded-xl text-lg hover:bg-[#6f3b0d] transition"
      >
        Take Again
      </button>
    </main>
  );
}
