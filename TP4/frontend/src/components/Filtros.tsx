interface FiltrosProps {
  filtroNombre: string;
  setFiltroNombre: (valor: string) => void;
  filtroModalidad: string;
  setFiltroModalidad: (valor: string) => void;
  filtroNivel: string;
  setFiltroNivel: (valor: string) => void;
  onLimpiar: () => void;
}

export const Filtros = ({
  filtroNombre,
  setFiltroNombre,
  filtroModalidad,
  setFiltroModalidad,
  filtroNivel,
  setFiltroNivel,
  onLimpiar
}: FiltrosProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 items-end">
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Buscar..."
          value={filtroNombre}
          onChange={(e) => setFiltroNombre(e.target.value)}
          className="border p-2 rounded"
        />
        <select
          value={filtroModalidad}
          onChange={(e) => setFiltroModalidad(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="Todas">Todas</option>
          <option value="Presencial">Presencial</option>
          <option value="Virtual">Virtual</option>
          <option value="Híbrido">Híbrido</option>
        </select>
        <select
          value={filtroNivel}
          onChange={(e) => setFiltroNivel(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="Todos">Todos</option>
          <option value="Principiante">Principiante</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>
      </div>
      <button 
        onClick={onLimpiar} 
        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 h-10 w-full md:w-auto"
      >
        Limpiar filtros
      </button>
    </div>
  );
};