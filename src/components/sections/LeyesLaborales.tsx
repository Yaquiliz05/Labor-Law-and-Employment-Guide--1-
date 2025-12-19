import { Scale, CheckCircle, XCircle, User } from 'lucide-react';

export function LeyesLaborales() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <Scale className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">Leyes Laborales</h2>
      </div>

      {/* Concepto */}
      <section>
        <h3 className="text-gray-900 mb-3">1.1 Concepto</h3>
        <p className="text-gray-700">
          Las leyes laborales son el conjunto de normas jurídicas que regulan las relaciones entre empleadores y trabajadores, 
          estableciendo los derechos y obligaciones de ambas partes. Su objetivo es proteger los derechos de los trabajadores 
          y garantizar condiciones laborales justas y equitativas.
        </p>
      </section>

      {/* Derechos */}
      <section>
        <h3 className="text-gray-900 mb-3">1.2 Derechos</h3>
        <div className="bg-green-50 border border-green-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            <h4 className="text-green-900">Derechos Fundamentales del Trabajador</h4>
          </div>
          <ul className="space-y-2 ml-7">
            <li className="text-gray-700">• Derecho a la remuneración justa y oportuna</li>
            <li className="text-gray-700">• Derecho a la jornada laboral establecida por ley</li>
            <li className="text-gray-700">• Derecho a vacaciones, descansos y feriados</li>
            <li className="text-gray-700">• Derecho a la seguridad social y prestaciones</li>
            <li className="text-gray-700">• Derecho a la no discriminación</li>
            <li className="text-gray-700">• Derecho a condiciones seguras de trabajo</li>
            <li className="text-gray-700">• Derecho a la sindicalización y negociación colectiva</li>
            <li className="text-gray-700">• Derecho a la protección contra el despido injustificado</li>
          </ul>
        </div>
      </section>

      {/* Deberes */}
      <section>
        <h3 className="text-gray-900 mb-3">1.3 Deberes</h3>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <XCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <h4 className="text-blue-900">Deberes Generales en el Ámbito Laboral</h4>
          </div>
          <div className="grid md:grid-cols-2 gap-4 ml-7">
            <div>
              <p className="text-blue-900 mb-2">Del Empleador:</p>
              <ul className="space-y-1.5">
                <li className="text-gray-700">• Pagar salarios a tiempo</li>
                <li className="text-gray-700">• Proporcionar condiciones seguras</li>
                <li className="text-gray-700">• Respetar derechos laborales</li>
                <li className="text-gray-700">• Cumplir con prestaciones sociales</li>
              </ul>
            </div>
            <div>
              <p className="text-blue-900 mb-2">Del Trabajador:</p>
              <ul className="space-y-1.5">
                <li className="text-gray-700">• Cumplir con las tareas asignadas</li>
                <li className="text-gray-700">• Respetar horarios y normas</li>
                <li className="text-gray-700">• Mantener confidencialidad</li>
                <li className="text-gray-700">• Cuidar los bienes de la empresa</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Derechos y Deberes del Empleado */}
      <section>
        <h3 className="text-gray-900 mb-3">1.4 Derechos y Deberes del Empleado</h3>
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-5">
          <div className="flex items-start gap-2 mb-3">
            <User className="w-5 h-5 text-indigo-600 mt-0.5" />
            <h4 className="text-indigo-900">Marco Específico del Empleado</h4>
          </div>
          <div className="ml-7 space-y-3">
            <div>
              <p className="text-indigo-900 mb-2">Derechos Específicos:</p>
              <ul className="space-y-1.5">
                <li className="text-gray-700">• Recibir capacitación y desarrollo profesional</li>
                <li className="text-gray-700">• Ambiente libre de acoso laboral</li>
                <li className="text-gray-700">• Protección de la maternidad/paternidad</li>
                <li className="text-gray-700">• Acceso a información sobre condiciones laborales</li>
              </ul>
            </div>
            <div>
              <p className="text-indigo-900 mb-2">Deberes Específicos:</p>
              <ul className="space-y-1.5">
                <li className="text-gray-700">• Seguir las instrucciones del empleador</li>
                <li className="text-gray-700">• Mantener la diligencia y buena fe</li>
                <li className="text-gray-700">• No competir deslealmente</li>
                <li className="text-gray-700">• Notificar ausencias justificadamente</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
