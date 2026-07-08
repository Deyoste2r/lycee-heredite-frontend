import { useState } from 'react'
import './index.css'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="min-h-screen bg-[#F9F9F9] flex flex-col">
      {/* Header */}
      <header className="bg-[#2C2C2C] text-[#FFF9E6] shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-2 md:mb-0">
              <div className="w-12 h-12 bg-[#FFF9E6] rounded-lg flex items-center justify-center text-2xl font-bold text-[#2C2C2C] border-2 border-white">
                LH
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-[#FFF9E6] leading-tight">LYCÉE HÉRÉDITÉ</h1>
                <p className="text-[10px] md:text-xs text-gray-400">Établissement privé d'enseignement général</p>
              </div>
            </div>
            <nav>
              <ul className="flex space-x-2 md:space-x-4 text-sm font-medium">
                <li>
                  <button 
                    onClick={() => setPage('home')} 
                    className={`px-3 py-1.5 rounded-lg transition ${
                      page === 'home' 
                        ? 'bg-[#FFF9E6] text-[#2C2C2C] font-bold' 
                        : 'hover:bg-[#FFF9E6]/20 hover:text-[#FFF9E6]'
                    }`}
                  >
                    Accueil
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setPage('gallery')} 
                    className={`px-3 py-1.5 rounded-lg transition ${
                      page === 'gallery' 
                        ? 'bg-[#FFF9E6] text-[#2C2C2C] font-bold' 
                        : 'hover:bg-[#FFF9E6]/20 hover:text-[#FFF9E6]'
                    }`}
                  >
                    Galerie
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setPage('about')} 
                    className={`px-3 py-1.5 rounded-lg transition ${
                      page === 'about' 
                        ? 'bg-[#FFF9E6] text-[#2C2C2C] font-bold' 
                        : 'hover:bg-[#FFF9E6]/20 hover:text-[#FFF9E6]'
                    }`}
                  >
                    À propos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setPage('login')} 
                    className="px-4 py-1.5 bg-[#FFF9E6] text-[#2C2C2C] rounded-lg hover:bg-[#f0e8d0] transition font-bold shadow-md"
                  >
                    Connexion
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        {/* PAGE ACCUEIL */}
        {page === 'home' && (
          <div className="space-y-6">
            {/* Hero */}
            <div className="bg-[#2C2C2C] text-[#FFF9E6] rounded-2xl p-8 md:p-12 text-center shadow-xl border-b-4 border-[#4A6B5D]">
              <div className="w-20 h-20 bg-[#FFF9E6] rounded-full flex items-center justify-center text-4xl font-bold text-[#2C2C2C] mx-auto border-4 border-[#FFF9E6] shadow-lg mb-4">
                LH
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-[#FFF9E6] mb-2">LYCÉE HÉRÉDITÉ</h2>
              <p className="text-sm md:text-base text-gray-400 mb-4">Établissement privé d'enseignement général</p>
              <div className="max-w-2xl mx-auto border-l-4 border-[#4A6B5D] pl-4 text-left">
                <p className="italic text-[#FFF9E6] text-base md:text-lg">
                  "Malheur à celui qui ne fera pas mieux que son père."
                </p>
                <p className="text-xs text-gray-400 mt-1">— Thomas Sankara</p>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="bg-[#4A6B5D] text-[#FFF9E6] px-4 py-1.5 rounded-full text-xs font-medium">BP 2074</span>
                <span className="bg-[#4A6B5D] text-[#FFF9E6] px-4 py-1.5 rounded-full text-xs font-medium">N'Djaména</span>
                <span className="bg-[#4A6B5D] text-[#FFF9E6] px-4 py-1.5 rounded-full text-xs font-medium">☎ 22 53 45 00</span>
              </div>
            </div>

            {/* Coordonnées */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <h3 className="text-lg font-bold text-[#2C2C2C] mb-4 flex items-center">
                <span className="bg-[#4A6B5D] w-1 h-6 mr-3"></span>
                Informations de contact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-700"><span className="text-[#4A6B5D]">📍</span> <strong>Adresse :</strong> N'Djaména, Tchad</p>
                  <p className="text-gray-700"><span className="text-[#4A6B5D]">📬</span> <strong>BP :</strong> 2074</p>
                </div>
                <div>
                  <p className="text-gray-700"><span className="text-[#4A6B5D]">📞</span> <strong>Téléphone :</strong> 22 53 45 00 / 66 56 12 22</p>
                  <p className="text-gray-700"><span className="text-[#4A6B5D]">📧</span> <strong>Email :</strong> lyceeheredite@yahoo.fr</p>
                </div>
              </div>
            </div>

            {/* Présentation + Cycles détaillés */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-3 flex items-center">
                  <span className="bg-[#4A6B5D] w-1 h-6 mr-3"></span>
                  Présentation
                </h3>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                  Le <strong>Lycée Hérédité</strong> est un établissement privé d'enseignement général situé à <strong>N'Djaména</strong>, la capitale du Tchad. Il dispose de plusieurs compartiments à travers la ville : <strong>Abéna I</strong> et <strong>Chagoua</strong>.
                </p>
                <div className="mt-3 p-3 bg-[#F9F9F9] rounded-lg text-xs">
                  <p className="text-gray-600">📍 <strong>Compartiments :</strong> Abéna I, Chagoua</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-3 flex items-center">
                  <span className="bg-[#4A6B5D] w-1 h-6 mr-3"></span>
                  Cycles proposés
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="border-l-4 border-[#4A6B5D] pl-3">
                    <h4 className="font-bold text-[#2C2C2C]">📘 Premier Cycle (Collège)</h4>
                    <p className="text-gray-500 text-xs">6ème, 5ème, 4ème, 3ème</p>
                    <p className="text-gray-600 text-xs mt-1">Préparation au <strong className="text-[#4A6B5D]">BEF</strong></p>
                  </div>
                  <div className="border-l-4 border-[#4A6B5D] pl-3">
                    <h4 className="font-bold text-[#2C2C2C]">📗 Second Cycle (Lycée)</h4>
                    <p className="text-gray-500 text-xs">Seconde (S, L), Première (S, L), Terminale (S, D, C, A4)</p>
                    <p className="text-gray-600 text-xs mt-1">Préparation au <strong className="text-[#4A6B5D]">Baccalauréat</strong></p>
                    <p className="text-gray-400 text-xs mt-1">Séries : S (Scientifique), L (Littéraire), D (Sciences expérimentales), C (Maths), A4 (Lettres)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Compartiments détaillés */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition border-t-4 border-[#4A6B5D]">
                <h4 className="text-lg font-bold text-[#2C2C2C] mb-2">📍 Compartiment Abéna I</h4>
                <p className="text-gray-600 text-sm">Secteur d'Abéna, N'Djaména</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition border-t-4 border-[#4A6B5D]">
                <h4 className="text-lg font-bold text-[#2C2C2C] mb-2">📍 Compartiment Chagoua</h4>
                <p className="text-gray-600 text-sm">Secteur de Chagoua, N'Djaména</p>
              </div>
            </div>
          </div>
        )}

        {/* PAGE GALERIE */}
        {page === 'gallery' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-[#2C2C2C] mb-2 flex items-center">
              <span className="bg-[#4A6B5D] w-1 h-8 mr-3"></span>
              Galerie
            </h2>
            <p className="text-gray-500 mb-8">Découvrez notre établissement en images</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                'Vue extérieure',
                'Salle de classe',
                'Bibliothèque',
                'Cour principale',
                'Activités sportives',
                'Événements'
              ].map((title, i) => (
                <div key={i} className="bg-[#F9F9F9] h-48 rounded-xl flex flex-col items-center justify-center shadow-md hover:shadow-xl transition hover:scale-105 border-2 border-transparent hover:border-[#4A6B5D]">
                  <span className="text-4xl mb-2 text-gray-400">📷</span>
                  <span className="text-[#2C2C2C] text-sm font-medium">{title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE À PROPOS */}
        {page === 'about' && (
          <div>
            <h2 className="text-3xl font-bold text-[#2C2C2C] mb-6 flex items-center">
              <span className="bg-[#4A6B5D] w-1 h-8 mr-3"></span>
              À propos
            </h2>

            {/* Carte du fondateur - Ronde */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-200 mb-6 text-center">
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 bg-[#2C2C2C] rounded-full flex items-center justify-center text-5xl text-[#FFF9E6] border-4 border-[#FFF9E6] shadow-lg mb-4">
                  👤
                </div>
                <h3 className="text-2xl font-bold text-[#2C2C2C]">Mr. Bendou Besso</h3>
                <p className="text-[#4A6B5D] font-medium text-sm">Fondateur</p>
                <p className="text-gray-500 text-sm mt-2 max-w-md">
                  Fondateur du Lycée Hérédité en 2000, visionnaire et éducateur passionné au service de la jeunesse tchadienne.
                </p>
              </div>
            </div>

            {/* Informations générales */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-200 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-[#2C2C2C] rounded-full flex items-center justify-center text-2xl font-bold text-[#FFF9E6] mr-4 border-2 border-[#FFF9E6]">
                  LH
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#2C2C2C]">Lycée Hérédité</h3>
                  <p className="text-gray-600 text-sm">Établissement privé d'enseignement général</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#F9F9F9] rounded-lg text-sm">
                <div>
                  <p><span className="text-[#4A6B5D]">📍</span> <strong>Adresse :</strong> N'Djaména, Tchad</p>
                  <p><span className="text-[#4A6B5D]">📬</span> <strong>BP :</strong> 2074</p>
                  <p><span className="text-[#4A6B5D]">📞</span> <strong>Tél :</strong> 22 53 45 00 / 66 56 12 22</p>
                </div>
                <div>
                  <p><span className="text-[#4A6B5D]">📧</span> <strong>Email :</strong> lyceeheredite@yahoo.fr</p>
                  <p><span className="text-[#4A6B5D]">📌</span> <strong>Compartiments :</strong> Abéna I, Chagoua</p>
                  <p><span className="text-[#4A6B5D]">📅</span> <strong>Création :</strong> 2000</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-[#2C2C2C] text-[#FFF9E6] rounded-lg">
                <p className="italic text-center text-sm">
                  "Le transfert de la couronne du Roi David au Roi Salomon"
                </p>
              </div>

              <div className="mt-4 p-4 bg-[#F9F9F9] rounded-lg text-center">
                <p className="italic text-[#2C2C2C]">
                  "Malheur à celui qui ne fera pas mieux que son père."
                </p>
                <p className="text-xs text-gray-500 mt-1">— Thomas Sankara</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 border-t-4 border-[#4A6B5D]">
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-3">🎯 Mission</h3>
                <p className="text-gray-600 text-sm">Former des citoyens responsables, compétents et ouverts sur le monde, en leur offrant un encadrement pédagogique de qualité.</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 border-t-4 border-[#4A6B5D]">
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-3">💎 Valeurs</h3>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>⭐ Excellence</li>
                  <li>⚖️ Discipline</li>
                  <li>🤝 Solidarité</li>
                  <li>🏅 Intégrité</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* PAGE CONNEXION */}
        {page === 'login' && (
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-[#2C2C2C] rounded-full flex items-center justify-center text-2xl font-bold text-[#FFF9E6] mx-auto border-2 border-[#FFF9E6]">
                  LH
                </div>
                <h2 className="text-2xl font-bold text-[#2C2C2C] mt-4">Connexion</h2>
                <p className="text-gray-500 text-sm">Accédez à votre espace personnel</p>
              </div>
              <form>
                <div className="mb-4">
                  <label className="block text-[#2C2C2C] text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6B5D] focus:border-transparent"
                    placeholder="votre@email.com"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-[#2C2C2C] text-sm font-medium mb-2">Mot de passe</label>
                  <input 
                    type="password" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6B5D] focus:border-transparent"
                    placeholder="••••••••"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#2C2C2C] text-[#FFF9E6] py-3 rounded-xl hover:bg-[#3a3a3a] transition shadow-md font-medium"
                >
                  Se connecter
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-[#FFF9E6] py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center text-xl font-bold text-[#2C2C2C] mx-auto mb-3 border-2 border-[#FFF9E6]">
            LH
          </div>
          <p className="font-bold text-lg text-[#FFF9E6]">LYCÉE HÉRÉDITÉ</p>
          <p className="text-gray-400 text-sm">Établissement privé d'enseignement général</p>
          <p className="text-gray-400 text-sm mt-3">📍 N'Djaména, Tchad • 📬 BP 2074</p>
          <p className="text-gray-400 text-sm">☎ 22 53 45 00 • ✉ lyceeheredite@yahoo.fr</p>
          <div className="border-t border-gray-700 mt-4 pt-4 text-gray-500 text-xs">
            <p>© 2026 Lycée Hérédité. Tous droits réservés.</p>
            <p className="text-gray-600 text-xs mt-1">"Malheur à celui qui ne fera pas mieux que son père."</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
