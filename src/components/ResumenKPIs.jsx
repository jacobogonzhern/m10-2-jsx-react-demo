// Ticket 09: cuadro de mando reutilizable.
// Recibe por props la lista de alumnos que se está mostrando y calcula los indicadores.
export default function ResumenKPIs({ alumnos }) {
  const total = alumnos.length;
  const notaMedia = total > 0 ? alumnos.reduce((suma, a) => suma + a.nota, 0) / total : 0;
  const aprobados = alumnos.filter((a) => a.nota >= 5).length;
  const porcentajeAprobados = total > 0 ? (aprobados / total) * 100 : 0;

  const tarjetas = [
    { id: 'total', titulo: 'Total de alumnos', valor: total },
    { id: 'media', titulo: 'Nota media del grupo', valor: notaMedia.toFixed(2) },
    { id: 'aprobados', titulo: 'Porcentaje de aprobados', valor: `${porcentajeAprobados.toFixed(0)} %` }
  ];

  return (
    <div className="kpi-grid">
      {tarjetas.map((t) => (
        <div key={t.id} className="kpi">
          <span className="kpi-titulo">{t.titulo}</span>
          <strong className="kpi-valor">{t.valor}</strong>
        </div>
      ))}
    </div>
  );
}
