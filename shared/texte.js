// Alle Texte der Lernspiele in sechs Sprachen.
// de = Deutsch, it = Italienisch, es = Spanisch, sq = Albanisch, sr = Serbisch, tr = Türkisch.
// Serbisch ist hier lateinisch erfasst und wird auf der Seite automatisch kyrillisch angezeigt.
// {a}, {b} … sind Platzhalter für Zahlen. Einträge als Funktion braucht es für Einzahl/Mehrzahl.
// Die Übersetzungen sind maschinell erstellt. Korrekturen einfach hier im Text ändern.

// Einzahl/Mehrzahl: pl(1, "Heft", "Hefte") → "Heft"
const pl = (n, eins, mehr) => (n === 1 ? eins : mehr);
// Serbisch hat drei Formen: 1 (21, 31 …), 2–4 (22–24 …), 5 und mehr (und 11–14)
const plSr = (n, f1, f2, f5) => {
  const e = n % 10, h = n % 100;
  if (e === 1 && h !== 11) return f1;
  if (e >= 2 && e <= 4 && (h < 12 || h > 14)) return f2;
  return f5;
};
const tacke = (n) => plSr(n, "tačka", "tačke", "tačaka");
const reda = (n) => plSr(n, "red", "reda", "redova");

const TEXTE = {
  // ---------- Allgemein ----------
  sprache: { de: "Sprache", it: "Lingua", es: "Idioma", sq: "Gjuha", sr: "Jezik", tr: "Dil" },
  hinweis_uebersetzung: {
    de: "",
    it: "Traduzione automatica: può contenere errori.",
    es: "Traducción automática: puede contener errores.",
    sq: "Përkthim automatik: mund të ketë gabime.",
    sr: "Automatski prevod: može sadržati greške.",
    tr: "Otomatik çeviri: hatalar içerebilir."
  },
  zur_uebersicht: { de: "Zurück zur Übersicht", it: "Torna alla panoramica", es: "Volver al inicio", sq: "Kthehu te përmbledhja", sr: "Nazad na pregled", tr: "Ana sayfaya dön" },
  zu_den_stufen: { de: "Zurück zu den Stufen", it: "Torna ai livelli", es: "Volver a los niveles", sq: "Kthehu te nivelet", sr: "Nazad na nivoe", tr: "Seviyelere dön" },
  zur_uebung: { de: "Zurück zur Übung", it: "Torna all'esercizio", es: "Volver al ejercicio", sq: "Kthehu te ushtrimi", sr: "Nazad na vežbu", tr: "Alıştırmaya dön" },
  antwort: { de: "Antwort", it: "Risposta", es: "Respuesta", sq: "Përgjigjja", sr: "Odgovor", tr: "Cevap" },
  pruefen: { de: "Prüfen", it: "Controlla", es: "Comprobar", sq: "Kontrollo", sr: "Proveri", tr: "Kontrol et" },
  aufgabe_von: { de: "Aufgabe {n} von {total}", it: "Esercizio {n} di {total}", es: "Ejercicio {n} de {total}", sq: "Detyra {n} nga {total}", sr: "Zadatak {n} od {total}", tr: "Soru {n} / {total}" },
  hilfe_zeigen: { de: "💡 Hilfe zeigen", it: "💡 Mostra aiuto", es: "💡 Mostrar ayuda", sq: "💡 Shfaq ndihmën", sr: "💡 Prikaži pomoć", tr: "💡 Yardımı göster" },
  hilfe_verstecken: { de: "🙈 Hilfe verstecken", it: "🙈 Nascondi aiuto", es: "🙈 Ocultar ayuda", sq: "🙈 Fshih ndihmën", sr: "🙈 Sakrij pomoć", tr: "🙈 Yardımı gizle" },
  super_richtig: { de: "Super, richtig! 🎉", it: "Bravo, giusto! 🎉", es: "¡Muy bien, correcto! 🎉", sq: "Shumë mirë, saktë! 🎉", sr: "Super, tačno! 🎉", tr: "Süper, doğru! 🎉" },
  fast_richtig_ist: { de: "Fast! Richtig ist {a}.", it: "Quasi! La risposta giusta è {a}.", es: "¡Casi! La respuesta correcta es {a}.", sq: "Pothuajse! Përgjigjja e saktë është {a}.", sr: "Skoro! Tačno je {a}.", tr: "Az kaldı! Doğru cevap: {a}." },
  weiter: { de: "Weiter ➜", it: "Avanti ➜", es: "Siguiente ➜", sq: "Vazhdo ➜", sr: "Dalje ➜", tr: "Devam ➜" },
  geschafft: { de: "Geschafft! 🌟", it: "Ce l'hai fatta! 🌟", es: "¡Lo lograste! 🌟", sq: "Ia dole! 🌟", sr: "Gotovo! 🌟", tr: "Başardın! 🌟" },
  x_von_y_richtig: { de: "{p} von {n} richtig", it: "{p} su {n} giuste", es: "{p} de {n} correctas", sq: "{p} nga {n} të sakta", sr: "Tačno: {p} od {n}", tr: "{n} sorudan {p} doğru" },
  nochmal_spielen: { de: "Nochmal spielen", it: "Gioca ancora", es: "Jugar otra vez", sq: "Luaj përsëri", sr: "Igraj ponovo", tr: "Tekrar oyna" },
  andere_stufe: { de: "Andere Stufe wählen", it: "Scegli un altro livello", es: "Elegir otro nivel", sq: "Zgjidh një nivel tjetër", sr: "Izaberi drugi nivo", tr: "Başka seviye seç" },
  ja: { de: "Ja", it: "Sì", es: "Sí", sq: "Po", sr: "Da", tr: "Evet" },
  nein: { de: "Nein", it: "No", es: "No", sq: "Jo", sr: "Ne", tr: "Hayır" },

  // ---------- Startseite ----------
  lernspiele: { de: "Mathe-Lernspiele", it: "Giochi di matematica", es: "Juegos de matemáticas", sq: "Lojëra matematike", sr: "Matematičke igre", tr: "Matematik oyunları" },
  begruessung: { de: "Willkommen in meiner Mathe-Lernwerkstatt! Geduld und Wiederholung bringen dich ans Ziel ;)", it: "Benvenuto nel mio laboratorio di matematica! Pazienza e ripetizione ti portano al traguardo ;)", es: "¡Bienvenido a mi taller de matemáticas! La paciencia y la repetición te llevan a la meta ;)", sq: "Mirë se vjen në punëtorinë time të matematikës! Durimi dhe përsëritja të çojnë te qëllimi ;)", sr: "Dobro došao u moju matematičku radionicu! Strpljenje i ponavljanje vode te do cilja ;)", tr: "Matematik atölyeme hoş geldin! Sabır ve tekrar seni hedefe ulaştırır ;)" },
  waehle_uebung: { de: "Wähle eine Übung.", it: "Scegli un esercizio.", es: "Elige un ejercicio.", sq: "Zgjidh një ushtrim.", sr: "Izaberi vežbu.", tr: "Bir alıştırma seç." },
  klasse2: { de: "2. Klasse", it: "2ª classe", es: "2.º curso", sq: "Klasa 2", sr: "2. razred", tr: "2. sınıf" },
  klasse4: { de: "4. Klasse", it: "4ª classe", es: "4.º curso", sq: "Klasa 4", sr: "4. razred", tr: "4. sınıf" },
  klasse6: { de: "6. Klasse", it: "6ª classe", es: "6.º curso", sq: "Klasa 6", sr: "6. razred", tr: "6. sınıf" },
  rechnen20: { de: "Rechnen bis 20", it: "Calcolare fino a 20", es: "Calcular hasta 20", sq: "Llogaritje deri në 20", sr: "Računanje do 20", tr: "20'ye kadar hesaplama" },
  einmaleins: { de: "Einmaleins", it: "Tabelline", es: "Tablas de multiplicar", sq: "Tabela e shumëzimit", sr: "Tablica množenja", tr: "Çarpım tablosu" },
  brueche: { de: "Brüche kürzen", it: "Semplificare le frazioni", es: "Simplificar fracciones", sq: "Thjeshtimi i thyesave", sr: "Skraćivanje razlomaka", tr: "Kesirleri sadeleştirme" },
  training: { de: "Einmaleins-Training", it: "Allenamento tabelline", es: "Entrenamiento de tablas", sq: "Stërvitje me tabelën e shumëzimit", sr: "Vežbanje tablice množenja", tr: "Çarpım tablosu alıştırması" },
  proportionalitaet: { de: "Proportionalität", it: "Proporzionalità", es: "Proporcionalidad", sq: "Përpjesëtimi", sr: "Proporcionalnost", tr: "Orantı" },

  // ---------- Bildhilfen (shared/bilder.js) ----------
  aria_zwanziger: { de: "Zwanzigerfeld", it: "Campo del venti", es: "Campo de veinte", sq: "Fusha e njëzetës", sr: "Polje do 20", tr: "Yirmilik tablo" },
  aria_punktefeld: { de: "Punktefeld", it: "Campo di punti", es: "Campo de puntos", sq: "Fushë me pika", sr: "Polje sa tačkama", tr: "Nokta tablosu" },
  aria_bruch: { de: "Bruchstreifen", it: "Striscia della frazione", es: "Tira de fracción", sq: "Shirit i thyesës", sr: "Traka razlomka", tr: "Kesir şeridi" },
  aria_balken: { de: "Balkenbild", it: "Modello a barre", es: "Modelo de barras", sq: "Modeli me shirita", sr: "Model sa trakama", tr: "Şerit modeli" },
  zf_plus: {
    de: ({ a, b }) => `<span class="f-blau">${a} ${pl(a, "blauer", "blaue")}</span> und <span class="f-rot">${b} ${pl(b, "roter", "rote")}</span> Punkte. Wie viele sind es zusammen?`,
    it: ({ a, b }) => `<span class="f-blau">${a} ${pl(a, "punto blu", "punti blu")}</span> e <span class="f-rot">${b} ${pl(b, "punto rosso", "punti rossi")}</span>. Quanti sono in tutto?`,
    es: ({ a, b }) => `<span class="f-blau">${a} ${pl(a, "punto azul", "puntos azules")}</span> y <span class="f-rot">${b} ${pl(b, "punto rojo", "puntos rojos")}</span>. ¿Cuántos hay en total?`,
    sq: ({ a, b }) => `<span class="f-blau">${a} ${pl(a, "pikë blu", "pika blu")}</span> dhe <span class="f-rot">${b} ${pl(b, "pikë e kuqe", "pika të kuqe")}</span>. Sa janë gjithsej?`,
    sr: ({ a, b }) => `<span class="f-blau">${a} ${plSr(a, "plava tačka", "plave tačke", "plavih tačaka")}</span> i <span class="f-rot">${b} ${plSr(b, "crvena tačka", "crvene tačke", "crvenih tačaka")}</span>. Koliko ih je ukupno?`,
    tr: ({ a, b }) => `<span class="f-blau">${a} mavi</span> ve <span class="f-rot">${b} kırmızı</span> nokta. Toplam kaç nokta var?`
  },
  zf_minus: {
    de: ({ a, b }) => `Du hast <span class="f-blau">${a} Punkte</span>. <span class="f-rot">${b} ${pl(b, "ist", "sind")} weg</span>. Wie viele bleiben?`,
    it: ({ a, b }) => `Hai <span class="f-blau">${a} punti</span>. <span class="f-rot">${b} ${pl(b, "va via", "vanno via")}</span>. Quanti ne restano?`,
    es: ({ a, b }) => `Tienes <span class="f-blau">${a} puntos</span>. <span class="f-rot">${b} ${pl(b, "se va", "se van")}</span>. ¿Cuántos quedan?`,
    sq: ({ a, b }) => `Ke <span class="f-blau">${a} pika</span>. <span class="f-rot">${b} ${pl(b, "hiqet", "hiqen")}</span>. Sa mbeten?`,
    sr: ({ a, b }) => `Imaš <span class="f-blau">${a} ${tacke(a)}</span>. <span class="f-rot">Uklanjamo ${b}</span>. Koliko ih ostaje?`,
    tr: ({ a, b }) => `<span class="f-blau">${a} noktan</span> var. <span class="f-rot">${b} tanesi gidiyor</span>. Kaç tane kalır?`
  },

  // ---------- Einmaleins ----------
  mal_bild: {
    de: ({ a, b }) => `${a} Reihen mit je ${b} Punkten. Tipp: Zähle in ${b}er-Schritten.`,
    it: ({ a, b }) => `${a} righe con ${b} punti ciascuna. Consiglio: conta di ${b} in ${b}.`,
    es: ({ a, b }) => `${a} filas con ${b} puntos cada una. Consejo: cuenta de ${b} en ${b}.`,
    sq: ({ a, b }) => `${a} rreshta me nga ${b} pika. Këshillë: numëro me hapa nga ${b}.`,
    sr: ({ a, b }) => `${a} ${reda(a)} sa po ${b} ${tacke(b)}. Savet: broji po ${b}.`,
    tr: ({ a, b }) => `Her birinde ${b} nokta olan ${a} sıra. İpucu: Her seferinde ${b} ekleyerek say.`
  },

  // ---------- Brüche kürzen ----------
  kuerzen_frage: { de: "{b} kürzen", it: "Semplifica {b}", es: "Simplifica {b}", sq: "Thjeshto {b}", sr: "Skrati {b}", tr: "{b} kesrini sadeleştir" },
  bruch_gefaerbt: {
    de: "{z} von {n} Teilen sind gefärbt. Fasse immer <b>{f} Teile</b> zusammen:",
    it: "{z} parti su {n} sono colorate. Raggruppa sempre <b>{f} parti</b>:",
    es: "{z} de {n} partes están coloreadas. Agrupa siempre <b>{f} partes</b>:",
    sq: "{z} nga {n} pjesë janë të ngjyrosura. Bashko gjithmonë <b>{f} pjesë</b>:",
    sr: ({ z, n, f }) => `Obojeno je ${z} od ${n} delova. Spoji uvek po <b>${f} ${plSr(f, "deo", "dela", "delova")}</b>:`,
    tr: "{n} parçadan {z} tanesi boyalı. Her seferinde <b>{f} parçayı</b> birleştir:"
  },
  bruch_zaehle: {
    de: "Zähle die grossen Teile: Wie viele sind gefärbt? Wie viele gibt es?",
    it: "Conta le parti grandi: quante sono colorate? Quante sono in tutto?",
    es: "Cuenta las partes grandes: ¿cuántas están coloreadas? ¿Cuántas hay en total?",
    sq: "Numëro pjesët e mëdha: Sa janë të ngjyrosura? Sa janë gjithsej?",
    sr: "Prebroj velike delove: Koliko ih je obojeno? Koliko ih ima ukupno?",
    tr: "Büyük parçaları say: Kaç tanesi boyalı? Toplam kaç tane var?"
  },

  // ---------- Einmaleins-Training ----------
  training_menue: {
    de: "Wähle deine Stufe. Jede Runde hat 10 Aufgaben.",
    it: "Scegli il tuo livello. Ogni giro ha 10 esercizi.",
    es: "Elige tu nivel. Cada ronda tiene 10 ejercicios.",
    sq: "Zgjidh nivelin tënd. Çdo raund ka 10 detyra.",
    sr: "Izaberi svoj nivo. Svaka runda ima 10 zadataka.",
    tr: "Seviyeni seç. Her turda 10 soru var."
  },
  et1_name: { de: "Auffrischen", it: "Ripasso", es: "Repaso", sq: "Përsëritje", sr: "Obnavljanje", tr: "Tekrar" },
  et1_info: { de: "Kleines Einmaleins gemischt, z. B. 6 · 7", it: "Tabelline miste, per es. 6 · 7", es: "Tablas mezcladas, p. ej. 6 · 7", sq: "Tabela e vogël e përzier, p.sh. 6 · 7", sr: "Mala tablica množenja izmešano, npr. 6 · 7", tr: "Karışık çarpım tablosu, ör. 6 · 7" },
  et2_name: { de: "Knacknüsse", it: "Osso duro", es: "Las difíciles", sq: "Të vështirat", sr: "Teški orasi", tr: "Zor olanlar" },
  et2_info: { de: "Nur die schwierigen Reihen 6, 7, 8 und 9", it: "Solo le tabelline difficili: 6, 7, 8 e 9", es: "Solo las tablas difíciles: 6, 7, 8 y 9", sq: "Vetëm tabelat e vështira: 6, 7, 8 dhe 9", sr: "Samo teške tablice: 6, 7, 8 i 9", tr: "Sadece zor çarpımlar: 6, 7, 8 ve 9" },
  et3_name: { de: "Lücken füllen", it: "Completa", es: "Rellenar huecos", sq: "Plotëso boshllëqet", sr: "Popuni prazninu", tr: "Boşluğu doldur" },
  et3_info: { de: "Welche Zahl fehlt? z. B. 7 · ? = 56", it: "Quale numero manca? Per es. 7 · ? = 56", es: "¿Qué número falta? P. ej. 7 · ? = 56", sq: "Cili numër mungon? P.sh. 7 · ? = 56", sr: "Koji broj nedostaje? Npr. 7 · ? = 56", tr: "Hangi sayı eksik? Ör. 7 · ? = 56" },
  et4_name: { de: "Geteilt", it: "Diviso", es: "Dividir", sq: "Pjesëtimi", sr: "Deljenje", tr: "Bölme" },
  et4_info: { de: "Umkehraufgaben, z. B. 56 : 7", it: "Operazioni inverse, per es. 56 : 7", es: "Operaciones inversas, p. ej. 56 : 7", sq: "Veprime të kundërta, p.sh. 56 : 7", sr: "Obrnuti zadaci, npr. 56 : 7", tr: "Ters işlemler, ör. 56 : 7" },
  et5_name: { de: "Mit Zehnern", it: "Con le decine", es: "Con decenas", sq: "Me dhjetëshe", sr: "Sa deseticama", tr: "Onluklarla" },
  et5_info: { de: "z. B. 40 · 7, 6 · 800 oder 420 : 6", it: "per es. 40 · 7, 6 · 800 o 420 : 6", es: "p. ej. 40 · 7, 6 · 800 o 420 : 6", sq: "p.sh. 40 · 7, 6 · 800 ose 420 : 6", sr: "npr. 40 · 7, 6 · 800 ili 420 : 6", tr: "ör. 40 · 7, 6 · 800 veya 420 : 6" },
  et6_name: { de: "Grosses Einmaleins", it: "Tabelline grandi", es: "Tablas grandes", sq: "Tabela e madhe", sr: "Velika tablica množenja", tr: "Büyük çarpım tablosu" },
  et6_info: { de: "Für Profis: 11 bis 20 mal 2 bis 9, z. B. 14 · 6", it: "Per esperti: da 11 a 20 per 2 fino a 9, per es. 14 · 6", es: "Para expertos: de 11 a 20 por 2 a 9, p. ej. 14 · 6", sq: "Për profesionistë: 11 deri 20 herë 2 deri 9, p.sh. 14 · 6", sr: "Za profesionalce: 11 do 20 puta 2 do 9, npr. 14 · 6", tr: "Uzmanlar için: 11–20 çarpı 2–9, ör. 14 · 6" },
  luecke_reihe: {
    de: ({ p, a }) => `${p} Punkte in ${a} Reihen. Wie viele Punkte hat <b>jede Reihe</b>?`,
    it: ({ p, a }) => `${p} punti in ${a} righe. Quanti punti ha <b>ogni riga</b>?`,
    es: ({ p, a }) => `${p} puntos en ${a} filas. ¿Cuántos puntos tiene <b>cada fila</b>?`,
    sq: ({ p, a }) => `${p} pika në ${a} rreshta. Sa pika ka <b>çdo rresht</b>?`,
    sr: ({ p, a }) => `${p} ${tacke(p)} u ${a} ${reda(a)}. Koliko tačaka ima <b>svaki red</b>?`,
    tr: ({ p, a }) => `${a} sırada ${p} nokta. <b>Her sırada</b> kaç nokta var?`
  },
  luecke_reihen: {
    de: ({ p, b }) => `${p} Punkte, jede Reihe hat ${b}. Wie viele <b>Reihen</b> sind es?`,
    it: ({ p, b }) => `${p} punti, ogni riga ne ha ${b}. Quante <b>righe</b> ci sono?`,
    es: ({ p, b }) => `${p} puntos, cada fila tiene ${b}. ¿Cuántas <b>filas</b> hay?`,
    sq: ({ p, b }) => `${p} pika, çdo rresht ka ${b}. Sa <b>rreshta</b> janë?`,
    sr: ({ p, b }) => `${p} ${tacke(p)}, svaki red ima ${b}. Koliko ima <b>redova</b>?`,
    tr: ({ p, b }) => `${p} nokta, her sırada ${b} tane. Kaç <b>sıra</b> var?`
  },
  geteilt_hilfe: {
    de: ({ p, a }) => `${p} Punkte, gleich verteilt auf ${a} Reihen. Wie viele sind in <b>einer Reihe</b>?`,
    it: ({ p, a }) => `${p} punti, divisi in parti uguali su ${a} righe. Quanti ce ne sono in <b>una riga</b>?`,
    es: ({ p, a }) => `${p} puntos, repartidos por igual en ${a} filas. ¿Cuántos hay en <b>una fila</b>?`,
    sq: ({ p, a }) => `${p} pika, të ndara njësoj në ${a} rreshta. Sa janë në <b>një rresht</b>?`,
    sr: ({ p, a }) => `${p} ${tacke(p)}, ravnomerno raspoređeno u ${a} ${reda(a)}. Koliko ih je u <b>jednom redu</b>?`,
    tr: ({ p, a }) => `${p} nokta, ${a} sıraya eşit dağıtılmış. <b>Bir sırada</b> kaç tane var?`
  },
  zehner_mal: {
    de: "Jeder Punkt ist <b>{f}</b> wert. Rechne zuerst {a} · {b}. Dann mal {f}.",
    it: "Ogni punto vale <b>{f}</b>. Calcola prima {a} · {b}. Poi per {f}.",
    es: "Cada punto vale <b>{f}</b>. Calcula primero {a} · {b}. Después por {f}.",
    sq: "Çdo pikë vlen <b>{f}</b>. Llogarit fillimisht {a} · {b}. Pastaj herë {f}.",
    sr: "Svaka tačka vredi <b>{f}</b>. Prvo izračunaj {a} · {b}. Zatim puta {f}.",
    tr: "Her nokta <b>{f}</b> değerinde. Önce {a} · {b} hesapla. Sonra {f} ile çarp."
  },
  zehner_geteilt: {
    de: "{q} sind {p} Punkte zu je {f}. Rechne zuerst {p} : {a}. Dann mal {f}.",
    it: "{q} sono {p} punti da {f} ciascuno. Calcola prima {p} : {a}. Poi per {f}.",
    es: "{q} son {p} puntos de {f} cada uno. Calcula primero {p} : {a}. Después por {f}.",
    sq: "{q} janë {p} pika me nga {f}. Llogarit fillimisht {p} : {a}. Pastaj herë {f}.",
    sr: ({ q, p, f, a }) => `${q} je ${p} ${tacke(p)} po ${f}. Prvo izračunaj ${p} : ${a}. Zatim puta ${f}.`,
    tr: "{q}, her biri {f} değerinde {p} noktadır. Önce {p} : {a} hesapla. Sonra {f} ile çarp."
  },
  gross_teile: {
    de: "Teile {a} in 10 und {r}:", it: "Dividi {a} in 10 e {r}:", es: "Divide {a} en 10 y {r}:",
    sq: "Ndaje {a} në 10 dhe {r}:", sr: "Rastavi {a} na 10 i {r}:", tr: "{a} sayısını 10 ve {r} olarak ayır:"
  },

  // ---------- Proportionalität: Menü ----------
  so_gehts: {
    de: "<b>So geht's:</b> Mia fährt Velo. In 1 Stunde fährt sie 10 km.",
    it: "<b>Ecco come funziona:</b> Mia va in bicicletta. In 1 ora percorre 10 km.",
    es: "<b>Así funciona:</b> Mia va en bicicleta. En 1 hora recorre 10 km.",
    sq: "<b>Si funksionon:</b> Mia ngas biçikletën. Për 1 orë bën 10 km.",
    sr: "<b>Ovako ide:</b> Mia vozi bicikl. Za 1 sat pređe 10 km.",
    tr: "<b>Nasıl yapılır:</b> Mia bisiklete biniyor. 1 saatte 10 km gidiyor."
  },
  regeln: {
    de: "<b>Mal-Regel:</b> doppelt so lange → doppelt so weit.<br><b>Plus-Regel:</b> 1 h + 2 h = 3 h, also 10 km + 20 km = 30 km.",
    it: "<b>Regola del per:</b> il doppio del tempo → il doppio della strada.<br><b>Regola del più:</b> 1 h + 2 h = 3 h, quindi 10 km + 20 km = 30 km.",
    es: "<b>Regla de multiplicar:</b> el doble de tiempo → el doble de distancia.<br><b>Regla de sumar:</b> 1 h + 2 h = 3 h, entonces 10 km + 20 km = 30 km.",
    sq: "<b>Rregulli i shumëzimit:</b> dyfishi i kohës → dyfishi i rrugës.<br><b>Rregulli i mbledhjes:</b> 1 h + 2 h = 3 h, pra 10 km + 20 km = 30 km.",
    sr: "<b>Pravilo množenja:</b> duplo duže → duplo dalje.<br><b>Pravilo sabiranja:</b> 1 h + 2 h = 3 h, znači 10 km + 20 km = 30 km.",
    tr: "<b>Çarpma kuralı:</b> iki kat süre → iki kat yol.<br><b>Toplama kuralı:</b> 1 h + 2 h = 3 h, yani 10 km + 20 km = 30 km."
  },
  prop_menue: {
    de: "Wähle deine Stufe. Jede Runde hat 8 Aufgaben. Du hast so viel Zeit, wie du brauchst.",
    it: "Scegli il tuo livello. Ogni giro ha 8 esercizi. Hai tutto il tempo che ti serve.",
    es: "Elige tu nivel. Cada ronda tiene 8 ejercicios. Tienes todo el tiempo que necesites.",
    sq: "Zgjidh nivelin tënd. Çdo raund ka 8 detyra. Ke sa kohë të duhet.",
    sr: "Izaberi svoj nivo. Svaka runda ima 8 zadataka. Imaš vremena koliko ti treba.",
    tr: "Seviyeni seç. Her turda 8 soru var. İstediğin kadar zamanın var."
  },
  ps1_name: { de: "Stufe 1 – mit Hilfe", it: "Livello 1 – con aiuto", es: "Nivel 1 – con ayuda", sq: "Niveli 1 – me ndihmë", sr: "Nivo 1 – uz pomoć", tr: "Seviye 1 – yardımla" },
  ps1_info: { de: "Tabellen ergänzen mit Tipp: plus, mal 2, halb so lange", it: "Completare tabelle con un consiglio: più, per 2, metà tempo", es: "Completar tablas con consejo: sumar, por 2, la mitad de tiempo", sq: "Plotëso tabela me këshillë: plus, herë 2, gjysma e kohës", sr: "Dopuni tabele uz savet: plus, puta 2, upola kraće", tr: "İpucuyla tablo tamamla: artı, 2 ile çarp, yarı süre" },
  ps2_name: { de: "Stufe 2 – Schritt für Schritt", it: "Livello 2 – passo dopo passo", es: "Nivel 2 – paso a paso", sq: "Niveli 2 – hap pas hapi", sr: "Nivo 2 – korak po korak", tr: "Seviye 2 – adım adım" },
  ps2_info: { de: "Zuerst 1 ausrechnen, Plus-Regel, proportional oder nicht?", it: "Prima calcola per 1, regola del più, proporzionale o no?", es: "Primero calcula para 1, regla de sumar, ¿proporcional o no?", sq: "Fillimisht llogarit për 1, rregulli i mbledhjes, përpjesëtimore apo jo?", sr: "Prvo izračunaj za 1, pravilo sabiranja, proporcionalno ili ne?", tr: "Önce 1 için hesapla, toplama kuralı, orantılı mı değil mi?" },
  ps3_name: { de: "Stufe 3 – wie die Klasse", it: "Livello 3 – come la classe", es: "Nivel 3 – como la clase", sq: "Niveli 3 – si klasa", sr: "Nivo 3 – kao razred", tr: "Seviye 3 – sınıf gibi" },
  ps3_info: { de: "Zug, Wassertank, Wer ist schneller? und ein Knobelstern ⭐", it: "Treno, serbatoio d'acqua, Chi è più veloce? e una stella rompicapo ⭐", es: "Tren, depósito de agua, ¿Quién es más rápido? y una estrella de reto ⭐", sq: "Treni, depozita e ujit, Kush shkon më shpejt? dhe një yll enigme ⭐", sr: "Voz, rezervoar za vodu, Ko je brži? i zvezdica-mozgalica ⭐", tr: "Tren, su deposu, Kim daha hızlı? ve bir zekâ yıldızı ⭐" },
  pruefung: { de: "Prüfung", it: "Verifica", es: "Examen", sq: "Test", sr: "Test", tr: "Sınav" },
  pruefung_karte: {
    de: "Alles gemischt, 14 Aufgaben. Am Schluss siehst du, was du schon gut kannst und was du noch üben kannst.",
    it: "Tutto misto, 14 esercizi. Alla fine vedi cosa sai già fare bene e cosa puoi ancora esercitare.",
    es: "Todo mezclado, 14 ejercicios. Al final ves lo que ya sabes hacer bien y lo que todavía puedes practicar.",
    sq: "Gjithçka e përzier, 14 detyra. Në fund sheh çfarë di të bësh mirë dhe çfarë mund të ushtrosh ende.",
    sr: "Sve izmešano, 14 zadataka. Na kraju vidiš šta već dobro znaš i šta još možeš da vežbaš.",
    tr: "Hepsi karışık, 14 soru. Sonunda neyi iyi bildiğini ve neyi daha çalışabileceğini görürsün."
  },

  // ---------- Proportionalität: Geschichten (aufgaben.js) ----------
  zeit_h: { de: "Zeit (h)", it: "Tempo (h)", es: "Tiempo (h)", sq: "Koha (h)", sr: "Vreme (h)", tr: "Süre (h)" },
  zeit_min: { de: "Zeit (min)", it: "Tempo (min)", es: "Tiempo (min)", sq: "Koha (min)", sr: "Vreme (min)", tr: "Süre (min)" },
  weg_km: { de: "Weg (km)", it: "Distanza (km)", es: "Distancia (km)", sq: "Rruga (km)", sr: "Put (km)", tr: "Yol (km)" },
  gewicht_kg: { de: "Gewicht (kg)", it: "Peso (kg)", es: "Peso (kg)", sq: "Pesha (kg)", sr: "Težina (kg)", tr: "Ağırlık (kg)" },
  preis_fr: { de: "Preis (Fr.)", it: "Prezzo (Fr.)", es: "Precio (Fr.)", sq: "Çmimi (Fr.)", sr: "Cena (Fr.)", tr: "Fiyat (Fr.)" },
  wasser_l: { de: "Wasser (l)", it: "Acqua (l)", es: "Agua (l)", sq: "Uji (l)", sr: "Voda (l)", tr: "Su (l)" },
  strecke_km: { de: "Strecke (km)", it: "Percorso (km)", es: "Recorrido (km)", sq: "Distanca (km)", sr: "Razdaljina (km)", tr: "Mesafe (km)" },
  hefte: { de: "Hefte", it: "Quaderni", es: "Cuadernos", sq: "Fletore", sr: "Sveske", tr: "Defter" },
  heft_einheit: {
    de: ({ n }) => pl(n, "Heft", "Hefte"), it: ({ n }) => pl(n, "quaderno", "quaderni"),
    es: ({ n }) => pl(n, "cuaderno", "cuadernos"), sq: () => "fletore",
    sr: ({ n }) => plSr(n, "sveska", "sveske", "svezaka"), tr: () => "defter"
  },
  broetchen: { de: "Brötchen", it: "Panini", es: "Panecillos", sq: "Simite", sr: "Zemičke", tr: "Ekmek" },
  kinokarten: { de: "Kinokarten", it: "Biglietti del cinema", es: "Entradas de cine", sq: "Bileta kinemaje", sr: "Bioskopske karte", tr: "Sinema bileti" },

  fuss_gleich: { de: "Tim geht immer gleich schnell.", it: "Tim cammina sempre alla stessa velocità.", es: "Tim camina siempre a la misma velocidad.", sq: "Tim ecën gjithmonë me të njëjtën shpejtësi.", sr: "Tim uvek hoda istom brzinom.", tr: "Tim hep aynı hızla yürüyor." },
  fuss_satz: {
    de: "Tim geht zu Fuss. In <b>{a} h</b> geht er <b>{b} km</b>.",
    it: "Tim va a piedi. In <b>{a} h</b> percorre <b>{b} km</b>.",
    es: "Tim va a pie. En <b>{a} h</b> recorre <b>{b} km</b>.",
    sq: "Tim ecën në këmbë. Për <b>{a} h</b> bën <b>{b} km</b>.",
    sr: "Tim ide peške. Za <b>{a} h</b> pređe <b>{b} km</b>.",
    tr: "Tim yürüyor. <b>{a} saatte</b> <b>{b} km</b> yürüyor."
  },
  fuss_frage: { de: "Wie weit geht Tim in {x} h?", it: "Quanta strada fa Tim in {x} h?", es: "¿Qué distancia recorre Tim en {x} h?", sq: "Sa larg shkon Tim për {x} h?", sr: "Koliko daleko Tim stigne za {x} h?", tr: "Tim {x} saatte ne kadar yol yürür?" },
  velo_gleich: { de: "Mia fährt immer gleich schnell.", it: "Mia va sempre alla stessa velocità.", es: "Mia va siempre a la misma velocidad.", sq: "Mia ngas gjithmonë me të njëjtën shpejtësi.", sr: "Mia uvek vozi istom brzinom.", tr: "Mia hep aynı hızla gidiyor." },
  velo_satz: {
    de: "Mia fährt Velo. In <b>{a} h</b> fährt sie <b>{b} km</b>.",
    it: "Mia va in bicicletta. In <b>{a} h</b> percorre <b>{b} km</b>.",
    es: "Mia va en bicicleta. En <b>{a} h</b> recorre <b>{b} km</b>.",
    sq: "Mia ngas biçikletën. Për <b>{a} h</b> bën <b>{b} km</b>.",
    sr: "Mia vozi bicikl. Za <b>{a} h</b> pređe <b>{b} km</b>.",
    tr: "Mia bisiklete biniyor. <b>{a} saatte</b> <b>{b} km</b> gidiyor."
  },
  velo_frage: { de: "Wie weit fährt Mia in {x} h?", it: "Quanta strada fa Mia in {x} h?", es: "¿Qué distancia recorre Mia en {x} h?", sq: "Sa larg shkon Mia për {x} h?", sr: "Koliko daleko Mia stigne za {x} h?", tr: "Mia {x} saatte ne kadar yol gider?" },
  aepfel_satz: {
    de: ({ a, b }) => `<b>${a} kg</b> Äpfel ${pl(a, "kostet", "kosten")} <b>${b} Fr.</b>`,
    it: ({ a, b }) => `<b>${a} kg</b> di mele ${pl(a, "costa", "costano")} <b>${b} Fr.</b>`,
    es: ({ a, b }) => `<b>${a} kg</b> de manzanas ${pl(a, "cuesta", "cuestan")} <b>${b} Fr.</b>`,
    sq: ({ a, b }) => `<b>${a} kg</b> mollë ${pl(a, "kushton", "kushtojnë")} <b>${b} Fr.</b>`,
    sr: "<b>{a} kg</b> jabuka košta <b>{b} Fr.</b>",
    tr: "<b>{a} kg</b> elma <b>{b} Fr.</b> tutuyor."
  },
  aepfel_frage: {
    de: ({ x }) => `Wie viel ${pl(x, "kostet", "kosten")} ${x} kg Äpfel?`,
    it: ({ x }) => `Quanto ${pl(x, "costa", "costano")} ${x} kg di mele?`,
    es: ({ x }) => `¿Cuánto ${pl(x, "cuesta", "cuestan")} ${x} kg de manzanas?`,
    sq: ({ x }) => `Sa ${pl(x, "kushton", "kushtojnë")} ${x} kg mollë?`,
    sr: "Koliko košta {x} kg jabuka?",
    tr: "{x} kg elma kaç Fr. tutar?"
  },
  hefte_gleich: { de: "Jedes Heft kostet gleich viel.", it: "Ogni quaderno costa uguale.", es: "Cada cuaderno cuesta lo mismo.", sq: "Çdo fletore kushton njësoj.", sr: "Svaka sveska košta isto.", tr: "Her defter aynı fiyat." },
  hefte_satz: {
    de: ({ a, b }) => (a === 1 ? `<b>1 Heft</b> kostet <b>${b} Fr.</b>` : `<b>${a} Hefte</b> kosten zusammen <b>${b} Fr.</b>`),
    it: ({ a, b }) => (a === 1 ? `<b>1 quaderno</b> costa <b>${b} Fr.</b>` : `<b>${a} quaderni</b> costano in tutto <b>${b} Fr.</b>`),
    es: ({ a, b }) => (a === 1 ? `<b>1 cuaderno</b> cuesta <b>${b} Fr.</b>` : `<b>${a} cuadernos</b> cuestan en total <b>${b} Fr.</b>`),
    sq: ({ a, b }) => (a === 1 ? `<b>1 fletore</b> kushton <b>${b} Fr.</b>` : `<b>${a} fletore</b> kushtojnë gjithsej <b>${b} Fr.</b>`),
    sr: ({ a, b }) => (a === 1 ? `<b>1 sveska</b> košta <b>${b} Fr.</b>` : `Cena za <b>${a} ${plSr(a, "svesku", "sveske", "svezaka")}</b> je ukupno <b>${b} Fr.</b>`),
    tr: ({ a, b }) => (a === 1 ? `<b>1 defter</b> <b>${b} Fr.</b> tutuyor.` : `<b>${a} defter</b> toplam <b>${b} Fr.</b> tutuyor.`)
  },
  hefte_frage: {
    de: ({ x }) => (x === 1 ? "Wie viel kostet 1 Heft?" : `Wie viel kosten ${x} Hefte?`),
    it: ({ x }) => (x === 1 ? "Quanto costa 1 quaderno?" : `Quanto costano ${x} quaderni?`),
    es: ({ x }) => (x === 1 ? "¿Cuánto cuesta 1 cuaderno?" : `¿Cuánto cuestan ${x} cuadernos?`),
    sq: ({ x }) => (x === 1 ? "Sa kushton 1 fletore?" : `Sa kushtojnë ${x} fletore?`),
    sr: ({ x }) => (x === 1 ? "Koliko košta 1 sveska?" : `Kolika je cena za ${x} ${plSr(x, "svesku", "sveske", "svezaka")}?`),
    tr: ({ x }) => (x === 1 ? "1 defter kaç Fr.?" : `${x} defter kaç Fr. tutar?`)
  },
  wasser_gleich: { de: "Das Wasser fliesst immer gleich schnell.", it: "L'acqua scorre sempre alla stessa velocità.", es: "El agua fluye siempre a la misma velocidad.", sq: "Uji rrjedh gjithmonë me të njëjtën shpejtësi.", sr: "Voda uvek teče istom brzinom.", tr: "Su hep aynı hızla akıyor." },
  wasser_satz: {
    de: "In <b>{a} min</b> fliessen <b>{b} l</b> Wasser in einen Tank.",
    it: "In <b>{a} min</b> scorrono <b>{b} l</b> d'acqua in un serbatoio.",
    es: "En <b>{a} min</b> entran <b>{b} l</b> de agua en un depósito.",
    sq: "Për <b>{a} min</b> rrjedhin <b>{b} l</b> ujë në një depozitë.",
    sr: "Za <b>{a} min</b> u rezervoar uteče <b>{b} l</b> vode.",
    tr: "<b>{a} dakikada</b> bir depoya <b>{b} l</b> su akıyor."
  },
  wasser_frage: { de: "Wie viel Wasser fliesst in {x} min?", it: "Quanta acqua scorre in {x} min?", es: "¿Cuánta agua entra en {x} min?", sq: "Sa ujë rrjedh për {x} min?", sr: "Koliko vode uteče za {x} min?", tr: "{x} dakikada ne kadar su akar?" },

  // Kleine Wörter für Erklärungen
  also: { de: "Also", it: "Quindi", es: "Entonces", sq: "Pra", sr: "Znači", tr: "Yani" },
  zuerst: { de: "Zuerst", it: "Prima", es: "Primero", sq: "Fillimisht", sr: "Prvo", tr: "Önce" },
  dann: { de: "Dann", it: "Poi", es: "Después", sq: "Pastaj", sr: "Zatim", tr: "Sonra" },
  mal2: { de: "Mal 2", it: "Per 2", es: "Por 2", sq: "Herë 2", sr: "Puta 2", tr: "2 ile çarp" },
  noch_dazu: { de: "Noch {v} dazu", it: "Aggiungi ancora {v}", es: "Suma {v} más", sq: "Shto edhe {v}", sr: "Dodaj još {v}", tr: "{v} daha ekle" },

  // Stufe 1
  plus_tipp: { de: "Bei jedem Schritt kommen <b>+ {v} {eu}</b> dazu.", it: "A ogni passo si aggiungono <b>+ {v} {eu}</b>.", es: "En cada paso se suman <b>+ {v} {eu}</b>.", sq: "Në çdo hap shtohen <b>+ {v} {eu}</b>.", sr: "U svakom koraku dodaje se <b>+ {v} {eu}</b>.", tr: "Her adımda <b>+ {v} {eu}</b> eklenir." },
  plus_bild: { de: "Jedes Kästchen ist {e1} und {v} {eu}. Zähle {x}-mal {v}.", it: "Ogni casella è {e1} e {v} {eu}. Conta {v} per {x} volte.", es: "Cada casilla es {e1} y {v} {eu}. Cuenta {x} veces {v}.", sq: "Çdo kuti është {e1} dhe {v} {eu}. Numëro {x} herë nga {v}.", sr: "Svaka kockica je {e1} i {v} {eu}. Broji {x} puta po {v}.", tr: "Her kutu {e1} ve {v} {eu}. {x} kez {v} say." },
  doppel_tipp: { de: "Von Feld zu Feld: oben <b>· 2</b>, unten auch <b>· 2</b>.", it: "Da una casella all'altra: sopra <b>· 2</b>, sotto anche <b>· 2</b>.", es: "De casilla en casilla: arriba <b>· 2</b>, abajo también <b>· 2</b>.", sq: "Nga kutia në kuti: lart <b>· 2</b>, poshtë gjithashtu <b>· 2</b>.", sr: "Od polja do polja: gore <b>· 2</b>, dole takođe <b>· 2</b>.", tr: "Kutudan kutuya: üstte <b>· 2</b>, altta da <b>· 2</b>." },
  doppel_bild: { de: "Doppelt so viele Kästchen → doppelt so viel.", it: "Il doppio delle caselle → il doppio.", es: "El doble de casillas → el doble.", sq: "Dyfishi i kutive → dyfishi.", sr: "Duplo više kockica → duplo više.", tr: "İki kat kutu → iki kat değer." },
  halb_satz: {
    de: "Mia fährt Velo. In <b>60 min</b> fährt sie genau <b>{b} km</b>.",
    it: "Mia va in bicicletta. In <b>60 min</b> percorre esattamente <b>{b} km</b>.",
    es: "Mia va en bicicleta. En <b>60 min</b> recorre exactamente <b>{b} km</b>.",
    sq: "Mia ngas biçikletën. Për <b>60 min</b> bën saktësisht <b>{b} km</b>.",
    sr: "Mia vozi bicikl. Za <b>60 min</b> pređe tačno <b>{b} km</b>.",
    tr: "Mia bisiklete biniyor. <b>60 dakikada</b> tam <b>{b} km</b> gidiyor."
  },
  halb_frage: { de: "Wie weit fährt Mia in {x} min?", it: "Quanta strada fa Mia in {x} min?", es: "¿Qué distancia recorre Mia en {x} min?", sq: "Sa larg shkon Mia për {x} min?", sr: "Koliko daleko Mia stigne za {x} min?", tr: "Mia {x} dakikada ne kadar yol gider?" },
  halb_tipp: { de: "60 min <b>{op}</b> = {x} min. Also auch {b} km <b>{op}</b>.", it: "60 min <b>{op}</b> = {x} min. Quindi anche {b} km <b>{op}</b>.", es: "60 min <b>{op}</b> = {x} min. Entonces también {b} km <b>{op}</b>.", sq: "60 min <b>{op}</b> = {x} min. Pra edhe {b} km <b>{op}</b>.", sr: "60 min <b>{op}</b> = {x} min. Znači i {b} km <b>{op}</b>.", tr: "60 min <b>{op}</b> = {x} min. Yani {b} km de <b>{op}</b>." },
  halb_bild_halb: { de: "Jedes Kästchen ist 30 min. Halb so viele Kästchen → halb so weit.", it: "Ogni casella è 30 min. Metà delle caselle → metà della strada.", es: "Cada casilla es 30 min. La mitad de casillas → la mitad de distancia.", sq: "Çdo kuti është 30 min. Gjysma e kutive → gjysma e rrugës.", sr: "Svaka kockica je 30 min. Upola manje kockica → upola kraći put.", tr: "Her kutu 30 dakika. Yarı kadar kutu → yarı kadar yol." },
  halb_bild_doppelt: { de: "Jedes Kästchen ist 30 min. Doppelt so viele Kästchen → doppelt so weit.", it: "Ogni casella è 30 min. Il doppio delle caselle → il doppio della strada.", es: "Cada casilla es 30 min. El doble de casillas → el doble de distancia.", sq: "Çdo kuti është 30 min. Dyfishi i kutive → dyfishi i rrugës.", sr: "Svaka kockica je 30 min. Duplo više kockica → duplo duži put.", tr: "Her kutu 30 dakika. İki kat kutu → iki kat yol." },

  // Stufe 2
  eins_tipp: { de: "Oben <b>: {n}</b>, unten auch <b>: {n}</b>.", it: "Sopra <b>: {n}</b>, sotto anche <b>: {n}</b>.", es: "Arriba <b>: {n}</b>, abajo también <b>: {n}</b>.", sq: "Lart <b>: {n}</b>, poshtë gjithashtu <b>: {n}</b>.", sr: "Gore <b>: {n}</b>, dole takođe <b>: {n}</b>.", tr: "Üstte <b>: {n}</b>, altta da <b>: {n}</b>." },
  eins_bild: { de: "{n} gleiche Kästchen sind zusammen {w} {eu}. Wie viel ist <b>ein</b> Kästchen?", it: "{n} caselle uguali fanno insieme {w} {eu}. Quanto vale <b>una</b> casella?", es: "{n} casillas iguales suman {w} {eu}. ¿Cuánto vale <b>una</b> casilla?", sq: "{n} kuti të njëjta bëjnë së bashku {w} {eu}. Sa vlen <b>një</b> kuti?", sr: "{n} iste kockice zajedno su {w} {eu}. Koliko je <b>jedna</b> kockica?", tr: "{n} eş kutu birlikte {w} {eu}. <b>Bir</b> kutu ne kadar?" },
  ueber_tipp: { de: "Rechne zuerst aus, wie viel es für <b>1</b> ist.", it: "Calcola prima quanto è per <b>1</b>.", es: "Calcula primero cuánto es para <b>1</b>.", sq: "Llogarit fillimisht sa është për <b>1</b>.", sr: "Prvo izračunaj koliko je za <b>1</b>.", tr: "Önce <b>1</b> için ne kadar olduğunu hesapla." },
  ueber_bild: { de: "1. Wie viel ist ein Kästchen? 2. Dann {x}-mal so viel.", it: "1. Quanto vale una casella? 2. Poi {x} volte tanto.", es: "1. ¿Cuánto vale una casilla? 2. Después {x} veces más.", sq: "1. Sa vlen një kuti? 2. Pastaj {x} herë aq.", sr: "1. Koliko je jedna kockica? 2. Zatim {x} puta toliko.", tr: "1. Bir kutu ne kadar? 2. Sonra bunun {x} katı." },
  plusregel_tipp: { de: "Plus-Regel: {a} + {b} = {s}. Rechne unten auch plus.", it: "Regola del più: {a} + {b} = {s}. Anche sotto fai più.", es: "Regla de sumar: {a} + {b} = {s}. Abajo también suma.", sq: "Rregulli i mbledhjes: {a} + {b} = {s}. Edhe poshtë mblidh.", sr: "Pravilo sabiranja: {a} + {b} = {s}. I dole saberi.", tr: "Toplama kuralı: {a} + {b} = {s}. Altta da topla." },
  plusregel_bild: { de: `Der unterste Balken ist <span class="f-blau">blau</span> + grün zusammen.`, it: `La barra in basso è <span class="f-blau">blu</span> + verde insieme.`, es: `La barra de abajo es <span class="f-blau">azul</span> + verde juntos.`, sq: `Shiriti më poshtë është <span class="f-blau">blu</span> + jeshil së bashku.`, sr: `Najdonja traka je <span class="f-blau">plava</span> + zelena zajedno.`, tr: `En alttaki şerit <span class="f-blau">mavi</span> + yeşil birlikte.` },
  broetchen_satz: { de: "1 Brötchen kostet {v} Fr.", it: "1 panino costa {v} Fr.", es: "1 panecillo cuesta {v} Fr.", sq: "1 simite kushton {v} Fr.", sr: "1 zemička košta {v} Fr.", tr: "1 ekmek {v} Fr." },
  kino_satz: { de: "1 Kinokarte kostet {v} Fr.", it: "1 biglietto del cinema costa {v} Fr.", es: "1 entrada de cine cuesta {v} Fr.", sq: "1 biletë kinemaje kushton {v} Fr.", sr: "1 bioskopska karta košta {v} Fr.", tr: "1 sinema bileti {v} Fr." },
  sara_satz: { de: "Sara wandert immer gleich schnell.", it: "Sara cammina sempre alla stessa velocità.", es: "Sara camina siempre a la misma velocidad.", sq: "Sara ecën gjithmonë me të njëjtën shpejtësi.", sr: "Sara uvek pešači istom brzinom.", tr: "Sara hep aynı hızla yürüyor." },
  taxi_satz: { de: "Taxi: {g} Fr. Grundpreis und {v} Fr. pro km.", it: "Taxi: {g} Fr. di prezzo base e {v} Fr. per km.", es: "Taxi: {g} Fr. de precio base y {v} Fr. por km.", sq: "Taksi: {g} Fr. çmim bazë dhe {v} Fr. për km.", sr: "Taksi: {g} Fr. start i {v} Fr. po km.", tr: "Taksi: {g} Fr. açılış ücreti ve km başına {v} Fr." },
  miete_satz: { de: "Velo mieten: {g} Fr. Grundgebühr und {v} Fr. pro Stunde.", it: "Noleggio bici: {g} Fr. di tariffa base e {v} Fr. all'ora.", es: "Alquiler de bici: {g} Fr. de tarifa base y {v} Fr. por hora.", sq: "Qira biçiklete: {g} Fr. tarifë bazë dhe {v} Fr. në orë.", sr: "Iznajmljivanje bicikla: {g} Fr. osnovna cena i {v} Fr. po satu.", tr: "Bisiklet kiralama: {g} Fr. sabit ücret ve saat başına {v} Fr." },
  prop_tipp: { de: "Prüfe mit der Mal-Regel: Oben 1 → 2 ist <b>· 2</b>. Ist es unten auch <b>· 2</b>?", it: "Controlla con la regola del per: sopra 1 → 2 è <b>· 2</b>. Anche sotto è <b>· 2</b>?", es: "Comprueba con la regla de multiplicar: arriba 1 → 2 es <b>· 2</b>. ¿Abajo también es <b>· 2</b>?", sq: "Kontrollo me rregullin e shumëzimit: lart 1 → 2 është <b>· 2</b>. A është edhe poshtë <b>· 2</b>?", sr: "Proveri pravilom množenja: gore 1 → 2 je <b>· 2</b>. Da li je i dole <b>· 2</b>?", tr: "Çarpma kuralıyla kontrol et: üstte 1 → 2 <b>· 2</b>. Altta da <b>· 2</b> mi?" },
  prop_frage: { de: "Ist die Tabelle proportional?", it: "La tabella è proporzionale?", es: "¿La tabla es proporcional?", sq: "A është tabela përpjesëtimore?", sr: "Da li je tabela proporcionalna?", tr: "Tablo orantılı mı?" },
  prop_ja: { de: "{u0} · 2 = {u1}. Unten auch · 2, also proportional.", it: "{u0} · 2 = {u1}. Anche sotto · 2, quindi proporzionale.", es: "{u0} · 2 = {u1}. Abajo también · 2, entonces es proporcional.", sq: "{u0} · 2 = {u1}. Edhe poshtë · 2, pra është përpjesëtimore.", sr: "{u0} · 2 = {u1}. I dole · 2, znači proporcionalno je.", tr: "{u0} · 2 = {u1}. Altta da · 2, yani orantılı." },
  prop_nein: { de: "{u0} · 2 = {d}, aber in der Tabelle steht {u1}. Wegen dem Grundpreis ist es nicht proportional.", it: "{u0} · 2 = {d}, ma nella tabella c'è {u1}. A causa del prezzo base non è proporzionale.", es: "{u0} · 2 = {d}, pero en la tabla pone {u1}. Por el precio base no es proporcional.", sq: "{u0} · 2 = {d}, por në tabelë shkruan {u1}. Për shkak të çmimit bazë nuk është përpjesëtimore.", sr: "{u0} · 2 = {d}, ali u tabeli piše {u1}. Zbog osnovne cene nije proporcionalno.", tr: "{u0} · 2 = {d}, ama tabloda {u1} yazıyor. Sabit ücret yüzünden orantılı değil." },
  bei1: { de: "bei 1", it: "con 1", es: "con 1", sq: "te 1", sr: "kod 1", tr: "1'de" },
  doppelt1: { de: "1 doppelt", it: "1 doppio", es: "1 doble", sq: "1 dyfish", sr: "1 duplo", tr: "1 iki kat" },
  bei2: { de: "bei 2", it: "con 2", es: "con 2", sq: "te 2", sr: "kod 2", tr: "2'de" },
  prop_bild: { de: "Sind die zwei unteren Balken gleich lang? Dann ist es proportional.", it: "Le due barre in basso sono lunghe uguali? Allora è proporzionale.", es: "¿Las dos barras de abajo tienen la misma longitud? Entonces es proporcional.", sq: "A janë dy shiritat e poshtëm njësoj të gjatë? Atëherë është përpjesëtimore.", sr: "Da li su dve donje trake iste dužine? Onda je proporcionalno.", tr: "Alttaki iki şerit aynı uzunlukta mı? O zaman orantılıdır." },

  // Stufe 3
  zug_satz: {
    de: "Ein Zug fährt immer gleich schnell. In <b>{n} h</b> fährt er <b>{w} km</b>.",
    it: "Un treno va sempre alla stessa velocità. In <b>{n} h</b> percorre <b>{w} km</b>.",
    es: "Un tren va siempre a la misma velocidad. En <b>{n} h</b> recorre <b>{w} km</b>.",
    sq: "Një tren ecën gjithmonë me të njëjtën shpejtësi. Për <b>{n} h</b> bën <b>{w} km</b>.",
    sr: "Voz uvek vozi istom brzinom. Za <b>{n} h</b> pređe <b>{w} km</b>.",
    tr: "Bir tren hep aynı hızla gidiyor. <b>{n} saatte</b> <b>{w} km</b> gidiyor."
  },
  zug_frage: { de: "Wie weit fährt der Zug in {x} h?", it: "Quanta strada fa il treno in {x} h?", es: "¿Qué distancia recorre el tren en {x} h?", sq: "Sa larg shkon treni për {x} h?", sr: "Koliko daleko voz stigne za {x} h?", tr: "Tren {x} saatte ne kadar yol gider?" },
  zug_bild: { de: "Zuerst: Wie viele km fährt der Zug in einem Kästchen (1 h)?", it: "Prima: quanti km fa il treno in una casella (1 h)?", es: "Primero: ¿cuántos km recorre el tren en una casilla (1 h)?", sq: "Fillimisht: Sa km bën treni në një kuti (1 h)?", sr: "Prvo: Koliko km voz pređe u jednoj kockici (1 h)?", tr: "Önce: Tren bir kutuda (1 h) kaç km gider?" },
  laeuft: { de: "{name} läuft <b>{d} km in {n} h</b>.", it: "{name} corre <b>{d} km in {n} h</b>.", es: "{name} corre <b>{d} km en {n} h</b>.", sq: "{name} vrapon <b>{d} km për {n} h</b>.", sr: "{name} trči <b>{d} km za {n} h</b>.", tr: "{name} <b>{n} saatte {d} km</b> koşuyor." },
  schneller_tipp: { de: "Rechne für beide: Wie weit kommen sie in 1 h?", it: "Calcola per tutti e due: quanta strada fanno in 1 h?", es: "Calcula para los dos: ¿qué distancia recorren en 1 h?", sq: "Llogarit për të dy: Sa larg shkojnë për 1 h?", sr: "Izračunaj za oboje: Koliko daleko stignu za 1 h?", tr: "İkisi için de hesapla: 1 saatte ne kadar yol giderler?" },
  schneller_frage: { de: "Wer ist schneller?", it: "Chi è più veloce?", es: "¿Quién es más rápido?", sq: "Kush shkon më shpejt?", sr: "Ko je brži?", tr: "Kim daha hızlı?" },
  km_in_1h: { de: "{v} km in 1 h", it: "{v} km in 1 h", es: "{v} km en 1 h", sq: "{v} km për 1 h", sr: "{v} km za 1 h", tr: "1 saatte {v} km" },
  ist_schneller: { de: "Also ist {name} schneller.", it: "Quindi {name} è più veloce.", es: "Entonces {name} va más rápido.", sq: "Pra {name} shkon më shpejt.", sr: "Znači, {name} ide brže.", tr: "Yani {name} daha hızlı." },
  schneller_bild: { de: "Jedes Kästchen ist 1 h. Wie viele km sind in <b>einem</b> Kästchen, bei {a} und bei {b}?", it: "Ogni casella è 1 h. Quanti km ci sono in <b>una</b> casella, per {a} e per {b}?", es: "Cada casilla es 1 h. ¿Cuántos km hay en <b>una</b> casilla, para {a} y para {b}?", sq: "Çdo kuti është 1 h. Sa km ka në <b>një</b> kuti, te {a} dhe te {b}?", sr: "Svaka kockica je 1 h. Koliko km je u <b>jednoj</b> kockici? Izračunaj za oboje: {a}, {b}.", tr: "Her kutu 1 saat. {a} ve {b} için <b>bir</b> kutuda kaç km var?" },
  tank_bild: { de: "Zuerst: Wie viele Liter fliessen in einem Kästchen (1 min)?", it: "Prima: quanti litri scorrono in una casella (1 min)?", es: "Primero: ¿cuántos litros entran en una casilla (1 min)?", sq: "Fillimisht: Sa litra rrjedhin në një kuti (1 min)?", sr: "Prvo: Koliko litara uteče u jednoj kockici (1 min)?", tr: "Önce: Bir kutuda (1 dakika) kaç litre akar?" },
  knobel_satz: { de: "⭐ <b>Knobelstern:</b> Diese Tabelle ist proportional.", it: "⭐ <b>Stella rompicapo:</b> questa tabella è proporzionale.", es: "⭐ <b>Estrella de reto:</b> esta tabla es proporcional.", sq: "⭐ <b>Ylli i enigmës:</b> Kjo tabelë është përpjesëtimore.", sr: "⭐ <b>Zvezdica-mozgalica:</b> Ova tabela je proporcionalna.", tr: "⭐ <b>Zekâ yıldızı:</b> Bu tablo orantılı." },
  knobel_acht: { de: "Plus-Regel: 3 + 5 = 8, also {a} + {b} = {s}.", it: "Regola del più: 3 + 5 = 8, quindi {a} + {b} = {s}.", es: "Regla de sumar: 3 + 5 = 8, entonces {a} + {b} = {s}.", sq: "Rregulli i mbledhjes: 3 + 5 = 8, pra {a} + {b} = {s}.", sr: "Pravilo sabiranja: 3 + 5 = 8, znači {a} + {b} = {s}.", tr: "Toplama kuralı: 3 + 5 = 8, yani {a} + {b} = {s}." },
  knobel_eins: { de: "3 : 3 = 1, also {a} : 3 = {k}.", it: "3 : 3 = 1, quindi {a} : 3 = {k}.", es: "3 : 3 = 1, entonces {a} : 3 = {k}.", sq: "3 : 3 = 1, pra {a} : 3 = {k}.", sr: "3 : 3 = 1, znači {a} : 3 = {k}.", tr: "3 : 3 = 1, yani {a} : 3 = {k}." },
  knobel_bild_acht: { de: "8 Kästchen = 3 blaue + 5 grüne.", it: "8 caselle = 3 blu + 5 verdi.", es: "8 casillas = 3 azules + 5 verdes.", sq: "8 kuti = 3 blu + 5 jeshile.", sr: "8 kockica = 3 plave + 5 zelenih.", tr: "8 kutu = 3 mavi + 5 yeşil." },
  knobel_bild_eins: { de: "3 gleiche Kästchen sind zusammen {w}. Wie viel ist eines?", it: "3 caselle uguali fanno insieme {w}. Quanto vale una?", es: "3 casillas iguales suman {w}. ¿Cuánto vale una?", sq: "3 kuti të njëjta bëjnë së bashku {w}. Sa vlen njëra?", sr: "3 iste kockice zajedno su {w}. Koliko je jedna?", tr: "3 eş kutu birlikte {w}. Biri ne kadar?" },

  // ---------- Prüfung ----------
  pruefung_titel: { de: "Prüfung Proportionalität", it: "Verifica di proporzionalità", es: "Examen de proporcionalidad", sq: "Test për përpjesëtimin", sr: "Test iz proporcionalnosti", tr: "Orantı sınavı" },
  b1_name: { de: "Muster in Tabellen", it: "Schemi nelle tabelle", es: "Patrones en tablas", sq: "Modele në tabela", sr: "Pravilnosti u tabelama", tr: "Tablolarda örüntüler" },
  b1_was: { de: "Tabellen ergänzen: plus, mal 2, halb so viel", it: "Completare tabelle: più, per 2, la metà", es: "Completar tablas: sumar, por 2, la mitad", sq: "Plotëso tabela: plus, herë 2, gjysma", sr: "Dopuni tabele: plus, puta 2, pola", tr: "Tablo tamamla: artı, 2 ile çarp, yarısı" },
  b1_ueben: { de: "Schau, was von Feld zu Feld passiert: Kommt immer gleich viel dazu? Wird es doppelt oder halb so viel?", it: "Guarda cosa succede da una casella all'altra: si aggiunge sempre lo stesso? Diventa il doppio o la metà?", es: "Mira qué pasa de casilla en casilla: ¿se suma siempre lo mismo? ¿Se hace el doble o la mitad?", sq: "Shiko çfarë ndodh nga kutia në kuti: A shtohet gjithmonë njësoj? A bëhet dyfish apo gjysmë?", sr: "Pogledaj šta se dešava od polja do polja: Da li se uvek dodaje isto? Da li postaje duplo ili upola?", tr: "Kutudan kutuya ne olduğuna bak: Hep aynı miktar mı ekleniyor? İki katına mı çıkıyor, yarıya mı iniyor?" },
  b2_name: { de: "Auf 1 zurückrechnen", it: "Calcolare per 1", es: "Calcular para 1", sq: "Llogarit për 1", sr: "Računanje na 1", tr: "1'e indirgeme" },
  b2_was: { de: "Wie viel ist es für 1?", it: "Quanto è per 1?", es: "¿Cuánto es para 1?", sq: "Sa është për 1?", sr: "Koliko je za 1?", tr: "1 için ne kadar?" },
  b2_ueben: { de: "Teile oben und unten durch die gleiche Zahl. Beispiel: 3 h → 15 km, also 1 h → 15 : 3 = 5 km.", it: "Dividi sopra e sotto per lo stesso numero. Esempio: 3 h → 15 km, quindi 1 h → 15 : 3 = 5 km.", es: "Divide arriba y abajo entre el mismo número. Ejemplo: 3 h → 15 km, entonces 1 h → 15 : 3 = 5 km.", sq: "Pjesëto lart dhe poshtë me të njëjtin numër. Shembull: 3 h → 15 km, pra 1 h → 15 : 3 = 5 km.", sr: "Podeli gore i dole istim brojem. Primer: 3 h → 15 km, znači 1 h → 15 : 3 = 5 km.", tr: "Üstü ve altı aynı sayıya böl. Örnek: 3 h → 15 km, yani 1 h → 15 : 3 = 5 km." },
  b3_name: { de: "Über 1 rechnen", it: "Calcolare passando per 1", es: "Calcular pasando por 1", sq: "Llogarit përmes 1", sr: "Računanje preko 1", tr: "1 üzerinden hesaplama" },
  b3_was: { de: "Zuerst 1 ausrechnen, dann mal (Zug, Tank, Einkauf)", it: "Prima calcola per 1, poi moltiplica (treno, serbatoio, spesa)", es: "Primero calcula para 1, después multiplica (tren, depósito, compra)", sq: "Fillimisht llogarit për 1, pastaj shumëzo (treni, depozita, blerja)", sr: "Prvo izračunaj za 1, zatim pomnoži (voz, rezervoar, kupovina)", tr: "Önce 1 için hesapla, sonra çarp (tren, depo, alışveriş)" },
  b3_ueben: { de: "Rechne in zwei Schritten: 1. Wie viel ist es für 1? 2. Dann mal die neue Zahl.", it: "Calcola in due passi: 1. Quanto è per 1? 2. Poi moltiplica per il nuovo numero.", es: "Calcula en dos pasos: 1. ¿Cuánto es para 1? 2. Después multiplica por el nuevo número.", sq: "Llogarit në dy hapa: 1. Sa është për 1? 2. Pastaj shumëzo me numrin e ri.", sr: "Računaj u dva koraka: 1. Koliko je za 1? 2. Zatim pomnoži novim brojem.", tr: "İki adımda hesapla: 1. 1 için ne kadar? 2. Sonra yeni sayıyla çarp." },
  b4_name: { de: "Plus-Regel", it: "Regola del più", es: "Regla de sumar", sq: "Rregulli i mbledhjes", sr: "Pravilo sabiranja", tr: "Toplama kuralı" },
  b4_was: { de: "Zwei Spalten zusammenzählen", it: "Sommare due colonne", es: "Sumar dos columnas", sq: "Mblidh dy kolona", sr: "Saberi dve kolone", tr: "İki sütunu topla" },
  b4_ueben: { de: "Wenn oben 2 + 3 = 5 ist, rechnest du unten auch die zwei Werte plus.", it: "Se sopra 2 + 3 = 5, anche sotto sommi i due valori.", es: "Si arriba 2 + 3 = 5, abajo también sumas los dos valores.", sq: "Nëse lart 2 + 3 = 5, edhe poshtë i mbledh dy vlerat.", sr: "Ako je gore 2 + 3 = 5, i dole sabereš te dve vrednosti.", tr: "Üstte 2 + 3 = 5 ise, altta da iki değeri toplarsın." },
  b5_name: { de: "Proportional oder nicht?", it: "Proporzionale o no?", es: "¿Proporcional o no?", sq: "Përpjesëtimore apo jo?", sr: "Proporcionalno ili ne?", tr: "Orantılı mı, değil mi?" },
  b5_was: { de: "Mit der Mal-Regel prüfen", it: "Controllare con la regola del per", es: "Comprobar con la regla de multiplicar", sq: "Kontrollo me rregullin e shumëzimit", sr: "Proveri pravilom množenja", tr: "Çarpma kuralıyla kontrol et" },
  b5_ueben: { de: "Prüfe: Wird oben verdoppelt, muss unten auch verdoppelt werden. Ein Grundpreis macht es nicht proportional.", it: "Controlla: se sopra raddoppia, anche sotto deve raddoppiare. Con un prezzo base non è proporzionale.", es: "Comprueba: si arriba se duplica, abajo también se tiene que duplicar. Con un precio base no es proporcional.", sq: "Kontrollo: Nëse lart dyfishohet, edhe poshtë duhet të dyfishohet. Me një çmim bazë nuk është përpjesëtimore.", sr: "Proveri: Ako se gore udvostruči, i dole mora da se udvostruči. Sa osnovnom cenom nije proporcionalno.", tr: "Kontrol et: Üstte iki katına çıkıyorsa, altta da iki katına çıkmalı. Sabit ücret varsa orantılı değildir." },
  b6_name: { de: "Vergleichen", it: "Confrontare", es: "Comparar", sq: "Krahasimi", sr: "Upoređivanje", tr: "Karşılaştırma" },
  b6_ueben: { de: "Rechne für beide aus, wie weit sie in 1 h kommen. Dann vergleichst du die zwei Zahlen.", it: "Calcola per tutti e due quanta strada fanno in 1 h. Poi confronti i due numeri.", es: "Calcula para los dos qué distancia recorren en 1 h. Después compara los dos números.", sq: "Llogarit për të dy sa larg shkojnë për 1 h. Pastaj krahaso dy numrat.", sr: "Izračunaj za oboje koliko daleko stignu za 1 h. Zatim uporedi ta dva broja.", tr: "İkisi için de 1 saatte ne kadar yol gittiklerini hesapla. Sonra iki sayıyı karşılaştır." },
  pr_start1: { de: "In der Prüfung kommen <b>alle Aufgaben</b> aus den drei Stufen vor: {n} Aufgaben.", it: "Nella verifica ci sono <b>tutti gli esercizi</b> dei tre livelli: {n} esercizi.", es: "En el examen salen <b>todos los ejercicios</b> de los tres niveles: {n} ejercicios.", sq: "Në test janë <b>të gjitha detyrat</b> nga tre nivelet: {n} detyra.", sr: "U testu su <b>svi zadaci</b> iz tri nivoa: {n} zadataka.", tr: "Sınavda üç seviyedeki <b>tüm soru türleri</b> var: {n} soru." },
  pr_start2: { de: "Du siehst erst <b>am Schluss</b>, was richtig war. Dann bekommst du eine Auswertung: Was kannst du schon gut? Was kannst du noch üben?", it: "Vedi solo <b>alla fine</b> cosa era giusto. Poi ricevi una valutazione: cosa sai già fare bene? Cosa puoi ancora esercitare?", es: "Solo ves <b>al final</b> lo que estaba bien. Después recibes una evaluación: ¿qué sabes hacer bien? ¿Qué puedes practicar todavía?", sq: "Vetëm <b>në fund</b> sheh çfarë ishte e saktë. Pastaj merr një vlerësim: Çfarë di të bësh mirë? Çfarë mund të ushtrosh ende?", sr: "Tek <b>na kraju</b> vidiš šta je bilo tačno. Onda dobiješ procenu: Šta već dobro znaš? Šta još možeš da vežbaš?", tr: "Neyin doğru olduğunu ancak <b>sonunda</b> görürsün. Sonra bir değerlendirme alırsın: Neyi iyi biliyorsun? Neyi daha çalışabilirsin?" },
  pr_start3: { de: "Nimm dir Zeit. Wenn du eine Aufgabe nicht weisst, drücke «{wn}».", it: "Prenditi il tuo tempo. Se non sai un esercizio, premi «{wn}».", es: "Tómate tu tiempo. Si no sabes un ejercicio, pulsa «{wn}».", sq: "Merr kohën tënde. Nëse nuk e di një detyrë, shtyp «{wn}».", sr: "Ne žuri. Ako ne znaš zadatak, pritisni «{wn}».", tr: "Acele etme. Bir soruyu bilmiyorsan «{wn}» düğmesine bas." },
  weiss_nicht: { de: "Weiss ich nicht", it: "Non lo so", es: "No lo sé", sq: "Nuk e di", sr: "Ne znam", tr: "Bilmiyorum" },
  pr_starten: { de: "Prüfung starten", it: "Inizia la verifica", es: "Empezar el examen", sq: "Fillo testin", sr: "Započni test", tr: "Sınavı başlat" },
  ohne_tipps: { de: "ohne Tipps", it: "senza consigli", es: "sin consejos", sq: "pa këshilla", sr: "bez saveta", tr: "ipucu olmadan" },
  pr_mit_tipps: { de: "Prüfung mit Tipps", it: "Verifica con consigli", es: "Examen con consejos", sq: "Test me këshilla", sr: "Test sa savetima", tr: "İpuçlu sınav" },
  mit_tipps_info: { de: "mit Tipp und Bildhilfe 💡", it: "con consiglio e aiuto visivo 💡", es: "con consejo y ayuda visual 💡", sq: "me këshillë dhe ndihmë me figura 💡", sr: "sa savetom i pomoći na slici 💡", tr: "ipucu ve resimli yardımla 💡" },
  mit_tipps: { de: "mit Tipps", it: "con consigli", es: "con consejos", sq: "me këshilla", sr: "sa savetima", tr: "ipuçlu" },
  abbrechen: { de: "Prüfung abbrechen", it: "Interrompi la verifica", es: "Cancelar el examen", sq: "Ndërprit testin", sr: "Prekini test", tr: "Sınavı bırak" },
  wirklich_abbrechen: { de: "Wirklich abbrechen? Nochmal klicken", it: "Vuoi davvero interrompere? Clicca ancora", es: "¿Seguro que quieres cancelar? Haz clic otra vez", sq: "Vërtet do ta ndërpresësh? Kliko përsëri", sr: "Stvarno prekinuti? Klikni ponovo", tr: "Gerçekten bırakmak mı? Tekrar tıkla" },
  lob100: { de: "Alles richtig! Du bist ein Proportionalitäts-Profi. 🏆", it: "Tutto giusto! Sei un asso della proporzionalità. 🏆", es: "¡Todo correcto! Eres un as de la proporcionalidad. 🏆", sq: "Të gjitha të sakta! Je kampion i përpjesëtimit. 🏆", sr: "Sve tačno! Ti si pravi šampion proporcionalnosti. 🏆", tr: "Hepsi doğru! Sen bir orantı ustasısın. 🏆" },
  lob75: { de: "Sehr gut gemacht! Nur noch wenig zum Üben. 🌟", it: "Benissimo! Resta poco da esercitare. 🌟", es: "¡Muy bien hecho! Solo queda un poco por practicar. 🌟", sq: "Shumë mirë! Ka mbetur pak për të ushtruar. 🌟", sr: "Odlično urađeno! Još samo malo vežbe. 🌟", tr: "Çok iyi! Çalışacak çok az şey kaldı. 🌟" },
  lob50: { de: "Gut gemacht! Du kannst schon viel. Mit etwas Übung wird es noch besser. 💪", it: "Bravo! Sai già tante cose. Con un po' di esercizio andrà ancora meglio. 💪", es: "¡Bien hecho! Ya sabes mucho. Con un poco de práctica irá aún mejor. 💪", sq: "Të lumtë! Di shumë tashmë. Me pak ushtrim do të shkojë edhe më mirë. 💪", sr: "Bravo! Već mnogo znaš. Uz malo vežbe biće još bolje. 💪", tr: "Aferin! Zaten çok şey biliyorsun. Biraz çalışmayla daha da iyi olacak. 💪" },
  lob0: { de: "Du hast durchgehalten, super! Jetzt weisst du genau, was du üben kannst. 🌱", it: "Hai resistito fino alla fine, super! Ora sai esattamente cosa puoi esercitare. 🌱", es: "¡Has aguantado hasta el final, genial! Ahora sabes exactamente qué puedes practicar. 🌱", sq: "Durove deri në fund, super! Tani e di saktësisht çfarë mund të ushtrosh. 🌱", sr: "Stigli smo do kraja, super! Sada tačno znaš šta možeš da vežbaš. 🌱", tr: "Sonuna kadar dayandın, süper! Artık neyi çalışabileceğini tam olarak biliyorsun. 🌱" },
  name_linie: { de: "Name:", it: "Nome:", es: "Nombre:", sq: "Emri:", sr: "Ime:", tr: "Ad:" },
  deine_auswertung: { de: "Deine Auswertung 🌟", it: "La tua valutazione 🌟", es: "Tu evaluación 🌟", sq: "Vlerësimi yt 🌟", sr: "Tvoja procena 🌟", tr: "Değerlendirmen 🌟" },
  punkte_von: { de: "{p} von {n} Punkten", it: "{p} punti su {n}", es: "{p} de {n} puntos", sq: "{p} nga {n} pikë", sr: "{p} od {n} bodova", tr: "{n} puandan {p}" },
  kannst_gut: { de: "💪 Das kannst du schon gut", it: "💪 Questo lo sai già fare bene", es: "💪 Esto ya lo haces bien", sq: "💪 Këtë e di tashmë mirë", sr: "💪 Ovo već dobro znaš", tr: "💪 Bunları zaten iyi biliyorsun" },
  noch_kein_bereich: { de: "Noch kein Bereich ganz sicher. Das ist okay! Unten siehst du, womit du anfangen kannst.", it: "Ancora nessun ambito del tutto sicuro. Va bene così! Qui sotto vedi da dove puoi cominciare.", es: "Todavía ningún tema del todo seguro. ¡No pasa nada! Abajo ves por dónde puedes empezar.", sq: "Ende asnjë fushë plotësisht e sigurt. Nuk ka problem! Më poshtë sheh me çfarë mund të fillosh.", sr: "Još nijedna oblast nije potpuno sigurna. To je u redu! Dole vidiš odakle možeš da počneš.", tr: "Henüz tamamen emin olduğun bir konu yok. Sorun değil! Aşağıda nereden başlayabileceğini görüyorsun." },
  noch_ueben: { de: "🎯 Das kannst du noch üben", it: "🎯 Questo puoi ancora esercitarlo", es: "🎯 Esto todavía lo puedes practicar", sq: "🎯 Këtë mund ta ushtrosh ende", sr: "🎯 Ovo još možeš da vežbaš", tr: "🎯 Bunları daha çalışabilirsin" },
  jetzt_ueben: { de: "Jetzt üben: Stufe {s} ➜", it: "Esercitati ora: livello {s} ➜", es: "Practicar ahora: nivel {s} ➜", sq: "Ushtro tani: niveli {s} ➜", sr: "Vežbaj sada: nivo {s} ➜", tr: "Şimdi çalış: Seviye {s} ➜" },
  nichts_offen: { de: "Nichts! Du kannst alles. Probiere zum Spass Stufe 3 mit dem Knobelstern ⭐.", it: "Niente! Sai fare tutto. Per divertirti prova il livello 3 con la stella rompicapo ⭐.", es: "¡Nada! Lo sabes todo. Para divertirte, prueba el nivel 3 con la estrella de reto ⭐.", sq: "Asgjë! Di gjithçka. Për qejf provo nivelin 3 me yllin e enigmës ⭐.", sr: "Ništa! Sve znaš. Za zabavu probaj nivo 3 sa zvezdicom-mozgalicom ⭐.", tr: "Hiçbir şey! Hepsini biliyorsun. Eğlencesine zekâ yıldızlı Seviye 3'ü dene ⭐." },
  statistik: { de: "📊 Statistik", it: "📊 Statistica", es: "📊 Estadística", sq: "📊 Statistika", sr: "📊 Statistika", tr: "📊 İstatistik" },
  legende: { de: "✅ gut · 🟡 fast · 🔴 noch üben", it: "✅ bene · 🟡 quasi · 🔴 da esercitare", es: "✅ bien · 🟡 casi · 🔴 practicar más", sq: "✅ mirë · 🟡 pothuajse · 🔴 për t'u ushtruar", sr: "✅ dobro · 🟡 skoro · 🔴 još vežbati", tr: "✅ iyi · 🟡 az kaldı · 🔴 daha çalış" },
  alle_aufgaben: { de: "Alle Aufgaben anschauen", it: "Guarda tutti gli esercizi", es: "Ver todos los ejercicios", sq: "Shiko të gjitha detyrat", sr: "Pogledaj sve zadatke", tr: "Tüm soruları gör" },
  aufgabe_nr: { de: "Aufgabe {i}", it: "Esercizio {i}", es: "Ejercicio {i}", sq: "Detyra {i}", sr: "Zadatak {i}", tr: "Soru {i}" },
  deine_antwort: { de: "Deine Antwort:", it: "La tua risposta:", es: "Tu respuesta:", sq: "Përgjigjja jote:", sr: "Tvoj odgovor:", tr: "Cevabın:" },
  richtig_label: { de: "Richtig:", it: "Giusto:", es: "Correcto:", sq: "E saktë:", sr: "Tačno:", tr: "Doğrusu:" },
  drucken: { de: "🖨️ Auswertung drucken", it: "🖨️ Stampa la valutazione", es: "🖨️ Imprimir la evaluación", sq: "🖨️ Printo vlerësimin", sr: "🖨️ Odštampaj procenu", tr: "🖨️ Değerlendirmeyi yazdır" },
  neue_pruefung: { de: "Neue Prüfung", it: "Nuova verifica", es: "Nuevo examen", sq: "Test i ri", sr: "Novi test", tr: "Yeni sınav" },
  zur_uebersicht_kurz: { de: "Zur Übersicht", it: "Alla panoramica", es: "Al inicio", sq: "Te përmbledhja", sr: "Na pregled", tr: "Ana sayfa" },
  nichts_gespeichert: { de: "Deine Antworten werden nirgends gespeichert. Wenn du die Seite schliesst, ist alles weg.", it: "Le tue risposte non vengono salvate da nessuna parte. Se chiudi la pagina, tutto sparisce.", es: "Tus respuestas no se guardan en ningún sitio. Si cierras la página, todo se borra.", sq: "Përgjigjet e tua nuk ruhen askund. Kur e mbyll faqen, gjithçka fshihet.", sr: "Tvoji odgovori se nigde ne čuvaju. Kad zatvoriš stranicu, sve nestaje.", tr: "Cevapların hiçbir yere kaydedilmez. Sayfayı kapatınca hepsi silinir." }
};
