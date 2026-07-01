"use client";

import { useState } from "react";
import { buildPrompt } from "../../lib/promptEngine";
import { templates } from "../../lib/templates";

export default function Generator() {
  const [role, setRole] = useState("");
  const [context, setContext] = useState("");
  const [objective, setObjective] = useState("");
  const [constraints, setConstraints] = useState("");
  const [prompt, setPrompt] = useState("");

  const loadTemplate = (template: keyof typeof templates) => {
    setRole(templates[template].role);
    setContext(templates[template].context);
    setObjective(templates[template].objective);
    setConstraints(templates[template].constraints);
  };

  const generatePrompt = () => {
    const result = buildPrompt(
      role,
      context,
      objective,
      constraints
    );

    setPrompt(result);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
    alert("Prompt copié !");
  };

  const saveFavorite = () => {
    if (!prompt) {
      alert("Générez un prompt avant de le sauvegarder.");
      return;
    }

    const existing = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    existing.push({
      id: Date.now(),
      role,
      prompt,
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem(
      "favorites",
      JSON.stringify(existing)
    );

    alert("Prompt ajouté aux favoris !");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => loadTemplate("marketing")}
          className="px-3 py-2 bg-blue-600 rounded"
        >
          Marketing
        </button>

        <button
          onClick={() => loadTemplate("development")}
          className="px-3 py-2 bg-blue-600 rounded"
        >
          Développement
        </button>

        <button
          onClick={() => loadTemplate("design")}
          className="px-3 py-2 bg-blue-600 rounded"
        >
          Design
        </button>

        <button
          onClick={() => loadTemplate("sales")}
          className="px-3 py-2 bg-blue-600 rounded"
        >
          Vente
        </button>
      </div>

      <h1 className="text-3xl font-bold mb-8">
        Générateur de Prompts
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        <div className="space-y-4">

          <input
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
            placeholder="Rôle"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <textarea
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
            placeholder="Contexte"
            value={context}
            onChange={(e) => setContext(e.target.value)}
          />

          <textarea
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
            placeholder="Objectif"
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
          />

          <textarea
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded"
            placeholder="Contraintes"
            value={constraints}
            onChange={(e) => setConstraints(e.target.value)}
          />

          <button
            onClick={generatePrompt}
            className="w-full bg-white text-black py-3 rounded font-semibold"
          >
            Générer le prompt
          </button>

        </div>

        <div className="space-y-4">

          <textarea
            className="w-full h-[400px] p-3 bg-gray-900 border border-gray-700 rounded"
            value={prompt}
            readOnly
          />

          <button
            onClick={copyToClipboard}
            className="w-full bg-green-500 hover:bg-green-600 py-3 rounded font-semibold"
          >
            Copier
          </button>

          <button
            onClick={saveFavorite}
            className="w-full bg-yellow-500 hover:bg-yellow-600 py-3 rounded font-semibold"
          >
            ❤️ Ajouter aux favoris
          </button>

        </div>

      </div>
    </div>
  );
}