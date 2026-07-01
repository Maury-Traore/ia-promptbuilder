export function buildPrompt(
  role: string,
  context: string,
  objective: string,
  constraints: string
) {
  return `
Agis comme un expert senior en ${role}.

Contexte :
${context}

Mission :
${objective}

Contraintes :
${constraints}

Format de réponse attendu :
- Réponse structurée
- Étapes détaillées
- Exemples concrets
- Recommandations pratiques
`.trim();
}