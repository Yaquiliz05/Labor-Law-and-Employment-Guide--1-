import { Scale, FileText, Building2, TrendingUp, Target, User, Search, AlertTriangle, Heart, Armchair, Cross } from 'lucide-react';

interface ModulesProps {
  onModuleClick: (moduleId: number) => void;
  progress: Record<number, number>;
}

const modules = [
  {
    id: 1,
    title: 'Leyes Laborales',
    description: 'Conceptos fundamentales, derechos y deberes del empleado y empleador',
    icon: Scale,
    color: 'blue',
  },
  {
    id: 2,
    title: 'Contrato Laboral',
    description: 'Tipos de contratos, supervisión y extinción laboral',
    icon: FileText,
    color: 'indigo',
  },
  {
    id: 3,
    title: 'Prestaciones y Obligaciones',
    description: 'EsSalud, AFP/ONP y otras instituciones laborales',
    icon: Building2,
    color: 'purple',
  },
  {
    id: 4,
    title: 'Mercado Laboral',
    description: 'Oferta, demanda y dinámicas del mundo del trabajo',
    icon: TrendingUp,
    color: 'pink',
  },
  {
    id: 5,
    title: 'FODA y Marketing Personal',
    description: 'Análisis personal y las 4 P del marketing aplicado a ti',
    icon: Target,
    color: 'red',
  },
  {
    id: 6,
    title: 'Currículum Vitae',
    description: 'Estructura, mejores prácticas y errores a evitar',
    icon: User,
    color: 'orange',
  },
  {
    id: 7,
    title: 'Búsqueda de Empleo',
    description: 'Estrategias, herramientas digitales y organismos públicos',
    icon: Search,
    color: 'amber',
  },
  {
    id: 8,
    title: 'Riesgos Laborales',
    description: 'Identificación de peligros, gestión y prevención',
    icon: AlertTriangle,
    color: 'yellow',
  },
  {
    id: 9,
    title: 'Enfermedades Laborales',
    description: 'Tipos de enfermedades y medidas de prevención',
    icon: Heart,
    color: 'lime',
  },
  {
    id: 10,
    title: 'Ergonomía y Salud Ocupacional',
    description: 'Bienestar y confort en el ambiente laboral',
    icon: Armchair,
    color: 'green',
  },
  {
    id: 11,
    title: 'Primeros Auxilios',
    description: 'Respuesta ante emergencias y situaciones críticas',
    icon: Cross,
    color: 'teal',
  },
];

export function Modules({ onModuleClick, progress }: ModulesProps) {
  const getColorClasses = (color: string, isCompleted: boolean) => {
    if (isCompleted) {
      return 'bg-black/80 border-green-400 hover:border-green-300 hover:shadow-green-500/50';
    }
    
    const colors: Record<string, string> = {
      blue: 'bg-black/80 border-cyan-500/50 hover:border-cyan-400 hover:shadow-cyan-500/50',
      indigo: 'bg-black/80 border-indigo-500/50 hover:border-indigo-400 hover:shadow-indigo-500/50',
      purple: 'bg-black/80 border-purple-500/50 hover:border-purple-400 hover:shadow-purple-500/50',
      pink: 'bg-black/80 border-pink-500/50 hover:border-pink-400 hover:shadow-pink-500/50',
      red: 'bg-black/80 border-red-500/50 hover:border-red-400 hover:shadow-red-500/50',
      orange: 'bg-black/80 border-orange-500/50 hover:border-orange-400 hover:shadow-orange-500/50',
      amber: 'bg-black/80 border-amber-500/50 hover:border-amber-400 hover:shadow-amber-500/50',
      yellow: 'bg-black/80 border-yellow-500/50 hover:border-yellow-400 hover:shadow-yellow-500/50',
      lime: 'bg-black/80 border-lime-500/50 hover:border-lime-400 hover:shadow-lime-500/50',
      green: 'bg-black/80 border-green-500/50 hover:border-green-400 hover:shadow-green-500/50',
      teal: 'bg-black/80 border-teal-500/50 hover:border-teal-400 hover:shadow-teal-500/50',
    };
    return colors[color] || colors.blue;
  };

  const getIconColorClasses = (color: string, isCompleted: boolean) => {
    if (isCompleted) {
      return 'bg-green-500/20 text-green-400 border border-green-400';
    }
    
    const colors: Record<string, string> = {
      blue: 'bg-cyan-500/20 text-cyan-400 border border-cyan-400',
      indigo: 'bg-indigo-500/20 text-indigo-400 border border-indigo-400',
      purple: 'bg-purple-500/20 text-purple-400 border border-purple-400',
      pink: 'bg-pink-500/20 text-pink-400 border border-pink-400',
      red: 'bg-red-500/20 text-red-400 border border-red-400',
      orange: 'bg-orange-500/20 text-orange-400 border border-orange-400',
      amber: 'bg-amber-500/20 text-amber-400 border border-amber-400',
      yellow: 'bg-yellow-500/20 text-yellow-400 border border-yellow-400',
      lime: 'bg-lime-500/20 text-lime-400 border border-lime-400',
      green: 'bg-green-500/20 text-green-400 border border-green-400',
      teal: 'bg-teal-500/20 text-teal-400 border border-teal-400',
    };
    return colors[color] || colors.blue;
  };

  const getTextColor = (color: string, isCompleted: boolean) => {
    if (isCompleted) return 'text-green-400';
    
    const colors: Record<string, string> = {
      blue: 'text-cyan-400',
      indigo: 'text-indigo-400',
      purple: 'text-purple-400',
      pink: 'text-pink-400',
      red: 'text-red-400',
      orange: 'text-orange-400',
      amber: 'text-amber-400',
      yellow: 'text-yellow-400',
      lime: 'text-lime-400',
      green: 'text-green-400',
      teal: 'text-teal-400',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="mb-4 text-cyan-400 neon-text">Módulos de Aprendizaje</h2>
        <p className="text-cyan-300/80 max-w-2xl mx-auto">
          Explora cada módulo a tu ritmo. Haz clic en cualquier módulo para comenzar a aprender.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => {
          const Icon = module.icon;
          const moduleProgress = progress[module.id] || 0;
          const isCompleted = moduleProgress === 100;
          const textColor = getTextColor(module.color, isCompleted);

          return (
            <button
              key={module.id}
              onClick={() => onModuleClick(module.id)}
              className={`text-left p-6 rounded-xl border-2 transition-all transform hover:scale-105 hover:shadow-xl backdrop-blur-sm ${getColorClasses(
                module.color,
                isCompleted
              )}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getIconColorClasses(module.color, isCompleted)}`}>
                  <Icon className="w-6 h-6" />
                </div>
                {isCompleted && (
                  <div className="bg-green-500 text-black px-2 py-1 rounded text-xs border border-green-400">
                    Completado
                  </div>
                )}
              </div>

              <h3 className={`mb-2 ${textColor}`}>{module.title}</h3>
              <p className="text-cyan-300/70 mb-4">{module.description}</p>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-cyan-400/80">
                  <span>Progreso</span>
                  <span>{moduleProgress}%</span>
                </div>
                <div className="w-full bg-gray-900 rounded-full h-2 overflow-hidden border border-cyan-500/30">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isCompleted ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-cyan-500 shadow-lg shadow-cyan-500/50'
                    }`}
                    style={{ width: `${moduleProgress}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}