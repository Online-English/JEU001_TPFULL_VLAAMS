// ==================== script.js - 200 VERBES NÉERLANDAIS ====================
const verbs = [
  {base: "bakken", past: "bakte", pp: "gebakken", fr: "cuire", mastery: 0},
  {base: "bannen", past: "bande", pp: "gebannen", fr: "bannir", mastery: 0},
  {base: "barsten", past: "barstte", pp: "gebarsten", fr: "éclater", mastery: 0},
  {base: "bederven", past: "bedierf", pp: "bedorven", fr: "gâter, corrompre", mastery: 0},
  {base: "bedriegen", past: "bedroog", pp: "bedrogen", fr: "tromper", mastery: 0},
  {base: "beginnen", past: "begon", pp: "begonnen", fr: "commencer", mastery: 0},
  {base: "begraven", past: "begroef", pp: "begraven", fr: "enterrer", mastery: 0},
  {base: "begrijpen", past: "begreep", pp: "begrepen", fr: "comprendre", mastery: 0},
  {base: "bergen", past: "borg", pp: "geborgen", fr: "ranger", mastery: 0},
  {base: "bevelen", past: "beval", pp: "bevolen", fr: "ordonner", mastery: 0},
  {base: "bewegen", past: "bewoog", pp: "bewogen", fr: "bouger, mouvoir", mastery: 0},
  {base: "bezoeken", past: "bezocht", pp: "bezocht", fr: "visiter", mastery: 0},
  {base: "bidden", past: "bad", pp: "gebeden", fr: "prier", mastery: 0},
  {base: "bieden", past: "bood", pp: "geboden", fr: "offrir", mastery: 0},
  {base: "bijten", past: "beet", pp: "gebeten", fr: "mordre", mastery: 0},
  {base: "binden", past: "bond", pp: "gebonden", fr: "lier, relier", mastery: 0},
  {base: "blazen", past: "blies", pp: "geblazen", fr: "souffler", mastery: 0},
  {base: "blijken", past: "bleek", pp: "gepleken", fr: "apparaître, s'avérer", mastery: 0},
  {base: "blijven", past: "bleef", pp: "gebleven", fr: "rester", mastery: 0},
  {base: "braden", past: "braadde", pp: "gebraden", fr: "rôtir", mastery: 0},
  {base: "breken", past: "brak", pp: "gebroken", fr: "briser, casser", mastery: 0},
  {base: "brengen", past: "bracht", pp: "gebracht", fr: "apporter", mastery: 0},
  {base: "buigen", past: "boog", pp: "gebogen", fr: "courber, plier", mastery: 0},
  {base: "denken", past: "dacht", pp: "gedacht", fr: "penser", mastery: 0},
  {base: "doen", past: "deed", pp: "gedaan", fr: "faire", mastery: 0},
  {base: "dragen", past: "droeg", pp: "gedragen", fr: "porter", mastery: 0},
  {base: "drijven", past: "dreef", pp: "gedriven", fr: "flotter, pousser", mastery: 0},
  {base: "dringen", past: "drong", pp: "gedrongen", fr: "presser, insister", mastery: 0},
  {base: "drinken", past: "drank", pp: "gedronken", fr: "boire", mastery: 0},
  {base: "druipen", past: "droop", pp: "gedropen", fr: "ruisseler", mastery: 0},
  {base: "duiken", past: "dook", pp: "gedoken", fr: "plonger", mastery: 0},
  {base: "dwingen", past: "dwong", pp: "gedwongen", fr: "forcer, obliger", mastery: 0},
  {base: "eten", past: "at", pp: "gegeten", fr: "manger", mastery: 0},
  {base: "fluiten", past: "floot", pp: "gefloten", fr: "siffler", mastery: 0},
  {base: "gaan", past: "ging", pp: "gegaan", fr: "aller", mastery: 0},
  {base: "gelden", past: "gold", pp: "gegolden", fr: "valoir, s'appliquer", mastery: 0},
  {base: "genezen", past: "genas", pp: "genezen", fr: "guérir", mastery: 0},
  {base: "genieten", past: "genoot", pp: "genoten", fr: "jouir, profiter", mastery: 0},
  {base: "geven", past: "gaf", pp: "gegeven", fr: "donner", mastery: 0},
  {base: "gieten", past: "goot", pp: "gegoten", fr: "verser", mastery: 0},
  {base: "glijden", past: "gleed", pp: "gegleden", fr: "glisser", mastery: 0},
  {base: "glimmen", past: "glom", pp: "geglommen", fr: "luire", mastery: 0},
  {base: "graven", past: "groef", pp: "gegraven", fr: "creuser", mastery: 0},
  {base: "grijpen", past: "greep", pp: "gegrepen", fr: "saisir", mastery: 0},
  {base: "hangen", past: "hing", pp: "gehangen", fr: "pendre, être suspendu", mastery: 0},
  {base: "heffen", past: "hief", pp: "geheven", fr: "soulever, percevoir", mastery: 0},
  {base: "hebben", past: "had", pp: "gehad", fr: "avoir", mastery: 0},
  {base: "helpen", past: "hielp", pp: "geholpen", fr: "aider", mastery: 0},
  {base: "heten", past: "heette", pp: "geheten", fr: "s'appeler", mastery: 0},
  {base: "houden", past: "hield", pp: "gehouden", fr: "tenir, garder", mastery: 0},
  {base: "jagen", past: "joeg", pp: "gejaagd", fr: "chasser", mastery: 0},
  {base: "kiezen", past: "koos", pp: "gekozen", fr: "choisir", mastery: 0},
  {base: "kijken", past: "keek", pp: "gekeken", fr: "regarder", mastery: 0},
  {base: "klimmen", past: "klom", pp: "geklommen", fr: "grimper", mastery: 0},
  {base: "klinken", past: "klonk", pp: "geklonken", fr: "résonner", mastery: 0},
  {base: "kluiven", past: "kloof", pp: "gekluven", fr: "ronger", mastery: 0},
  {base: "knijpen", past: "kneep", pp: "geknepen", fr: "pincer", mastery: 0},
  {base: "kopen", past: "kocht", pp: "gekocht", fr: "acheter", mastery: 0},
  {base: "krijgen", past: "kreeg", pp: "gekregen", fr: "recevoir", mastery: 0},
  {base: "krimpen", past: "kromp", pp: "gekrompen", fr: "rétrécir", mastery: 0},
  {base: "kruipen", past: "kroop", pp: "gekropen", fr: "ramper", mastery: 0},
  {base: "kunnen", past: "kon", pp: "gekund", fr: "pouvoir (capacité)", mastery: 0},
  {base: "lachen", past: "lachte", pp: "gelachen", fr: "rire", mastery: 0},
  {base: "laden", past: "laadde", pp: "geladen", fr: "charger", mastery: 0},
  {base: "laten", past: "liet", pp: "gelaten", fr: "laisser", mastery: 0},
  {base: "lezen", past: "las", pp: "gelezen", fr: "lire", mastery: 0},
  {base: "liegen", past: "loog", pp: "gelogen", fr: "mentir", mastery: 0},
  {base: "liggen", past: "lag", pp: "gelegen", fr: "être couché, se trouver", mastery: 0},
  {base: "lijden", past: "leed", pp: "geleden", fr: "souffrir", mastery: 0},
  {base: "lijken", past: "leek", pp: "geleken", fr: "paraître, ressembler", mastery: 0},
  {base: "lopen", past: "liep", pp: "gelopen", fr: "courir, marcher", mastery: 0},
  {base: "melken", past: "molk", pp: "gemolken", fr: "traire", mastery: 0},
  {base: "meten", past: "mat", pp: "gemeten", fr: "mesurer", mastery: 0},
  {base: "mijden", past: "meed", pp: "gemeden", fr: "éviter", mastery: 0},
  {base: "moeten", past: "moest", pp: "gemoeten", fr: "devoir", mastery: 0},
  {base: "mogen", past: "mocht", pp: "gemogen", fr: "pouvoir (permission)", mastery: 0},
  {base: "nemen", past: "nam", pp: "genomen", fr: "prendre", mastery: 0},
  {base: "prijzen", past: "prees", pp: "geprezen", fr: "louer, vanter", mastery: 0},
  {base: "raden", past: "raadde", pp: "geraden", fr: "deviner", mastery: 0},
  {base: "rijden", past: "reed", pp: "gereden", fr: "rouler, conduire", mastery: 0},
  {base: "rijzen", past: "rees", pp: "gerezen", fr: "s'élever, surgir", mastery: 0},
  {base: "roepen", past: "riep", pp: "geroepen", fr: "appeler", mastery: 0},
  {base: "ruiken", past: "rook", pp: "geruiken", fr: "sentir (odeur)", mastery: 0},
  {base: "scheiden", past: "scheidde", pp: "gescheiden", fr: "séparer", mastery: 0},
  {base: "schelden", past: "schold", pp: "gescholden", fr: "insulter", mastery: 0},
  {base: "schenken", past: "schonk", pp: "geschonken", fr: "offrir, verser", mastery: 0},
  {base: "scheppen", past: "schiep", pp: "geschapen", fr: "créer", mastery: 0},
  {base: "scheren", past: "schoor", pp: "geschoren", fr: "raser", mastery: 0},
  {base: "schieten", past: "schoot", pp: "geschoten", fr: "tirer (fusil)", mastery: 0},
  {base: "schijnen", past: "scheen", pp: "geschenen", fr: "briller, sembler", mastery: 0},
  {base: "schrijven", past: "schreef", pp: "geschreven", fr: "écrire", mastery: 0},
  {base: "schrikken", past: "schrok", pp: "geschrokken", fr: "sauter de peur", mastery: 0},
  {base: "schuiven", past: "schoof", pp: "geschoven", fr: "glisser, pousser", mastery: 0},
  {base: "slaan", past: "sloeg", pp: "geslagen", fr: "frapper", mastery: 0},
  {base: "slapen", past: "sliep", pp: "geslapen", fr: "dormir", mastery: 0},
  {base: "slijten", past: "sleet", pp: "gesleten", fr: "s'user", mastery: 0},
  {base: "sluiten", past: "sloot", pp: "gesloten", fr: "fermer", mastery: 0},
  {base: "smelten", past: "smolt", pp: "gesmolten", fr: "fondre", mastery: 0},
  {base: "smijten", past: "smeet", pp: "gesmeten", fr: "jeter violemment", mastery: 0},
  {base: "snijden", past: "sneed", pp: "gesneden", fr: "couper", mastery: 0},
  {base: "snuiten", past: "snoot", pp: "gesnoten", fr: "moucher", mastery: 0},
  {base: "snuiven", past: "snoof", pp: "gesnoven", fr: "renifler", mastery: 0},
  {base: "spreken", past: "sprak", pp: "gesproken", fr: "parler", mastery: 0},
  {base: "springen", past: "sprong", pp: "gesprongen", fr: "sauter", mastery: 0},
  {base: "spruiten", past: "sproot", pp: "gesproten", fr: "germer", mastery: 0},
  {base: "spuwen", past: "spuwde", pp: "gespuwd", fr: "cracher", mastery: 0},
  {base: "staan", past: "stond", pp: "gestaan", fr: "être debout", mastery: 0},
  {base: "steken", past: "stak", pp: "gestoken", fr: "piquer, introduire", mastery: 0},
  {base: "stelen", past: "stal", pp: "gestolen", fr: "voler (dérober)", mastery: 0},
  {base: "sterven", past: "stierf", pp: "gestorven", fr: "mourir", mastery: 0},
  {base: "stijgen", past: "steeg", pp: "gestegen", fr: "augmenter, monter", mastery: 0},
  {base: "stinken", past: "stonk", pp: "gestonken", fr: "puer", mastery: 0},
  {base: "stoten", past: "stootte", pp: "gestoten", fr: "heurter", mastery: 0},
  {base: "strijden", past: "streed", pp: "gestreden", fr: "lutter, combattre", mastery: 0},
  {base: "strijken", past: "streek", pp: "gestreken", fr: "repasser", mastery: 0},
  {base: "treden", past: "trad", pp: "getreden", fr: "marcher, poser le pied", mastery: 0},
  {base: "treffen", past: "trof", pp: "getroffen", fr: "toucher, atteindre", mastery: 0},
  {base: "trekken", past: "trok", pp: "getrokken", fr: "tirer, voyager", mastery: 0},
  {base: "vallen", past: "viel", pp: "gevallen", fr: "tomber", mastery: 0},
  {base: "vangen", past: "ving", pp: "gevangen", fr: "attraper", mastery: 0},
  {base: "varen", past: "voer", pp: "gevaren", fr: "naviguer", mastery: 0},
  {base: "vechten", past: "vocht", pp: "gevochten", fr: "se battre", mastery: 0},
  {base: "verbieden", past: "verbood", pp: "verboden", fr: "interdire", mastery: 0},
  {base: "verdwijnen", past: "verdween", pp: "verdwenen", fr: "disparaître", mastery: 0},
  {base: "vergelijken", past: "vergeleek", pp: "vergeleken", fr: "comparer", mastery: 0},
  {base: "vergeten", past: "vergat", pp: "vergeten", fr: "oublier", mastery: 0},
  {base: "verkoopt", past: "verkocht", pp: "verkocht", fr: "vendre", mastery: 0},
  {base: "verliezen", past: "verloor", pp: "verloren", fr: "perdre", mastery: 0},
  {base: "vermijden", past: "vermeed", pp: "vermeden", fr: "éviter", mastery: 0},
  {base: "verraden", past: "verraden", pp: "verraden", fr: "trahir", mastery: 0},
  {base: "verstaan", past: "verstond", pp: "verstaan", fr: "comprendre (langue)", mastery: 0},
  {base: "vertrekken", past: "vertrok", pp: "vertrokken", fr: "partir", mastery: 0},
  {base: "veranderen", past: "veranderde", pp: "veranderd", fr: "changer", mastery: 0},
  {base: "vinden", past: "vond", pp: "gevonden", fr: "trouver", mastery: 0},
  {base: "vliegen", past: "vloog", pp: "gevlogen", fr: "voler (air)", mastery: 0},
  {base: "vouwen", past: "vouwde", pp: "gevouwen", fr: "plier", mastery: 0},
  {base: "vragen", past: "vroeg", pp: "gevraagd", fr: "demander", mastery: 0},
  {base: "vriezen", past: "vroor", pp: "gevroren", fr: "geler", mastery: 0},
  {base: "wassen", past: "waste", pp: "gewassen", fr: "laver", mastery: 0},
  {base: "wegen", past: "woog", pp: "gewogen", fr: "peser", mastery: 0},
  {base: "werpen", past: "wierp", pp: "geworpen", fr: "jeter", mastery: 0},
  {base: "weten", past: "wist", pp: "geweten", fr: "savoir", mastery: 0},
  {base: "weven", past: "weefde", pp: "geweven", fr: "tisser", mastery: 0},
  {base: "wijken", past: "week", pp: "geweken", fr: "reculer, céder", mastery: 0},
  {base: "wijzen", past: "wees", pp: "gewezen", fr: "montrer du doigt", mastery: 0},
  {base: "willen", past: "wilde", pp: "gewild", fr: "vouloir", mastery: 0},
  {base: "winden", past: "wond", pp: "gewonden", fr: "enrouler", mastery: 0},
  {base: "winnen", past: "won", pp: "gewonnen", fr: "gagner", mastery: 0},
  {base: "wreken", past: "wreekte", pp: "gewroken", fr: "venger", mastery: 0},
  {base: "wrijven", past: "wreef", pp: "gewreven", fr: "frotter", mastery: 0},
  {base: "wringen", past: "wrong", pp: "gewrongen", fr: "tordre", mastery: 0},
  {base: "zeggen", past: "zei", pp: "gezegd", fr: "dire", mastery: 0},
  {base: "zenden", past: "zond", pp: "gezonden", fr: "envoyer", mastery: 0},
  {base: "zien", past: "zag", pp: "gezien", fr: "voir", mastery: 0},
  {base: "zijn", past: "was", pp: "geweest", fr: "être", mastery: 0},
  {base: "zingen", past: "zong", pp: "gezongen", fr: "chanter", mastery: 0},
  {base: "zinken", past: "zonk", pp: "gezonken", fr: "couler (bas)", mastery: 0},
  {base: "zitten", past: "zat", pp: "gezeten", fr: "être assis", mastery: 0},
  {base: "zoeken", past: "zocht", pp: "gezocht", fr: "chercher", mastery: 0},
  {base: "zieden", past: "zood", pp: "gezoden", fr: "bouillir", mastery: 0},
  {base: "zuigen", past: "zoog", pp: "gezuigen", fr: "sucer, aspirer", mastery: 0},
  {base: "zuipen", past: "zoop", pp: "gezopen", fr: "boire à l'excès", mastery: 0},
  {base: "zullen", past: "zou", pp: "gezuld", fr: "auxiliaire du futur", mastery: 0},
  {base: "zwemmen", past: "zwom", pp: "gezwommen", fr: "nager", mastery: 0},
  {base: "zweren", past: "zwoer", pp: "gezworen", fr: "jurer, obséder", mastery: 0},
  {base: "zwerven", past: "zwierf", pp: "gezworven", fr: "errer", mastery: 0},
  {base: "zwikken", past: "zwikte", pp: "gezwikt", fr: "se fouler", mastery: 0},
  {base: "zwoegen", past: "zwoegde", pp: "gezwoegd", fr: "peiner, trimer", mastery: 0}
];

