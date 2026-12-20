const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const AUTH_HEADER = 'Basic ' + btoa('coalition:skills-test');

const UP_ARROW = '<svg width="10" height="6" viewBox="0 0 10 6" fill="#072635"><path d="M5 0L10 6H0L5 0Z"/></svg>';
const DOWN_ARROW = '<svg width="10" height="6" viewBox="0 0 10 6" fill="#072635"><path d="M5 6L0 0H10L5 6Z"/></svg>';
const DOTS_ICON = '<svg width="18" height="4" viewBox="0 0 18 4" fill="#072635"><circle cx="2" cy="2" r="1.8"/><circle cx="9" cy="2" r="1.8"/><circle cx="16" cy="2" r="1.8"/></svg>';
const DOWNLOAD_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#072635" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';

function formatDob(dateStr) {
  if (!dateStr) return '--';
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  const dateObj = isoMatch
    ? new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]))
    : new Date(dateStr);

  if (Number.isNaN(dateObj.getTime())) return dateStr;

  return dateObj.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

function setLevelBadge(el, levelText) {
  if (!levelText) {
    el.textContent = '--';
    return;
  }
  const lower = levelText.toLowerCase();
  if (lower.includes('higher')) {
    el.innerHTML = `${UP_ARROW}<span>${levelText}</span>`;
  } else if (lower.includes('lower')) {
    el.innerHTML = `${DOWN_ARROW}<span>${levelText}</span>`;
  } else {
    el.textContent = levelText;
  }
}

function renderChart(history) {
  const recentSix = history.slice(0, 6).reverse();
  const labels = recentSix.map(entry => `${entry.month.slice(0, 3)}, ${entry.year}`);
  const systolicPoints = recentSix.map(entry => entry.blood_pressure.systolic.value);
  const diastolicPoints = recentSix.map(entry => entry.blood_pressure.diastolic.value);

  const ctx = document.getElementById('bpChart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Systolic',
          data: systolicPoints,
          borderColor: '#E66FD2',
          backgroundColor: '#E66FD2',
          borderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 7,
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 1.5,
          tension: 0.4
        },
        {
          label: 'Diastolic',
          data: diastolicPoints,
          borderColor: '#8C6FE6',
          backgroundColor: '#8C6FE6',
          borderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 7,
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 1.5,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#072635',
          titleFont: { family: 'Manrope', size: 12 },
          bodyFont: { family: 'Manrope', size: 12 },
          padding: 10
        }
      },
      scales: {
        x: {
          border: { display: false },
          grid: { display: false },
          ticks: {
            color: '#072635',
            font: { family: 'Manrope', size: 12 }
          }
        },
        y: {
          min: 60,
          max: 180,
          border: { display: false },
          grid: { color: '#CBC8D4' },
          ticks: {
            stepSize: 20,
            color: '#072635',
            font: { family: 'Manrope', size: 12 }
          }
        }
      }
    }
  });
}

async function fetchPatientDashboard() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: AUTH_HEADER
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const patients = await response.json();
    const jessica = patients.find(p => p.name === 'Jessica Taylor');

    if (!jessica) {
      throw new Error('Jessica Taylor not found in response');
    }

    const listEl = document.getElementById('patientList');
    listEl.innerHTML = '';
    patients.forEach(p => {
      const li = document.createElement('li');
      li.className = p.name === 'Jessica Taylor' ? 'patient-item active' : 'patient-item';
      li.innerHTML = `
        <div class="patient-left">
          <img src="${p.profile_picture}" alt="${p.name}" loading="lazy">
          <div>
            <p class="patient-name">${p.name}</p>
            <p class="patient-sub">${p.gender}, ${p.age}</p>
          </div>
        </div>
        ${DOTS_ICON}
      `;
      listEl.appendChild(li);
    });

    const avatar = document.getElementById('pAvatar');
    avatar.src = jessica.profile_picture;
    avatar.alt = jessica.name;

    document.getElementById('pName').textContent = jessica.name;
    document.getElementById('pDob').textContent = formatDob(jessica.date_of_birth);
    document.getElementById('pGender').textContent = jessica.gender;
    document.getElementById('pPhone').textContent = jessica.phone_number;
    document.getElementById('pEmergency').textContent = jessica.emergency_contact;
    document.getElementById('pInsurance').textContent = jessica.insurance_type;

    const latest = jessica.diagnosis_history[0];
    document.getElementById('sysVal').textContent = latest.blood_pressure.systolic.value;
    setLevelBadge(document.getElementById('sysLevel'), latest.blood_pressure.systolic.levels);

    document.getElementById('diaVal').textContent = latest.blood_pressure.diastolic.value;
    setLevelBadge(document.getElementById('diaLevel'), latest.blood_pressure.diastolic.levels);

    document.getElementById('respVal').textContent = `${latest.respiratory_rate.value} bpm`;
    setLevelBadge(document.getElementById('respLevel'), latest.respiratory_rate.levels);

    document.getElementById('tempVal').textContent = `${latest.temperature.value}°F`;
    setLevelBadge(document.getElementById('tempLevel'), latest.temperature.levels);

    document.getElementById('hrVal').textContent = `${latest.heart_rate.value} bpm`;
    setLevelBadge(document.getElementById('hrLevel'), latest.heart_rate.levels);

    renderChart(jessica.diagnosis_history);

    const diagBody = document.getElementById('diagBody');
    diagBody.innerHTML = '';
    jessica.diagnostic_list.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.name}</td>
        <td>${item.description}</td>
        <td>${item.status}</td>
      `;
      diagBody.appendChild(tr);
    });

    const labList = document.getElementById('labList');
    labList.innerHTML = '';
    jessica.lab_results.forEach(result => {
      const li = document.createElement('li');
      li.className = 'lab-row';
      li.innerHTML = `<span>${result}</span>${DOWNLOAD_ICON}`;
      labList.appendChild(li);
    });
  } catch (err) {
    console.error('Error loading dashboard:', err);
    document.getElementById('patientList').innerHTML =
      '<li class="status-msg">Could not load patient data. Please check your connection.</li>';
  }
}

fetchPatientDashboard();