// „Zmiany w przepisach” - co się zmieniło w aktach, z których korzysta aplikacja (API Sejmu, sprawdzane codziennie).
//
//   skrypty/sprawdz_przepisy.py (repo ppoz-wiadomosci) ─► przepisy-zmiany.json ─► ten ekran
//   #/przepisy/zmiany      lista: najważniejsze, w drodze, pozostałe
//   #/przepisy/zmiany/ID   pełne omówienie: co się zmienia, punkty, przykład, dla Ciebie, podsumowanie
//   strona główna       wiersz z liczbą nowych zmian
//   strona aktu         ostatnie zmiany tego jednego aktu

const ADRES_ZMIAN = "https://raw.githubusercontent.com/tomasz66/ppoz-wiadomosci/main/przepisy-zmiany.json";
const PLIK_ZMIAN = "data/przepisy-zmiany.json";
const KLUCZ_ZMIAN_WIDZIANE = "insp-zmiany-widziane";
const DNI_DO_OSTRZEZENIA = 3;
const JEDNOLITY = "TEKST JEDNOLITY";
const UCHYLONY = "UCHYLONY";
let ZMIANY = null;

TRASY.unshift(
  [/^#\/przepisy\/zmiany$/, () => widokZmian()],
  [/^#\/przepisy\/zmiany\/([\w-]+)$/, (m) => widokZmiany(m[1])],
);

async function wczytajZmiany() {
  if (ZMIANY) {
    return ZMIANY;
  }
  for (const adres of [ADRES_ZMIAN, PLIK_ZMIAN]) {
    try {
      const odp = await fetch(adres, { cache: "no-cache" });
      if (odp.ok) {
        ZMIANY = await odp.json();
        return ZMIANY;
      }
    } catch (e) {
      // brak internetu albo błąd - próbuj następnego źródła
    }
  }
  return { sprawdzono: "", zmiany: [], projekty: [] };
}

// Liczba zostaje w jednym wierszu z jednostką, a „art.” i „§” z numerem
function tekstZmiany(s) {
  return tekst(s)
    .replace(/(\d) (?=(?:\d{3}|zł|r\.|m²|m|mm|kW|kWh|MPa|lat|V)(?![\p{L}\d]))/gu, "$1\u00a0")
    .replace(/(art\.|ust\.|pkt|poz\.|§) (?=\d)/g, "$1\u00a0");
}

function najwazniejszeZmiany(d) {
  return d.zmiany.filter((z) => z.glowny || z.wazne);
}

function noweZmiany(d) {
  const widziane = new Set(czytaj(KLUCZ_ZMIAN_WIDZIANE, []));
  return [...najwazniejszeZmiany(d), ...d.projekty].filter((z) => !widziane.has(z.id));
}

// „DU/2026/1579” → „Dz.U. 2026 poz. 1579”
function nazwaEli(id) {
  return id.replace("DU/", "Dz.U. ").replace(/\/(\d+).*$/, " poz. $1");
}

function kiedyObowiazuje(z, od) {
  if (z.rodzaj === JEDNOLITY) {
    return `ogłoszony ${dataPL(z.data)}`;
  }
  if (z.rodzaj === UCHYLONY) {
    return `nie obowiązuje od ${dataPL(z.od)}`;
  }
  if (!od) {
    return `ogłoszono ${dataPL(z.data)}`;
  }
  return od > dzisIso() ? `wejdzie w życie ${dataPL(od)}` : `obowiązuje od ${dataPL(od)}`;
}

// „DU/2002/690#uchylony” → „DU_2002_690-uchylony” (do adresu ekranu)
function adresZmiany(id) {
  return `#/przepisy/zmiany/${id.replaceAll("/", "_").replace("#", "-")}`;
}

function tytulZmiany(z) {
  return z.krotko || (z.dotyczy || []).map((a) => a.nazwa).join(", ") || z.tytul;
}

function czyProjekt(z) {
  return z.id.startsWith("druk-");
}

function metkaZmiany(z) {
  return czyProjekt(z)
    ? `<span class="wd-status">JESZCZE NIE OBOWIĄZUJE</span> ${tekstZmiany(z.etap)}, ${dataPL(z.data)}`
    : `<span class="wd-status">${esc(z.rodzaj)}</span> ${tekstZmiany(kiedyObowiazuje(z, z.od))}`;
}

// Na liście: tytuł i wstęp. Punkty i przykład są po stuknięciu, żeby dało się szybko przejrzeć całość.
function elementZmiany(z, nowe) {
  return `<a class="wd-el zm-el zm-tekst" href="${adresZmiany(z.id)}">
    <p class="wd-meta">${nowe.has(z.id) ? '<span class="wd-nowe">NOWE</span> ' : ""}${metkaZmiany(z)}</p>
    <p class="wd-tyt">${tekstZmiany(tytulZmiany(z))}</p>
    <p>${tekstZmiany(z.co || z.tytul)}</p>
    <span class="wd-link">${z.punkty ? "Czytaj omówienie" : "Szczegóły"} ›</span></a>`;
}

async function widokZmiany(adres) {
  ustawNaglowek("Zmiana w przepisach", "#/przepisy/zmiany");
  ustawZakladke("przepisy");
  widok.innerHTML = `<div class="spinner">Wczytuję omówienie…</div>`;
  const d = await wczytajZmiany();
  const hash = `#/przepisy/zmiany/${adres}`;
  if (location.hash !== hash) {
    return;
  }
  const z = [...d.zmiany, ...d.projekty].find((x) => adresZmiany(x.id) === hash);
  if (!z) {
    location.replace("#/przepisy/zmiany");
    return;
  }
  const blok = (tytul, tresc) => (tresc ? `<h2 class="zm-h">${tytul}</h2><p>${tekstZmiany(tresc)}</p>` : "");
  const akty = (z.dotyczy || []).map((a) => `${a.nazwa}${a.od ? ` (${a.od > dzisIso() ? "od" : "obowiązuje od"} ${dataPL(a.od)})` : ""}`);
  const urzedowo = [z.tytul, akty.length ? `Dotyczy: ${akty.join(", ")}.` : ""].filter(Boolean);

  widok.innerHTML = `<article class="wd-art zm-tekst">
    <p class="wd-meta">${metkaZmiany(z)}</p>
    <h1 class="wd-art-tyt">${tekstZmiany(tytulZmiany(z))}</h1>
    <p class="wd-art-lead">${tekstZmiany(z.co || "Tej zmiany nikt jeszcze nie opisał. Otwórz oficjalny tekst.")}</p>
    ${z.opowiedz ? `<div class="zm-sedno"><b>Jak to opowiedzieć</b><p>${tekstZmiany(z.opowiedz)}</p></div>` : ""}
    ${z.punkty ? `<h2 class="zm-h">Najważniejsze punkty</h2><ul class="zm-punkty">${z.punkty.map((p) => `<li>${tekstZmiany(p)}</li>`).join("")}</ul>` : ""}
    ${blok("Przykład", z.przyklad)}
    ${blok("Co to znaczy dla Ciebie", z.dla)}
    ${z.podsumowanie ? `<div class="zm-sedno"><b>W jednym zdaniu</b><p>${tekstZmiany(z.podsumowanie)}</p></div>` : ""}
    <h2 class="zm-h">Akt urzędowy</h2>
    ${urzedowo.map((u) => `<p class="zm-urzad">${tekstZmiany(u)}</p>`).join("")}
    <p><a class="wd-link" href="${z.link}" target="_blank" rel="noopener">${czyProjekt(z) ? "Przebieg prac w Sejmie" : esc(nazwaEli(z.id))} ↗</a></p></article>`;
}

// Gdy automat stoi od kilku dni, trzeba to powiedzieć wprost - cisza nie może udawać braku zmian
function stanSprawdzania(d) {
  if (!d.sprawdzono) {
    return "Nie udało się pobrać listy zmian. Spróbuj ponownie z internetem.";
  }
  const dni = Math.round((new Date(dzisIso()) - new Date(d.sprawdzono)) / 86400000);
  const opis = `Sprawdzono ${dataPL(d.sprawdzono)} w bazie Sejmu: ${ile(d.ile_aktow, "akt", "akty", "aktów")}.`;
  return dni > DNI_DO_OSTRZEZENIA ? `${opis} Uwaga: to dane sprzed ${dni} dni, nowszych zmian może tu brakować.` : opis;
}

async function widokZmian() {
  ustawNaglowek("Zmiany w przepisach", "#/przepisy");
  ustawZakladke("przepisy");
  widok.innerHTML = `<div class="spinner">Sprawdzam zmiany…</div>`;
  const d = await wczytajZmiany();
  if (location.hash !== "#/przepisy/zmiany") {
    return;
  }
  const nowe = new Set(noweZmiany(d).map((z) => z.id));
  const glowne = najwazniejszeZmiany(d);
  const boczne = d.zmiany.filter((z) => !glowne.includes(z));
  const lista = (tytul, elementy) => (elementy.length ? `<div class="section-label">${tytul}</div><div class="zm-lista">${elementy.join("")}</div>` : "");

  widok.innerHTML = `
    <div class="section-header"><div class="section-sub">${tekstZmiany(stanSprawdzania(d))}</div></div>
    ${lista("W drodze", d.projekty.map((p) => elementZmiany(p, nowe)))}
    ${lista("Najważniejsze z ostatniego roku", glowne.map((z) => elementZmiany(z, nowe)))}
    ${boczne.length ? `<details class="zm-lista"><summary class="zm-wiecej">${tekstZmiany(`Pozostałe: kodeksy, ochrona środowiska, teksty jednolite (${boczne.length})`)}</summary>
      ${boczne.map((z) => elementZmiany(z, nowe)).join("")}</details>` : ""}
    <div class="foot">${tekstZmiany("Źródło: oficjalna baza aktów prawnych Sejmu. Opisy to skrót, decyduje tekst aktu. Lista nie obejmuje projektów rozporządzeń ministrów ani zmian w Polskich Normach.")}</div>`;

  const widziane = new Set([...czytaj(KLUCZ_ZMIAN_WIDZIANE, []), ...nowe]);
  zapisz(KLUCZ_ZMIAN_WIDZIANE, [...widziane]);
}

// Wiersz na stronie głównej i na górze zakładki Przepisy
async function pokazWierszZmian() {
  const miejsce = document.getElementById("wiersz-zmian");
  if (!miejsce) {
    return;
  }
  const d = await wczytajZmiany();
  const nowe = noweZmiany(d);
  const ostatnia = nowe[0] || najwazniejszeZmiany(d)[0];
  if (!ostatnia) {
    return;
  }
  const temat = tytulZmiany(ostatnia);
  const opis = nowe.length ? `${ile(nowe.length, "nowa", "nowe", "nowych")} do przeczytania` : `Nic nowego. Ostatnio: ${temat.slice(0, 90)}`;
  miejsce.innerHTML = `<div class="list-group">${wiersz("#/przepisy/zmiany", "§!", nowe.length ? "#c0392b" : "#3a3a3c", "Zmiany w przepisach", opis)}</div>`;
}

// Na stronie aktu: ostrzeżenie, gdy akt stracił moc albo tekst w aplikacji nie ma najnowszej zmiany.
// Zmiany naniesione w tekście i te wypisane już w „zmiany_po” pomijamy.
async function pokazZmianyAktu(plik, akt) {
  const d = await wczytajZmiany();
  const miejsce = document.getElementById("zmiany-aktu");
  if (!miejsce || miejsce.dataset.plik !== plik) {
    return;
  }
  const eli = plik.replace(/_/g, "/");
  const numer = (id) => id.split("/").slice(1).map((x) => parseInt(x, 10));
  const [rokTekstu, pozTekstu] = numer(akt.tekst.eli || (akt.tekst.pdf.match(/DU\/\d+\/\d+/) || [eli])[0]);
  const calosc = JSON.stringify(akt);
  const brakuje = (z) => {
    const [rok, poz] = numer(z.id);
    const nowsza = rok > rokTekstu || (rok === rokTekstu && poz > pozTekstu);
    return nowsza && !calosc.includes(`${rok} poz. ${poz}`) && !calosc.includes(`"${z.id}"`);
  };
  const swoje = d.zmiany.filter((z) => (z.dotyczy || []).some((a) => a.eli === eli) && (z.rodzaj === UCHYLONY || brakuje(z)));
  if (!swoje.length) {
    return;
  }
  const opis = (z) => (z.rodzaj === UCHYLONY ? `<p><b>Ten akt już nie obowiązuje.</b> ${tekstZmiany(z.co || "")}</p>`
    : `<p><a href="${z.link}" target="_blank" rel="noopener">${esc(nazwaEli(z.id))} ↗</a> ${z.rodzaj === JEDNOLITY ? "nowy tekst jednolity, " : ""}${tekstZmiany(kiedyObowiazuje(z, z.dotyczy.find((a) => a.eli === eli).od || z.od))}</p>`);
  const uchylony = swoje.some((z) => z.rodzaj === UCHYLONY);
  miejsce.innerHTML = `<div class="card amber">${uchylony ? "" : `<p><b>${tekstZmiany("Tych zmian nie ma jeszcze w tekście w aplikacji:")}</b></p>`}
    ${swoje.map(opis).join("")}
    <p><a href="#/przepisy/zmiany">Wszystkie zmiany ›</a></p></div>`;
}
