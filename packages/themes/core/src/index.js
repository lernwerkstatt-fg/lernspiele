// Theme-Wahl im Browser. Die Liste der Themes kommt beim Bauen aus der Konfiguration.
// Die Wahl wird nur als Theme-Name im Browser gemerkt (keine Personendaten).

export function waehleTheme({ themes, standard, speicherSchluessel = "lernspiele-theme" }) {
  const gueltig = (id) => themes.some((t) => t.id === id);
  const ausUrl = new URLSearchParams(globalThis.location?.search ?? "").get("theme");
  let id = null;
  try {
    if (gueltig(ausUrl)) localStorage.setItem(speicherSchluessel, ausUrl);
    id = localStorage.getItem(speicherSchluessel);
  } catch { /* ohne Merken */ }
  if (gueltig(ausUrl)) id = ausUrl;
  return gueltig(id) ? id : standard;
}

export function setzeTheme(id, speicherSchluessel = "lernspiele-theme") {
  document.documentElement.dataset.theme = id;
  try { localStorage.setItem(speicherSchluessel, id); } catch { /* egal */ }
}

/** Kleines Skript für den <head>: setzt das Theme, bevor die Seite gezeichnet wird (kein Flackern). */
export function fruehSkript({ themes, standard, speicherSchluessel = "lernspiele-theme" }) {
  const ids = JSON.stringify(themes.map((t) => t.id));
  return `(function(){try{var i=${ids},u=new URLSearchParams(location.search).get("theme"),s=localStorage.getItem(${JSON.stringify(speicherSchluessel)}),t=i.indexOf(u)>=0?u:i.indexOf(s)>=0?s:${JSON.stringify(standard)};document.documentElement.dataset.theme=t;if(t===u)localStorage.setItem(${JSON.stringify(speicherSchluessel)},u)}catch(e){}})();`;
}
