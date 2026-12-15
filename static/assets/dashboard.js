new Chart(document.getElementById('revenueChart'), {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Revenue',
      data: [3.2, 4.0, 4.8, 5.1, 6.7, 7.4, 8.9],
      borderColor: '#60a5fa',
      backgroundColor: 'rgba(96,165,250,0.15)',
      borderWidth: 3,
      fill: true,
      tension: 0.35
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#cbd5e1' }, grid: { color: 'rgba(148,163,184,0.12)' } },
      y: { ticks: { color: '#cbd5e1' }, grid: { color: 'rgba(148,163,184,0.12)' } }
    }
  }
});

new Chart(document.getElementById('mixChart'), {
  type: 'doughnut',
  data: {
    labels: ['Premium', 'Standard', 'Enterprise', 'Services'],
    datasets: [{
      data: [42, 28, 20, 10],
      backgroundColor: ['#60a5fa', '#34d399', '#a78bfa', '#fbbf24']
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1' } } }
  }
});

new Chart(document.getElementById('regionChart'), {
  type: 'bar',
  data: {
    labels: ['North', 'South', 'East', 'West', 'Central'],
    datasets: [{
      label: 'Sales',
      data: [8.2, 7.4, 9.1, 6.8, 5.9],
      backgroundColor: ['#60a5fa', '#34d399', '#a78bfa', '#fbbf24', '#f472b6']
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#cbd5e1' }, grid: { display: false } },
      y: { ticks: { color: '#cbd5e1' }, grid: { color: 'rgba(148,163,184,0.12)' } }
    }
  }
});