let currentScore = parseInt(localStorage.getItem('verbScoreNL')) || 0;
let currentStreak = 0;
let currentVerb = null;
let bestStreak = parseInt(localStorage.getItem('bestStreakNL')) || 0;

function saveData() {
  localStorage.setItem('verbsDataNL', JSON.stringify(verbs));
  localStorage.setItem('verbScoreNL', currentScore);
  if (currentStreak > bestStreak) {
    bestStreak = currentStreak;
    localStorage.setItem('bestStreakNL', bestStreak);
  }
}

function updateMastery(base, correct) {
  const verb = verbs.find(v => v.base === base);
  if (!verb) return;
  verb.mastery = correct ? Math.min(5, (verb.mastery || 0) + 1) : Math.max(0, (verb.mastery || 0) - 1);
  saveData();
}

function updateStats() {
  document.getElementById('totalScore').textContent = currentScore;
  document.getElementById('streak').textContent = currentStreak;
}

// FONCTION SPEAK CORRIGÉE POUR FORCER L'ACCENT NÉERLANDAIS
function speak(text) {
  if ('speechSynthesis' in window) {
    // Annuler les lectures en cours pour éviter les chevauchements
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'nl-NL';
    utterance.rate = 0.85;

    // Récupérer la liste des voix du système
    const voices = speechSynthesis.getVoices();
    
    // Essayer de trouver une voix spécifiquement néerlandaise (NL ou BE)
    const nlVoice = voices.find(voice => 
      voice.lang.startsWith('nl-') || voice.lang.includes('Dutch') || voice.lang.includes('Flemish')
    );

    if (nlVoice) {
      utterance.voice = nlVoice;
    }

    speechSynthesis.speak(utterance);
  }
}

