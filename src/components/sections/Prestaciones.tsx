import { DollarSign, Building2, PiggyBank } from 'lucide-react';

export function Prestaciones() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <DollarSign className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">Prestaciones y Obligaciones</h2>
      </div>

      {/* Concepto Prestaciones Laborales */}
      <section>
        <h3 className="text-gray-900 mb-3">3.1 Concepto de Prestaciones Laborales</h3>
        <p className="text-gray-700 mb-4">
          Las prestaciones laborales son beneficios adicionales a la remuneración que el empleador debe otorgar 
          al trabajador según lo establecido por ley. Estas prestaciones buscan garantizar el bienestar del trabajador 
          y su familia, así como protegerlo ante diversas contingencias.
        </p>
        <div className="bg-green-50 border border-green-200 rounded-lg p-5">
          <h4 className="text-green-900 mb-3">Principales Prestaciones:</h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Vacaciones anuales remuneradas</li>
            <li>• Gratificaciones (Fiestas Patrias y Navidad)</li>
            <li>• Compensación por Tiempo de Servicios (CTS)</li>
            <li>• Asignación familiar</li>
            <li>• Seguro de salud (EsSalud)</li>
            <li>• Seguro de pensiones (AFP/ONP)</li>
            <li>• Utilidades (si aplica)</li>
            <li>• Bonificaciones extraordinarias</li>
          </ul>
        </div>
      </section>

      {/* Concepto Obligaciones Laborales */}
      <section>
        <h3 className="text-gray-900 mb-3">3.2 Concepto de Obligaciones Laborales</h3>
        <p className="text-gray-700 mb-4">
          Las obligaciones laborales son los deberes y responsabilidades que tanto el empleador como el trabajador 
          deben cumplir durante la relación laboral, establecidas por la legislación vigente y el contrato de trabajo.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <h4 className="text-blue-900 mb-3">Obligaciones del Empleador:</h4>
            <ul className="space-y-1.5 text-gray-700">
              <li>• Pago de remuneraciones</li>
              <li>• Inscripción en seguridad social</li>
              <li>• Proporcionar herramientas de trabajo</li>
              <li>• Garantizar seguridad laboral</li>
              <li>• Respetar derechos laborales</li>
            </ul>
          </div>
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-5">
            <h4 className="text-indigo-900 mb-3">Obligaciones del Trabajador:</h4>
            <ul className="space-y-1.5 text-gray-700">
              <li>• Prestar servicios personalmente</li>
              <li>• Cumplir horarios y normas</li>
              <li>• Obediencia y lealtad</li>
              <li>• Cuidar bienes de la empresa</li>
              <li>• Mantener confidencialidad</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Instituciones */}
      <section>
        <h3 className="text-gray-900 mb-3">3.3 Instituciones</h3>
        
        <div className="space-y-4">
          {/* EsSalud */}
          <div className="bg-white border-2 border-blue-300 rounded-lg p-5">
            <div className="flex items-start gap-3 mb-3">
              <Building2 className="w-6 h-6 text-blue-600 mt-0.5" />
              <div>
                <h4 className="text-blue-900">EsSalud</h4>
                <p className="text-sm text-gray-600">Seguro Social de Salud del Perú</p>
              </div>
            </div>
            <div className="space-y-2 text-gray-700">
              <p>
                Es la institución peruana de seguridad social en salud que brinda cobertura a los trabajadores y sus familias.
              </p>
              <div className="mt-3">
                <p className="text-blue-900 mb-2">Beneficios:</p>
                <ul className="space-y-1 ml-5">
                  <li>• Atención médica ambulatoria y hospitalaria</li>
                  <li>• Medicamentos y procedimientos</li>
                  <li>• Maternidad y pediatría</li>
                  <li>• Programas de prevención</li>
                  <li>• Subsidios por incapacidad temporal</li>
                </ul>
              </div>
              <div className="mt-3 bg-blue-50 p-3 rounded">
                <p className="text-sm">
                  <span className="text-blue-900">Aporte:</span> 9% de la remuneración mensual (a cargo del empleador)
                </p>
              </div>
            </div>
          </div>

          {/* AFP / ONP */}
          <div className="bg-white border-2 border-purple-300 rounded-lg p-5">
            <div className="flex items-start gap-3 mb-3">
              <PiggyBank className="w-6 h-6 text-purple-600 mt-0.5" />
              <div>
                <h4 className="text-purple-900">AFP / ONP</h4>
                <p className="text-sm text-gray-600">Sistemas de Pensiones en el Perú</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* AFP */}
              <div>
                <p className="text-purple-900 mb-2">AFP - Administradoras de Fondos de Pensiones:</p>
                <p className="text-gray-700 mb-2">
                  Sistema privado de pensiones donde cada trabajador tiene una cuenta individual de capitalización.
                </p>
                <ul className="space-y-1 ml-5 text-gray-700">
                  <li>• Cuenta individual de ahorro</li>
                  <li>• Rentabilidad por inversiones</li>
                  <li>• Libre elección de AFP</li>
                  <li>• Herencia del fondo acumulado</li>
                </ul>
                <div className="mt-2 bg-purple-50 p-3 rounded">
                  <p className="text-sm">
                    <span className="text-purple-900">Aporte:</span> Aproximadamente 13% de la remuneración (10% fondo + comisiones y seguro)
                  </p>
                </div>
              </div>

              {/* ONP */}
              <div>
                <p className="text-purple-900 mb-2">ONP - Oficina de Normalización Previsional:</p>
                <p className="text-gray-700 mb-2">
                  Sistema público de pensiones administrado por el Estado peruano.
                </p>
                <ul className="space-y-1 ml-5 text-gray-700">
                  <li>• Sistema de reparto solidario</li>
                  <li>• Pensión según años de aporte</li>
                  <li>• Administrado por el Estado</li>
                  <li>• Requiere 20 años de aportes mínimo</li>
                </ul>
                <div className="mt-2 bg-purple-50 p-3 rounded">
                  <p className="text-sm">
                    <span className="text-purple-900">Aporte:</span> 13% de la remuneración mensual
                  </p>
                </div>
              </div>

              {/* Comparación */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-900 mb-2">Diferencias Principales:</p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-purple-900">AFP:</p>
                    <p className="text-gray-700">Privado, capitalización individual, heredable</p>
                  </div>
                  <div>
                    <p className="text-purple-900">ONP:</p>
                    <p className="text-gray-700">Público, reparto solidario, no heredable</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
