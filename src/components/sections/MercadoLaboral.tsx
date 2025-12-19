import { Briefcase, TrendingUp, TrendingDown } from 'lucide-react';

export function MercadoLaboral() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <Briefcase className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">Mercado Laboral / Trabajo</h2>
      </div>

      {/* Concepto */}
      <section>
        <h3 className="text-gray-900 mb-3">Concepto</h3>
        <p className="text-gray-700 mb-4">
          El mercado laboral es el espacio económico donde se encuentran la oferta de trabajo (personas que buscan empleo) 
          y la demanda de trabajo (empresas y empleadores que buscan trabajadores). Es el sistema que regula la relación 
          entre empleadores y empleados, determinando salarios, condiciones laborales y niveles de empleo.
        </p>
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-5">
          <h4 className="text-indigo-900 mb-2">Características del Mercado Laboral:</h4>
          <ul className="space-y-1.5 text-gray-700">
            <li>• Dinámico y en constante cambio</li>
            <li>• Influenciado por factores económicos, tecnológicos y sociales</li>
            <li>• Regulado por leyes laborales y políticas gubernamentales</li>
            <li>• Varía según sectores, regiones y épocas del año</li>
          </ul>
        </div>
      </section>

      {/* Demanda Laboral */}
      <section>
        <div className="bg-green-50 border border-green-200 rounded-lg p-5">
          <div className="flex items-start gap-3 mb-3">
            <TrendingUp className="w-6 h-6 text-green-600 mt-0.5" />
            <h3 className="text-green-900">Demanda Laboral</h3>
          </div>
          
          <div className="space-y-3">
            <p className="text-gray-700">
              La demanda laboral representa la cantidad de trabajadores que las empresas y empleadores están dispuestos 
              a contratar a un determinado nivel salarial y en ciertas condiciones. Es generada por las necesidades de 
              producción y servicios de las organizaciones.
            </p>
            
            <div className="mt-4">
              <h4 className="text-green-900 mb-2">Factores que influyen en la Demanda:</h4>
              <ul className="space-y-1.5 text-gray-700 ml-5">
                <li>• Crecimiento económico y nivel de producción</li>
                <li>• Innovación tecnológica y automatización</li>
                <li>• Políticas gubernamentales y regulaciones</li>
                <li>• Costos laborales (salarios, prestaciones)</li>
                <li>• Demanda de bienes y servicios en el mercado</li>
                <li>• Inversión empresarial y expansión de negocios</li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg mt-3">
              <h4 className="text-green-900 mb-2">Sectores con Mayor Demanda:</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-gray-700">
                <div>• Tecnología</div>
                <div>• Salud</div>
                <div>• Educación</div>
                <div>• Comercio</div>
                <div>• Servicios</div>
                <div>• Construcción</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Oferta Laboral */}
      <section>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
          <div className="flex items-start gap-3 mb-3">
            <TrendingDown className="w-6 h-6 text-blue-600 mt-0.5" />
            <h3 className="text-blue-900">Oferta Laboral</h3>
          </div>
          
          <div className="space-y-3">
            <p className="text-gray-700">
              La oferta laboral es la cantidad de personas que están dispuestas y disponibles para trabajar a un determinado 
              nivel salarial y en determinadas condiciones. Está conformada por la población económicamente activa que busca 
              empleo o que ya está empleada.
            </p>
            
            <div className="mt-4">
              <h4 className="text-blue-900 mb-2">Factores que influyen en la Oferta:</h4>
              <ul className="space-y-1.5 text-gray-700 ml-5">
                <li>• Crecimiento demográfico y estructura poblacional</li>
                <li>• Nivel de educación y capacitación de la población</li>
                <li>• Participación de la mujer en el mercado laboral</li>
                <li>• Migración interna e internacional</li>
                <li>• Salarios y beneficios ofrecidos</li>
                <li>• Condiciones laborales y calidad de vida</li>
                <li>• Políticas educativas y de formación profesional</li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg mt-3">
              <h4 className="text-blue-900 mb-2">Componentes de la Oferta Laboral:</h4>
              <div className="space-y-2 text-gray-700">
                <div className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <div>
                    <span className="text-blue-900">Población Ocupada:</span> Personas que actualmente tienen empleo
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <div>
                    <span className="text-blue-900">Población Desempleada:</span> Personas que buscan activamente empleo
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <div>
                    <span className="text-blue-900">Nuevos Entrantes:</span> Jóvenes que ingresan al mercado laboral
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equilibrio */}
      <section>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-5">
          <h4 className="text-purple-900 mb-3">Equilibrio del Mercado Laboral</h4>
          <p className="text-gray-700 mb-3">
            El equilibrio se alcanza cuando la oferta y la demanda de trabajo se igualan. Sin embargo, factores como 
            el desempleo estructural, friccional y cíclico pueden generar desequilibrios temporales o permanentes.
          </p>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div className="bg-white p-3 rounded">
              <p className="text-purple-900">Exceso de Oferta:</p>
              <p className="text-gray-700">Mayor número de trabajadores que puestos disponibles (desempleo)</p>
            </div>
            <div className="bg-white p-3 rounded">
              <p className="text-purple-900">Exceso de Demanda:</p>
              <p className="text-gray-700">Mayor número de puestos que trabajadores disponibles (escasez de talento)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