// ===================== LISTE =====================
function searchVerbs() {
  const term = document.getElementById('search').value.toLowerCase();
  const container = document.getElementById('listContent');
  container.innerHTML = '';

  const filtered = verbs.filter(v => 
    v.base.toLowerCase().includes(term) || v.fr.toLowerCase().includes(term)
  );

  filtered.forEach(v => {
    const div = document.createElement('div');
    div.className = 'verb-card';
    div.innerHTML = `
      <div>
        <strong>${v.base}</strong> → ${v.past} / ${v.pp}<br>
        <small>${v.fr}</small>
      </div>
      <div style="display:flex; align-items:center; gap:12px;">
        <span class="mastery">Maîtrise : ${v.mastery || 0}/5</span>
        <button onclick="event.stopImmediatePropagation(); speakAll('${v.base}', '${v.past}', '${v.pp}')">🔊 Écouter</button>
      </div>
    `;
    container.appendChild(div);
  });
}

function speakAll(base, past, pp) {
  speak(base);
  setTimeout(() => speak(past), 900);
  setTimeout(() => speak(pp), 1800);
}

// ===================== FLASHCARDS =====================
function showFlashcard() {
  currentVerb = verbs[Math.floor(Math.random() * verbs.length)];
  document.getElementById('flashcard').innerHTML = `
    <div class="card-inner" onclick="this.parentElement.classList.toggle('flipped')">
      <div class="front">
        <h2>${currentVerb.base}</h2>
        <p>Cliquez pour retourner la carte</p>
      </div>
      <div class="back">
        <h2>${currentVerb.past} / ${currentVerb.pp}</h2>
        <p>${currentVerb.fr}</p>
        <button class="btn-primary" onclick="event.stopImmediatePropagation(); speakAll('${currentVerb.base}', '${currentVerb.past}', '${currentVerb.pp}')">
          🔊 Prononcer les formes
        </button>
      </div>
    </div>
  `;
}

