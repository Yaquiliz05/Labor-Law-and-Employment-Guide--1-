import { FileText, Download, ExternalLink } from 'lucide-react';

export function Resources() {
  const resources = [
    {
      category: 'Plantillas de Currículum Vitae',
      items: [
        {
          title: 'Plantilla CV Profesional',
          description: 'Formato clásico ideal para profesionales con experiencia',
          type: 'DOCX',
        },
        {
          title: 'Plantilla CV Creativo',
          description: 'Diseño moderno para sectores creativos y tecnológicos',
          type: 'DOCX',
        },
        {
          title: 'Plantilla CV Sin Experiencia',
          description: 'Enfocado en habilidades y formación académica',
          type: 'DOCX',
        },
      ],
    },
    {
      category: 'Análisis FODA Personal',
      items: [
        {
          title: 'Plantilla FODA Personal',
          description: 'Formato editable para realizar tu análisis personal',
          type: 'XLSX',
        },
        {
          title: 'Ejemplos de FODA Completos',
          description: 'Casos reales de análisis FODA para diferentes perfiles',
          type: 'PDF',
        },
        {
          title: 'Guía de Autoevaluación',
          description: 'Cuestionario para identificar fortalezas y debilidades',
          type: 'PDF',
        },
      ],
    },
    {
      category: 'Búsqueda de Empleo',
      items: [
        {
          title: 'Lista de Portales de Empleo Perú',
          description: 'Directorio completo de sitios web para buscar trabajo',
          type: 'PDF',
        },
        {
          title: 'Plantilla de Carta de Presentación',
          description: 'Formato profesional para acompañar tu CV',
          type: 'DOCX',
        },
        {
          title: 'Preguntas Frecuentes en Entrevistas',
          description: 'Guía con respuestas sugeridas a preguntas típicas',
          type: 'PDF',
        },
      ],
    },
    {
      category: 'Legislación Laboral',
      items: [
        {
          title: 'Resumen de Derechos Laborales',
          description: 'Principales derechos del trabajador en Perú',
          type: 'PDF',
        },
        {
          title: 'Tipos de Contratos Laborales',
          description: 'Características de cada tipo de contrato',
          type: 'PDF',
        },
        {
          title: 'Calculadora de Beneficios',
          description: 'Herramienta para calcular CTS, gratificaciones y vacaciones',
          type: 'XLSX',
        },
      ],
    },
    {
      category: 'Seguridad y Salud',
      items: [
        {
          title: 'Manual de Primeros Auxilios',
          description: 'Guía completa de atención de emergencias',
          type: 'PDF',
        },
        {
          title: 'Ejercicios de Pausas Activas',
          description: 'Rutinas de estiramiento para el trabajo',
          type: 'PDF',
        },
        {
          title: 'Lista de Verificación Ergonómica',
          description: 'Checklist para evaluar tu puesto de trabajo',
          type: 'PDF',
        },
      ],
    },
  ];

  const externalLinks = [
    {
      name: 'Trabaja Perú',
      url: 'https://www.gob.pe/trabaja-peru',
      description: 'Portal oficial del Ministerio de Trabajo',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com',
      description: 'Red social profesional para networking',
    },
    {
      name: 'Computrabajo',
      url: 'https://www.computrabajo.com.pe',
      description: 'Portal de búsqueda de empleo',
    },
    {
      name: 'SUNAFIL',
      url: 'https://www.gob.pe/sunafil',
      description: 'Superintendencia de Fiscalización Laboral',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="mb-4 text-cyan-400 neon-text">Centro de Recursos</h2>
        <p className="text-cyan-300/80 max-w-2xl mx-auto">
          Descarga plantillas, guías y documentos útiles para tu desarrollo profesional e inserción
          laboral.
        </p>
      </div>

      {/* Downloadable Resources */}
      <div className="space-y-8 mb-12">
        {resources.map((section, index) => (
          <div key={index} className="bg-black/80 backdrop-blur-sm rounded-xl border-2 border-cyan-500/50 p-6">
            <h3 className="mb-6 text-cyan-400">{section.category}</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  className="text-left p-4 border-2 border-cyan-500/30 rounded-lg hover:border-cyan-400 hover:bg-cyan-500/10 transition-all group bg-black/50"
                >
                  <div className="flex items-start justify-between mb-2">
                    <FileText className="w-8 h-8 text-cyan-400" />
                    <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded border border-cyan-500/50">
                      {item.type}
                    </span>
                  </div>
                  <h4 className="mb-2 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-cyan-300/70 mb-3">{item.description}</p>
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Download className="w-4 h-4" />
                    <span>Descargar</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* External Links */}
      <div className="bg-gradient-to-r from-black via-cyan-900/20 to-black border-2 border-cyan-400 text-cyan-400 rounded-xl p-8 neon-glow">
        <h3 className="mb-6 text-cyan-400 neon-text">Enlaces Útiles</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {externalLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-500/10 backdrop-blur-sm p-4 rounded-lg hover:bg-cyan-500/20 transition-all group border border-cyan-500/30"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="mb-2 text-cyan-400">{link.name}</h4>
                  <p className="text-cyan-300/70">{link.description}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors flex-shrink-0 ml-2" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Note */}
      <div className="mt-8 bg-yellow-500/10 border-2 border-yellow-500/50 rounded-lg p-6">
        <p className="text-yellow-400">
          <span className="text-yellow-300">💡 Nota: </span>
          Los recursos marcados como descargables son plantillas de ejemplo. En una implementación
          completa, estos archivos estarían disponibles para descarga directa.
        </p>
      </div>
    </div>
  );
}
