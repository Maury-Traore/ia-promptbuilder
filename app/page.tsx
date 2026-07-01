import { buildPrompt } from "../../lib/promptEngine";
import Header from "./components/Header";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      
      <Header />

      <div className="flex items-center justify-center px-6 min-h-[80vh]">
        <div className="text-center max-w-2xl">

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            IA PromptBuilder
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-10">
            Crée, structure et optimise tes prompts pour ChatGPT, Claude et Midjourney en quelques secondes.
          </p>

          <button className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition">
            Commencer
          </button>

        </div>
      </div>

    </main>
  );
}