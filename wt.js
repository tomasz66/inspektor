// Stare i nowe warunki techniczne (WT 2002 → WT 2026, Dz.U. 2026 poz. 1579) - część pożarowa.
// Treść sprawdzona 18.12.2026 w obu tekstach, zdanie po zdaniu. Wzór z § 249 odczytany z obrazu strony:
// zwykły odczyt PDF gubi kreskę ułamkową i dawał wynik dwa razy za duży.
//
//   #/wt   które przepisy stosować → co się zmieniło → co zostało → numer starego § na nowy
//
// WT_PARAGRAFY: [stary §, nowy §]; WT_STRONY: nowy § → strona w Dzienniku Ustaw

const WT_NOWE_PDF = "https://api.sejm.gov.pl/eli/acts/DU/2026/1579/text.pdf";
const WT_STARE_PLIK = "DU_2002_690";
const WT_KTORE = [
  ["Budynek stoi i nic się w nim nie zmienia", "Przepisy z czasu budowy oraz rozporządzenie z 2010 r. Nowe WT wchodzą w grę, gdy budynek uznano za zagrażający życiu ludzi."],
  ["Wniosek lub zgłoszenie sprzed 1.12.2026", "Stare WT. Inwestor może złożyć wniosek o stosowanie nowych."],
  ["Nowy projekt", "Nowe WT. Do około 20.03.2028 inwestor może jeszcze wybrać stare, jeśli złoży oświadczenie."],
  ["Rozbudowa, przebudowa, zmiana sposobu użytkowania", "Nowe WT dla zmienianej części, a czasem też dla reszty strefy pożarowej. Przy nowym projekcie działa ten sam okres przejściowy."],
];
const WT_ZMIANY = [
 [
  "Ewakuacja",
  [
   [
    "Odległość między dwoma wyjściami z pomieszczenia",
    "Co najmniej 5 m.",
    "238",
    "Co najmniej pierwiastek z (2 × powierzchnia), podzielony przez 2. Sala 50 m²: 5 m. Sala 200 m²: 10 m. Sala 450 m²: 15 m.",
    "249",
    "W nowym budynku zmierz odległość między drzwiami. Dwoje drzwi obok siebie na jednej ścianie dużej sali już nie wystarczy."
   ],
   [
    "Osoby, które nie zejdą po schodach",
    "Brak przepisu.",
    "",
    "Miejsce oczekiwania na ewakuację: na przykład pomieszczenie co najmniej 1,5 × 3 m, wydzielone, z oświetleniem awaryjnym i łącznością z ratownikami. Dojście zwykle do 20 m. Można też użyć dźwigu przystosowanego do ewakuacji.",
    "252 253 258",
    "Zapytaj, gdzie czeka osoba na wózku i kto o niej pamięta. Wpisz to do instrukcji."
   ],
   [
    "Schody z ZL w budynku średniowysokim",
    "Obudowane i oddymiane przy ZL I, II, III i V. Bloki (ZL IV) były zwolnione.",
    "245",
    "Obudowane i oddymiane przy każdej kategorii ZL, także w blokach.",
    "259",
    "Nowy blok wyższy niż 4 kondygnacje powinien mieć drzwi dymoszczelne i oddymianie klatki."
   ],
   [
    "Schody z hali lub magazynu (PM)",
    "Obudowane i oddymiane przy ponad 500 MJ/m².",
    "245",
    "Przy ponad 2000 MJ/m² w budynku niskim i ponad 1000 MJ/m² w średniowysokim.",
    "259",
    "Tu nowe przepisy są łagodniejsze."
   ],
   [
    "Przedszkole, szpital, dom opieki (ZL II) ponad 750 m²",
    "W budynku wielokondygnacyjnym zawsze możliwość przejścia do innej strefy na tym samym piętrze.",
    "227",
    "Tylko gdy na piętrze może być ponad 10 osób o ograniczonej zdolności poruszania się. Nie dotyczy parteru.",
    "239",
    "Ustal, ile takich osób naprawdę przebywa na piętrze."
   ],
   [
    "Rzędy krzeseł",
    "Zasady odstępów od ponad 200 dorosłych lub 100 dzieci.",
    "261",
    "Zasady odstępów już od ponad 50 osób. Trudno zapalne siedzenia nadal dopiero od ponad 200 osób lub 100 dzieci.",
    "273",
    "W małej sali ze stałą widownią sprawdź 45 cm między rzędami i przejścia 1,2 m."
   ],
   [
    "Drążek antypaniczny",
    "Gdy w pomieszczeniu może być ponad 300 osób.",
    "240",
    "Także na drodze ewakuacyjnej, z której korzysta ponad 300 osób.",
    "251",
    "Liczy się suma osób z kilku sal, a nie tylko jedna duża sala."
   ]
  ]
 ],
 [
  "Bloki i mieszkania",
  [
   [
    "Drzwi wejściowe do mieszkania",
    "Klasa była określona tylko dla ściany.",
    "217",
    "EI 15 w budynku niskim i średniowysokim, EI 30 w wysokim i wysokościowym.",
    "228",
    "Dotyczy nowych bloków. W starym bloku nikt nie musi z tego powodu wymieniać drzwi."
   ],
   [
    "Piwnica",
    "Wydzielenie REI 60 i drzwi EI 30, ale niskie i średniowysokie bloki były zwolnione.",
    "250",
    "Zwolnienie dla bloków zniknęło.",
    "264",
    "W nowym bloku szukaj drzwi EI 30 do piwnicy."
   ],
   [
    "Komórki lokatorskie i strych",
    "Klasa tylko dla wyjścia na strych.",
    "251",
    "Także wejście z drogi ewakuacyjnej do komórek: EI 15 w budynku niskim, EI 30 w wyższym.",
    "265",
    "Sprawdź tabliczkę na drzwiach i to, czy nie są podparte."
   ],
   [
    "Porządek na klatce schodowej",
    "Zasady były w osobnym rozporządzeniu z 1999 r.",
    "",
    "Zakaz zastawiania klatek i korytarzy oraz utrudniania dostępu do urządzeń przeciwpożarowych jest wprost w WT. Dotyczy użytkowania budynków mieszkalnych.",
    "363",
    "To przydatna podstawa przy rowerach i szafkach na klatce. Pamiętaj też o § 4 rozporządzenia z 2010 r."
   ]
  ]
 ],
 [
  "Strefy i odporność ogniowa",
  [
   [
    "Największa strefa w budynku ZL",
    "Budynek parterowy: 10 000 m², a ZL II 8000 m².",
    "227",
    "Osobna kolumna dla parterowych zniknęła. Niski budynek ma 8000 m², a ZL II 5000 m².",
    "239",
    "Nowy parterowy market lub przedszkole ma mniejszy limit niż dawniej."
   ],
   [
    "Największa strefa w hali i magazynie (PM)",
    "Budynek parterowy: od 20 000 m² przy najmniejszym obciążeniu do 2000 m² przy największym.",
    "228",
    "Od 15 000 m² do 2000 m². Przy 500-1000 MJ/m² jest 10 000 m² zamiast 15 000 m².",
    "240",
    "W analizie nowej hali nie przepisuj limitu ze starej tabeli."
   ],
   [
    "Powiększenie strefy PM",
    "Tryskacze o 100%, oddymianie o 50%.",
    "229",
    "Hala parterowa: tryskacze o 200 lub 300%, oddymianie o 100%, sygnalizacja pożarowa o 50%. Inne budynki: 100 lub 150%, 50% i 25%.",
    "241",
    "Nowość: sama sygnalizacja pożarowa też powiększa strefę."
   ],
   [
    "Hala parterowa w klasie E",
    "Bez górnej granicy obciążenia ogniowego.",
    "215",
    "Tylko do 4000 MJ/m². Jeśli na antresolach może być ponad 50 osób, klasa co najmniej D.",
    "226",
    "Przy oponach, foliach i tworzywach policz obciążenie, zanim przyjmiesz klasę E."
   ],
   [
    "Klasa E: konstrukcja nośna",
    "Bez wymagań.",
    "216",
    "R 15. Nie dotyczy budynku z tryskaczami ani strefy PM do 500 MJ/m².",
    "227",
    "Nieosłonięta stal w nowej hali wymaga potwierdzenia w projekcie."
   ],
   [
    "Kilka domów na jednej działce",
    "Dom jednorodzinny był zwolniony z klasy odporności pożarowej.",
    "213",
    "Zwolnienie działa, gdy dom jest jedyny na działce albo domy stoją w wymaganych odległościach.",
    "224",
    "Ważne przy osiedlach domków. Zmierz odległości między nimi."
   ],
   [
    "Nazwy materiałów",
    "Niepalny, niezapalny, trudno zapalny.",
    "208a",
    "Klasy reakcji na ogień, na przykład A1, A2, B albo C, z dopiskami o dymie (s) i kroplach (d).",
    "217 219",
    "W atestach szukaj symbolu klasy, a nie słowa „trudno zapalny”."
   ]
  ]
 ],
 [
  "Garaże i ogrzewanie",
  [
   [
    "Przejście z garażu do budynku",
    "Przedsionek z drzwiami EI 30.",
    "280",
    "Przedsionek z drzwiami EI 30 i samozamykaczem klasy C5. Wyjątek przy windzie zniknął.",
    "292",
    "Sprawdź, czy drzwi same się domykają. To najczęstsza usterka."
   ],
   [
    "Garaż w budynku o innym przeznaczeniu",
    "Nie było takiego zdania wprost.",
    "275",
    "Garaż jest osobną strefą pożarową. W domu jednorodzinnym wystarczy wydzielenie REI 60 i drzwi EI 30.",
    "287",
    "Obejrzyj drzwi między garażem a częścią mieszkalną."
   ],
   [
    "Podłoga przed piecem",
    "Pas niepalny szeroki na 30 cm i po 30 cm na boki.",
    "265",
    "50 cm i po 50 cm na boki.",
    "277",
    "Łatwe do sprawdzenia miarką w nowym domku z kominkiem."
   ]
  ]
 ],
 [
  "Fotowoltaika i magazyny energii",
  [
   [
    "Fotowoltaika",
    "Brak osobnego rozdziału.",
    "",
    "Wyłącznik awaryjny dla ratowników, falownik poza pomieszczeniami na pobyt ludzi, czujka dymu przy falowniku, przerwy między polami paneli, oznakowanie budynku.",
    "303 304 305 306 310",
    "Zapytaj, gdzie jest wyłącznik i czy uruchamia go także przeciwpożarowy wyłącznik prądu."
   ],
   [
    "Panele na balkonie",
    "Brak przepisu.",
    "",
    "Falowniki do 2 kW, moduły do 2,3 kW, napięcie do 60 V, do 25 m nad ziemią.",
    "309",
    "Zobacz, czy panele są pewnie zamocowane."
   ],
   [
    "Magazyn energii ponad 2 kWh w budynku",
    "Brak przepisu.",
    "",
    "Nie na strychu i poddaszu nieużytkowym. Wydzielenie i czujki zależą od pojemności. Potrzebny wyłącznik awaryjny.",
    "311 312 313 317",
    "Zapisz pojemność z tabliczki. Od niej zależy reszta wymagań."
   ],
   [
    "Magazyn energii w mieszkaniu w bloku",
    "Brak przepisu.",
    "",
    "Do 11 kWh i 3,7 kW. W wydzielonym pomieszczeniu, w ognioodpornej szafie albo na balkonie. Nie w sypialni i nie na drodze ewakuacyjnej.",
    "318",
    "Zapytaj zarządcę, czy wie, w których mieszkaniach stoją magazyny. Wejście powinno być oznakowane."
   ]
  ]
 ]
];
const WT_BEZ_ZMIAN = [
 "Drzwi ewakuacyjne: co najmniej 90 cm, a dla 3 osób 80 cm (§ 250)",
 "Korytarz: 1,4 m, a dla najwyżej 20 osób 1,2 m (§ 255)",
 "Przejście w pomieszczeniu w strefie ZL: do 40 m (§ 248)",
 "Dojście w ZL I, II i V: 10 m przy jednej drodze, 40 m przy dwóch. W ZL III 30 i 60 m, w ZL IV 60 i 100 m (§ 268)",
 "Dwa wyjścia: od ponad 50 osób, w ZL II od ponad 30, albo od ponad 300 m² w ZL (§ 249)",
 "Liczba osób z powierzchni: handel 4 m², biuro 5 m², sala 1 m² na osobę (§ 247)",
 "Podstawowe odległości między budynkami: 8, 15 i 20 m (§ 283)",
 "Grupy wysokości N, SW, W i WW (§ 8)"
];
const WT_PARAGRAFY = [[8, 8], [62, 58], [68, 63], [69, 64], [181, 185], [183, 187], [187, 191], [207, 218], [208, 217], [209, 220], [210, 221], [211, 222], [212, 223], [213, 224], [214, 225], [215, 226], [216, 227], [217, 228], [218, 229], [219, 230], [220, 231], [221, 232], [222, 233], [223, 234], [224, 235], [225, 237], [226, 238], [227, 239], [228, 240], [229, 241], [230, 241], [231, 242], [232, 243], [233, 244], [234, 245], [235, 246], [236, 247], [237, 248], [238, 249], [239, 250], [240, 251], [241, 254], [242, 255], [243, 256], [244, 257], [245, 259], [246, 260], [247, 261], [248, 262], [249, 263], [250, 264], [251, 265], [252, 266], [253, 267], [256, 268], [257, 269], [258, 270], [259, 271], [260, 272], [261, 273], [262, 274], [263, 275], [264, 276], [265, 277], [266, 278], [267, 279], [268, 280], [269, 281], [270, 282], [271, 283], [272, 284], [273, 285], [274, 286], [275, 287], [276, 288], [277, 289], [278, 290], [279, 291], [280, 292], [281, 294], [282, 224], [283, 295], [284, 296], [285, 297], [286, 298], [287, 299], [288, 300], [289, 301], [290, 302]];
const WT_STRONY = {"8": 4, "58": 19, "63": 20, "64": 21, "185": 60, "187": 61, "191": 63, "217": 69, "218": 70, "219": 71, "220": 71, "221": 71, "222": 72, "223": 72, "224": 73, "225": 73, "226": 74, "227": 74, "228": 76, "229": 77, "230": 77, "231": 77, "232": 78, "233": 78, "234": 78, "235": 79, "237": 79, "238": 79, "239": 79, "240": 80, "241": 81, "242": 82, "243": 82, "244": 84, "245": 85, "246": 85, "247": 85, "248": 86, "249": 87, "250": 88, "251": 88, "252": 89, "253": 90, "254": 90, "255": 91, "256": 91, "257": 91, "258": 91, "259": 92, "260": 92, "261": 93, "262": 93, "263": 93, "264": 94, "265": 94, "266": 94, "267": 94, "268": 95, "269": 96, "270": 96, "271": 97, "272": 97, "273": 98, "274": 98, "275": 98, "276": 98, "277": 98, "278": 99, "279": 99, "280": 100, "281": 100, "282": 101, "283": 102, "284": 104, "285": 104, "286": 105, "287": 105, "288": 105, "289": 105, "290": 106, "291": 107, "292": 107, "294": 107, "295": 107, "296": 107, "297": 107, "298": 108, "299": 108, "300": 108, "301": 109, "302": 109, "303": 109, "304": 109, "305": 110, "306": 110, "309": 111, "310": 112, "311": 112, "312": 112, "313": 112, "317": 114, "318": 116, "363": 131};

