'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-full p-6 shadow-2xl">
              <span className="text-7xl">✍️</span>
            </div>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            CL-Creator
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 font-light mb-2">
            Générateur de Lettres de Motivation
          </p>
          <p className="text-lg text-white/80">
            Propulsé par l'IA Groq - Gratuit et Ultra Rapide ⚡
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center transform hover:scale-105 transition">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-white mb-2">Ultra Rapide</h3>
            <p className="text-white/80">Génération en 2-3 secondes</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center transform hover:scale-105 transition">
            <div className="text-5xl mb-4">🆓</div>
            <h3 className="text-xl font-bold text-white mb-2">100% Gratuit</h3>
            <p className="text-white/80">Utilise l'IA Groq gratuitement</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center transform hover:scale-105 transition">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-white mb-2">Personnalisé</h3>
            <p className="text-white/80">Basé sur votre CV réel</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => router.push('/upload')}
            className="group bg-white text-purple-600 px-12 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-purple-500/50 transform hover:scale-110 transition-all duration-300"
          >
            <span className="flex items-center gap-3">
              Créer ma lettre maintenant
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </span>
          </button>
          
          <p className="text-white/70 mt-6 text-sm">
            Aucune inscription requise • Aucune carte bancaire
          </p>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
          <div>
            <div className="text-4xl font-bold text-white mb-2">2-3s</div>
            <div className="text-white/70 text-sm">Temps de génération</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">100%</div>
            <div className="text-white/70 text-sm">Gratuit</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-2">∞</div>
            <div className="text-white/70 text-sm">Lettres illimitées</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}
