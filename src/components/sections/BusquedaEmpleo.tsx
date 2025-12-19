import { Search, Globe, Target, Building, Users, Wrench } from 'lucide-react';

export function BusquedaEmpleo() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <Search className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">Búsqueda de Empleo</h2>
      </div>

      <p className="text-gray-700">
        La búsqueda de empleo es un proceso activo que requiere estrategia, preparación y persistencia. 
        Conocer las diferentes fuentes y herramientas disponibles aumenta las posibilidades de éxito.
      </p>

      {/* Autopostulación */}
      <section>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
          <h3 className="text-blue-900 mb-3">Autopostulación</h3>
          <p className="text-gray-700 mb-3">
            Consiste en enviar tu CV directamente a las empresas de interés, incluso cuando no tienen 
            vacantes publicadas. Es una forma proactiva de buscar empleo.
          </p>
          <div className="bg-white rounded-lg p-4">
            <p className="text-blue-900 mb-2">Ventajas:</p>
            <ul className="text-gray-700 space-y-1 ml-5">
              <li>• Demuestra iniciativa y genuino interés</li>
              <li>• Menos competencia que en ofertas públicas</li>
              <li>• Tu CV queda en la base de datos de la empresa</li>
              <li>• Posibilidad de crear oportunidades</li>
            </ul>
            <p className="text-blue-900 mb-2 mt-3">Cómo hacerlo:</p>
            <ul className="text-gray-700 space-y-1 ml-5">
              <li>• Investiga empresas de tu sector de interés</li>
              <li>• Personaliza tu CV y carta de presentación</li>
              <li>• Envía a la persona o departamento correcto (RRHH)</li>
              <li>• Realiza seguimiento después de 1-2 semanas</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Organismos Públicos */}
      <section>
        <div className="bg-green-50 border border-green-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <Building className="w-6 h-6 text-green-600 mt-0.5" />
            <h3 className="text-green-900">Organismos Públicos</h3>
          </div>
          <p className="text-gray-700 mb-3">
            Instituciones gubernamentales que ofrecen servicios gratuitos de intermediación laboral, 
            capacitación y orientación profesional.
          </p>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <p className="text-green-900 mb-2">En Perú - Principales Organismos:</p>
              <ul className="text-gray-700 space-y-2">
                <li>
                  <span className="text-green-900">• Programa Nacional de Empleo Juvenil (Jóvenes Productivos):</span>
                  <br />
                  <span className="text-sm ml-3">Capacitación laboral y certificación de competencias para jóvenes</span>
                </li>
                <li>
                  <span className="text-green-900">• CIL (Centros de Empleo del Ministerio de Trabajo):</span>
                  <br />
                  <span className="text-sm ml-3">Bolsa de trabajo, orientación vocacional y ferias laborales</span>
                </li>
                <li>
                  <span className="text-green-900">• Trabaja Perú:</span>
                  <br />
                  <span className="text-sm ml-3">Programa de empleos temporales en zonas vulnerables</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-green-900 mb-2">Servicios que ofrecen:</p>
              <div className="grid md:grid-cols-2 gap-2 text-gray-700">
                <div>• Bolsas de trabajo gratuitas</div>
                <div>• Asesoría en elaboración de CV</div>
                <div>• Orientación vocacional</div>
                <div>• Talleres de búsqueda de empleo</div>
                <div>• Certificación de competencias</div>
                <div>• Capacitación técnica gratuita</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conocimientos */}
      <section>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <Users className="w-6 h-6 text-purple-600 mt-0.5" />
            <h3 className="text-purple-900">Conocimientos / Networking</h3>
          </div>
          <p className="text-gray-700 mb-3">
            La red de contactos personales y profesionales es una de las fuentes más efectivas para encontrar empleo. 
            Muchas vacantes se cubren por recomendaciones antes de ser publicadas.
          </p>
          <div className="bg-white rounded-lg p-4">
            <p className="text-purple-900 mb-2">Estrategias de Networking:</p>
            <ul className="text-gray-700 space-y-1.5 ml-5">
              <li>• Informa a tu red que estás buscando empleo</li>
              <li>• Asiste a eventos profesionales del sector</li>
              <li>• Participa en grupos de LinkedIn relacionados</li>
              <li>• Contacta con excompañeros y profesores</li>
              <li>• Mantén actualizados tus perfiles profesionales</li>
              <li>• Ofrece ayuda antes de pedirla (networking genuino)</li>
              <li>• Realiza entrevistas informativas con profesionales</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Objetivo */}
      <section>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <Target className="w-6 h-6 text-orange-600 mt-0.5" />
            <h3 className="text-orange-900">Objetivo de la Búsqueda</h3>
          </div>
          <p className="text-gray-700 mb-3">
            Tener objetivos claros y realistas ayuda a enfocar la búsqueda y aumenta las probabilidades de éxito.
          </p>
          <div className="bg-white rounded-lg p-4">
            <p className="text-orange-900 mb-2">Define tu objetivo considerando:</p>
            <ul className="text-gray-700 space-y-1.5 ml-5">
              <li>• Tipo de puesto que buscas (específico, no genérico)</li>
              <li>• Sector o industria de preferencia</li>
              <li>• Nivel jerárquico acorde a tu experiencia</li>
              <li>• Expectativas salariales realistas</li>
              <li>• Modalidad de trabajo (presencial, remoto, híbrido)</li>
              <li>• Ubicación geográfica deseada</li>
              <li>• Tamaño y cultura de empresa que prefieres</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Cultura Laboral */}
      <section>
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-5">
          <h3 className="text-teal-900 mb-3">Cultura Laboral</h3>
          <p className="text-gray-700 mb-3">
            La cultura organizacional es el conjunto de valores, creencias y prácticas que caracterizan a una empresa. 
            Es importante buscar empresas cuya cultura se alinee con tus valores personales.
          </p>
          <div className="bg-white rounded-lg p-4">
            <p className="text-teal-900 mb-2">Aspectos a investigar:</p>
            <div className="grid md:grid-cols-2 gap-3 text-gray-700">
              <div>
                <p className="text-teal-900">Valores corporativos:</p>
                <p className="text-sm">Misión, visión y principios de la empresa</p>
              </div>
              <div>
                <p className="text-teal-900">Ambiente de trabajo:</p>
                <p className="text-sm">Clima laboral, relaciones interpersonales</p>
              </div>
              <div>
                <p className="text-teal-900">Desarrollo profesional:</p>
                <p className="text-sm">Oportunidades de crecimiento y capacitación</p>
              </div>
              <div>
                <p className="text-teal-900">Balance vida-trabajo:</p>
                <p className="text-sm">Flexibilidad, políticas de conciliación</p>
              </div>
              <div>
                <p className="text-teal-900">Diversidad e inclusión:</p>
                <p className="text-sm">Políticas de equidad y respeto</p>
              </div>
              <div>
                <p className="text-teal-900">Innovación:</p>
                <p className="text-sm">Apertura al cambio y nuevas ideas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instrumentos - Internet */}
      <section>
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <Globe className="w-6 h-6 text-indigo-600 mt-0.5" />
            <h3 className="text-indigo-900">Instrumentos - Internet</h3>
          </div>
          <p className="text-gray-700 mb-3">
            Internet es la herramienta principal en la búsqueda de empleo moderna, ofreciendo múltiples plataformas 
            y recursos para conectar con oportunidades laborales.
          </p>
          
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <p className="text-indigo-900 mb-2">Portales de Empleo Generales:</p>
              <div className="grid md:grid-cols-2 gap-2 text-gray-700">
                <div>• LinkedIn (red profesional global)</div>
                <div>• Computrabajo</div>
                <div>• Bumeran</div>
                <div>• Indeed</div>
                <div>• Laborum</div>
                <div>• Aptitus</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <p className="text-indigo-900 mb-2">Plataformas Especializadas:</p>
              <div className="grid md:grid-cols-2 gap-2 text-gray-700">
                <div>• InfoJobs (general)</div>
                <div>• GetonBoard (tecnología)</div>
                <div>• Domestika (creativos)</div>
                <div>•Eworkia (tecnología)</div>
                <div>• Magneto (diversas áreas)</div>
                <div>• Glassdoor (con reviews de empresas)</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <p className="text-indigo-900 mb-2">Otras Herramientas Online:</p>
              <ul className="text-gray-700 space-y-1.5 ml-5">
                <li>• Sitios web corporativos (sección &quot;Trabaja con nosotros&quot;)</li>
                <li>• Grupos de Facebook especializados</li>
                <li>• Google Jobs (agregador de ofertas)</li>
                <li>• Plataformas de freelance (Upwork, Freelancer, Workana)</li>
                <li>• Comunidades profesionales en Discord o Slack</li>
                <li>• Alertas de empleo por email</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4">
              <p className="text-indigo-900 mb-2">Consejos para búsqueda en Internet:</p>
              <ul className="text-gray-700 space-y-1.5 ml-5">
                <li>• Crea perfiles completos y actualizados</li>
                <li>• Configura alertas de empleo con tus criterios</li>
                <li>• Aplica rápidamente a ofertas recientes</li>
                <li>• Personaliza cada postulación</li>
                <li>• Investiga la empresa antes de aplicar</li>
                <li>• Mantén un registro de tus postulaciones</li>
                <li>• Sé cuidadoso con ofertas fraudulentas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Herramientas de Gestión */}
      <section>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <Wrench className="w-6 h-6 text-yellow-600 mt-0.5" />
            <h3 className="text-yellow-900">Herramientas de Gestión de la Búsqueda</h3>
          </div>
          <p className="text-gray-700 mb-3">
            Organizar y hacer seguimiento de tus postulaciones es fundamental para una búsqueda efectiva.
          </p>
          <div className="bg-white rounded-lg p-4">
            <p className="text-yellow-900 mb-2">Recomendaciones:</p>
            <ul className="text-gray-700 space-y-1.5 ml-5">
              <li>• Crea una hoja de cálculo con tus postulaciones</li>
              <li>• Registra: empresa, puesto, fecha, contacto, estado</li>
              <li>• Establece recordatorios para seguimientos</li>
              <li>• Dedica tiempo diario/semanal a la búsqueda</li>
              <li>• Prepara respuestas a preguntas comunes de entrevista</li>
              <li>• Mantén versiones de tu CV para diferentes puestos</li>
              <li>• Solicita feedback cuando sea posible</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
