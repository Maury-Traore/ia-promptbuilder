import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-black/40 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
      
      <div className="text-white font-bold text-lg">
        IA PromptBuilder
      </div>

      <nav className="flex gap-6 text-sm text-gray-300">
        <Link href="/">Accueil</Link>
        <Link href="/generator">Générateur</Link>
        <Link href="/library">Bibliothèque</Link>
        <Link href="/favorites">Favoris</Link>
      </nav>

    </header>
  );
}