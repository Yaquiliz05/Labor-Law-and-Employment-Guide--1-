import { Award, BookOpen, TrendingUp, CheckCircle, Clock } from 'lucide-react';

interface ProfileProps {
  progress: Record<number, number>;
}

export function Profile({ progress }: ProfileProps) {
  const modules = [
    'Leyes Laborales',
    'Contrato Laboral',
    'Prestaciones y Obligaciones',
    'Mercado Laboral',
    'FODA y Marketing Personal',
    'Currículum Vitae',
    'Búsqueda de Empleo',
    'Riesgos Laborales',
    'Enfermedades Laborales',
    'Ergonomía y Salud Ocupacional',
    'Primeros Auxilios',
  ];

  const completedModules = Object.values(progress).filter((p) => p === 100).length;
  const inProgressModules = Object.values(progress).filter((p) => p > 0 && p < 100).length;
  const totalProgress =
    Object.keys(progress).length > 0
      ? Math.round(Object.values(progress).reduce((a, b) => a + b, 0) / 11)
      : 0;

  const canDownloadCertificate = totalProgress === 100;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-black via-gray-900 to-black border-2 border-cyan-400 text-cyan-400 rounded-2xl p-8 mb-8 neon-glow">
        <div className="text-center">
          <div className="w-24 h-24 bg-cyan-500/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-cyan-400">
            <Award className="w-12 h-12" />
          </div>
          <h2 className="mb-2 neon-text">Mi Perfil de Aprendizaje</h2>
          <p className="text-cyan-300">
            Portal de Legislación e Inserción Laboral
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-black/80 backdrop-blur-sm rounded-xl border-2 border-green-500/50 p-6 hover:border-green-400 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500/20 border border-green-400 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-cyan-300/70">Módulos Completados</p>
              <p className="text-green-400">
                {completedModules} de 11
              </p>
            </div>
          </div>
        </div>

        <div className="bg-black/80 backdrop-blur-sm rounded-xl border-2 border-blue-500/50 p-6 hover:border-blue-400 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/20 border border-blue-400 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-cyan-300/70">En Progreso</p>
              <p className="text-blue-400">{inProgressModules} módulos</p>
            </div>
          </div>
        </div>

        <div className="bg-black/80 backdrop-blur-sm rounded-xl border-2 border-purple-500/50 p-6 hover:border-purple-400 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/20 border border-purple-400 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-cyan-300/70">Progreso Total</p>
              <p className="text-purple-400">{totalProgress}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-black/80 backdrop-blur-sm rounded-xl border-2 border-cyan-500/50 p-8 mb-8">
        <h3 className="mb-6 flex items-center gap-2 text-cyan-400">
          <BookOpen className="w-6 h-6 text-cyan-400" />
          Progreso General del Curso
        </h3>
        <div className="mb-4">
          <div className="flex justify-between text-cyan-300/70 mb-2">
            <span>Avance Total</span>
            <span>{totalProgress}%</span>
          </div>
          <div className="w-full bg-gray-900 border border-cyan-500/30 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full transition-all duration-500 shadow-lg shadow-cyan-500/50"
              style={{ width: `${totalProgress}%` }}
            />
          </div>
        </div>
        {totalProgress === 100 && (
          <div className="bg-green-500/10 border-2 border-green-400 rounded-lg p-4 mt-4">
            <p className="text-green-400 text-center">
              🎉 ¡Felicitaciones! Has completado todos los módulos del curso.
            </p>
          </div>
        )}
      </div>

      {/* Module-by-Module Progress */}
      <div className="bg-black/80 backdrop-blur-sm rounded-xl border-2 border-cyan-500/50 p-8 mb-8">
        <h3 className="mb-6 text-cyan-400">Progreso por Módulo</h3>
        <div className="space-y-4">
          {modules.map((moduleName, index) => {
            const moduleId = index + 1;
            const moduleProgress = progress[moduleId] || 0;
            const isCompleted = moduleProgress === 100;

            return (
              <div key={moduleId} className="border-2 border-cyan-500/30 rounded-lg p-4 bg-black/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {isCompleted && <CheckCircle className="w-5 h-5 text-green-400" />}
                    <span className="text-cyan-400">{moduleName}</span>
                  </div>
                  <span className="text-cyan-300/70">{moduleProgress}%</span>
                </div>
                <div className="w-full bg-gray-900 border border-cyan-500/20 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isCompleted ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-cyan-500 shadow-lg shadow-cyan-500/50'
                    }`}
                    style={{ width: `${moduleProgress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Section */}
      <div className="bg-gradient-to-r from-purple-900/50 via-purple-700/50 to-purple-900/50 border-2 border-purple-400 text-purple-400 rounded-xl p-8 neon-glow">
        <div className="text-center">
          <Award className="w-16 h-16 mx-auto mb-4 text-purple-400" />
          <h3 className="mb-4 text-purple-300">Certificado de Finalización</h3>
          {canDownloadCertificate ? (
            <>
              <p className="text-purple-200 mb-6">
                ¡Felicitaciones! Has completado exitosamente el curso de Legislación e Inserción
                Laboral.
              </p>
              <button className="bg-purple-500 text-black px-8 py-3 rounded-lg hover:bg-purple-400 transition-all border-2 border-purple-300 shadow-lg shadow-purple-500/50">
                Descargar Certificado
              </button>
            </>
          ) : (
            <p className="text-purple-200">
              Completa todos los módulos con una calificación mínima del 70% en cada evaluación
              para obtener tu certificado de finalización.
            </p>
          )}
        </div>
      </div>

      {/* Tips Section */}
      <div className="mt-8 bg-blue-500/10 border-2 border-blue-500/50 rounded-lg p-6">
        <h4 className="mb-4 text-blue-400">💡 Consejos para el Éxito</h4>
        <ul className="space-y-2 text-cyan-300/80">
          <li>• Estudia cada módulo con atención antes de realizar la evaluación</li>
          <li>• Expande todos los subtemas para aumentar tu progreso</li>
          <li>• Puedes reintentar las evaluaciones las veces que necesites</li>
          <li>• Descarga los recursos adicionales para complementar tu aprendizaje</li>
          <li>• Aplica lo aprendido en tu búsqueda de empleo real</li>
        </ul>
      </div>
    </div>
  );
}
