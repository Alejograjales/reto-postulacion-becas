import { useState } from 'react';
import '../App.css';

function PostulacionBeca() {
  
  const [datos, setDatos] = useState({
    nombre: '',
    promedio: '',
    estrato: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatos({
      ...datos,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      'Postulación registrada\n' +
      'Nombre: ' + datos.nombre + '\n' +
      'Promedio: ' + datos.promedio + '\n' +
      'Estrato: ' + datos.estrato
    );

    setDatos({ nombre: '', promedio: '', estrato: '' });
  };

  
  const promedioNum = Number(datos.promedio);
  const promedioBajo = datos.promedio !== '' && promedioNum < 3.5;

  
  const botonBloqueado =
    datos.nombre === '' ||
    datos.promedio === '' ||
    datos.estrato === '' ||
    promedioBajo;

  return (
    <div className="postulacion-container">
      <h2>Postulación a Becas Académicas</h2>
      <p>Completa los datos del estudiante para evaluar su postulación.</p>

      <form onSubmit={handleSubmit}>
        <div className="campo">
          <label>Nombre del estudiante</label>
          <input
            type="text"
            name="nombre"
            value={datos.nombre}
            onChange={handleChange}
          />
        </div>

        <div className="campo">
          <label>Promedio acumulado</label>
          <input
            type="number"
            step="0.1"
            name="promedio"
            value={datos.promedio}
            onChange={handleChange}
          />
        </div>

        <div className="campo">
          <label>Estrato socioeconómico</label>
          <select name="estrato" value={datos.estrato} onChange={handleChange}>
            <option value="">Selecciona un estrato</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
          </select>
        </div>

        {promedioBajo && (
          <p className="aviso">
            Atención: El promedio mínimo postulación es 3.5. El botón de envío
            permanecerá bloqueado.
          </p>
        )}

        <button type="submit" disabled={botonBloqueado}>
          Enviar postulación
        </button>
      </form>
    </div>
  );
}

export default PostulacionBeca;