import { useState, useContext } from 'react';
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
  const { agregar } = context;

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

    const nuevoParticipante = new Participante(
      Date.now(), // Postgres sobreescribe este ID ya que pusimos SERIAL PRIMARY KEY o lo ignorará, pero se lo mandamos para que type asigne. Wait, Omit<Participante, 'id'> se encarga.
      formData.nombre,
      formData.email,
      Number(formData.edad),
      formData.pais,
      formData.modalidad,
      formData.tecnologias,
      formData.nivel,
      formData.aceptaTerminos
    );

    // Context method expect Omit<Participante,'id'>
    agregar({
      nombre: nuevoParticipante.nombre,
      email: nuevoParticipante.email,
      edad: nuevoParticipante.edad,
      pais: nuevoParticipante.pais,
      modalidad: nuevoParticipante.modalidad,
      tecnologias: nuevoParticipante.tecnologias,
      nivel: nuevoParticipante.nivel,
      aceptaTerminos: nuevoParticipante.aceptaTerminos
    });

    setFormData({
      nombre: '', email: '', edad: '', pais: 'Argentina', modalidad: 'Presencial',
      tecnologias: [], nivel: 'Principiante', aceptaTerminos: false,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 shadow rounded">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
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

      <button type="submit" className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Registrar Participante
      </button>

    </form>
  );
};