"use strict";
const suche = document.querySelector("#suche");
const thema = document.querySelector("#thema");
const sammlung = document.querySelector("#sammlung");
const statusmeldung = document.querySelector("#status");
const themen = [...new Set(simulationen.map(eintrag => eintrag.thema))];

for (const name of themen) thema.add(new Option(name, name));

function element(tag, text, klasse) {
  const knoten = document.createElement(tag);
  if (text) knoten.textContent = text;
  if (klasse) knoten.className = klasse;
  return knoten;
}

function karte(eintrag) {
  const artikel = element("article");
  if (eintrag.formel) artikel.append(element("span", eintrag.formel, "formel"));
  artikel.append(element("h3", eintrag.titel), element("p", eintrag.beschreibung));
  const link = element("a", "Simulation starten");
  link.href = eintrag.link;
  link.setAttribute("aria-label", eintrag.titel + " starten");
  artikel.append(link);
  return artikel;
}

function anzeigen() {
  const suchwort = suche.value.trim().toLocaleLowerCase("de");
  sammlung.replaceChildren();
  let treffer = 0;
  for (const name of themen) {
    if (thema.value && thema.value !== name) continue;
    const auswahl = simulationen.filter(eintrag =>
      eintrag.thema === name &&
      [eintrag.titel, eintrag.thema, eintrag.klasse, eintrag.beschreibung, eintrag.formel]
        .join(" ").toLocaleLowerCase("de").includes(suchwort)
    );
    if (!auswahl.length) continue;
    treffer += auswahl.length;
    const abschnitt = element("section");
    const raster = element("div", "", "grid");
    raster.append(...auswahl.map(karte));
    abschnitt.append(element("h2", name), raster);
    sammlung.append(abschnitt);
  }
  statusmeldung.hidden = treffer > 0;
  statusmeldung.textContent = treffer ? "" : "Keine passende Simulation gefunden.";
}

suche.addEventListener("input", anzeigen);
thema.addEventListener("change", anzeigen);
anzeigen();