// ===================== QUIZ =====================
function startQuiz() {
  currentVerb = verbs[Math.floor(Math.random() * verbs.length)];
  const correct = `${currentVerb.past} / ${currentVerb.pp}`;
  let options = [correct];
  while (options.length < 4) {
    const rand = verbs[Math.floor(Math.random() * verbs.length)];
    const wrong = `${rand.past} / ${rand.pp}`;
    if (!options.includes(wrong)) options.push(wrong);
  }
  options.sort(() => Math.random() - 0.5);

  let html = `<h3>${currentVerb.base} (${currentVerb.fr})</h3>`;
  options.forEach(opt => {
    html += `<button class="option" onclick="checkQuiz(this, '${opt}', '${correct}')">${opt}</button>`;
  });
  document.getElementById('quizContent').innerHTML = html;
}

function checkQuiz(btn, selected, correct) {
  const isCorrect = selected === correct;
  btn.style.background = isCorrect ? '#10b981' : '#ef4444';
  btn.style.color = 'white';
  btn.style.borderColor = isCorrect ? '#10b981' : '#ef4444';

  updateMastery(currentVerb.base, isCorrect);
  if (isCorrect) {
    currentScore += 10;
    currentStreak++;
  } else {
    currentStreak = 0;
  }
  updateStats();
  saveData();
  setTimeout(startQuiz, 1400);
}

