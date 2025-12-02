let allExercises = [];

async function loadExercises() {
  try {
    const response = await fetch('/api/exercises');
    allExercises = await response.json(); // Store globally

    renderExercises(allExercises);
  } catch (err) {
    console.error('Failed to load exercises:', err);
    document.getElementById('exercises-grid').innerHTML = 
      '<p style="text-align:center;color:#ff6b6b;">❌ Failed to load exercises.</p>';
  }
}

function filterExercises() {
  const filter = document.getElementById('muscle-filter').value;
  const filtered = filter 
    ? allExercises.filter(ex => ex.muscle_group === filter)
    : allExercises;
  
  renderExercises(filtered);
}

function renderExercises(exercises) {
  const grid = document.getElementById('exercises-grid');
  grid.innerHTML = '';

  exercises.forEach(ex => {
    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.innerHTML = `
      <div class="card-content">
        <img src="assets/${ex.image}" alt="${ex.name}" />
        <div class="card-footer">${ex.name.toUpperCase()}</div>
      </div>
    `;
     
    card.addEventListener('click', async () => {
      const detailRes = await fetch(`/api/exercises/${ex.id}`);
      const exercise = await detailRes.json();

      let infoCard = document.getElementById(`info-card-${exercise.id}`);
      if (!infoCard) {
        infoCard = document.createElement('div');
        infoCard.id = `info-card-${exercise.id}`;
        infoCard.className = 'exercise-info-card';
        infoCard.innerHTML = `
          <h3>${exercise.name}</h3>
          <p><strong>Muscle Group:</strong> ${exercise.muscle_group}</p>
          <p><strong>Description:</strong> ${exercise.description}</p>
          <button onclick="document.getElementById('info-card-${exercise.id}').remove()">Close</button>
        `;
        grid.insertBefore(infoCard, card.nextSibling);
      }
    });

    grid.appendChild(card);
  });
}

// Event listeners
document.getElementById('btn-exercises').addEventListener('click', loadExercises);
document.getElementById('btn-programs').addEventListener('click', () => {
  document.querySelector('.programs-section').scrollIntoView({ 
    behavior: 'smooth' 
  });
});
document.getElementById('btn-macros').addEventListener('click', () => {
  window.open('https://www.calculator.net/macro-calculator.html', '_blank');
});
document.getElementById('search-bar').addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  document.querySelectorAll('.exercise-card').forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(term) ? 'block' : 'none';
  });
});

// Initial load
document.addEventListener('DOMContentLoaded', loadExercises);