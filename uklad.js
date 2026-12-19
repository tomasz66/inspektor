// Układ aplikacji (8.11.2026): cztery zakładki - Praca, Wiedza, Szukaj, Przepisy. Każda rzecz ma jedno miejsce.
// Egzamin próbny, „O kursie” i ściąga A4 są schowane (dane zostają w bazie i w wyszukiwarce).
//
//   #/praca          obchód, analiza budynku, zasady, szybkie obliczenia
//   #/wiedza         5 działów + pytania z wyjaśnieniami + fiszki
//   #/wiedza/DZIAL   w jednym miejscu: lekcje, wyjaśnienia („Poszerz wiedzę”) i materiały z kursu
//   stare adresy (#/start, #/nauka, #/materialy, #/narzedzia, #/poszerz, #/kurs) przekierowują tutaj

// Wcześniej niż trasy z innych plików - te same adresy dostają nowy układ
TRASY.unshift(
  [/^#\/praca$/, () => widokPracy()],
  [/^#\/wiedza$/, () => widokWiedzy()],
  [/^#\/wiedza\/([\w-]+)$/, (m) => widokDzialuWiedzy(m[1])],
  [/^#\/(start|narzedzia)$/, () => location.replace("#/praca")],
  [/^#\/(nauka|materialy|poszerz|kurs|nauka\/sciaga|nauka\/egzamin)$/, () => location.replace("#/wiedza")],
  [/^#\/materialy\/dz-([\w-]+)$/, (m) => location.replace(`#/wiedza/${m[1]}`)],
);

// Tematy „Poszerz wiedzę” w działach wiedzy
const POSZERZ_W_DZIALACH = {
  inspektor: ["obowiazki-wlasciciela", "organizacja-ochrony", "ibp", "szkolenia", "normy", "zamienne", "mandaty", "kontrola-psp"],
  budynek: ["wysokosci", "zl", "klasy-strefy", "obciazenie", "materialy", "przejscia", "budynek-zagrazajacy", "oddymianie-drzwi", "hydranty", "drogi-pozarowe", "odleglosci", "znaki-oswietlenie", "garaze", "obchod"],
  instalacje: ["skroty-hydranty", "czujki-gdzie", "czujki-wyglad", "gasnice", "srodki-gasnicze", "sug", "elektryka-pwp", "fotowoltaika", "kominy", "kotlownie-gaz"],
  zagrozenia: ["fazy", "zjawiska", "strefy-ex", "dgw", "ladowanie", "prace-niebezpieczne", "butle-lpg", "stacje-paliw", "lasy-zniwa", "awarie-przemyslowe"],
  pozar: ["ewakuacja", "akcja-ratownicza", "przyczyny-pozarow"],
};

function dzialTematuPoszerz(id) {
  return Object.keys(POSZERZ_W_DZIALACH).find((d) => POSZERZ_W_DZIALACH[d].includes(id)) || "";
}

function dzialLekcji(id) {
  const d = DZIALY.find((x) => x.lekcje.includes(id));
  return d ? d.id : "";
}

// Mój start (7.12.2026) - plan startu działalności, post tygodnia i zlecenia na samej górze strony głównej,
// żeby Tomek nie musiał ich szukać w Wiadomościach. Odhaczenia kroków zapisują się w telefonie.
const KLUCZ_PLANU_STARTU = "insp-plan-startu";
const PLAN_STARTU = [
  "Wklej post tygodnia do jednej lokalnej grupy na Facebooku",
  "Zrób wzór instrukcji (IBP) z pracy zaliczeniowej",
  "Strona z 3 podstronami (Zawiercie, Myszków, pensjonaty) i wizytówka Google",
  "Darmowy test „Czy pensjonat przejdzie kontrolę?” na stronie",
  "Obchód w serwisie rowerowym (baterie) - pierwsza opinia i zdjęcia",
  "Kartka „Czy Twoja firma potrzebuje IBP?” dla biura rachunkowego i kominiarza",
  "Zgoda przełożonego PSP i działalność (ryczałt) - przed płatnymi usługami",
];

function przelaczKrokStartu(i) {
  const zrobione = czytaj(KLUCZ_PLANU_STARTU, {});
  zrobione[i] = !zrobione[i];
  zapisz(KLUCZ_PLANU_STARTU, zrobione);
  pokazMojStart();
}

async function pokazMojStart() {
  const miejsce = document.getElementById("moj-start");
  if (!miejsce) {
    return;
  }
  const d = await wczytajWiadomosci();
  const post = (d.post_tygodnia || [])[0];
  const zlecenia = d.zlecenia || [];
  const zrobione = czytaj(KLUCZ_PLANU_STARTU, {});
  const ileZrobionych = PLAN_STARTU.filter((_, i) => zrobione[i]).length;
  const krok = (t, i) => `<label class="row" style="cursor:pointer"><input type="checkbox" ${zrobione[i] ? "checked" : ""}
    onchange="przelaczKrokStartu(${i})" style="width:20px;height:20px;margin-right:12px;flex:none">
    <span class="row-main"><span class="row-title small"${zrobione[i] ? ' style="text-decoration:line-through;opacity:.55"' : ""}>${tekst(t)}</span></span></label>`;
  const opisZlecen = zlecenia.length
    ? `${ile(zlecenia.length, "otwarte zapytanie", "otwarte zapytania", "otwartych zapytań")} · najbliższy termin ${dataPL(zlecenia.map((z) => z.termin).sort()[0])}`
    : "Dziś brak otwartych zapytań. Automat sprawdza codziennie rano.";
  miejsce.innerHTML = `
    <div class="section-label">Na ten tydzień</div>
    <div class="list-group">
      ${post ? `<div class="row" style="display:block">
        <a href="#/wiadomosci/s/post_tygodnia" class="row-title" style="display:block;color:inherit;text-decoration:none">Post tygodnia: ${tekst(post.tytul)} ›</a>
        <span class="row-sub">${dataPL(post.data)} · gotowy do wklejenia w grupie na Facebooku</span>
        <div style="margin-top:8px"><button class="wd-link" onclick="kopiujPost(0, 'tresc', this)">Kopiuj post</button>
        ${post.krotki ? `<button class="wd-link" onclick="kopiujPost(0, 'krotki', this)" style="margin-left:14px">Kopiuj wersję na Instagram</button>` : ""}</div></div>` : ""}
      ${wiersz("#/wiadomosci", "ZLEC", "#0e6655", "Zlecenia do wzięcia", opisZlecen)}
      ${wiersz("#/fiszki", "15'", KOLORY.fiszki, "Codziennie 15 minut", "Wiadomości 5 minut + fiszki lub pytania 10 minut")}
    </div>
    <div class="section-label">Mój start · ${ileZrobionych}/${PLAN_STARTU.length}</div>
    <div class="list-group">${PLAN_STARTU.map(krok).join("")}</div>`;
}

// Strona główna - wariant A wybrany przez Tomka 17.11.2026: szukaj → hashtagi → w terenie → nauka.
// Wszystkie dawne odnośniki zostają (obchód, analiza, poradnik, 4 kalkulatory jako małe przyciski).
async function widokPracy() {
  await wczytajPytania();
  ustawNaglowek("Inspektor PPOŻ");
  ustawZakladke("praca");
  const k = (h, s, kolor, t, o) => wiersz(h, s, kolor, t, o);
  const kalk = [["#/narzedzia/osoby", "Ile osób i jakie drzwi"], ["#/narzedzia/obciazenie", "Ile palnych rzeczy"],
    ["#/narzedzia/odleglosci", "Odległość od sąsiada"], ["#/narzedzia/terminy", "Terminy przeglądów"]];
  widok.innerHTML = `
    <div id="wiersz-zmian"></div>
    <div id="moj-start"></div>
    ${poleSzukania("")}
    <div class="section-label">Najczęstsze tematy</div>${chmuraTagow()}${spisHasel()}
    <div class="section-label">W terenie</div>
    <div class="list-group">
      ${k("#/narzedzia/obchod", "OBCH", "#0e6655", "Obchód obiektu", "Lista kontrolna: co sprawdzić, jaka wartość, jaki przepis")}
      ${k("#/analiza", "LICZ", "#c0392b", "Analiza budynku", "Wymagania, ocena i gotowy tekst do tabeli analizy")}
      ${k("#/wt", "WT", "#2f5d8a", "Stare i nowe WT", "Które przepisy stosować i co się zmieniło")}
      ${k("#/narzedzia/fotowoltaika", "PV", "#b7791f", "Fotowoltaika - ocena ryzyka", "Lista kontrolna wg poradnika CNBOP i wynik ryzyka")}
      ${k("#/poradnik", "JAK", "#2f5d8a", "Jak zrobić analizę", "Zasady do każdego budynku: jak liczyć i jakie przepisy")}
    </div>
    <div class="section-label">Szybkie obliczenia</div>
    <div class="tagi">${kalk.map(([h, t]) => `<a class="tag" href="${h}">${esc(t)}</a>`).join("")}</div>
    <div class="section-label">Nauka</div>
    <div class="list-group">
      ${k("#/pytania", "PYT", KOLORY.test, "Pytania egzaminacyjne", "648 pytań z wyjaśnieniami")}
      ${k("#/wiedza", "LEK", KOLORY.dzial, "Lekcje i wykłady", `17 lekcji · ${POSZERZ.length} tematów z przykładami`)}
      ${k("#/fiszki", "FISZ", KOLORY.fiszki, "Fiszki", "Pojęcia i skróty")}
      ${k("#/porownania", "≈", "#6b4fa0", "Liczby po ludzku", "Ciśnienie, wydajność, nacisk - przełożone na obrazy z życia")}
    </div>
    <div class="foot">${tekst("Przepisy z oficjalnej bazy Sejmu (ISAP). Aplikacja nie zastępuje oryginału - w razie wątpliwości otwórz link do ISAP.")}</div>`;
  podepnijSzukanie();  pokazMojStart();  pokazWierszZmian();
}

function widokWiedzy() {
  ustawNaglowek("Wiedza", "");
  ustawZakladke("wiedza");
  const pyt = wynikiPytan();
  const umiane = Object.values(pyt).filter((w) => w[2]).length;
  widok.innerHTML = `
    <div class="section-header"><div class="section-sub">${tekst("Baza wiedzy inspektora w pięciu działach. W każdym dziale: lekcje, wyjaśnienia z przykładami i materiały z kursu.")}</div></div>
    <div class="section-label">Działy</div>
    <div class="list-group">${DZIALY.map((d, i) => {
      const ileTem = d.lekcje.length + (POSZERZ_W_DZIALACH[d.id] || []).length + d.materialy.length;
      return wiersz(`#/wiedza/${d.id}`, `D${i + 1}`, KOLORY.dzial, d.nazwa, `${d.opis} · ${ile(ileTem, "temat", "tematy", "tematów")}`);
    }).join("")}</div>
    <div class="section-label">Utrwalanie</div>
    <div class="list-group">
      ${wiersz("#/pytania", "PYT", KOLORY.test, "Pytania z wyjaśnieniami", `648 pytań tematami, z wyjaśnieniem każdej odpowiedzi · umiesz ${umiane}`)}
      ${wiersz("#/pytania/t/t2026", "60", KOLORY.test, "Pytania inspektor ppoż. 2026", "Test z kursu, Częstochowa 2026 r.")}
      ${wiersz("#/fiszki", "FISZ", KOLORY.fiszki, "Fiszki", `Pojęcia i skróty jak słówka · opanowane ${opanowaneFiszki()}`)}
    </div>`;
}

function widokDzialuWiedzy(id) {
  const i = DZIALY.findIndex((d) => d.id === id);
  if (i < 0) {
    location.replace("#/wiedza");
    return;
  }
  const d = DZIALY[i];
  ustawNaglowek(d.nazwa, "#/wiedza");
  ustawZakladke("wiedza");
  const p = postepNauki();
  const lekcje = d.lekcje.map((x) => stan.kurs.bloki.find((b) => b.id === x)).filter(Boolean);
  const poszerz = (POSZERZ_W_DZIALACH[d.id] || []).map((x) => POSZERZ.find((t) => t.id === x)).filter(Boolean);
  const materialy = d.materialy.map((x) => stan.materialy.tematy.find((t) => t.id === x)).filter(Boolean);
  widok.innerHTML = `
    <div class="section-header"><div class="section-sub">${tekst(d.opis)}</div></div>
    <div class="section-label">Lekcje</div>
    <div class="dzial">${lekcje.map((b) => wierszLekcji(b, p)).join("")}</div>
    ${poszerz.length ? `<div class="section-label">Wyjaśnienia z przykładami</div>
    <div class="list-group">${poszerz.map((t) => wiersz(`#/poszerz/${t.id}`, t.skrot, "#2f5d8a", t.tytul, "")).join("")}</div>` : ""}
    <div class="section-label">Materiały z kursu</div>
    <div class="list-group">${materialy.map((t) => `<a class="row" href="#/m/${t.id}"><span class="row-main"><span class="row-title small">${tekst(t.tytul.replace(/^\d+\.\s*/, ""))}</span></span><span class="row-chev">›</span></a>`).join("")}</div>`;
}