TRASY.unshift([/^#\/wt$/, () => widokWt()]);

function nowyParagraf(nr) {
  return `<a class="wd-link" href="${WT_NOWE_PDF}#page=${WT_STRONY[nr]}" target="_blank" rel="noopener">§&nbsp;${nr}&nbsp;↗</a>`;
}

function staryParagraf(nr) {
  return `<a class="wd-link" href="${adresUrzedowy(WT_STARE_PLIK, `§ ${nr}`)}" target="_blank" rel="noopener">§&nbsp;${nr}&nbsp;↗</a>`;
}

function elementWt([temat, bylo, stary, jest, nowe, obchod]) {
  return `<details class="wt-el"><summary>${tekst(temat)}</summary>
    <p><b>Było:</b> ${tekstZmiany(bylo)} ${stary ? staryParagraf(stary) : ""}</p>
    <p><b>Jest:</b> ${tekstZmiany(jest)} ${nowe.split(" ").map(nowyParagraf).join(" ")}</p>
    <p class="wt-obchod"><b>W terenie:</b> ${tekstZmiany(obchod)}</p></details>`;
}

function widokWt() {
  ustawNaglowek("Stare i nowe WT", "back");
  ustawZakladke("przepisy");
  widok.innerHTML = `<div class="zm-tekst">
    <div class="section-header"><div class="section-sub">${tekstZmiany("Warunki techniczne budynków z 2002 r. i z 2026 r., część pożarowa. Nowe obowiązują od 1.12.2026.")}</div></div>
    <div class="section-label">Które przepisy stosować</div>
    <div class="nz-blok">${WT_KTORE.map(([kiedy, co]) => `<div class="por-w"><p class="nz-co"><b>${tekst(kiedy)}</b></p><p class="por-opis">${tekstZmiany(co)}</p></div>`).join("")}</div>
    <div class="section-label">Znajdź nowy numer paragrafu</div>
    <div class="nz-formularz"><label class="nz-pole"><span>Numer z WT 2002, np. 238</span><input id="wt-nr" type="text" inputmode="numeric" autocomplete="off"></label>
    <p id="wt-wynik" aria-live="polite"></p></div>
    ${WT_ZMIANY.map(([grupa, lista]) => `<div class="section-label">${tekst(grupa)}</div><div class="wt-lista">${lista.map(elementWt).join("")}</div>`).join("")}
    <div class="section-label">Te liczby zostały takie same</div>
    <div class="nz-blok"><ul class="zm-punkty wt-bez">${WT_BEZ_ZMIAN.map((x) => `<li>${tekstZmiany(x)}</li>`).join("")}</ul></div>
    <div class="foot">${tekst("Numery w nawiasach dotyczą nowych WT. To skrót najważniejszych różnic, a nie pełna lista. Przed wpisaniem do protokołu otwórz paragraf.")}</div></div>`;
  const pole = document.getElementById("wt-nr");
  pole.addEventListener("input", () => {
    document.getElementById("wt-wynik").innerHTML = wynikParagrafu(pole.value);
  });
}

function wynikParagrafu(wpis) {
  const nr = Number((wpis.match(/\d+/) || [])[0]);
  if (!nr) {
    return "";
  }
  const para = WT_PARAGRAFY.find(([stary]) => stary === nr);
  return para ? `Stary § ${nr} to teraz ${nowyParagraf(para[1])}` : `Tego numeru nie mam w tabeli. Są w niej § 207-290 i kilka najczęściej używanych.`;
}

// Przy paragrafie starych WT w zakładce Przepisy: gdzie szukać go w nowych.
function pasekNowychWt(plik, etykieta) {
  const nr = Number((etykieta.match(/^§\s*(\d+)$/) || [])[1]);
  const para = plik === WT_STARE_PLIK && WT_PARAGRAFY.find(([stary]) => stary === nr);
  return para ? `<div class="card amber zm-tekst"><p>To tekst WT z 2002 r. W nowych WT tej sprawy dotyczy ${nowyParagraf(para[1])}. <a class="wd-link" href="#/wt">Co się zmieniło ›</a></p></div>` : "";
}

// Dopisek w kalkulatorach: liczą według starych WT.
function dopisekWt(roznica) {
  return `<p class="foot zm-tekst">${tekstZmiany(`Liczone według WT z 2002 r. ${roznica}`)} <a class="wd-link" href="#/wt">Stare i nowe WT ›</a></p>`;
}
