// =======================
// APP STATE
// =======================
const appState = {
  minutes: 10,
  moment: "commuting",
  energy: "medium",
  topics: ["Startups"]
};

// =======================
// SCREEN NAVIGATION
// =======================
function go(screenId) {
  const screens = document.querySelectorAll('.screen');

  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  const target = document.getElementById(screenId);

  if (!target) {
    console.warn("Screen not found:", screenId);
    return;
  }

  target.classList.add('active');
  window.scrollTo(0, 0);
}

// =======================
// ONBOARDING - TIME
// =======================
function obTime(minutes, element) {
  appState.minutes = minutes;

  const display = document.getElementById('ob-time');
  if (display) display.innerText = minutes;

  document.querySelectorAll('#s-ob1 .pill')
    .forEach(p => p.classList.remove('on'));

  element.classList.add('on');
}

// =======================
// MOMENT SELECTION
// =======================
document.addEventListener('DOMContentLoaded', () => {

  const momentCards = document.querySelectorAll('#s-ob2 .moment-card');

  momentCards.forEach(card => {
    card.addEventListener('click', () => {
      momentCards.forEach(c => c.classList.remove('on'));
      card.classList.add('on');

      appState.moment = card.querySelector('.moment-title')?.innerText || "unknown";
    });
  });

  // =======================
  // ENERGY SELECTION
  // =======================
  const energyCards = document.querySelectorAll('#s-ob3 .moment-card');

  energyCards.forEach(card => {
    card.addEventListener('click', () => {
      energyCards.forEach(c => c.classList.remove('on'));
      card.classList.add('on');

      appState.energy = card.querySelector('.moment-title')?.innerText || "medium";
    });
  });

  // =======================
  // TOPICS (MULTI SELECT)
  // =======================
  const topics = document.querySelectorAll('#s-ob4 .pill[data-g="topic"]');

  topics.forEach(topic => {
    topic.addEventListener('click', () => {
      topic.classList.toggle('on');

      const selected = [...topics]
        .filter(t => t.classList.contains('on'))
        .map(t => t.innerText.trim());

      appState.topics = selected;
    });
  });

  // =======================
  // QUICK ENERGY HOME
  // =======================
  const quickEnergy = document.querySelectorAll('#s-home .pill[data-g="qe"]');

  quickEnergy.forEach(pill => {
    pill.addEventListener('click', () => {
      quickEnergy.forEach(p => p.classList.remove('on'));
      pill.classList.add('on');

      appState.energy = pill.innerText.trim();
    });
  });

  // =======================
  // LIBRARY TABS
  // =======================
  const libTabs = document.querySelectorAll('#s-library .pill[data-g="lib"]');

  libTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      libTabs.forEach(t => t.classList.remove('on'));
      tab.classList.add('on');
    });
  });

});

// =======================
// QUICK SESSION (FIXED)
// =======================
function quickGo(minutes, element) {
  appState.minutes = minutes;

  const pills = document.querySelectorAll('#s-home .pill[data-g="qe"]');
  pills.forEach(p => p.classList.remove('on'));

  element.classList.add('on');

  go('s-plan');
}

// =======================
// OPTIONAL: DEBUG
// =======================
function debugState() {
  console.log("APP STATE:", appState);
}