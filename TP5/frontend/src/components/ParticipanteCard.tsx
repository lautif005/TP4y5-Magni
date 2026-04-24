import { useContext } from 'react';
import { Participante } from '../models/Participante';
import { ParticipantesContext } from '../context/ParticipantesContext';

interface ParticipanteCardProps {
  participante: Participante;
}

export const ParticipanteCard = ({ participante }: ParticipanteCardProps) => {
  const context = useContext(ParticipantesContext);
  
  if (!context) return null;
  const { eliminar, seleccionarEdicion } = context;

  const getColorNivel = (nivel: string) => {
    switch (nivel) {
      case 'Principiante': return 'bg-green-100';
      case 'Intermedio': return 'bg-yellow-100';
      case 'Avanzado': return 'bg-red-100';
      default: return 'bg-white';
    }
  };

  return (
    <div className={`shadow rounded p-4 hover:shadow-lg transition ${getColorNivel(participante.nivel)}`}>
      <h3 className="font-bold text-lg">{participante.nombre}</h3>
      <p className="text-gray-600 mb-2">{participante.pais}</p>
      <p><strong>Modalidad:</strong> {participante.modalidad}</p>
      <p><strong>Nivel:</strong> {participante.nivel}</p>
      <p className="mt-2 text-sm text-gray-700">
        {participante.tecnologias && participante.tecnologias.join(' - ')}
      </p>
      <div className="mt-4 flex gap-2">
        <button 
          onClick={() => seleccionarEdicion(participante)}
          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
        >
          Editar
        </button>
        <button 
          onClick={() => eliminar(participante.id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};
