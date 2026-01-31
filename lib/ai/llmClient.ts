import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function callLLM(prompt: string): Promise<string> {
  
  if (!process.env.GROQ_API_KEY) {
    return `[MODE DÉMO]\n\nConfigurez votre clé Groq sur https://console.groq.com`;
  }
  
  try {
    const completion = await groq.chat.completions.create({
      // Utiliser le modèle PLUS PETIT pour éviter les limites
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "Expert RH. Rédige des lettres de motivation concises et professionnelles."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800,  // Limité pour éviter les dépassements
    });
    
    return completion.choices[0]?.message?.content || "";
    
  } catch (error: any) {
    console.error("Groq API Error:", error);
    
    // Message d'erreur plus clair
    if (error.message?.includes('413') || error.message?.includes('rate_limit')) {
      throw new Error("Votre CV ou offre est trop long. Essayez de le raccourcir à l'essentiel (max 1000 mots).");
    }
    
    throw new Error("Erreur Groq. Vérifiez votre clé API.");
  }
}
