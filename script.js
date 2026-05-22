const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));

const commonOptions = {
  responsive: true,
  plugins: { legend: { labels: { color: '#cbd5e1' } } },
  scales: {
    x: { ticks: { color: '#cbd5e1' }, grid: { color: 'rgba(148,163,184,0.12)' } },
    y: { ticks: { color: '#cbd5e1' }, grid: { color: 'rgba(148,163,184,0.12)' } }
  }
};

const severityCtx = document.getElementById('severityChart');
if (severityCtx) {
  new Chart(severityCtx, {
    type: 'bar',
    data: {
      labels: ['Baja', 'Media', 'Alta', 'Crítica'],
      datasets: [{
        label: 'Eventos',
        data: [70, 40, 22, 10],
        backgroundColor: ['#38bdf8', '#a78bfa', '#f97316', '#ef4444'],
        borderRadius: 10
      }]
    },
    options: commonOptions
  });
}

const rulesCtx = document.getElementById('rulesChart');
if (rulesCtx) {
  new Chart(rulesCtx, {
    type: 'bar',
    data: {
      labels: ['Proceso sospechoso', 'Reinicio servicio crítico', 'Login fallido', 'Conexión puerto inusual', 'Archivo sensible'],
      datasets: [{
        label: 'Riesgo promedio',
        data: [6.14, 6.04, 5.22, 4.88, 4.24],
        backgroundColor: '#22c55e',
        borderRadius: 10
      }]
    },
    options: {
      ...commonOptions,
      indexAxis: 'y'
    }
  });
}
