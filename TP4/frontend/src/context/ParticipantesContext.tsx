import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Participante } from '../models/Participante';

interface ContextType {
  participantes: Participante[];
  agregar: (p: Omit<Participante, 'id'>) => Promise<void>;
  eliminar: (id: number) => Promise<void>;
  resetear: () => void;
}

export const ParticipantesContext = createContext<ContextType | undefined>(undefined);

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
  const [participantes, setParticipantes] = useState<Participante[]>([]);

  // Fetch initial data
  const fetchParticipantes = async () => {
    try {
      const response = await fetch('http://localhost:8000/participantes');
      const data = await response.json();
      setParticipantes(data);
    } catch (error) {
      console.error("Error cargando participantes", error);
    }
  };

  useEffect(() => {
    fetchParticipantes();
  }, []);

  const agregar = async (nuevoParticipante: Omit<Participante, 'id'>) => {
    try {
      const response = await fetch('http://localhost:8000/participantes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nuevoParticipante),
      });

      if (response.ok) {
        // Volvemos a traer la lista de la BD para tener el ID actualizado que asignó Postgres
        await fetchParticipantes();
      } else {
        console.error("Error HTTP al crear participante");
      }
    } catch (error) {
      console.error("Error agregando participante", error);
    }
  };

  const eliminar = async (id: number) => {
    try {
      const response = await fetch(`http://localhost:8000/participantes/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setParticipantes((prev) => prev.filter(p => p.id !== id));
      } else {
        console.error("Error HTTP al eliminar participante");
      }
    } catch (error) {
      console.error("Error eliminando participante", error);
    }
  };

  const resetear = () => {
    // Solo blanquea la vista local. Si requieres que vacíe la BD, se requiere un endpoint DELETE global.
    setParticipantes([]);
  };

  return (
    <ParticipantesContext.Provider value={{ participantes, agregar, eliminar, resetear }}>
      {children}
    </ParticipantesContext.Provider>
  );
};
