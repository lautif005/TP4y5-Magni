import { useState, useContext, useEffect } from 'react';
import { Participante } from '../models/Participante';
import { ParticipantesContext } from '../context/ParticipantesContext';

export const Formulario = () => {
  const context = useContext(ParticipantesContext);
  
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    edad: '',
    pais: 'Argentina',
    modalidad: 'Presencial',
    tecnologias: [] as string[],
    nivel: 'Principiante',
    aceptaTerminos: false,
  });

  if (!context) return null;
  const { state, agregar, editar, seleccionarEdicion } = context;

  useEffect(() => {
    if (state.participanteEnEdicion) {
      setFormData({
        nombre: state.participanteEnEdicion.nombre,
        email: state.participanteEnEdicion.email,
        edad: state.participanteEnEdicion.edad.toString(),
        pais: state.participanteEnEdicion.pais,
        modalidad: state.participanteEnEdicion.modalidad,
        tecnologias: state.participanteEnEdicion.tecnologias || [],
        nivel: state.participanteEnEdicion.nivel,
        aceptaTerminos: state.participanteEnEdicion.aceptaTerminos,
      });
    } else {
      setFormData({
        nombre: '', email: '', edad: '', pais: 'Argentina', modalidad: 'Presencial',
        tecnologias: [], nivel: 'Principiante', aceptaTerminos: false,
      });
    }
  }, [state.participanteEnEdicion]);

  const paises = ['Argentina', 'Chile', 'Uruguay', 'México', 'España'];
  const modalidades = ['Presencial', 'Virtual', 'Híbrido'];
  const listaTecnologias = ['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'];
  const niveles = ['Principiante', 'Intermedio', 'Avanzado'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox' && name === 'aceptaTerminos') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleTecnologiasChange = (tech: string) => {
    setFormData((prev) => {
      if (prev.tecnologias.includes(tech)) {
        return { ...prev, tecnologias: prev.tecnologias.filter((t) => t !== tech) };
      } else {
        return { ...prev, tecnologias: [...prev.tecnologias, tech] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.email || !formData.edad || !formData.aceptaTerminos) {
      alert("Por favor completá los campos obligatorios y aceptá los términos.");
      return;
    }

    const participanteData = {
      nombre: formData.nombre,
      email: formData.email,
      edad: Number(formData.edad),
      pais: formData.pais,
      modalidad: formData.modalidad,
      tecnologias: formData.tecnologias,
      nivel: formData.nivel,
      aceptaTerminos: formData.aceptaTerminos
    };

    if (state.participanteEnEdicion) {
      editar(state.participanteEnEdicion.id, participanteData);
      seleccionarEdicion(null); // Limpiamos selección al guardar
    } else {
      agregar(participanteData);
    }

    setFormData({
      nombre: '', email: '', edad: '', pais: 'Argentina', modalidad: 'Presencial',
      tecnologias: [], nivel: 'Principiante', aceptaTerminos: false,
    });
  };

  const cancelarEdicion = () => {
    seleccionarEdicion(null);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 shadow rounded relative">
      {state.participanteEnEdicion && (
        <div className="absolute top-0 left-0 bg-yellow-100 text-yellow-800 px-4 py-1 rounded-br rounded-tl font-bold text-sm">
          Modo Edición
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Nombre</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} className="border p-2 rounded" required />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="border p-2 rounded" required />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1">Edad</label>
          <input type="number" name="edad" value={formData.edad} onChange={handleChange} className="border p-2 rounded" required min="1" />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1">País</label>
          <select name="pais" value={formData.pais} onChange={handleChange} className="border p-2 rounded">
            {paises.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

      </div>

      <div className="mt-4">
        <label className="font-semibold mb-2 block">Modalidad</label>
        <div className="flex gap-4">
          {modalidades.map(mod => (
            <label key={mod} className="flex items-center gap-1">
              <input type="radio" name="modalidad" value={mod} checked={formData.modalidad === mod} onChange={handleChange} />
              {mod}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="font-semibold mb-2 block">Tecnologías</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {listaTecnologias.map(tech => (
            <label key={tech} className="flex items-center gap-1">
              <input type="checkbox" checked={formData.tecnologias.includes(tech)} onChange={() => handleTecnologiasChange(tech)} />
              {tech}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="font-semibold mb-1 block">Nivel</label>
        <select name="nivel" value={formData.nivel} onChange={handleChange} className="border p-2 rounded w-full md:w-1/2">
          {niveles.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      <div className="mt-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="aceptaTerminos" checked={formData.aceptaTerminos} onChange={handleChange} required />
          Acepto los términos y condiciones del evento
        </label>
      </div>

      <div className="mt-6 flex gap-2">
        <button type="submit" className={`px-4 py-2 rounded text-white ${state.participanteEnEdicion ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
          {state.participanteEnEdicion ? 'Actualizar Participante' : 'Registrar Participante'}
        </button>
        
        {state.participanteEnEdicion && (
          <button type="button" onClick={cancelarEdicion} className="px-4 py-2 rounded text-gray-700 bg-gray-200 hover:bg-gray-300">
            Cancelar
          </button>
        )}
      </div>

    </form>
  );
};