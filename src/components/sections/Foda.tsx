import { Target, TrendingUp, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export function Foda() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <Target className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">FODA y Marketing Personal</h2>
      </div>

      {/* FODA */}
      <section>
        <h3 className="text-gray-900 mb-3">Análisis FODA</h3>
        <p className="text-gray-700 mb-4">
          El análisis FODA (Fortalezas, Oportunidades, Debilidades y Amenazas) es una herramienta de planificación 
          estratégica que permite evaluar la situación personal o profesional desde una perspectiva interna y externa. 
          En el contexto laboral, ayuda a identificar ventajas competitivas y áreas de mejora para el desarrollo profesional.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Fortalezas */}
          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h4 className="text-green-900">Fortalezas</h4>
            </div>
            <p className="text-sm text-gray-700 mb-3">Factores internos positivos que te dan ventaja competitiva</p>
            <ul className="space-y-1.5 text-gray-700">
              <li>• Habilidades técnicas especializadas</li>
              <li>• Experiencia laboral relevante</li>
              <li>• Certificaciones y títulos</li>
              <li>• Habilidades blandas desarrolladas</li>
              <li>• Red de contactos profesionales</li>
              <li>• Idiomas dominados</li>
              <li>• Logros y reconocimientos</li>
            </ul>
          </div>

          {/* Oportunidades */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h4 className="text-blue-900">Oportunidades</h4>
            </div>
            <p className="text-sm text-gray-700 mb-3">Factores externos que puedes aprovechar</p>
            <ul className="space-y-1.5 text-gray-700">
              <li>• Crecimiento del sector laboral</li>
              <li>• Nuevas tecnologías emergentes</li>
              <li>• Programas de capacitación</li>
              <li>• Expansión de empresas</li>
              <li>• Demanda de tu perfil profesional</li>
              <li>• Posibilidad de trabajo remoto</li>
              <li>• Becas y estudios de posgrado</li>
            </ul>
          </div>

          {/* Debilidades */}
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <XCircle className="w-5 h-5 text-yellow-600" />
              <h4 className="text-yellow-900">Debilidades</h4>
            </div>
            <p className="text-sm text-gray-700 mb-3">Factores internos que limitan tu desempeño</p>
            <ul className="space-y-1.5 text-gray-700">
              <li>• Falta de experiencia específica</li>
              <li>• Habilidades técnicas por desarrollar</li>
              <li>• Limitaciones de idiomas</li>
              <li>• Falta de certificaciones</li>
              <li>• Timidez o dificultad para networking</li>
              <li>• Gestión del tiempo deficiente</li>
              <li>• Brechas en conocimientos actuales</li>
            </ul>
          </div>

          {/* Amenazas */}
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h4 className="text-red-900">Amenazas</h4>
            </div>
            <p className="text-sm text-gray-700 mb-3">Factores externos que pueden afectarte negativamente</p>
            <ul className="space-y-1.5 text-gray-700">
              <li>• Alta competencia en el mercado</li>
              <li>• Automatización de puestos</li>
              <li>• Cambios tecnológicos rápidos</li>
              <li>• Crisis económica del sector</li>
              <li>• Saturación del mercado laboral</li>
              <li>• Requisitos cada vez más exigentes</li>
              <li>• Inestabilidad económica</li>
            </ul>
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-5 mt-4">
          <h4 className="text-indigo-900 mb-2">Cómo usar el análisis FODA:</h4>
          <ul className="space-y-1.5 text-gray-700">
            <li>• Identifica estrategias para potenciar tus fortalezas</li>
            <li>• Aprovecha las oportunidades del entorno</li>
            <li>• Desarrolla planes para superar tus debilidades</li>
            <li>• Prepárate para enfrentar las amenazas externas</li>
          </ul>
        </div>
      </section>

      {/* Marketing Personal */}
      <section className="mt-8">
        <h3 className="text-gray-900 mb-3">Marketing Personal</h3>
        <p className="text-gray-700 mb-4">
          El marketing personal es el conjunto de estrategias que una persona utiliza para promocionarse a sí misma 
          como profesional, destacando sus habilidades, experiencia y propuesta de valor única en el mercado laboral. 
          Implica gestionar tu marca personal de manera consciente y estratégica.
        </p>

        {/* Las 4 P's del Marketing Personal */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-5 mb-4">
          <h4 className="text-purple-900 mb-4">Las 4 P&apos;s del Marketing Personal</h4>
          
          <div className="space-y-4">
            {/* Producto */}
            <div className="bg-white rounded-lg p-4">
              <h5 className="text-purple-900 mb-2">1. Producto (Tú mismo)</h5>
              <p className="text-gray-700 mb-2">
                Eres el producto que ofreces al mercado laboral. Define tu propuesta de valor única.
              </p>
              <ul className="text-gray-700 space-y-1 ml-5">
                <li>• Habilidades técnicas y blandas</li>
                <li>• Experiencia y conocimientos</li>
                <li>• Personalidad y valores</li>
                <li>• Diferenciadores únicos</li>
                <li>• Certificaciones y formación</li>
              </ul>
            </div>

            {/* Precio */}
            <div className="bg-white rounded-lg p-4">
              <h5 className="text-purple-900 mb-2">2. Precio (Valor Económico)</h5>
              <p className="text-gray-700 mb-2">
                El valor que otorgas a tus servicios profesionales y lo que el mercado está dispuesto a pagar.
              </p>
              <ul className="text-gray-700 space-y-1 ml-5">
                <li>• Expectativa salarial acorde al mercado</li>
                <li>• Valor agregado que aportas</li>
                <li>• Negociación de compensaciones</li>
                <li>• Beneficios no monetarios</li>
                <li>• ROI que generas para empleadores</li>
              </ul>
            </div>

            {/* Plaza */}
            <div className="bg-white rounded-lg p-4">
              <h5 className="text-purple-900 mb-2">3. Plaza (Canales de Distribución)</h5>
              <p className="text-gray-700 mb-2">
                Los medios y lugares donde te haces visible y accesible para potenciales empleadores.
              </p>
              <ul className="text-gray-700 space-y-1 ml-5">
                <li>• LinkedIn y redes profesionales</li>
                <li>• Portales de empleo especializados</li>
                <li>• Eventos y ferias laborales</li>
                <li>• Networking profesional</li>
                <li>• Plataformas de freelance</li>
                <li>• Portfolio o sitio web personal</li>
              </ul>
            </div>

            {/* Promoción */}
            <div className="bg-white rounded-lg p-4">
              <h5 className="text-purple-900 mb-2">4. Promoción (Comunicación)</h5>
              <p className="text-gray-700 mb-2">
                Estrategias para dar a conocer tu marca personal y mantener visibilidad.
              </p>
              <ul className="text-gray-700 space-y-1 ml-5">
                <li>• CV y carta de presentación impactantes</li>
                <li>• Presencia activa en redes sociales</li>
                <li>• Publicación de contenido relevante</li>
                <li>• Testimonios y recomendaciones</li>
                <li>• Participación en eventos del sector</li>
                <li>• Personal branding consistente</li>
                <li>• Elevator pitch preparado</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Consejos Adicionales */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
          <h4 className="text-gray-900 mb-3">Consejos para un Marketing Personal Efectivo:</h4>
          <div className="grid md:grid-cols-2 gap-3 text-gray-700">
            <div>• Sé auténtico y coherente</div>
            <div>• Mantén tu perfil actualizado</div>
            <div>• Genera contenido de valor</div>
            <div>• Construye una red sólida</div>
            <div>• Solicita recomendaciones</div>
            <div>• Participa en tu comunidad profesional</div>
            <div>• Cuida tu reputación online</div>
            <div>• Continúa aprendiendo y creciendo</div>
          </div>
        </div>
      </section>
    </div>
  );
}
