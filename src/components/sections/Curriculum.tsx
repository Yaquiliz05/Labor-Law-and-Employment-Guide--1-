import { FileCheck, CheckSquare, AlertTriangle } from 'lucide-react';

export function Curriculum() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <FileCheck className="w-8 h-8 text-indigo-600" />
        <h2 className="text-gray-900">Currículum Vitae</h2>
      </div>

      {/* Concepto */}
      <section>
        <h3 className="text-gray-900 mb-3">Concepto</h3>
        <p className="text-gray-700 mb-4">
          El Currículum Vitae (CV) es un documento profesional que resume de manera organizada y concisa la trayectoria 
          académica, laboral y las competencias de una persona. Es la primera impresión que un empleador tiene de un 
          candidato y sirve como herramienta fundamental en el proceso de selección laboral.
        </p>
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-5">
          <h4 className="text-indigo-900 mb-2">Objetivos del CV:</h4>
          <ul className="space-y-1.5 text-gray-700">
            <li>• Presentar tu perfil profesional de forma clara y atractiva</li>
            <li>• Destacar tus logros, habilidades y experiencia relevante</li>
            <li>• Demostrar que cumples con los requisitos del puesto</li>
            <li>• Conseguir una entrevista de trabajo</li>
            <li>• Diferenciarte de otros candidatos</li>
          </ul>
        </div>
      </section>

      {/* Partes o Estructura */}
      <section>
        <h3 className="text-gray-900 mb-3">Partes o Estructura</h3>
        <p className="text-gray-700 mb-4">
          Un currículum bien estructurado facilita la lectura y permite que los reclutadores identifiquen rápidamente 
          la información relevante. A continuación, las secciones esenciales:
        </p>

        <div className="space-y-3">
          {/* Sección 1 */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-2">
              <CheckSquare className="w-5 h-5 text-blue-600 mt-0.5" />
              <h4 className="text-blue-900">1. Datos Personales</h4>
            </div>
            <ul className="ml-7 text-gray-700 space-y-1">
              <li>• Nombre completo</li>
              <li>• Teléfono de contacto</li>
              <li>• Correo electrónico profesional</li>
              <li>• Ciudad de residencia (opcional: dirección completa)</li>
              <li>• LinkedIn u otras redes profesionales (opcional)</li>
              <li>• Foto profesional (según el país y sector)</li>
            </ul>
          </div>

          {/* Sección 2 */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-2">
              <CheckSquare className="w-5 h-5 text-blue-600 mt-0.5" />
              <h4 className="text-blue-900">2. Perfil Profesional u Objetivo</h4>
            </div>
            <p className="ml-7 text-gray-700">
              Breve párrafo (3-4 líneas) que resume quién eres profesionalmente, tus principales fortalezas 
              y qué buscas. Debe ser específico y adaptado al puesto que solicitas.
            </p>
          </div>

          {/* Sección 3 */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-2">
              <CheckSquare className="w-5 h-5 text-blue-600 mt-0.5" />
              <h4 className="text-blue-900">3. Experiencia Laboral</h4>
            </div>
            <div className="ml-7 text-gray-700">
              <p className="mb-2">Lista en orden cronológico inverso (del más reciente al más antiguo):</p>
              <ul className="space-y-1">
                <li>• Nombre del puesto</li>
                <li>• Nombre de la empresa</li>
                <li>• Periodo (mes y año de inicio - fin)</li>
                <li>• Funciones principales y logros destacados</li>
                <li>• Usar verbos de acción y datos cuantificables</li>
              </ul>
            </div>
          </div>

          {/* Sección 4 */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-2">
              <CheckSquare className="w-5 h-5 text-blue-600 mt-0.5" />
              <h4 className="text-blue-900">4. Formación Académica</h4>
            </div>
            <div className="ml-7 text-gray-700">
              <p className="mb-2">Incluye desde lo más reciente:</p>
              <ul className="space-y-1">
                <li>• Título obtenido o en curso</li>
                <li>• Institución educativa</li>
                <li>• Periodo de estudios</li>
                <li>• Especialización o mención (si aplica)</li>
                <li>• Logros académicos relevantes (opcional)</li>
              </ul>
            </div>
          </div>

          {/* Sección 5 */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-2">
              <CheckSquare className="w-5 h-5 text-blue-600 mt-0.5" />
              <h4 className="text-blue-900">5. Habilidades y Competencias</h4>
            </div>
            <div className="ml-7 text-gray-700">
              <ul className="space-y-1">
                <li>• Habilidades técnicas (herramientas, software, tecnologías)</li>
                <li>• Habilidades blandas (trabajo en equipo, liderazgo, comunicación)</li>
                <li>• Idiomas (nivel de dominio)</li>
                <li>• Certificaciones relevantes</li>
              </ul>
            </div>
          </div>

          {/* Sección 6 */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-2">
              <CheckSquare className="w-5 h-5 text-blue-600 mt-0.5" />
              <h4 className="text-blue-900">6. Información Adicional (Opcional)</h4>
            </div>
            <div className="ml-7 text-gray-700">
              <ul className="space-y-1">
                <li>• Cursos y talleres complementarios</li>
                <li>• Voluntariados o actividades extracurriculares</li>
                <li>• Publicaciones o proyectos destacados</li>
                <li>• Premios y reconocimientos</li>
                <li>• Intereses relevantes para el puesto</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Errores Comunes */}
      <section className="mt-6">
        <h3 className="text-gray-900 mb-3">Errores Comunes</h3>
        <p className="text-gray-700 mb-4">
          Evitar estos errores puede marcar la diferencia entre ser seleccionado o descartado:
        </p>

        <div className="space-y-3">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
              <h4 className="text-red-900">Errores Frecuentes a Evitar:</h4>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4 ml-7">
              <div className="space-y-2">
                <div>
                  <p className="text-red-900">Errores de Contenido:</p>
                  <ul className="text-gray-700 space-y-1 mt-1">
                    <li>• Información irrelevante o excesiva</li>
                    <li>• Mentir o exagerar logros</li>
                    <li>• No personalizar el CV para cada puesto</li>
                    <li>• Incluir datos personales sensibles innecesarios</li>
                    <li>• Omitir logros cuantificables</li>
                  </ul>
                </div>
                
                <div className="mt-3">
                  <p className="text-red-900">Errores de Formato:</p>
                  <ul className="text-gray-700 space-y-1 mt-1">
                    <li>• Diseño recargado o poco profesional</li>
                    <li>• Más de 2 páginas (sin experiencia senior)</li>
                    <li>• Uso de fuentes difíciles de leer</li>
                    <li>• Falta de espacios en blanco</li>
                    <li>• Formato inconsistente</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-red-900">Errores de Redacción:</p>
                  <ul className="text-gray-700 space-y-1 mt-1">
                    <li>• Errores ortográficos y gramaticales</li>
                    <li>• Uso de jerga o lenguaje informal</li>
                    <li>• Descripciones vagas o genéricas</li>
                    <li>• Uso de primera persona (yo, mi, me)</li>
                    <li>• Párrafos largos y densos</li>
                  </ul>
                </div>
                
                <div className="mt-3">
                  <p className="text-red-900">Errores Técnicos:</p>
                  <ul className="text-gray-700 space-y-1 mt-1">
                    <li>• Correo electrónico poco profesional</li>
                    <li>• Foto informal o de mala calidad</li>
                    <li>• Enlaces rotos o perfiles desactualizados</li>
                    <li>• Archivo con nombre genérico</li>
                    <li>• Formato de archivo incompatible</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Consejos Finales */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="text-green-900 mb-3">Consejos para un CV Exitoso:</h4>
            <div className="grid md:grid-cols-2 gap-2 text-gray-700">
              <div>✓ Revisa varias veces antes de enviar</div>
              <div>✓ Adapta tu CV a cada oferta laboral</div>
              <div>✓ Usa verbos de acción (gestioné, desarrollé, lideré)</div>
              <div>✓ Incluye números y resultados concretos</div>
              <div>✓ Mantén un diseño limpio y profesional</div>
              <div>✓ Actualiza constantemente tu información</div>
              <div>✓ Pide a alguien que lo revise</div>
              <div>✓ Guarda en formato PDF para enviar</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
