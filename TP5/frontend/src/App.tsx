import { useContext, useState } from 'react';
import { Formulario } from './components/Formulario';
import { ListaParticipantes } from './components/ListaParticipantes';
import { Filtros } from './components/Filtros';
import { ParticipantesContext } from './context/ParticipantesContext';

function App() {
  const context = useContext(ParticipantesContext);
  
  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroModalidad, setFiltroModalidad] = useState('Todas');
  const [filtroNivel, setFiltroNivel] = useState('Todos');

  if (!context) return null; // Esperando provider

  const { state, resetear } = context;
  const participantes = state.participantes;

  const limpiarFiltros = () => {
    setFiltroNombre('');
    setFiltroModalidad('Todas');
    setFiltroNivel('Todos');
  };

  const resetearDatos = () => {
    if (confirm('¿Estás seguro que deseas eliminar todos los datos? Esto no se puede deshacer.')) {
      resetear();
      limpiarFiltros();
    }
  };

  const participantesFiltrados = participantes.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(filtroNombre.toLowerCase());
    const coincideModalidad = filtroModalidad === 'Todas' || p.modalidad === filtroModalidad;
    const coincideNivel = filtroNivel === 'Todos' || p.nivel === filtroNivel;
    
    return coincideNombre && coincideModalidad && coincideNivel;
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6 bg-green-500 text-white py-4 rounded shadow">
        Registro de Participantes
      </h1>

      <div className="flex justify-between items-center mb-6">
        <p className="font-semibold text-lg text-gray-700">
          Mostrando {participantesFiltrados.length} de {participantes.length} participantes
        </p>

        {participantes.length > 0 && (
          <button 
            onClick={resetearDatos}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-medium"
          >
            Resetear datos
          </button>
        )}
      </div>

      <div className="mb-8">
        <Formulario />
      </div>

      <hr className="my-8" />

      <Filtros 
        filtroNombre={filtroNombre}
        setFiltroNombre={setFiltroNombre}
        filtroModalidad={filtroModalidad}
        setFiltroModalidad={setFiltroModalidad}
        filtroNivel={filtroNivel}
        setFiltroNivel={setFiltroNivel}
        onLimpiar={limpiarFiltros}
      />

      <ListaParticipantes 
        participantes={participantesFiltrados} 
      />
    </div>
  );
}

export default App;