import { createContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Participante } from '../models/Participante';
import { participantesReducer, initialState, type State } from '../reducers/participantesReducer';

interface ContextType {
  state: State;
  agregar: (p: Omit<Participante, 'id'>) => Promise<void>;
  eliminar: (id: number) => Promise<void>;
  editar: (id: number, p: Omit<Participante, 'id'>) => Promise<void>;
  seleccionarEdicion: (p: Participante | null) => void;
  resetear: () => void;
}

export const ParticipantesContext = createContext<ContextType | undefined>(undefined);

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(participantesReducer, initialState);

  // Fetch initial data
  const fetchParticipantes = async () => {
    try {
      const response = await fetch('http://localhost:8000/participantes');
      const data = await response.json();
      dispatch({ type: 'GET_PARTICIPANTES', payload: data });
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
        await fetchParticipantes();
      } else {
        console.error("Error HTTP al crear participante");
      }
    } catch (error) {
      console.error("Error agregando participante", error);
    }
  };

  const editar = async (id: number, participanteActualizado: Omit<Participante, 'id'>) => {
    try {
      const response = await fetch(`http://localhost:8000/participantes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(participanteActualizado),
      });

      if (response.ok) {
        await fetchParticipantes();
      } else {
        console.error("Error HTTP al actualizar participante");
      }
    } catch (error) {
      console.error("Error actualizando participante", error);
    }
  };

  const eliminar = async (id: number) => {
    try {
      const response = await fetch(`http://localhost:8000/participantes/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        dispatch({ type: 'ELIMINAR', payload: id });
      } else {
        console.error("Error HTTP al eliminar participante");
      }
    } catch (error) {
      console.error("Error eliminando participante", error);
    }
  };

  const seleccionarEdicion = (p: Participante | null) => {
    dispatch({ type: 'SELECCIONAR_EDICION', payload: p });
  };

  const resetear = () => {
    dispatch({ type: 'RESET', payload: [] });
  };

  return (
    <ParticipantesContext.Provider value={{ state, agregar, eliminar, editar, seleccionarEdicion, resetear }}>
      {children}
    </ParticipantesContext.Provider>
  );
};