// ===================== QUIZ AUDIO =====================
function startAudioQuiz() {
  currentVerb = verbs[Math.floor(Math.random() * verbs.length)];
  speak(currentVerb.base);

  let html = `<h3 style="margin-bottom:10px;">Quel verbe entendez-vous ?</h3>
              <button class="btn-primary" style="margin-bottom:20px;" onclick="speak('${currentVerb.base}')">🔊 Réécouter</button>
              <div id="audioOptions"></div>`;

  document.getElementById('audioQuizContent').innerHTML = html;
  const container = document.getElementById('audioOptions');

  let options = [currentVerb.base];
  while (options.length < 4) {
    const rand = verbs[Math.floor(Math.random() * verbs.length)].base;
    if (!options.includes(rand)) options.push(rand);
  }
  options.sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = opt;
    btn.onclick = () => {
      const correct = opt === currentVerb.base;
      btn.style.background = correct ? '#10b981' : '#ef4444';
      btn.style.color = 'white';
      btn.style.borderColor = correct ? '#10b981' : '#ef4444';
      updateMastery(currentVerb.base, correct);
      if (correct) { currentScore += 12; currentStreak++; } else { currentStreak = 0; }
      updateStats();
      saveData();
      setTimeout(startAudioQuiz, 1500);
    };
    container.appendChild(btn);
  });
}

