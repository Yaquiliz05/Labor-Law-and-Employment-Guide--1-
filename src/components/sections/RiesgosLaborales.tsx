import { AlertTriangle, AlertCircle, Shield, Zap } from 'lucide-react';

export function RiesgosLaborales() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <AlertTriangle className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">Riesgos Laborales</h2>
      </div>

      {/* Concepto */}
      <section>
        <h3 className="text-gray-900 mb-3">Concepto</h3>
        <p className="text-gray-700 mb-4">
          Los riesgos laborales son las posibilidades de que un trabajador sufra un daño derivado del trabajo. 
          Estos riesgos están presentes en todos los ambientes laborales y pueden causar accidentes o enfermedades 
          ocupacionales. La gestión de riesgos busca identificar, evaluar y controlar estos peligros para proteger 
          la salud y seguridad de los trabajadores.
        </p>
      </section>

      {/* Definiciones Clave */}
      <section>
        <h3 className="text-gray-900 mb-3">Conceptos Fundamentales</h3>
        
        <div className="space-y-3">
          {/* Peligro */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-5">
            <div className="flex items-start gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <h4 className="text-red-900">Peligro</h4>
            </div>
            <p className="text-gray-700 mb-2">
              Situación, condición o acto que tiene el potencial de causar daño a las personas, propiedad o ambiente.
            </p>
            <div className="bg-white p-3 rounded mt-2">
              <p className="text-red-900 text-sm mb-1">Ejemplos de peligros:</p>
              <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-700">
                <div>• Máquinas sin protección</div>
                <div>• Pisos resbaladizos</div>
                <div>• Sustancias químicas peligrosas</div>
                <div>• Instalaciones eléctricas expuestas</div>
                <div>• Trabajo en alturas</div>
                <div>• Ruido excesivo</div>
                <div>• Temperatura extrema</div>
                <div>• Posturas forzadas</div>
              </div>
            </div>
          </div>

          {/* Riesgo */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-5">
            <div className="flex items-start gap-2 mb-2">
              <Zap className="w-5 h-5 text-orange-600 mt-0.5" />
              <h4 className="text-orange-900">Riesgo</h4>
            </div>
            <p className="text-gray-700 mb-2">
              Combinación de la probabilidad de que ocurra un evento peligroso y la severidad del daño que puede causar.
            </p>
            <div className="bg-white p-3 rounded mt-2">
              <p className="text-orange-900 text-sm mb-2">Riesgo = Probabilidad x Severidad</p>
              <p className="text-gray-700 text-sm mb-2">Clasificación por nivel:</p>
              <div className="space-y-1 text-sm text-gray-700">
                <div>• <span className="text-red-600">Riesgo Alto:</span> Requiere acción inmediata</div>
                <div>• <span className="text-orange-600">Riesgo Medio:</span> Requiere planificación de medidas</div>
                <div>• <span className="text-yellow-600">Riesgo Bajo:</span> Puede gestionarse con procedimientos normales</div>
              </div>
            </div>
          </div>

          {/* Seguridad */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <div className="flex items-start gap-2 mb-2">
              <Shield className="w-5 h-5 text-green-600 mt-0.5" />
              <h4 className="text-green-900">Seguridad</h4>
            </div>
            <p className="text-gray-700 mb-2">
              Condición de estar protegido contra el daño. Conjunto de medidas, procedimientos y acciones destinadas 
              a prevenir accidentes y enfermedades laborales.
            </p>
            <div className="bg-white p-3 rounded mt-2">
              <p className="text-green-900 text-sm mb-1">Medidas de seguridad incluyen:</p>
              <ul className="text-sm text-gray-700 space-y-1 ml-5">
                <li>• Equipos de protección personal (EPP)</li>
                <li>• Señalización de áreas peligrosas</li>
                <li>• Capacitación en seguridad</li>
                <li>• Protecciones en maquinarias</li>
                <li>• Procedimientos de trabajo seguro</li>
                <li>• Inspecciones regulares</li>
              </ul>
            </div>
          </div>

          {/* Accidente */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
            <div className="flex items-start gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <h4 className="text-yellow-900">Accidente de Trabajo</h4>
            </div>
            <p className="text-gray-700 mb-2">
              Suceso repentino que sobreviene por causa o con ocasión del trabajo y que produce lesión orgánica, 
              perturbación funcional, invalidez o muerte.
            </p>
            <div className="bg-white p-3 rounded mt-2">
              <p className="text-yellow-900 text-sm mb-2">Tipos de accidentes:</p>
              <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-700">
                <div>• Caídas al mismo nivel</div>
                <div>• Caídas a distinto nivel</div>
                <div>• Golpes por objetos</div>
                <div>• Atrapamiento</div>
                <div>• Cortes y heridas</div>
                <div>• Quemaduras</div>
                <div>• Exposición a sustancias</div>
                <div>• Sobreesfuerzos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Causas de Accidentes */}
      <section>
        <h3 className="text-gray-900 mb-3">Causas de los Accidentes</h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          {/* Actos Subestándar */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-blue-900 mb-2">Actos Subestándar (Actos Inseguros)</h4>
            <p className="text-gray-700 text-sm mb-2">
              Acciones u omisiones del trabajador que violan procedimientos de seguridad establecidos.
            </p>
            <ul className="text-sm text-gray-700 space-y-1 ml-5">
              <li>• No usar equipo de protección personal</li>
              <li>• Operar equipos sin autorización</li>
              <li>• Trabajar a velocidad inadecuada</li>
              <li>• Desactivar dispositivos de seguridad</li>
              <li>• Adoptar posturas incorrectas</li>
              <li>• Usar herramientas defectuosas</li>
              <li>• Hacer bromas o distracciones</li>
            </ul>
          </div>

          {/* Condiciones Subestándar */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h4 className="text-purple-900 mb-2">Condiciones Subestándar (Condiciones Inseguras)</h4>
            <p className="text-gray-700 text-sm mb-2">
              Situaciones del ambiente de trabajo que representan peligro para las personas.
            </p>
            <ul className="text-sm text-gray-700 space-y-1 ml-5">
              <li>• Falta de protección en maquinaria</li>
              <li>• Iluminación deficiente</li>
              <li>• Ventilación inadecuada</li>
              <li>• Superficies irregulares o resbaladizas</li>
              <li>• Herramientas en mal estado</li>
              <li>• Espacio de trabajo reducido</li>
              <li>• Falta de orden y limpieza</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Herramientas de Gestión de Riesgos */}
      <section>
        <h3 className="text-gray-900 mb-3">Herramientas de Gestión de Riesgos</h3>
        
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-5">
          <p className="text-gray-700 mb-4">
            Las organizaciones utilizan diversas herramientas y metodologías para identificar, evaluar y controlar 
            los riesgos laborales de manera sistemática.
          </p>
          
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <h4 className="text-indigo-900 mb-2">1. Matriz IPERC (Identificación de Peligros, Evaluación de Riesgos y Controles)</h4>
              <p className="text-gray-700 text-sm">
                Herramienta que permite identificar peligros, evaluar riesgos asociados y establecer controles necesarios 
                para cada actividad laboral.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="text-indigo-900 mb-2">2. Inspecciones de Seguridad</h4>
              <p className="text-gray-700 text-sm">
                Revisiones sistemáticas y programadas de las instalaciones, equipos y prácticas de trabajo para 
                detectar condiciones inseguras.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="text-indigo-900 mb-2">3. Análisis de Trabajo Seguro (ATS)</h4>
              <p className="text-gray-700 text-sm">
                Proceso que descompone una tarea en pasos, identifica peligros en cada paso y establece medidas 
                preventivas específicas.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="text-indigo-900 mb-2">4. Observación de Comportamiento</h4>
              <p className="text-gray-700 text-sm">
                Seguimiento de las conductas de los trabajadores para detectar actos inseguros y reforzar 
                comportamientos seguros.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="text-indigo-900 mb-2">5. Investigación de Incidentes y Accidentes</h4>
              <p className="text-gray-700 text-sm">
                Análisis de las causas raíz de eventos para implementar acciones correctivas y preventivas.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="text-indigo-900 mb-2">6. Capacitación y Entrenamiento</h4>
              <p className="text-gray-700 text-sm">
                Programas continuos de formación en seguridad, procedimientos y uso de equipos de protección.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="text-indigo-900 mb-2">7. Equipos de Protección Personal (EPP)</h4>
              <p className="text-gray-700 text-sm mb-2">
                Última barrera de protección cuando los controles de ingeniería y administrativos no son suficientes.
              </p>
              <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-700 mt-2">
                <div>• Cascos de seguridad</div>
                <div>• Lentes de protección</div>
                <div>• Guantes especializados</div>
                <div>• Calzado de seguridad</div>
                <div>• Protección respiratoria</div>
                <div>• Arnés y línea de vida</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jerarquía de Controles */}
      <section>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
          <h4 className="text-gray-900 mb-3">Jerarquía de Controles (de más a menos efectivo)</h4>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-indigo-600 text-sm mt-0.5">1.</span>
              <div>
                <p className="text-gray-900 text-sm">Eliminación:</p>
                <p className="text-gray-700 text-sm">Remover completamente el peligro</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-indigo-600 text-sm mt-0.5">2.</span>
              <div>
                <p className="text-gray-900 text-sm">Sustitución:</p>
                <p className="text-gray-700 text-sm">Reemplazar por algo menos peligroso</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-indigo-600 text-sm mt-0.5">3.</span>
              <div>
                <p className="text-gray-900 text-sm">Controles de Ingeniería:</p>
                <p className="text-gray-700 text-sm">Protecciones, ventilación, aislamiento</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-indigo-600 text-sm mt-0.5">4.</span>
              <div>
                <p className="text-gray-900 text-sm">Controles Administrativos:</p>
                <p className="text-gray-700 text-sm">Procedimientos, capacitación, señalización</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-indigo-600 text-sm mt-0.5">5.</span>
              <div>
                <p className="text-gray-900 text-sm">EPP:</p>
                <p className="text-gray-700 text-sm">Equipo de protección personal</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
