import { FileText, Clock, UserCheck, FileX } from 'lucide-react';

export function ContratoLaboral() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <FileText className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">Contrato Laboral</h2>
      </div>

      {/* Concepto */}
      <section>
        <h3 className="text-gray-900 mb-3">2.1 Concepto</h3>
        <p className="text-gray-700">
          El contrato laboral es un acuerdo voluntario entre un empleador y un trabajador, por el cual el trabajador 
          se compromete a prestar servicios personales bajo subordinación y dependencia, a cambio de una remuneración. 
          Este contrato puede ser verbal o escrito, aunque se recomienda que sea por escrito para mayor seguridad jurídica.
        </p>
      </section>

      {/* Tipos de Contratos */}
      <section>
        <h3 className="text-gray-900 mb-3">2.2 Tipos de Contratos</h3>
        
        <div className="space-y-4">
          {/* Contratos por Duración */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <div className="flex items-start gap-2 mb-3">
              <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
              <h4 className="text-blue-900">Según la Duración</h4>
            </div>
            <div className="ml-7 space-y-3">
              <div>
                <p className="text-blue-900">Contrato Indefinido:</p>
                <p className="text-gray-700">No tiene fecha de término establecida. Es la modalidad más común y brinda mayor estabilidad laboral.</p>
              </div>
              <div>
                <p className="text-blue-900">Contrato a Plazo Fijo:</p>
                <p className="text-gray-700">Tiene una fecha de inicio y término determinada. Se utiliza para necesidades temporales o proyectos específicos.</p>
              </div>
              <div>
                <p className="text-blue-900">Contrato por Obra o Servicio:</p>
                <p className="text-gray-700">Se establece para la realización de una obra o servicio determinado, finalizando cuando se complete.</p>
              </div>
            </div>
          </div>

          {/* Contratos por Jornada */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-5">
            <div className="flex items-start gap-2 mb-3">
              <UserCheck className="w-5 h-5 text-purple-600 mt-0.5" />
              <h4 className="text-purple-900">Según la Jornada</h4>
            </div>
            <div className="ml-7 space-y-3">
              <div>
                <p className="text-purple-900">Tiempo Completo:</p>
                <p className="text-gray-700">Jornada ordinaria establecida por ley (generalmente 8 horas diarias o 48 semanales).</p>
              </div>
              <div>
                <p className="text-purple-900">Tiempo Parcial:</p>
                <p className="text-gray-700">Jornada inferior a la ordinaria, con beneficios proporcionales.</p>
              </div>
            </div>
          </div>

          {/* Suspensión */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
            <h4 className="text-yellow-900 mb-3">Suspensión del Contrato</h4>
            <p className="text-gray-700 mb-2">
              La suspensión temporal de las obligaciones del contrato puede darse por:
            </p>
            <ul className="ml-7 space-y-1.5 text-gray-700">
              <li>• Enfermedad o accidente del trabajador</li>
              <li>• Licencia por maternidad o paternidad</li>
              <li>• Servicio militar obligatorio</li>
              <li>• Sanción disciplinaria</li>
              <li>• Caso fortuito o fuerza mayor</li>
            </ul>
          </div>

          {/* Extinción */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-5">
            <div className="flex items-start gap-2 mb-3">
              <FileX className="w-5 h-5 text-red-600 mt-0.5" />
              <h4 className="text-red-900">Extinción del Contrato</h4>
            </div>
            <p className="text-gray-700 mb-2 ml-7">El contrato laboral puede finalizar por:</p>
            <ul className="ml-14 space-y-1.5 text-gray-700">
              <li>• Mutuo acuerdo entre las partes</li>
              <li>• Cumplimiento del plazo o finalización de la obra</li>
              <li>• Renuncia del trabajador</li>
              <li>• Despido justificado (falta grave)</li>
              <li>• Despido injustificado (con indemnización)</li>
              <li>• Jubilación del trabajador</li>
              <li>• Muerte del trabajador o empleador</li>
              <li>• Quiebra o cierre de la empresa</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
