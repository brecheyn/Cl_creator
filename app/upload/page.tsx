'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const router = useRouter();
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvText, setCvText] = useState('');
  const [offerText, setOfferText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'file' | 'text'>('text');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      
      if (mode === 'file' && cvFile) {
        formData.append('cv', cvFile);
      } else if (mode === 'text' && cvText) {
        formData.append('cvText', cvText);
      } else {
        throw new Error('Veuillez fournir votre CV');
      }

      const uploadRes = await fetch('/api/upload-cv', { method: 'POST', body: formData });
      if (!uploadRes.ok) throw new Error((await uploadRes.json()).error);

      const { cv } = await uploadRes.json();

      const generateRes = await fetch('/api/generate-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cv, offerText, type: 'job' })
      });

      if (!generateRes.ok) throw new Error((await generateRes.json()).error);

      const { letter } = await generateRes.json();
      sessionStorage.setItem('generatedLetter', letter);
      router.push('/result');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">✍️</span>
              <div>
                <h1 className="text-2xl font-bold">CL-Creator</h1>
                <p className="text-sm text-white/80">Générateur IA de lettres</p>
              </div>
            </div>
            <button
              onClick={() => router.push('/')}
              className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
            >
              ← Retour
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Progress */}
          <div className="mb-8 flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">1</div>
              <span className="text-sm font-medium text-gray-700">Votre CV</span>
            </div>
            <div className="w-16 h-1 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">2</div>
              <span className="text-sm font-medium text-gray-700">L'offre</span>
            </div>
            <div className="w-16 h-1 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center font-bold">3</div>
              <span className="text-sm font-medium text-gray-400">Génération</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Mode Selection */}
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-4">
                  📋 Comment voulez-vous fournir votre CV ?
                </label>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setMode('text')}
                    className={`p-6 rounded-2xl border-3 transition-all ${
                      mode === 'text'
                        ? 'border-purple-600 bg-purple-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow'
                    }`}
                  >
                    <div className="text-4xl mb-3">📝</div>
                    <div className="font-bold text-lg mb-1">Copier-coller</div>
                    <div className="text-sm text-gray-600">Recommandé pour meilleurs résultats</div>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setMode('file')}
                    className={`p-6 rounded-2xl border-3 transition-all ${
                      mode === 'file'
                        ? 'border-purple-600 bg-purple-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow'
                    }`}
                  >
                    <div className="text-4xl mb-3">📄</div>
                    <div className="font-bold text-lg mb-1">Upload PDF</div>
                    <div className="text-sm text-gray-600">Extraction automatique</div>
                  </button>
                </div>
              </div>

              {/* CV Input */}
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3">
                  {mode === 'text' ? '📝 Collez votre CV ici' : '📄 Uploadez votre CV'}
                </label>
                
                {mode === 'text' ? (
                  <textarea
                    value={cvText}
                    onChange={(e) => setCvText(e.target.value)}
                    required
                    rows={12}
                    placeholder="Exemple:&#10;&#10;Jean Dupont&#10;jean@email.com&#10;+33 6 12 34 56 78&#10;&#10;COMPÉTENCES&#10;- JavaScript, React, Node.js&#10;- Python, Django&#10;&#10;EXPÉRIENCE&#10;Développeur Full Stack chez TechCorp (2020-2024)&#10;..."
                    className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-purple-500 focus:border-purple-500 resize-none text-base text-gray-800 font-mono shadow-inner transition-all"
                    style={{ lineHeight: '1.6' }}
                  />
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-purple-500 transition">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                      required
                      className="hidden"
                      id="cv-upload"
                    />
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      <div className="text-5xl mb-3">📎</div>
                      {cvFile ? (
                        <div className="text-green-600 font-medium">✓ {cvFile.name}</div>
                      ) : (
                        <>
                          <div className="text-gray-700 font-medium mb-1">Cliquez pour uploader</div>
                          <div className="text-sm text-gray-500">PDF uniquement</div>
                        </>
                      )}
                    </label>
                  </div>
                )}
              </div>

              {/* Offer Input */}
              <div>
                <label className="block text-lg font-bold text-gray-800 mb-3">
                  💼 Collez l'offre d'emploi
                </label>
                <textarea
                  value={offerText}
                  onChange={(e) => setOfferText(e.target.value)}
                  required
                  rows={10}
                  placeholder="Exemple:&#10;&#10;POSTE : Développeur Full Stack&#10;&#10;MISSIONS :&#10;- Développer des applications web modernes&#10;- Travailler en équipe Agile&#10;- Maintenir le code existant&#10;&#10;COMPÉTENCES REQUISES :&#10;- React, Node.js&#10;- Git, Docker&#10;..."
                  className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-purple-500 focus:border-purple-500 resize-none text-base text-gray-800 shadow-inner transition-all"
                  style={{ lineHeight: '1.6' }}
                />
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl flex items-start gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <div className="font-bold mb-1">Erreur</div>
                    <div className="text-sm">{error}</div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || (!cvFile && !cvText) || !offerText}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-6 px-8 rounded-2xl text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:hover:scale-100 transition-all duration-300 flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Génération en cours...
                  </>
                ) : (
                  <>
                    ✨ Générer ma lettre de motivation
                    <span className="text-2xl">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Tips */}
            <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <div className="font-bold text-blue-900 mb-2">Conseils pour de meilleurs résultats</div>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Copiez uniquement les informations essentielles de votre CV</li>
                    <li>• Incluez vos compétences clés et expériences principales</li>
                    <li>• Pour l'offre, copiez le titre, les missions et compétences requises</li>
                    <li>• Évitez les CV trop longs (max 1000 mots recommandé)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
