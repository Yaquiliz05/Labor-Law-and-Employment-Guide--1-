import { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { Modules } from './components/Modules';
import { Resources } from './components/Resources';
import { Profile } from './components/Profile';
import { ModuleDetail } from './components/ModuleDetail';
import { BookOpen, FileText, User, Home as HomeIcon } from 'lucide-react';

type View = 'home' | 'modules' | 'resources' | 'profile' | 'module-detail';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const [progress, setProgress] = useState<Record<number, number>>({});

  useEffect(() => {
    // Load progress from localStorage
    const savedProgress = localStorage.getItem('courseProgress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  const updateProgress = (moduleId: number, percentage: number) => {
    const newProgress = { ...progress, [moduleId]: percentage };
    setProgress(newProgress);
    localStorage.setItem('courseProgress', JSON.stringify(newProgress));
  };

  const handleModuleClick = (moduleId: number) => {
    setSelectedModule(moduleId);
    setCurrentView('module-detail');
  };

  const handleBackToModules = () => {
    setCurrentView('modules');
    setSelectedModule(null);
  };

  const totalProgress = Object.keys(progress).length > 0
    ? Math.round(Object.values(progress).reduce((a, b) => a + b, 0) / 11)
    : 0;

  return (
    <div className="min-h-screen bg-[#0a0a0f] cyber-grid">
      {/* Header */}
      <header className="bg-black border-b-2 border-cyan-400 shadow-lg shadow-cyan-500/50">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-center mb-2 text-cyan-400 neon-text">Portal de Legislación e Inserción Laboral</h1>
          <p className="text-center text-cyan-300">Tu guía completa para el mundo laboral</p>
        </div>
      </header>

      {/* Navigation */}
      {currentView !== 'module-detail' && (
        <nav className="bg-black/90 backdrop-blur-sm border-b border-cyan-400/30 sticky top-0 z-10">
          <div className="container mx-auto px-4">
            <div className="flex justify-center space-x-2 py-4">
              <button
                onClick={() => setCurrentView('home')}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-all border-2 ${
                  currentView === 'home'
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400 neon-glow'
                    : 'bg-gray-900/50 text-cyan-300 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10'
                }`}
              >
                <HomeIcon className="w-5 h-5" />
                Inicio
              </button>
              <button
                onClick={() => setCurrentView('modules')}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-all border-2 ${
                  currentView === 'modules'
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400 neon-glow'
                    : 'bg-gray-900/50 text-cyan-300 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10'
                }`}
              >
                <BookOpen className="w-5 h-5" />
                Módulos
              </button>
              <button
                onClick={() => setCurrentView('resources')}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-all border-2 ${
                  currentView === 'resources'
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400 neon-glow'
                    : 'bg-gray-900/50 text-cyan-300 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10'
                }`}
              >
                <FileText className="w-5 h-5" />
                Recursos
              </button>
              <button
                onClick={() => setCurrentView('profile')}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-all border-2 ${
                  currentView === 'profile'
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400 neon-glow'
                    : 'bg-gray-900/50 text-cyan-300 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10'
                }`}
              >
                <User className="w-5 h-5" />
                Mi Perfil
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Progress Bar */}
      {currentView !== 'home' && currentView !== 'module-detail' && (
        <div className="bg-black/80 backdrop-blur-sm border-b border-cyan-400/30">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <span className="text-cyan-400">Progreso General:</span>
              <div className="flex-1 bg-gray-900 rounded-full h-3 overflow-hidden border border-cyan-500/30">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full transition-all duration-500 neon-glow"
                  style={{ width: `${totalProgress}%` }}
                />
              </div>
              <span className="text-cyan-400 min-w-[3rem]">{totalProgress}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === 'home' && (
          <Home onGetStarted={() => setCurrentView('modules')} totalProgress={totalProgress} />
        )}
        {currentView === 'modules' && (
          <Modules onModuleClick={handleModuleClick} progress={progress} />
        )}
        {currentView === 'resources' && <Resources />}
        {currentView === 'profile' && <Profile progress={progress} />}
        {currentView === 'module-detail' && selectedModule !== null && (
          <ModuleDetail
            moduleId={selectedModule}
            onBack={handleBackToModules}
            onProgressUpdate={updateProgress}
            currentProgress={progress[selectedModule] || 0}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t-2 border-cyan-400 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-cyan-300">
              Portal de Legislación e Inserción Laboral - 2025
            </p>
            <p className="text-cyan-500/70 mt-2">
              Preparándote para tu futuro profesional
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}