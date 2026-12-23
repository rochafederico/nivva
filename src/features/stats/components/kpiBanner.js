// Banner del resumen del mes: una tarjeta con un dato por cada KPI, en la moneda principal (spec 007, criterios 15 y 16).
import { kpiCell } from './kpiCell.js';
import { formatMoneda, monedaPrincipal, todasLasMonedas } from '../../../shared/config/monedas.js';

const plural = (n, singular, pluralForm) => `${n} ${n === 1 ? singular : pluralForm}`;

/** Criterio 16: si hay algo cargado en otras monedas, aclara que solo se suma lo de la principal. */
function aclaracion(summary, moneda) {
  const otras = ['ingresos', 'egresos'].some((source) => Object.entries(summary.byCurrency[source] || {})
    .some(([m, valor]) => m !== moneda && Number(valor)));
  if (!otras) return null;
  const nota = document.createElement('p');
  nota.className = 'small text-body-secondary mb-0 mt-2';
  nota.dataset.aclaracion = '';
  nota.textContent = `Solo se suma lo cargado en ${todasLasMonedas().find((m) => m.id === moneda)?.nombre ?? moneda}.`;
  return nota;
}

export function kpiBanner(summary, items, links) {
  const moneda = monedaPrincipal();
  const card = document.createElement('div');
  card.className = 'card kpi-banner rounded-4 shadow-sm';
  const body = document.createElement('div');
  body.className = 'card-body kpi-body px-3 py-2';
  const row = document.createElement('div');
  row.className = 'row row-cols-2 row-cols-md-4 g-2 g-md-3';

  const vencidos = summary.counts?.vencidos || 0;
  for (const item of items) {
    const value = Number(summary.byCurrency[item.source]?.[moneda]) || 0;
    const alert = item.key === 'pendientes' && vencidos ? plural(vencidos, 'vencido', 'vencidos') : '';
    row.appendChild(kpiCell(item, formatMoneda(value, moneda), links[item.key], alert));
  }

  body.appendChild(row);
  const nota = aclaracion(summary, moneda);
  if (nota) body.appendChild(nota);
  card.appendChild(body);
  return card;
}
