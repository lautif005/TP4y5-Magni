import { Participante } from "../models/Participante";

export interface State {
  participantes: Participante[];
  participanteEnEdicion: Participante | null;
}

export type Action =
  | { type: "GET_PARTICIPANTES"; payload: Participante[] }
  | { type: "AGREGAR"; payload: Participante }
  | { type: "ELIMINAR"; payload: number }
  | { type: "RESET"; payload: Participante[] }
  | { type: "EDITAR"; payload: Participante }
  | { type: "SET"; payload: Participante[] }
  | { type: "SELECCIONAR_EDICION"; payload: Participante | null };

export const initialState: State = {
  participantes: [],
  participanteEnEdicion: null,
};

export const participantesReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "GET_PARTICIPANTES":
    case "SET":
      return {
        ...state,
        participantes: action.payload,
      };
    case "AGREGAR":
      return {
        ...state,
        participantes: [action.payload, ...state.participantes],
      };
    case "ELIMINAR":
      return {
        ...state,
        participantes: state.participantes.filter((p) => p.id !== action.payload),
      };
    case "EDITAR":
      return {
        ...state,
        participantes: state.participantes.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
        participanteEnEdicion: null, // Limpiamos edición después de guardar
      };
    case "RESET":
      return {
        ...state,
        participantes: [],
      };
    case "SELECCIONAR_EDICION":
      return {
        ...state,
        participanteEnEdicion: action.payload,
      };
    default:
      return state;
  }
};
