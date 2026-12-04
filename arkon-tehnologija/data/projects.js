// ARKON TEHNOLOGIJA — Katalog od 20 projekata
// Za izmenu ili dodavanje projekta dovoljno je urediti stavke ispod
// i ubaciti slike u folder assets/images/

window.ARKON_PROJECTS = [
  {
    id: 1,
    code: "01",
    title: "Vila Horizont",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2025",
    location: "Banja Luka",
    area: "340 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-villa.jpg",
    gallery: [
      "assets/images/proj-villa.jpg",
      "assets/images/proj-interior.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Porodična rezidencija na kosom terenu sa konzolnim betonskim volumenom i otvorenim vizurama prema dolini.",
    details: "Projekat je koncipiran kao dva jasno odvojena funkcionalna trakta — dnevna zona u prizemlju povezana sa terenom i mirna spavaća zona na spratu. Upotreba natur betona, tamnog aluminijuma i prirodnog hrasta naglašava čistu geometriju objekta."
  },
  {
    id: 2,
    code: "02",
    title: "Poslovni centar Kvadrat",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2025",
    location: "Sarajevo",
    area: "2.450 m²",
    status: "U izgradnji",
    cover: "assets/images/proj-commercial.jpg",
    gallery: [
      "assets/images/proj-commercial.jpg",
      "assets/images/proj-blueprint.svg",
      "assets/images/proj-interior.jpg"
    ],
    summary: "Savremeni poslovno-administrativni objekat sa modularnom stakleno-čeličnom fasadom i fleksibilnim kancelarijskim etažama.",
    details: "Konstruktivni raster od 7,2 m omogućava potpunu slobodu organizacije radnog prostora bez unutrašnjih stubova. Fasada je rešena sa integrisanim brisolejima radi kontrole insolacije i energetske efikasnosti."
  },
  {
    id: 3,
    code: "03",
    title: "Enterijer rezidencije M",
    category: "dizajn",
    categoryLabel: "Dizajn",
    year: "2024",
    location: "Beograd",
    area: "165 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-interior.jpg",
    gallery: [
      "assets/images/proj-interior.jpg",
      "assets/images/proj-villa.jpg"
    ],
    summary: "Minimalističko uređenje stana sa naglaskom na taktilnost sirovog betona, masivnog drveta i prirodnog osvetljenja.",
    details: "Kompletan ugradni nameštaj projektovan je po meri kako bi se eliminisala vizuelna buka. Kroz čitav prostor provlači se mirna paleta antracita, toplog hrasta i brušenog čelika."
  },
  {
    id: 4,
    code: "04",
    title: "Planinska kuća Jahorina",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2024",
    location: "Jahorina",
    area: "210 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-mountain.jpg",
    gallery: [
      "assets/images/proj-mountain.jpg",
      "assets/images/proj-interior.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Savremena reinterpretacija planinske kolibe u kombinaciji tamnog falcovanog lima, ariša i velikih staklenih portala.",
    details: "Objekat je pozicioniran tako da minimalno narušava šumski ambijent. Duboke strehe štite fasadu od snega, dok centralni kamin organizuje čitav dnevni boravak."
  },
  {
    id: 5,
    code: "05",
    title: "Proizvodna hala Tehno-Park",
    category: "inzinjering",
    categoryLabel: "Inžinjering",
    year: "2024",
    location: "Laktaši",
    area: "4.800 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-engineering.jpg",
    gallery: [
      "assets/images/proj-engineering.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Glavni konstruktivni i arhitektonski projekat industrijske hale sa upravnim blokom i čeličnim rasponom od 28 m.",
    details: "Kompletna tehnička dokumentacija, statički proračun, koordinacija instalacija i stručni nadzor. Fasada od tamnih termo-panela sa ritmičnim svetlosnim trakama daje objektu prepoznatljiv industrijski karakter."
  },
  {
    id: 6,
    code: "06",
    title: "Urbanističko rešenje — Zona Istok",
    category: "grafika",
    categoryLabel: "Grafika",
    year: "2024",
    location: "Banja Luka",
    area: "18.500 m²",
    status: "Idejno rešenje",
    cover: "assets/images/proj-blueprint.svg",
    gallery: [
      "assets/images/proj-blueprint.svg",
      "assets/images/proj-commercial.jpg"
    ],
    summary: "Konkursna grafička prezentacija, aksonometrijski preseci i masterplan mešovitog stambeno-poslovnog bloka.",
    details: "Izrada kompletnih tehničkih crteža, dijagrama kretanja, osunčanosti i 3D vizualizacija za prezentaciju investitoru i urbanističkoj komisiji."
  },
  {
    id: 7,
    code: "07",
    title: "Stambeni objekat Park",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2024",
    location: "Bijeljina",
    area: "1.920 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-commercial.jpg",
    gallery: [
      "assets/images/proj-commercial.jpg",
      "assets/images/proj-interior.jpg"
    ],
    summary: "Višeporodični stambeni objekat sa 18 stambenih jedinica, podzemnom garažom i uvučenim penthouse etažama.",
    details: "Fasadna kompozicija zasniva se na smeni punih betonskih površina i dubokih lođa koje obezbeđuju privatnost svakom stanu."
  },
  {
    id: 8,
    code: "08",
    title: "Kuća na padini",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2023",
    location: "Trebinje",
    area: "285 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-villa.jpg",
    gallery: [
      "assets/images/proj-villa.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Mediteranski minimalizam sa kamenim podzidom, ravnim krovom i bazenom uklopljenim u prirodnu konfiguraciju terena.",
    details: "Lokalni hercegovački kamen kombinovan je sa savremenim čeličnim pergolama koje stvaraju kontrolisanu senku tokom letnjih meseci."
  },
  {
    id: 9,
    code: "09",
    title: "Showroom & Kancelarije N",
    category: "dizajn",
    categoryLabel: "Dizajn",
    year: "2023",
    location: "Banja Luka",
    area: "310 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-interior.jpg",
    gallery: [
      "assets/images/proj-interior.jpg",
      "assets/images/proj-commercial.jpg"
    ],
    summary: "Enterijer izložbenog salona i radnog prostora sa akustičnim panelima, linearnom rasvetom i staklenim pregradama.",
    details: "Prostor je podeljen na reprezentativnu zonu za klijente i miran radni deo za projektante, povezan centralnom bibliotekom materijala."
  },
  {
    id: 10,
    code: "10",
    title: "Logistički centar Sever",
    category: "inzinjering",
    categoryLabel: "Inžinjering",
    year: "2023",
    location: "Gradiška",
    area: "6.200 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-engineering.jpg",
    gallery: [
      "assets/images/proj-engineering.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Montažna AB i čelična konstrukcija skladišno-distributivnog centra sa šest utovarnih rampi.",
    details: "Projektovanje konstrukcije, optimizacija raspona i temeljenja na terenu slabije nosivosti, uz potpunu BIM koordinaciju."
  },
  {
    id: 11,
    code: "11",
    title: "Vikendica Kozara",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2023",
    location: "Kozara",
    area: "135 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-mountain.jpg",
    gallery: [
      "assets/images/proj-mountain.jpg",
      "assets/images/proj-interior.jpg"
    ],
    summary: "Kompaktna kuća za odmor sa naglašenom drvenom konstrukcijom i velikom natkrivenom terasom.",
    details: "Osnova je racionalno organizovana bez suvišnih hodnika, čime je postignut maksimalan komfor na maloj kvadraturi."
  },
  {
    id: 12,
    code: "12",
    title: "3D Vizualizacija — Kompleks Panorama",
    category: "grafika",
    categoryLabel: "Grafika",
    year: "2023",
    location: "Novi Sad",
    area: "8.400 m²",
    status: "Završeno",
    cover: "assets/images/proj-blueprint.svg",
    gallery: [
      "assets/images/proj-blueprint.svg",
      "assets/images/proj-villa.jpg"
    ],
    summary: "Serija fotorealističnih eksterijera, enterijera i tehničkih preseka za prodajni katalog stambenog naselja.",
    details: "Izrada kompletnog vizuelnog identiteta projekta, prodajnih osnova stanova i večernjih atmosfera."
  },
  {
    id: 13,
    code: "13",
    title: "Rekonstrukcija gradske vile",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2022",
    location: "Mostar",
    area: "410 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-villa.jpg",
    gallery: [
      "assets/images/proj-villa.jpg",
      "assets/images/proj-interior.jpg"
    ],
    summary: "Sanacija i savremena dogradnja postojeće kuće iz 1960-ih godina uz očuvanje izvornih proporcija.",
    details: "Novi stakleni aneks jasno je odvojen od postojećeg korpusa, stvarajući dijalog između starog i novog."
  },
  {
    id: 14,
    code: "14",
    title: "Čelična nadstrešnica i pasarela",
    category: "inzinjering",
    categoryLabel: "Inžinjering",
    year: "2022",
    location: "Doboj",
    area: "680 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-engineering.jpg",
    gallery: [
      "assets/images/proj-engineering.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Konstruktivni projekat čelične pešačke pasarele i ulazne nadstrešnice za industrijski kompleks.",
    details: "Izrada radioničkih crteža, detalja veza i specifikacija čelika za brzu montažu na gradilištu."
  },
  {
    id: 15,
    code: "15",
    title: "Kafe-galerija Monolit",
    category: "dizajn",
    categoryLabel: "Dizajn",
    year: "2022",
    location: "Banja Luka",
    area: "120 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-interior.jpg",
    gallery: [
      "assets/images/proj-interior.jpg",
      "assets/images/proj-commercial.jpg"
    ],
    summary: "Enterijer ugostiteljskog prostora sa monolitnim betonskim šankom i prigušenom arhitektonskom rasvetom.",
    details: "Fokus je na akustičkom komforu, čistim linijama i pažljivo biranim materijalima otpornim na intenzivno korišćenje."
  },
  {
    id: 16,
    code: "16",
    title: "Poslovni objekat Delta",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2022",
    location: "Prijedor",
    area: "1.350 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-commercial.jpg",
    gallery: [
      "assets/images/proj-commercial.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Kancelarijsko-izložbeni objekat sa ventilisanom fasadom od fiber-cementnih ploča u antracit tonu.",
    details: "Jasna vertikalna podela fasade i dvovisinski ulazni hol daju objektu reprezentativan karakter duž glavne saobraćajnice."
  },
  {
    id: 17,
    code: "17",
    title: "Eko-naselje Borova šuma",
    category: "arhitektura",
    categoryLabel: "Arhitektura",
    year: "2021",
    location: "Kupres",
    area: "1.600 m²",
    status: "Idejno rešenje",
    cover: "assets/images/proj-mountain.jpg",
    gallery: [
      "assets/images/proj-mountain.jpg",
      "assets/images/proj-blueprint.svg"
    ],
    summary: "Grupa od osam tipskih planinskih kuća projektovanih za brzu prefabrikovanu gradnju u drvetu.",
    details: "Svaka jedinica je orijentisana prema suncu i pogledu, uz zajedničku infrastrukturu i minimalno zauzeće terena."
  },
  {
    id: 18,
    code: "18",
    title: "Tehnička dokumentacija — Hala B2",
    category: "inzinjering",
    categoryLabel: "Inžinjering",
    year: "2021",
    location: "Derventa",
    area: "3.100 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-engineering.jpg",
    gallery: [
      "assets/images/proj-engineering.jpg",
      "assets/images/proj-commercial.jpg"
    ],
    summary: "Glavni projekat konstrukcije, protivpožarne zaštite i spoljnog uređenja proizvodnog pogona.",
    details: "Kompletno rešenje saobraćajnica za teška vozila, odvodnjavanja platoa i energetski efikasnog omotača objekta."
  },
  {
    id: 19,
    code: "19",
    title: "Arhitektonska grafika — Monografija",
    category: "grafika",
    categoryLabel: "Grafika",
    year: "2021",
    location: "Banja Luka",
    area: "—",
    status: "Objavljeno",
    cover: "assets/images/proj-blueprint.svg",
    gallery: [
      "assets/images/proj-blueprint.svg",
      "assets/images/proj-mountain.jpg"
    ],
    summary: "Grafičko oblikovanje izložbenih plakata, dijagrama i tehničkih crteža za godišnju izložbu arhitekture.",
    details: "Standardizovan vizuelni jezik crteža, tipografije i preseka u tamnoj i svetloj štampanoj varijanti."
  },
  {
    id: 20,
    code: "20",
    title: "Atelje i stambeni loft",
    category: "dizajn",
    categoryLabel: "Dizajn",
    year: "2021",
    location: "Banja Luka",
    area: "145 m²",
    status: "Izvedeno",
    cover: "assets/images/proj-interior.jpg",
    gallery: [
      "assets/images/proj-interior.jpg",
      "assets/images/proj-villa.jpg"
    ],
    summary: "Adaptacija potkrovlja u kombinovani radni atelje i životni prostor otvorenog plana.",
    details: "Čelična galerija oslobađa centralni prostor, dok krovni prozori obezbeđuju ravnomerno zenitalno svetlo za rad."
  }
];
