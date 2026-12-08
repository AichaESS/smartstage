import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import { getStages, getStageById } from './services/stageService';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [ville, setVille] = useState('');
  const [stageSelectionne, setStageSelectionne] = useState(null);

  useEffect(() => {
    async function chargerStages() {
      try {
        setStages(await getStages());
      } catch {
        setErreur('Impossible de charger les offres.');
      } finally {
        setLoading(false);
      }
    }
    chargerStages();
  }, []);

  async function voirDetails(id) {
    const stage = await getStageById(id);
    setStageSelectionne(stage);
  }

  // Fonction pour réinitialiser les filtres
  function reinitialiserFiltres() {
    setRecherche('');
    setVille('');
  }

  const stagesFiltres = stages.filter((stage) => {
    const texte = recherche.toLowerCase();
    const correspondRecherche = stage.titre.toLowerCase().includes(texte);
    const correspondVille = ville === '' || stage.ville === ville;
    return correspondRecherche && correspondVille;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-5 text-2xl font-bold text-slate-900">
          Offres de stage
        </h2>

        {/* Barre de recherche, filtres et bouton Réinitialiser */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input 
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher par titre"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
          <select 
            value={ville} 
            onChange={(e) => setVille(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Toutes les villes</option>
            <option value="Casablanca">Casablanca</option>
            <option value="Rabat">Rabat</option>
            <option value="Béni Mellal">Béni Mellal</option>
          </select>
          
          <button 
            onClick={reinitialiserFiltres}
            className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300 transition-colors"
          >
            Réinitialiser
          </button>
        </div>

        {loading && <p className="text-slate-600">Chargement des offres...</p>}
        {erreur && <p className="text-red-700 font-medium">{erreur}</p>}

        {!loading && !erreur && (
          <>
            <p className="mb-4 text-sm text-slate-600">
              {stagesFiltres.length} offre(s) trouvée(s)
            </p>

            {stagesFiltres.length === 0 && (
              <p className="text-slate-500 italic">Aucune offre trouvée.</p>
            )}

            <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stagesFiltres.map((stage) => (
                <StageCard 
                  key={stage.id} 
                  stage={stage}
                  onVoirDetails={voirDetails} 
                />
              ))}
            </section>
          </>
        )}

        {stageSelectionne && (
          <aside className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
            <h3 className="text-xl font-bold text-blue-900">{stageSelectionne.titre}</h3>
            <p className="mt-2 text-slate-700">{stageSelectionne.description}</p>
            <p className="mt-1 text-sm font-medium text-slate-600">Entreprise : {stageSelectionne.entreprise} ({stageSelectionne.ville})</p>
            <p className="text-sm text-slate-600">Durée : {stageSelectionne.duree}</p>
            <button 
              onClick={() => setStageSelectionne(null)}
              className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-900 transition-colors"
            >
              Fermer
            </button>
          </aside>
        )}
      </main>
    </div>
  );
}