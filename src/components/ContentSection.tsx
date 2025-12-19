import { LeyesLaborales } from './sections/LeyesLaborales';
import { ContratoLaboral } from './sections/ContratoLaboral';
import { Prestaciones } from './sections/Prestaciones';
import { MercadoLaboral } from './sections/MercadoLaboral';
import { Foda } from './sections/Foda';
import { Curriculum } from './sections/Curriculum';
import { BusquedaEmpleo } from './sections/BusquedaEmpleo';
import { RiesgosLaborales } from './sections/RiesgosLaborales';
import { EnfermedadesLaborales } from './sections/EnfermedadesLaborales';
import { Ergonomia } from './sections/Ergonomia';
import { PrimerosAuxilios } from './sections/PrimerosAuxilios';

interface ContentSectionProps {
  activeSection: string;
}

export function ContentSection({ activeSection }: ContentSectionProps) {
  const renderSection = () => {
    switch (activeSection) {
      case 'leyes-laborales':
        return <LeyesLaborales />;
      case 'contrato-laboral':
        return <ContratoLaboral />;
      case 'prestaciones':
        return <Prestaciones />;
      case 'mercado-laboral':
        return <MercadoLaboral />;
      case 'foda':
        return <Foda />;
      case 'curriculum':
        return <Curriculum />;
      case 'busqueda':
        return <BusquedaEmpleo />;
      case 'riesgos':
        return <RiesgosLaborales />;
      case 'enfermedades':
        return <EnfermedadesLaborales />;
      case 'ergonomia':
        return <Ergonomia />;
      case 'primeros-auxilios':
        return <PrimerosAuxilios />;
      default:
        return <LeyesLaborales />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:p-8">
      {renderSection()}
    </div>
  );
}
