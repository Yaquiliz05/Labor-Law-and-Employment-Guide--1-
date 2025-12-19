import { 
  Scale, 
  FileText, 
  DollarSign, 
  Briefcase, 
  Target, 
  FileCheck,
  Search,
  AlertTriangle,
  Activity,
  Users,
  Heart
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const sections = [
  { id: 'leyes-laborales', label: 'Leyes Laborales', icon: Scale },
  { id: 'contrato-laboral', label: 'Contrato Laboral', icon: FileText },
  { id: 'prestaciones', label: 'Prestaciones y Obligaciones', icon: DollarSign },
  { id: 'mercado-laboral', label: 'Mercado Laboral', icon: Briefcase },
  { id: 'foda', label: 'FODA y Marketing Personal', icon: Target },
  { id: 'curriculum', label: 'Currículum Vitae', icon: FileCheck },
  { id: 'busqueda', label: 'Búsqueda de Empleo', icon: Search },
  { id: 'riesgos', label: 'Riesgos Laborales', icon: AlertTriangle },
  { id: 'enfermedades', label: 'Enfermedades Laborales', icon: Activity },
  { id: 'ergonomia', label: 'Ergonomía y Salud Ocupacional', icon: Users },
  { id: 'primeros-auxilios', label: 'Primeros Auxilios', icon: Heart },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="lg:w-80 w-full">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <h2 className="text-gray-900 mb-4">Contenido</h2>
        <nav className="space-y-1">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            
            return (
              <button
                key={section.id}
                onClick={() => onSectionChange(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center justify-center w-6">
                  <span className={`text-sm ${isActive ? 'text-white' : 'text-indigo-600'}`}>
                    {index + 1}
                  </span>
                </div>
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                <span className="text-left flex-1">{section.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
