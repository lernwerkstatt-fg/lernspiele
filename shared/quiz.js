// Einfache Übungs-Engine für alle Lernspiele.
// Jede Übung ruft startQuiz({ titel, runden, neueAufgabe }) auf.
// neueAufgabe() gibt { frage: "3 + 4", antwort: "7" } zurück.
// Enthält die Frage schon ein "?" (z. B. "7 · ? = 56"), wird kein "= ?" angehängt.
//
// Optionale Felder einer Aufgabe:
//   text:        HTML über der Frage (Geschichte, Tabelle, Tipp)
//   auswahl:     ["Ja", "Nein"] → Knöpfe statt Eingabefeld
//   erklaerung:  wird bei falscher Antwort gezeigt; dann geht es erst mit «Weiter» weiter
//   hilfe:       HTML mit Bildhilfe (SVG aus shared/bilder.js). Erscheint hinter dem Knopf
//                «💡 Hilfe zeigen» und öffnet sich bei falscher Antwort von selbst.
//
// Optional bei startQuiz: zurueck: Funktion (z. B. zeigeMenue). Dann führt der
// Zurück-Knopf zur Stufenauswahl, sonst zur Übersicht.

function startQuiz({ titel, runden = 10, neueAufgabe, zurueck }) {
  const app = document.getElementById("app");
  let runde = 0;
  let punkte = 0;
  let aufgabe;
  let timer;

  // Zurück-Knopf oben links, jederzeit sichtbar
  function zurueckKnopf() {
    return zurueck
      ? `<button type="button" class="zurueck" id="zurueck">← Zurück zu den Stufen</button>`
      : `<a class="zurueck" href="../../index.html">← Zurück zur Übersicht</a>`;
  }
  function verbindeZurueck() {
    const k = document.getElementById("zurueck");
    if (k) k.addEventListener("click", () => { clearTimeout(timer); zurueck(); });
  }

  function zeigeAufgabe() {
    if (runde >= runden) return zeigeEnde();
    aufgabe = neueAufgabe();
    const frage = aufgabe.frage.includes("?") ? aufgabe.frage : aufgabe.frage + " = ?";
    const eingabe = aufgabe.auswahl
      ? `<div class="auswahl">${aufgabe.auswahl
          .map((a) => `<button type="button" class="wahl" data-wert="${a}">${a}</button>`)
          .join("")}</div>`
      : `<form id="form">
          <input id="eingabe" inputmode="decimal" autocomplete="off" autofocus aria-label="Antwort">
          <button type="submit">Prüfen</button>
        </form>`;
    app.innerHTML = `
      ${zurueckKnopf()}
      <h1>${titel}</h1>
      <p class="fortschritt">Aufgabe ${runde + 1} von ${runden} · ⭐ ${punkte}</p>
      ${aufgabe.text ? `<div class="kontext">${aufgabe.text}</div>` : ""}
      <div class="frage${aufgabe.text ? " mittel" : ""}">${frage}</div>
      ${eingabe}
      ${aufgabe.hilfe ? `<button type="button" class="hilfe-knopf" id="hilfe-knopf" aria-expanded="false" aria-controls="hilfe">💡 Hilfe zeigen</button>
      <div id="hilfe" class="hilfe" hidden>${aufgabe.hilfe}</div>` : ""}
      <p id="rueckmeldung" class="rueckmeldung" aria-live="polite"></p>
      <div id="erklaerung" class="erklaerung" aria-live="polite"></div>`;
    verbindeZurueck();
    const hk = document.getElementById("hilfe-knopf");
    if (hk) hk.addEventListener("click", () => zeigeHilfe(document.getElementById("hilfe").hidden));
    if (aufgabe.auswahl) {
      app.querySelectorAll(".wahl").forEach((b) =>
        b.addEventListener("click", () => pruefe(b.dataset.wert))
      );
    } else {
      const feld = document.getElementById("eingabe");
      feld.focus();
      document.getElementById("form").addEventListener("submit", (e) => {
        e.preventDefault();
        pruefe(feld.value.trim());
      });
    }
  }

  function zeigeHilfe(an) {
    const hk = document.getElementById("hilfe-knopf");
    if (!hk) return;
    document.getElementById("hilfe").hidden = !an;
    hk.setAttribute("aria-expanded", an);
    hk.textContent = an ? "🙈 Hilfe verstecken" : "💡 Hilfe zeigen";
  }

  function pruefe(wert) {
    if (wert === "") return;
    const rm = document.getElementById("rueckmeldung");
    app.querySelectorAll("form button, .wahl, #eingabe").forEach((el) => (el.disabled = true));
    const normal = (s) => String(s).replace(/\s/g, "").replace(",", ".");
    const richtig = normal(wert) === normal(aufgabe.antwort);
    if (richtig) {
      punkte++;
      rm.textContent = "Super, richtig! 🎉";
      rm.className = "rueckmeldung gut";
    } else {
      rm.textContent = `Fast! Richtig ist ${aufgabe.antwort}.`;
      rm.className = "rueckmeldung nochmal";
    }
    runde++;
    if (!richtig && (aufgabe.erklaerung || aufgabe.hilfe)) {
      // Bei einem Fehler: Erklärung und Bild zeigen, dann in Ruhe mit «Weiter»
      if (aufgabe.hilfe) zeigeHilfe(true);
      const box = document.getElementById("erklaerung");
      box.innerHTML = `${aufgabe.erklaerung ? `<p>${aufgabe.erklaerung.replace(/\.\./g, ".")}</p>` : ""}<button id="weiter" type="button">Weiter ➜</button>`;
      const weiter = document.getElementById("weiter");
      weiter.addEventListener("click", zeigeAufgabe);
      weiter.focus();
    } else {
      timer = setTimeout(zeigeAufgabe, 1400);
    }
  }

  function zeigeEnde() {
    app.innerHTML = `
      <h1>Geschafft! 🌟</h1>
      <p class="frage">${punkte} von ${runden} richtig</p>
      <button onclick="location.reload()">Nochmal spielen</button>
      ${zurueck ? `<button type="button" id="zurueck">Andere Stufe wählen</button>` : ""}
      <p><a href="../../index.html">Zurück zur Übersicht</a></p>`;
    verbindeZurueck();
  }

  zeigeAufgabe();
}

function zufall(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
