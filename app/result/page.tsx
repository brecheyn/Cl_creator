'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ResultPage() {
  const router = useRouter();
  const [letter, setLetter] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem('generatedLetter');
    if (!saved) router.push('/upload');
    else setLetter(saved);
  }, [router]);

  const handleCopy = () => {
    navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([letter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lettre-motivation.txt';
    a.click();
  };

  const handleNew = () => {
    sessionStorage.removeItem('generatedLetter');
    router.push('/upload');
  };

  if (!letter) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin h-16 w-16 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">✅</span>
              <div>
                <h1 className="text-2xl font-bold">Lettre générée avec succès !</h1>
                <p className="text-sm text-white/80">Votre lettre est prête</p>
              </div>
            </div>
            <button
              onClick={handleNew}
              className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
            >
              ← Nouvelle lettre
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          
          {/* Letter Display */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
            <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
              <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed text-base">
                {letter}
              </pre>
            </div>
          </div>

          {/* Actions */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={handleCopy}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              {copied ? (
                <>
                  <span className="text-2xl">✓</span>
                  Copié !
                </>
              ) : (
                <>
                  <span className="text-2xl">📋</span>
                  Copier le texte
                </>
              )}
            </button>
            
            <button
              onClick={handleDownload}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <span className="text-2xl">💾</span>
              Télécharger (.txt)
            </button>
          </div>

          {/* Tips */}
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">Prochaines étapes</div>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• Relisez et personnalisez selon votre style</li>
                  <li>• Vérifiez les coordonnées et la date</li>
                  <li>• Adaptez le ton si nécessaire</li>
                  <li>• Copiez dans Word/Google Docs pour la mise en page finale</li>
                  <li>• Exportez en PDF avant d'envoyer</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
