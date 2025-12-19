import { BookOpen, Target, Award, TrendingUp } from 'lucide-react';

interface HomeProps {
  onGetStarted: () => void;
  totalProgress: number;
}

export function Home({ onGetStarted, totalProgress }: HomeProps) {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black via-gray-900 to-black border-2 border-cyan-400 text-cyan-400 rounded-2xl p-12 mb-12 shadow-xl neon-glow">
        <div className="text-center">
          <h2 className="mb-4 neon-text">Bienvenido al Portal de Legislación e Inserción Laboral</h2>
          <p className="text-cyan-300 mb-8 max-w-2xl mx-auto">
            Aprende todo lo necesario para ingresar con éxito al mercado laboral. 
            Desde leyes laborales hasta técnicas de búsqueda de empleo.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-cyan-500 text-black px-8 py-3 rounded-lg hover:bg-cyan-400 transition-all shadow-lg border-2 border-cyan-300 neon-glow"
          >
            {totalProgress > 0 ? 'Continuar Aprendiendo' : 'Comenzar Ahora'}
          </button>
          {totalProgress > 0 && (
            <p className="mt-4 text-cyan-300">
              Has completado el {totalProgress}% del curso
            </p>
          )}
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-black/80 backdrop-blur-sm p-8 rounded-xl border-2 border-cyan-500/50 hover:border-cyan-400 transition-all hover:neon-glow">
          <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-400 rounded-lg flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="mb-3 text-cyan-400">11 Módulos Completos</h3>
          <p className="text-cyan-300/80">
            Contenido estructurado que cubre desde conceptos básicos de legislación laboral 
            hasta técnicas avanzadas de inserción laboral.
          </p>
        </div>

        <div className="bg-black/80 backdrop-blur-sm p-8 rounded-xl border-2 border-green-500/50 hover:border-green-400 transition-all hover:shadow-lg hover:shadow-green-500/50">
          <div className="w-12 h-12 bg-green-500/20 border border-green-400 rounded-lg flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-green-400" />
          </div>
          <h3 className="mb-3 text-green-400">Evaluaciones Interactivas</h3>
          <p className="text-cyan-300/80">
            Tests al final de cada módulo para evaluar tu comprensión y reforzar 
            los conocimientos adquiridos.
          </p>
        </div>

        <div className="bg-black/80 backdrop-blur-sm p-8 rounded-xl border-2 border-purple-500/50 hover:border-purple-400 transition-all hover:shadow-lg hover:shadow-purple-500/50">
          <div className="w-12 h-12 bg-purple-500/20 border border-purple-400 rounded-lg flex items-center justify-center mb-4">
            <Award className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="mb-3 text-purple-400">Recursos Descargables</h3>
          <p className="text-cyan-300/80">
            Accede a plantillas de CV, ejemplos de FODA, manuales y otros materiales 
            prácticos para tu desarrollo profesional.
          </p>
        </div>

        <div className="bg-black/80 backdrop-blur-sm p-8 rounded-xl border-2 border-orange-500/50 hover:border-orange-400 transition-all hover:shadow-lg hover:shadow-orange-500/50">
          <div className="w-12 h-12 bg-orange-500/20 border border-orange-400 rounded-lg flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-orange-400" />
          </div>
          <h3 className="mb-3 text-orange-400">Seguimiento de Progreso</h3>
          <p className="text-cyan-300/80">
            Monitorea tu avance en tiempo real y obtén certificados al completar 
            satisfactoriamente cada módulo.
          </p>
        </div>
      </div>

      {/* Course Overview */}
      <div className="bg-black/80 backdrop-blur-sm p-8 rounded-xl border-2 border-cyan-500/50">
        <h3 className="mb-6 text-center text-cyan-400 neon-text">¿Qué aprenderás en este curso?</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              1
            </div>
            <div>
              <p className="text-cyan-400">Leyes Laborales</p>
              <p className="text-cyan-300/70">Derechos, deberes y conceptos fundamentales</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              2
            </div>
            <div>
              <p className="text-cyan-400">Contratos Laborales</p>
              <p className="text-cyan-300/70">Tipos, supervisión y extinción de contratos</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              3
            </div>
            <div>
              <p className="text-cyan-400">Prestaciones y Obligaciones</p>
              <p className="text-cyan-300/70">EsSalud, AFP/ONP y otras instituciones</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              4
            </div>
            <div>
              <p className="text-cyan-400">Mercado Laboral</p>
              <p className="text-cyan-300/70">Oferta, demanda y dinámicas del trabajo</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              5
            </div>
            <div>
              <p className="text-cyan-400">FODA y Marketing Personal</p>
              <p className="text-cyan-300/70">Análisis personal y las 4 P&apos;s del marketing</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              6
            </div>
            <div>
              <p className="text-cyan-400">Currículum Vitae</p>
              <p className="text-cyan-300/70">Estructura, mejores prácticas y errores comunes</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              7
            </div>
            <div>
              <p className="text-cyan-400">Búsqueda de Empleo</p>
              <p className="text-cyan-300/70">Estrategias, herramientas y organismos públicos</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              8
            </div>
            <div>
              <p className="text-cyan-400">Riesgos Laborales</p>
              <p className="text-cyan-300/70">Identificación, prevención y gestión</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              9
            </div>
            <div>
              <p className="text-cyan-400">Enfermedades Laborales</p>
              <p className="text-cyan-300/70">Tipos, prevención y protección</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              10
            </div>
            <div>
              <p className="text-cyan-400">Ergonomía y Salud Ocupacional</p>
              <p className="text-cyan-300/70">Bienestar y seguridad en el trabajo</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
            <div className="w-6 h-6 bg-cyan-500 text-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              11
            </div>
            <div>
              <p className="text-cyan-400">Primeros Auxilios</p>
              <p className="text-cyan-300/70">Respuesta ante situaciones de emergencia</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}