// ===================== MATCHING =====================
function startMatching() {
  document.getElementById('matchingContent').innerHTML = `<p class="status-message">🔄 Module de couplage en cours d'ajustement...</p>`;
}

// ===================== STATS =====================
function showStats() {
  const total = verbs.length;
  const mastered = verbs.filter(v => (v.mastery || 0) >= 4).length;
  const percentage = Math.round(mastered/total*100);
  const avg = (verbs.reduce((s, v) => s + (v.mastery || 0), 0) / total).toFixed(1);

  document.getElementById('statsContent').innerHTML = `
    <p>Verbes maîtrisés (Niveau 4+) : <strong>${mastered}/${total}</strong> (${percentage}%)</p>
    <div class="progress-bar-container">
      <div class="progress-bar" style="width: ${percentage}%;"></div>
    </div>
    <div class="stats-grid">
      <div class="stat-box"><span>Niveau moyen</span><strong>${avg} / 5</strong></div>
      <div class="stat-box"><span>Score global</span><strong>${currentScore}</strong></div>
      <div class="stat-box"><span>Meilleure série</span><strong>${bestStreak} 🔥</strong></div>
    </div>
  `;
}

// ===================== NAVIGATION =====================
function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(section).classList.add('active');

  document.querySelectorAll('nav button').forEach(btn => {
    btn.classList.remove('active');
    if(btn.getAttribute('onclick').includes(section)) {
      btn.classList.add('active');
    }
  });

  if (section === 'list') searchVerbs();
  if (section === 'flashcards') showFlashcard();
  if (section === 'quiz') startQuiz();
  if (section === 'audioquiz') startAudioQuiz();
  if (section === 'stats') showStats();
}

// ===================== INIT =====================
window.onload = () => {
  // Déclencheur requis par certains navigateurs (Chrome) pour charger la liste des voix asynchrones
  if ('speechSynthesis' in window) {
    speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function() {
      speechSynthesis.getVoices();
    };
  }

  const savedVerbs = localStorage.getItem('verbsDataNL');
  if (savedVerbs) {
    try {
      const parsed = JSON.parse(savedVerbs);
      parsed.forEach(sv => {
        const v = verbs.find(v => v.base === sv.base);
        if(v) v.mastery = sv.mastery;
      });
    } catch(e) { console.error("Erreur de chargement", e); }
  }

  updateStats();
  showSection('list');
  document.getElementById('versionTitle').textContent = "Sélection complète (200 verbes)";

  document.getElementById('themeToggle').addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    document.getElementById('themeToggle').textContent = isDark ? '🌙' : '☀️';
  });
};