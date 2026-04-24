import { Participante } from '../models/Participante';
import { ParticipanteCard } from './ParticipanteCard';

interface ListaProps {
  participantes: Participante[];
}

export const ListaParticipantes = ({ participantes }: ListaProps) => {
  if (participantes.length === 0) {
    return (
      <div className="text-center p-8 bg-gray-50 rounded border border-gray-200">
        <p className="text-gray-500 font-semibold text-lg">No hay participantes</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {participantes.map((p) => (
        <ParticipanteCard 
          key={p.id} 
          participante={p} 
        />
      ))}
    </div>
  );
};