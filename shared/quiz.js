// Einfache Übungs-Engine für alle Lernspiele.
// Jede Übung ruft startQuiz({ titel, runden, neueAufgabe }) auf.
// neueAufgabe() gibt { frage: "3 + 4", antwort: "7" } zurück.
// Enthält die Frage schon ein "?" (z. B. "7 · ? = 56"), wird kein "= ?" angehängt.

function startQuiz({ titel, runden = 10, neueAufgabe }) {
  const app = document.getElementById("app");
  let runde = 0;
  let punkte = 0;
  let aufgabe;

  function zeigeAufgabe() {
    if (runde >= runden) return zeigeEnde();
    aufgabe = neueAufgabe();
    app.innerHTML = `
      <h1>${titel}</h1>
      <p class="fortschritt">Aufgabe ${runde + 1} von ${runden} · ⭐ ${punkte}</p>
      <div class="frage">${aufgabe.frage.includes("?") ? aufgabe.frage : aufgabe.frage + " = ?"}</div>
      <form id="form">
        <input id="eingabe" inputmode="numeric" autocomplete="off" autofocus aria-label="Antwort">
        <button type="submit">Prüfen</button>
      </form>
      <p id="rueckmeldung" class="rueckmeldung" aria-live="polite"></p>`;
    const eingabe = document.getElementById("eingabe");
    eingabe.focus();
    document.getElementById("form").addEventListener("submit", (e) => {
      e.preventDefault();
      pruefe(eingabe.value.trim());
    });
  }

  function pruefe(wert) {
    if (wert === "") return;
    const rm = document.getElementById("rueckmeldung");
    const form = document.getElementById("form");
    form.querySelector("button").disabled = true;
    if (wert.replace(/\s/g, "") === String(aufgabe.antwort)) {
      punkte++;
      rm.textContent = "Super, richtig! 🎉";
      rm.className = "rueckmeldung gut";
    } else {
      rm.textContent = `Fast! Richtig ist ${aufgabe.antwort}.`;
      rm.className = "rueckmeldung nochmal";
    }
    runde++;
    setTimeout(zeigeAufgabe, 1400);
  }

  function zeigeEnde() {
    app.innerHTML = `
      <h1>Geschafft! 🌟</h1>
      <p class="frage">${punkte} von ${runden} richtig</p>
      <button onclick="location.reload()">Nochmal spielen</button>
      <p><a href="../../index.html">Zurück zur Übersicht</a></p>`;
  }

  zeigeAufgabe();
}

function zufall(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
