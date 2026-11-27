import { useEffect, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

const CLAVE_STORAGE = 'm10-expedientes';

// Ticket 10: carga inicial desde localStorage (si hay datos válidos)
function cargarExpedientes() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (guardado) {
      const datos = JSON.parse(guardado);
      if (Array.isArray(datos)) return datos;
    }
  } catch {
    // Si el JSON está corrupto o no hay acceso, usamos los datos iniciales
  }
  return EXPEDIENTES_INICIALES;
}

const FORMULARIO_VACIO = { nombre: '', nota: '', modulos: '' };

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? 'var(--primary)' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  // Ticket 08: los expedientes pasan a ser estado
  const [expedientes, setExpedientes] = useState(cargarExpedientes);
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [errorForm, setErrorForm] = useState('');

  // Guardado automático cada vez que cambia la lista
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(expedientes));
    } catch {
      // Almacenamiento no disponible: la app sigue funcionando en memoria
    }
  }, [expedientes]);

  const cambiarCampo = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const darDeAlta = (e) => {
    e.preventDefault();
    const nombre = formulario.nombre.trim();
    const nota = Number(formulario.nota);

    if (!nombre) {
      setErrorForm('El nombre completo es obligatorio.');
      return;
    }
    if (formulario.nota === '' || Number.isNaN(nota) || nota < 0 || nota > 10) {
      setErrorForm('La nota debe ser un número entre 0 y 10.');
      return;
    }

    // "DI, psp, AD" -> ['DI', 'PSP', 'AD'] (sin vacíos ni repetidos)
    const modulos = [
      ...new Set(
        formulario.modulos
          .split(',')
          .map((m) => m.trim().toUpperCase())
          .filter(Boolean)
      )
    ];

    const nuevo = { id: Date.now(), nombre, nota, modulos };
    setExpedientes((prev) => [...prev, nuevo]);
    setFormulario(FORMULARIO_VACIO);
    setErrorForm('');
  };

  const restablecerDatos = () => {
    localStorage.removeItem(CLAVE_STORAGE);
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
  };

  // Ticket 07: filtro (aprobados + texto) y ordenación combinados
  const texto = busqueda.trim().toLowerCase();
  const listaVisible = expedientes
    .filter((a) => !soloAprobados || a.nota >= 5)
    .filter((a) => a.nombre.toLowerCase().includes(texto))
    .sort((a, b) => {
      if (orden === 'nota-asc') return a.nota - b.nota;
      if (orden === 'nombre') return a.nombre.localeCompare(b.nombre, 'es');
      return b.nota - a.nota;
    });

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <ResumenKPIs alumnos={listaVisible} />

        <div className="fila-campos" style={{ marginBottom: '0.5rem' }}>
          <div>
            <label htmlFor="buscar-alumno">Buscar alumno por nombre:</label>
            <input
              id="buscar-alumno"
              type="search"
              className="input"
              placeholder="Ej.: Lucía"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="ordenar-select">Ordenar por:</label>
            <select
              id="ordenar-select"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="nota-desc">Nota (mayor a menor)</option>
              <option value="nota-asc">Nota (menor a mayor)</option>
              <option value="nombre">Nombre (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>
          <button type="button" className="btn btn-danger" onClick={restablecerDatos}>
            Restablecer datos iniciales
          </button>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        {listaVisible.length === 0 ? (
          <p className="msg msg-info">No se encontraron expedientes con esos criterios</p>
        ) : (
          <div className="grid-2">
            {listaVisible.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>

      <section className="card">
        <h2>Alta de nuevo expediente</h2>
        <form onSubmit={darDeAlta} className="form-alta" noValidate>
          <div>
            <label htmlFor="alta-nombre">Nombre completo *</label>
            <input
              id="alta-nombre"
              name="nombre"
              type="text"
              className="input"
              placeholder="Ej.: Elena Martínez"
              value={formulario.nombre}
              onChange={cambiarCampo}
              required
            />
          </div>
          <div>
            <label htmlFor="alta-nota">Nota (0 - 10) *</label>
            <input
              id="alta-nota"
              name="nota"
              type="number"
              className="input"
              min="0"
              max="10"
              step="0.1"
              placeholder="Ej.: 7.5"
              value={formulario.nota}
              onChange={cambiarCampo}
              required
            />
          </div>
          <div>
            <label htmlFor="alta-modulos">Módulos (separados por comas)</label>
            <input
              id="alta-modulos"
              name="modulos"
              type="text"
              className="input"
              placeholder="Ej.: DI, PSP, AD"
              value={formulario.modulos}
              onChange={cambiarCampo}
            />
          </div>
          <div className="form-alta-boton">
            <button type="submit" className="btn">Dar de alta</button>
          </div>
        </form>
        {errorForm && (
          <p role="alert" className="msg msg-error">{errorForm}</p>
        )}
      </section>
    </>
  );
}
