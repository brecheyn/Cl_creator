import { CvJson } from "../types/cv.types";

/**
 * Version OPTIMISÉE pour Groq (limite de tokens)
 */
export function buildCoverLetterPrompt(cv: CvJson, offerText: string): string {
  
  // Limiter la taille de l'offre à 1500 caractères max
  const shortOffer = offerText.slice(0, 1500);
  
  // Créer un résumé compact du CV
  const cvSummary = `
Nom: ${cv.identity.name || 'N/A'}
Email: ${cv.identity.email || 'N/A'}
Titre: ${cv.identity.title || 'N/A'}

Compétences clés: ${cv.skills.slice(0, 8).join(', ') || 'N/A'}

Expériences principales:
${cv.experience.slice(0, 2).map(exp => 
  `- ${exp.role} chez ${exp.company}`
).join('\n')}

Formation:
${cv.education.slice(0, 2).map(edu => 
  `- ${edu.degree} à ${edu.institution}`
).join('\n')}
`.trim();

  return `
Tu es un assistant RH expert en lettres de motivation.

CV CANDIDAT (résumé):
${cvSummary}

OFFRE (extrait):
${shortOffer}

MISSION:
Rédige une lettre de motivation professionnelle (250-300 mots) avec:

1. Présentation du candidat (1 phrase)
2. Adéquation poste/profil (2-3 phrases)
3. Compétences clés pertinentes (2-3 phrases)
4. Motivation (1-2 phrases)
5. Formule de politesse

RÈGLES:
- Utilise UNIQUEMENT les infos du CV
- Ton professionnel
- Concis et direct
- Français ou anglais selon l'offre

FORMAT:
[Date]

Madame, Monsieur,

[Corps lettre en 3 paragraphes max]

Cordialement,
${cv.identity.name || '[Nom]'}

Génère MAINTENANT:
`;
}
