/* ================================================================== *
 *  Jorne van Dorp, Run Coach · marathon Rotterdam onder de 4 uur
 *  24 weken vanaf ma 26 okt 2026, marathon op zondag 11 april 2027 (datum aangenomen, checken).
 *  2 flexibele trainingen per week: snelheid en rustig langer.
 *  Gebouwd op de hoofdapp van Kim. Alles lokaal in de browser.
 * ================================================================== */

const CONFIG = {
  unit:       "km",
  zonePaceSuffix: "/km",
  footEmoji:  "🏃‍♂️",
  mottos: [
    "Zet 'm op, strijder!",
    "Lekker begonnen, strijder!",
    "Je bouwt 'm op, strijder.",
    "Halverwege, knap volgehouden! ⚡",
    "Rotterdam komt eraan, strijder!",
    "Rotterdam uitgelopen! Wat een strijder 🏅",
  ],
  appName:    "Op naar Rotterdam",
  runner:     "Jorne",
  goal:       "Marathon onder de 4 uur",
  startDate:  new Date(2026, 9, 26),
  storeKey:   "jornevandorp.log.v1",
  coachName:  "Coach Bart",
  coachHandle:"@bartlopen",
  coachPhoto: "coach.jpg",
  athleteWord:"strijder",
  catchphrase:"Zet 'm op, strijder!",
};

const RUNNER = CONFIG.runner;
const GOAL = CONFIG.goal;
const START_DATE = CONFIG.startDate;
const STORE_KEY = CONFIG.storeKey;
const TOTAL_WEEKS = 24;
const UNIT = CONFIG.unit === "min" ? "min" : "km";
const UNIT_LABEL = UNIT;
const nlNum = (v) => String(v).replace(".", ",");
const ZONE_SUFFIX = CONFIG.zonePaceSuffix ?? "/km";
const COACH_INITIAL = (CONFIG.coachName.replace(/^coach\s+/i, "")[0] || "C").toUpperCase();

const ZONES = [
  { key: "herstel",  name: "Heel rustig",    pace: "langzamer dan 6:45", info: "RPE 2 · los en makkelijk" },
  { key: "duur",     name: "Rustig",         pace: "6:10–6:45",          info: "RPE 3-4 · praten kan makkelijk" },
  { key: "lang",     name: "Lange duurloop", pace: "6:10–6:50",          info: "RPE 3-4 · tijd op de benen" },
  { key: "doel",     name: "Marathontempo",  pace: "5:35–5:45",          info: "RPE 5-6 · jouw tempo voor sub-4" },
  { key: "tempo",    name: "Drempel",        pace: "5:05–5:20",          info: "RPE 7 · stevig, korte zinnen" },
  { key: "interval", name: "Snel",           pace: "4:45–5:00",          info: "RPE 8 · kort en snel, nooit sprinten" },
];
const zoneByKey = Object.fromEntries(ZONES.map((z) => [z.key, z]));

const COACH = {
  herstel: [
    "Vandaag echt rustig, strijder. Hier word je sterker van.",
    "Makkelijk moet makkelijk zijn. Je gym-benen bedanken je.",
    "Lichte dag. Zo sta je fris aan je volgende training.",
    "Slim rusten is ook trainen, strijder.",
  ],
  duur: [
    "Rustig, strijder. Kun je praten? Dan zit je goed.",
    "Rustige kilometers zijn de basis onder sub-4.",
    "Ontspannen schouders, rustige adem.",
    "Niet stoerder doen dan nodig, de snelheid komt op andere dagen.",
  ],
  lang: [
    "Lange duurloop, strijder. Rustiger starten dan je wil.",
    "Elke lange loop maakt Rotterdam echter.",
    "Eten en drinken onderweg. Oefen het nu, dan klopt het in april.",
    "Hier win je je laatste 10 km in Rotterdam.",
  ],
  doel: [
    "Marathontempo, strijder. Zo voelt Rotterdam.",
    "Rond 5:40 per km. Onthoud dit gevoel.",
    "Niet sneller dan afgesproken. Beheersing is de training.",
    "Dit tempo moet je uren kunnen volhouden.",
  ],
  tempo: [
    "Drempeltempo, strijder. Stevig maar beheerst.",
    "Tussen de blokken echt rustig joggen.",
    "Dit tilt je duurvermogen omhoog.",
    "Comfortabel oncomfortabel, precies goed.",
  ],
  interval: [
    "Snel maar beheerst, strijder. Nooit sprinten.",
    "Gelijk tempo op elk blok, ook de laatste.",
    "Dit maakt je marathontempo straks makkelijker.",
    "Volle focus, dan rustig herstellen.",
  ],
};
const coachLine = (zone) => {
  const arr = COACH[zone] || COACH.duur;
  return arr[Math.floor(Math.random() * arr.length)];
};

const DONE = [
  "💪 Sterk gedaan, strijder!",
  "🔥 Weer eentje afgevinkt.",
  "👏 Lekker bezig, strijder.",
  "🏅 Weer een stap richting Rotterdam.",
  "✅ Weer een stukje sterker.",
  "⚡ Zo kom je onder de 4 uur.",
];

const WHY = {
  herstel:  "Heel rustig lopen brengt bloed naar je spieren en ruimt vermoeidheid op, zonder nieuwe belasting. Zeker naast drie keer gym is dat belangrijk.",
  duur:     "Rustige kilometers bouwen je basis: een sterker hart, betere vetverbranding en pezen die aan de belasting wennen. De meeste kilometers van een marathonloper zijn rustig, en dat is precies goed.",
  lang:     "De lange duurloop is de belangrijkste training van je week. Je lichaam leert energie sparen en je hoofd leert uren doorlopen. Hier haal je het verschil met je 4:35 van vorige keer.",
  doel:     "Lopen op marathontempo maakt dat ritme vertrouwd. In Rotterdam wil je het zonder nadenken kunnen lopen, en dat leer je hier.",
  tempo:    "Drempeltraining ligt net onder je verzuringsgrens. Daardoor kun je langer een hoog tempo volhouden zonder te verzuren, en voelt je marathontempo makkelijker.",
  interval: "Korte snelle blokken verbeteren je maximale zuurstofopname en je loopeconomie. Daardoor wordt je marathontempo relatief rustiger.",
};

/* --- Helpers: twee flexibele trainingen, de finale op de echte zondag --- */
/* Het label onder een training volgt de zone, tenzij een sessie zelf een kind meegeeft. */
const KIND_BY_ZONE = { herstel: "Heel rustig", duur: "Rustig", lang: "Lange duurloop", doel: "Marathontempo", tempo: "Drempel", interval: "Snel" };
const d1 = (o) => ({ day: "d1", dayLabel: "Training 1 · kwaliteit", kind: KIND_BY_ZONE[o.zone], ...o });
const d2 = (o) => ({ day: "d2", dayLabel: "Training 2 · rustig",    kind: KIND_BY_ZONE[o.zone], ...o });
const d3 = (o) => ({ day: "d3", dayLabel: "Training 3 · lang",      kind: KIND_BY_ZONE[o.zone], ...o });
const zo = (o) => ({ day: "zo", dayLabel: "Zondag",                 kind: KIND_BY_ZONE[o.zone], ...o });

const PLAN = [
  /* ---------- Fase 1 · Herstart ---------- */
  { week: 1, dates: "26 okt–1 nov", phase: "Fase 1 · Herstart", sessions: [
    d1({ zone: "duur", km: 5, title: "5 km rustig", goal: "Weer beginnen", why: "Je liep Rotterdam al eens, dus je weet wat je kunt. Maar je loopt nu even niet, en je pezen en botten hebben meer tijd nodig om te wennen dan je longen. Daarom de eerste weken bewust rustig: zo blijf je de hele winter blessurevrij.", blocks: [
      "5 km op 6:10–6:45/km",
      "Rustig is echt rustig: je moet kunnen praten",
    ] }),
    d2({ zone: "duur", km: 6, title: "6 km rustig", goal: "Ritme vinden", blocks: ["6 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 8, title: "8 km rustig", goal: "Je eerste lange loop", blocks: [
      "8 km op 6:10–6:50/km",
      "De lange duurloop wordt elke week je belangrijkste training",
    ] }),
  ]},
  { week: 2, dates: "2–8 nov", phase: "Fase 1 · Herstart", sessions: [
    d1({ zone: "duur", km: 6, title: "6 km met 4 versnellingen", goal: "Benen wakker maken", blocks: [
      "5,5 km rustig",
      "4× 20 sec soepel versnellen, geen sprint",
      "Rustig uitlopen",
    ] }),
    d2({ zone: "duur", km: 6, title: "6 km rustig", goal: "Basis", blocks: ["6 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 10, title: "10 km rustig", goal: "Dubbele cijfers", blocks: ["10 km op 6:10–6:50/km"] }),
  ]},
  { week: 3, dates: "9–15 nov", phase: "Fase 1 · Herstart", sessions: [
    d1({ zone: "tempo", km: 7, title: "7 km met 3× 5 min tempo", goal: "Eerste tempoblokken", blocks: [
      "2 km rustig inlopen",
      "3× 5 min op 5:10–5:25/km, met 2 min rustig joggen ertussen",
      "Rustig uitlopen tot 7 km",
    ] }),
    d2({ zone: "duur", km: 7, title: "7 km rustig", goal: "Basis", blocks: ["7 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 12, title: "12 km rustig", goal: "Lange duurloop", blocks: ["12 km op 6:10–6:50/km"] }),
  ]},
  { week: 4, dates: "16–22 nov", phase: "Fase 1 · Herstart", recovery: true, sessions: [
    d1({ zone: "duur", km: 6, title: "6 km rustig", goal: "Rustweek", why: "Elke paar weken een lichtere week. Je wordt sterker tijdens het herstellen, niet tijdens het trainen. Ook in de gym mag het deze week een tandje lager.", blocks: ["6 km rustig"] }),
    d2({ zone: "herstel", km: 5, title: "5 km heel rustig", goal: "Los blijven", blocks: ["5 km langzamer dan 6:45/km"] }),
    d3({ zone: "lang", km: 10, title: "10 km rustig", goal: "Korte lange duurloop", blocks: ["10 km op 6:10–6:50/km"] }),
  ]},

  /* ---------- Fase 2 · Basis bouwen ---------- */
  { week: 5, dates: "23–29 nov", phase: "Fase 2 · Basis bouwen", sessions: [
    d1({ zone: "tempo", km: 8, title: "8 km met 3× 8 min tempo", goal: "Langer op drempeltempo", blocks: [
      "2 km rustig inlopen",
      "3× 8 min op 5:10–5:25/km, met 2 min rustig ertussen",
      "Rustig uitlopen tot 8 km",
    ] }),
    d2({ zone: "duur", km: 7, title: "7 km rustig", goal: "Basis", blocks: ["7 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 14, title: "14 km rustig", goal: "Lange duurloop", blocks: ["14 km op 6:10–6:50/km", "Neem drinken mee"] }),
  ]},
  { week: 6, dates: "30 nov–6 dec", phase: "Fase 2 · Basis bouwen", sessions: [
    d1({ zone: "interval", km: 8, title: "8 km met 6× 800 m", goal: "Snelheid", blocks: [
      "2 km rustig inlopen plus 3 versnellingen",
      "6× 800 m op 4:45–5:00/km, met 2 min rustig joggen ertussen",
      "Rustig uitlopen tot 8 km",
    ] }),
    d2({ zone: "duur", km: 8, title: "8 km rustig", goal: "Basis", blocks: ["8 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 16, title: "16 km rustig", goal: "Lange duurloop", blocks: ["16 km op 6:10–6:50/km", "Na een uur iets eten, oefen het nu al"] }),
  ]},
  { week: 7, dates: "7–13 dec", phase: "Fase 2 · Basis bouwen", sessions: [
    d1({ zone: "tempo", km: 9, title: "9 km met 2× 12 min tempo", goal: "Drempel omhoog", blocks: [
      "2 km rustig inlopen",
      "2× 12 min op 5:10–5:20/km, met 3 min rustig ertussen",
      "Rustig uitlopen tot 9 km",
    ] }),
    d2({ zone: "duur", km: 8, title: "8 km rustig", goal: "Basis", blocks: ["8 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 18, title: "18 km rustig", goal: "Lange duurloop", blocks: ["18 km op 6:10–6:50/km", "Eten en drinken onderweg"] }),
  ]},
  { week: 8, dates: "14–20 dec", phase: "Fase 2 · Basis bouwen", sessions: [
    d1({ zone: "doel", km: 10, title: "10 km met 3× 2 km marathontempo", goal: "Je racetempo leren kennen", why: "Marathontempo voor sub-4 is ongeveer 5:40/km. Hoe vaker je dat voelt, hoe makkelijker je het op de racedag vindt zonder steeds op je horloge te kijken.", blocks: [
      "2 km rustig inlopen",
      "3× 2 km op 5:35–5:45/km, met 2 min rustig ertussen",
      "Rustig uitlopen tot 10 km",
    ] }),
    d2({ zone: "duur", km: 8, title: "8 km rustig", goal: "Basis", blocks: ["8 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 20, title: "20 km rustig", goal: "Twintig kilometer", blocks: ["20 km op 6:10–6:50/km", "Eten en drinken onderweg"] }),
  ]},
  { week: 9, dates: "21–27 dec", phase: "Fase 2 · Basis bouwen", recovery: true, sessions: [
    d1({ zone: "duur", km: 7, title: "7 km rustig", goal: "Kerstweek, bewust lichter", blocks: ["7 km rustig", "Lekker eten en rust zijn deze week ook training"] }),
    d2({ zone: "herstel", km: 6, title: "6 km heel rustig", goal: "Los blijven", blocks: ["6 km langzamer dan 6:45/km"] }),
    d3({ zone: "lang", km: 14, title: "14 km rustig", goal: "Korte lange duurloop", blocks: ["14 km rustig"] }),
  ]},

  /* ---------- Fase 3 · Sterker en langer ---------- */
  { week: 10, dates: "28 dec–3 jan", phase: "Fase 3 · Sterker en langer", sessions: [
    d1({ zone: "interval", km: 10, title: "10 km met 5× 1 km", goal: "Snelheid", blocks: [
      "2 km rustig inlopen plus 3 versnellingen",
      "5× 1 km op 4:45–5:00/km, met 2,5 min rustig ertussen",
      "Rustig uitlopen tot 10 km",
    ] }),
    d2({ zone: "duur", km: 8, title: "8 km rustig", goal: "Basis", blocks: ["8 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 22, title: "22 km rustig", goal: "Verder dan de halve", blocks: ["22 km op 6:10–6:50/km", "Eten elke 30 tot 40 min"] }),
  ]},
  { week: 11, dates: "4–10 jan", phase: "Fase 3 · Sterker en langer", sessions: [
    d1({ zone: "tempo", km: 11, title: "11 km met 3× 2 km tempo", goal: "Drempel omhoog", blocks: [
      "2 km rustig inlopen",
      "3× 2 km op 5:05–5:15/km, met 3 min rustig ertussen",
      "Rustig uitlopen tot 11 km",
    ] }),
    d2({ zone: "duur", km: 9, title: "9 km rustig", goal: "Basis", blocks: ["9 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 24, title: "24 km rustig", goal: "Lange duurloop", blocks: ["24 km op 6:10–6:50/km", "Eten elke 30 tot 40 min"] }),
  ]},
  { week: 12, dates: "11–17 jan", phase: "Fase 3 · Sterker en langer", recovery: true, sessions: [
    d1({ zone: "duur", km: 8, title: "8 km rustig", goal: "Rustweek", blocks: ["8 km rustig"] }),
    d2({ zone: "herstel", km: 7, title: "7 km heel rustig", goal: "Los blijven", blocks: ["7 km langzamer dan 6:45/km"] }),
    d3({ zone: "lang", km: 16, title: "16 km rustig", goal: "Korte lange duurloop", blocks: ["16 km rustig"] }),
  ]},
  { week: 13, dates: "18–24 jan", phase: "Fase 3 · Sterker en langer", sessions: [
    d1({ zone: "doel", km: 12, title: "12 km met 2× 4 km marathontempo", goal: "Racetempo langer volhouden", blocks: [
      "2 km rustig inlopen",
      "2× 4 km op 5:35–5:45/km, met 3 min rustig ertussen",
      "Rustig uitlopen tot 12 km",
    ] }),
    d2({ zone: "duur", km: 9, title: "9 km rustig", goal: "Basis", blocks: ["9 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 26, title: "26 km rustig", goal: "Lange duurloop", blocks: ["26 km op 6:10–6:50/km", "Eten elke 30 tot 40 min, drinken mee"] }),
  ]},
  { week: 14, dates: "25–31 jan", phase: "Fase 3 · Sterker en langer", sessions: [
    d1({ zone: "interval", km: 11, title: "11 km met 6× 1 km", goal: "Snelheid", blocks: [
      "2 km rustig inlopen plus 3 versnellingen",
      "6× 1 km op 4:45–4:55/km, met 2 min rustig ertussen",
      "Rustig uitlopen tot 11 km",
    ] }),
    d2({ zone: "duur", km: 9, title: "9 km rustig", goal: "Basis", blocks: ["9 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 28, title: "28 km rustig", goal: "Lange duurloop", blocks: ["28 km op 6:10–6:50/km", "Eten elke 30 tot 40 min, drinken mee"] }),
  ]},
  { week: 15, dates: "1–7 feb", phase: "Fase 3 · Sterker en langer", sessions: [
    d1({ zone: "tempo", km: 10, title: "10 km met 2× 15 min tempo", goal: "Scherp naar je testloop", blocks: [
      "2 km rustig inlopen",
      "2× 15 min op 5:05–5:15/km, met 3 min rustig ertussen",
      "Rustig uitlopen tot 10 km",
    ] }),
    d2({ zone: "duur", km: 8, title: "8 km rustig", goal: "Basis", blocks: ["8 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 18, title: "18 km rustig", goal: "Iets korter, fris naar je testloop", blocks: ["18 km rustig"] }),
  ]},
  { week: 16, dates: "8–14 feb", phase: "Fase 3 · Sterker en langer", tuneup: true, tuneupTag: "Testloop", raceLabel: "🎯 Testloop · halve marathon", raceSub: "21,1 km testloop · hoe snel ben je nu?", sessions: [
    d1({ zone: "duur", km: 8, title: "8 km met 4 versnellingen", goal: "Fris blijven", blocks: ["7,5 km rustig", "4× 20 sec soepel versnellen", "Geen zware benen in de gym deze week"] }),
    d2({ zone: "herstel", km: 6, title: "6 km heel rustig", goal: "Benen fris", blocks: ["6 km langzamer dan 6:45/km", "Minstens een dag tussen deze loop en je testloop"] }),
    d3({ zone: "doel", km: 21.1, kind: "Testloop", title: "🎯 Halve marathon testloop", countdown: "halve marathon testloop", goal: "Hoe snel ben je nu?", why: "Deze testloop vertelt ons welk marathontempo bij je past. Loop hem als een echte race, of doe mee aan een halve marathon in de buurt. Je tijd bepaalt je plan: rond de 1:50 is sub-4 heel realistisch, rond de 1:40 komt 3:30 in beeld.", blocks: [
      "2 km rustig inlopen plus 3 versnellingen",
      "21,1 km zo vlot als je vandaag eerlijk kunt volhouden",
      "Start rond 5:20/km en versnel na 10 km als het goed voelt",
      "Vul je tijd in, dan stel ik je marathontempo bij",
    ] }),
  ]},

  /* ---------- Fase 4 · Marathonspecifiek ---------- */
  { week: 17, dates: "15–21 feb", phase: "Fase 4 · Marathonspecifiek", recovery: true, sessions: [
    d1({ zone: "herstel", km: 7, title: "7 km heel rustig", goal: "Bijkomen van je testloop", blocks: ["7 km langzamer dan 6:45/km"] }),
    d2({ zone: "duur", km: 8, title: "8 km rustig", goal: "Basis", blocks: ["8 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 20, title: "20 km rustig", goal: "Lange duurloop", blocks: ["20 km rustig"] }),
  ]},
  { week: 18, dates: "22–28 feb", phase: "Fase 4 · Marathonspecifiek", sessions: [
    d1({ zone: "doel", km: 12, title: "12 km met 6 km marathontempo", goal: "Racetempo aan één stuk", blocks: [
      "3 km rustig inlopen",
      "6 km op marathontempo (5:35–5:45/km, of wat we na je testloop afspreken)",
      "3 km rustig uitlopen",
    ] }),
    d2({ zone: "duur", km: 9, title: "9 km rustig", goal: "Basis", blocks: ["9 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 28, title: "28 km rustig", goal: "Lange duurloop", blocks: ["28 km op 6:10–6:50/km", "Eten elke 30 tot 40 min, drinken mee"] }),
  ]},
  { week: 19, dates: "1–7 mrt", phase: "Fase 4 · Marathonspecifiek", sessions: [
    d1({ zone: "interval", km: 12, title: "12 km met 5× 1,2 km", goal: "Snelheid onderhouden", blocks: [
      "2 km rustig inlopen plus 3 versnellingen",
      "5× 1,2 km op 4:50–5:00/km, met 2,5 min rustig ertussen",
      "Rustig uitlopen tot 12 km",
    ] }),
    d2({ zone: "duur", km: 9, title: "9 km rustig", goal: "Basis", blocks: ["9 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 30, title: "30 km rustig", goal: "Dertig kilometer", blocks: ["30 km op 6:10–6:50/km", "Oefen met precies het eten en de kleding van de racedag"] }),
  ]},
  { week: 20, dates: "8–14 mrt", phase: "Fase 4 · Marathonspecifiek", sessions: [
    d1({ zone: "tempo", km: 12, title: "12 km met 3× 3 km tempo", goal: "Drempel scherp houden", blocks: [
      "2 km rustig inlopen",
      "3× 3 km op 5:05–5:15/km, met 3 min rustig ertussen",
      "Rustig uitlopen tot 12 km",
    ] }),
    d2({ zone: "duur", km: 9, title: "9 km rustig", goal: "Basis", blocks: ["9 km op 6:10–6:45/km"] }),
    d3({ zone: "doel", km: 24, title: "24 km met 10 km marathontempo", goal: "Racetempo op vermoeide benen", blocks: [
      "14 km rustig",
      "10 km op marathontempo",
      "Zo voelt het tweede deel van Rotterdam",
    ] }),
  ]},
  { week: 21, dates: "15–21 mrt", phase: "Fase 4 · Marathonspecifiek", sessions: [
    d1({ zone: "doel", km: 13, title: "13 km met 2× 5 km marathontempo", goal: "Laatste stevige racetempo-training", blocks: [
      "1,5 km rustig inlopen",
      "2× 5 km op marathontempo, met 3 min rustig ertussen",
      "Rustig uitlopen tot 13 km",
    ] }),
    d2({ zone: "duur", km: 10, title: "10 km rustig", goal: "Basis", blocks: ["10 km op 6:10–6:45/km"] }),
    d3({ zone: "lang", km: 33, title: "33 km rustig, je langste", goal: "Je piek, drie weken voor Rotterdam", why: "Dit is je langste training. Verder hoef je niet: de laatste kilometers in Rotterdam loop je op de frisheid die je in de afbouwweken opspaart. Rustig, rustig, rustig.", blocks: [
      "33 km op 6:15–6:50/km, rustiger dan je zou willen",
      "Geen zware benen in de gym deze week",
      "Eten elke 30 tot 40 min, drinken bij elke kans",
    ] }),
  ]},

  /* ---------- Fase 5 · Afbouwen en racen ---------- */
  { week: 22, dates: "22–28 mrt", phase: "Fase 5 · Afbouwen en racen", taper: true, sessions: [
    d1({ zone: "tempo", km: 11, title: "11 km met 3× 2 km tempo", goal: "Scherp blijven", blocks: [
      "2 km rustig inlopen",
      "3× 2 km op 5:05–5:15/km, met 3 min rustig ertussen",
      "Rustig uitlopen tot 11 km",
    ] }),
    d2({ zone: "duur", km: 8, title: "8 km rustig", goal: "Afbouwen begint", blocks: ["8 km rustig"] }),
    d3({ zone: "lang", km: 24, title: "24 km rustig", goal: "Korter, frisser", blocks: ["24 km rustig", "Vanaf nu wordt het elke week lichter"] }),
  ]},
  { week: 23, dates: "29 mrt–4 apr", phase: "Fase 5 · Afbouwen en racen", taper: true, sessions: [
    d1({ zone: "doel", km: 10, title: "10 km met 5 km marathontempo", goal: "Racetempo voelen", blocks: ["2,5 km rustig inlopen", "5 km op marathontempo", "2,5 km rustig uitlopen"] }),
    d2({ zone: "duur", km: 7, title: "7 km rustig", goal: "Los blijven", blocks: ["7 km rustig"] }),
    d3({ zone: "lang", km: 16, title: "16 km rustig", goal: "Laatste langere loop", blocks: ["16 km rustig", "Vanaf nu alleen nog licht in de gym"] }),
  ]},
  { week: 24, dates: "5–11 apr", phase: "Fase 5 · Afbouwen en racen", taper: true, race: true, raceLabel: "🏅 Doelrace · Rotterdam", raceSub: "Marathon Rotterdam · onder de 4 uur", sessions: [
    d1({ zone: "doel", km: 8, title: "8 km met 3× 1 km marathontempo", goal: "Laatste prikkel", blocks: ["2,5 km rustig inlopen", "3× 1 km op marathontempo, met 2 min rustig ertussen", "Rustig uitlopen"] }),
    d2({ zone: "herstel", km: 5, title: "5 km los + 4 versnellingen", goal: "Benen los", blocks: ["5 km heel rustig", "4× 20 sec soepel versnellen", "Doe deze uiterlijk vrijdag", "Twee dagen extra koolhydraten voor de race"] }),
    zo({ zone: "doel", km: 42.2, kind: "Doelrace", title: "🏁 Marathon Rotterdam", goal: "Zondag 11 april · onder de 4 uur", why: "Vorige keer liep je hem in 4:35. Nu heb je een plan, lange duurlopen tot 33 km en weken op marathontempo in je benen. Begin rustig, eet en drink op tijd, en laat de laatste 10 km zien wat je hebt opgebouwd.", blocks: [
      "Ontbijt 3 uur voor de start, iets wat je kent",
      "Eerste 5 km rustiger dan je racetempo, de drukte en de Erasmusbrug trekken je anders te snel mee",
      "Daarna op marathontempo: rond 5:40/km voor sub-4, of het tempo uit je testloop",
      "Eet elke 30 tot 40 min en drink bij elke drinkpost",
      "Bij km 30 begint de echte marathon: klein blijven, ritme houden",
      "Zet 'm op, strijder 🏅",
    ] }),
  ]},
];

const INFO = [
  { icon: "🎯", title: "Je doel: onder de 4 uur", items: [
    "Je liep Rotterdam al in 4:35. Nu gaan we voor onder de 4 uur, dat is ongeveer 5:40 per kilometer.",
    "3:30 is 5:00 per kilometer, en vanaf 4:35 een flinke stap. Het kan, maar dat laten we je benen vertellen.",
    "In februari loop je een testloop over de halve marathon. Rond de 1:50 is sub-4 heel realistisch, rond de 1:40 komt 3:30 in beeld. Daarna stellen we je marathontempo bij.",
    "Liever een tempo dat je de hele race volhoudt dan een te snel begin en een zware laatste 10 km.",
  ]},
  { icon: "🗓️", title: "Flexibel lopen, zo werkt het", items: [
    "Elke week staan er drie trainingen klaar en jij kiest wanneer.",
    "Training 1 is je kwaliteitstraining (tempo, intervallen of marathontempo), training 2 is rustig en training 3 is je lange duurloop.",
    "Houd minstens één dag tussen je kwaliteitstraining en je lange duurloop.",
    "Zin in een vierde loop? Een rustige 6 tot 8 km in een week waarin je je goed voelt helpt je extra, maar het hoeft niet.",
    "Komt een week niet uit? Gebruik de knop bij het schema om alles een week op te schuiven.",
  ]},
  { icon: "🏋️", title: "Gym en hardlopen samen", items: [
    "Drie keer gym naast drie keer lopen kan prima, als je de zware benendagen slim plant.",
    "Geen zware squats of deadlifts op de dag vóór je kwaliteitstraining of je lange duurloop.",
    "Bovenlichaam en core kunnen altijd. Benen het liefst op dezelfde dag als je rustige loop, na het lopen.",
    "Kracht helpt tegen blessures: kuiten, bilspieren en heupen zijn voor een marathonloper goud waard.",
    "In de laatste twee weken voor Rotterdam alleen nog licht trainen in de gym.",
  ]},
  { icon: "🏙️", title: "Marathon Rotterdam", items: [
    "Je schema staat op zondag 11 april 2027. Check de datum op de site van de marathon, dan schuiven we hem zo nodig.",
    "Nog geen startbewijs? Regel het zo snel mogelijk, ze gaan vaak hard.",
    "De start ligt vlak bij de Erasmusbrug. Iedereen gaat daar te snel. Jij niet: de eerste 5 km rustig.",
    "Langs de route staan veel mensen. Geniet ervan, maar laat je niet opjagen.",
  ]},
  { icon: "🥤", title: "Eten en drinken", items: [
    "Langer dan een uur lopen: neem drinken mee.",
    "Vanaf anderhalf uur: elke 30 tot 40 minuten een gel of iets anders met snelle koolhydraten.",
    "Oefen dat op je lange duurlopen, dan weet je in april precies wat je maag aankan.",
    "De twee dagen voor de race extra koolhydraten: pasta, rijst, brood, en genoeg drinken.",
  ]},
  { icon: "🔥", title: "Warming-up en afkoelen", items: [
    "Bij tempo, intervallen en marathontempo altijd eerst 2 km rustig inlopen, plus een paar versnellingen.",
    "Na afloop rustig uitlopen en losmaken: kuiten, heupen, bilspieren.",
    "Rustige lopen mogen meteen rustig beginnen.",
  ]},
  { icon: "🏁", title: "Afbouwen en de racedag", items: [
    "De laatste drie weken bouw je af. Je wordt dan niet fitter, wel frisser, en dat heb je in Rotterdam nodig.",
    "Voor sub-4: rond 5:40/km. Je halve marathon passeer je dan rond de 1:59.",
    "Eet elke 30 tot 40 minuten en drink bij elke post, ook zonder dorst.",
    "Bij km 30 begint de echte marathon. Daar maak je het verschil met vorige keer.",
  ]},
  { icon: "😴", title: "Herstel en slaap", items: [
    "Drie keer lopen en drie keer gym is veel. Slaap is je beste training.",
    "Na je lange duurloop: goed eten, eiwitten en koolhydraten, en een rustige avond.",
    "Zware benen of slecht geslapen? Maak de rustige loop korter of sla hem over, nooit de lange.",
  ]},
];

const BADGES = [
  { id: "first",    icon: "👟", name: "Weer begonnen",  desc: "1 training afgevinkt",     test: (s) => s.done >= 1 },
  { id: "week",     icon: "✅", name: "Week compleet",  desc: "Een hele week afgerond",   test: (s) => s.fullWeeks >= 1 },
  { id: "tien",     icon: "🔟", name: "Dubbele cijfers", desc: "10 km in één training",   test: (s) => s.maxDist >= 10 },
  { id: "streak",   icon: "🔥", name: "Drie weken vol", desc: "Reeks van 9 trainingen",   test: (s) => s.streak >= 9 },
  { id: "test",     icon: "🎯", name: "Getest",         desc: "Halve marathon testloop",  test: (s) => s.testDone },
  { id: "half",     icon: "⚡", name: "Halverwege",     desc: "50% van je schema",        test: (s) => s.done >= s.total / 2 },
  { id: "dertig",   icon: "🏔️", name: "Dertig",         desc: "30 km in één training",    test: (s) => s.maxDist >= 30 },
  { id: "km500",    icon: "🚀", name: "Vijfhonderd km", desc: "500 km totaal gelopen",    test: (s) => s.km >= 500 },
  { id: "finish",   icon: "🏅", name: "Rotterdam",      desc: "Marathon uitgelopen",      test: (s) => s.marathonDone },
  { id: "sub4",     icon: "👑", name: "Onder de 4 uur", desc: "Marathon binnen 4:00:00",  test: (s) => s.sub4 },
];

/* ================================================================== *
 *  State
 * ================================================================== */
const LEGACY_KEYS = CONFIG.legacyKeys || [];

function leesSleutel(k) {
  try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : null; }
  catch { return null; }
}
function aantalSessies(o) { return o ? Object.keys(o).filter((k) => /^w\d+-/.test(k)).length : 0; }
function samenvoegen(hoofd, extra) { return { ...extra, ...hoofd }; }

/* Voortgang laden. Staat er iets onder een oudere opslagsleutel, dan nemen we
   dat over, zodat niemand zijn afgevinkte trainingen kwijtraakt. */
function loadLog() {
  let uit = leesSleutel(STORE_KEY) || {};
  const eigen = aantalSessies(uit);
  LEGACY_KEYS.forEach((k) => {
    const oud = leesSleutel(k);
    if (aantalSessies(oud)) uit = samenvoegen(uit, oud);
  });
  if (aantalSessies(uit) > eigen) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(uit)); } catch {}
  }
  return uit;
}
function saveLog() {
  log.__saved = Date.now();
  try { localStorage.setItem(STORE_KEY, JSON.stringify(log)); } catch {}
  idbZet(log);
  renderLaatstOpgeslagen();
}

/* ----- Tweede back-up in IndexedDB ---------------------------------- *
 *  localStorage kan door de browser worden opgeruimd. Elke opslag gaat
 *  daarom ook naar IndexedDB; bij opstarten halen we terug wat vollediger is.
 * -------------------------------------------------------------------- */
const IDB_NAAM = "bartlopen-runcoach", IDB_STORE = "logs";
function idbOpen() {
  return new Promise((ok, nee) => {
    if (!window.indexedDB) return nee(new Error("geen indexedDB"));
    const r = indexedDB.open(IDB_NAAM, 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains(IDB_STORE)) r.result.createObjectStore(IDB_STORE);
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => nee(r.error);
  });
}
async function idbZet(data) {
  try {
    const db = await idbOpen();
    await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readwrite");
      t.objectStore(IDB_STORE).put(JSON.parse(JSON.stringify(data)), STORE_KEY);
      t.oncomplete = ok; t.onerror = () => nee(t.error);
    });
  } catch {}
}
async function idbHaal() {
  try {
    const db = await idbOpen();
    return await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readonly");
      const q = t.objectStore(IDB_STORE).get(STORE_KEY);
      q.onsuccess = () => ok(q.result || null);
      q.onerror = () => nee(q.error);
    });
  } catch { return null; }
}
function herstelUitBackup() {
  return idbHaal().then((kopie) => {
    if (!kopie) { idbZet(log); return false; }
    if (aantalSessies(kopie) > aantalSessies(log)) {
      log = samenvoegen(log, kopie);
      saveLog(); renderAll();
      toast("Je voortgang is teruggehaald 🔄");
      return true;
    }
    idbZet(log);
    return false;
  }).catch(() => false);
}
function renderLaatstOpgeslagen() {
  const el = document.getElementById("lastSaved");
  if (!el) return;
  const t = log.__saved;
  if (!t) { el.textContent = ""; return; }
  const d = new Date(t), pad = (n) => String(n).padStart(2, "0");
  el.textContent = `Laatst opgeslagen: ${d.getDate()}-${pad(d.getMonth() + 1)} om ${pad(d.getHours())}:${pad(d.getMinutes())} · ${aantalSessies(log)} trainingen ingevuld`;
}
let log = loadLog();

const sid = (week, day) => `w${week}-${day}`;
const flatSessions = PLAN.flatMap((w) => w.sessions.map((s) => ({ ...s, week: w.week })));
const totalSessions = flatSessions.length;
const LAST_SESSION = flatSessions[flatSessions.length - 1];
/* Vaste ankers, zodat behaalde badges niet verschuiven als er weken bijkomen. */
const TEST_SESSION = { week: 16, day: "d3" };     /* halve marathon testloop, week van 8 feb */
const MARATHON_SESSION = { week: 24, day: "zo" }; /* marathon Rotterdam, 11 apr */
/* Training 3 (de lange duurloop) staat in de agenda op zaterdag. */
const DAY_OFFSET = { ma: 0, di: 1, wo: 2, do: 3, vr: 4, za: 5, zo: 6, d1: 0, d2: 2, d3: 5, d4: 6 };

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function dateAtDay(dayIndex) {
  const date = new Date(schedStartMs());
  date.setDate(date.getDate() + dayIndex);
  date.setHours(12, 0, 0, 0);
  return date;
}

function sessionDate(week, day) {
  return dateAtDay((week - 1) * 7 + (DAY_OFFSET[day] ?? 0));
}

function isoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function planningEntries() {
  return Array.isArray(log.__planning) ? log.__planning : [];
}

function planningForWeek(week) {
  const start = isoDate(dateAtDay((week - 1) * 7));
  const end = isoDate(dateAtDay((week - 1) * 7 + 6));
  return planningEntries().filter((entry) => entry.start <= end && (entry.end || entry.start) >= start);
}

function parseTime(str) {
  if (!str) return null;
  const parts = String(str).split(":").map((p) => parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] * 60;
}

function durationParts(str) {
  const total = parseTime(str) || 0;
  return { minutes: Math.floor(total / 60), seconds: total % 60 };
}

function durationValue(minutes, seconds) {
  const m = Math.max(0, parseInt(minutes, 10) || 0);
  const s = Math.min(59, Math.max(0, parseInt(seconds, 10) || 0));
  return `${m}:${String(s).padStart(2, "0")}`;
}
function paceSeconds(distance, timeStr) {
  const d = parseFloat(String(distance).replace(",", "."));
  const sec = parseTime(timeStr);
  if (!d || !sec) return null;
  return sec / d;
}
function fmtPace(perKm) {
  if (!perKm) return null;
  const m = Math.floor(perKm / 60);
  const s = Math.round(perKm % 60);
  return `${m}:${String(s).padStart(2, "0")} /km`;
}

/* Afgeleide statistieken uit de log */
function computeStats() {
  let done = 0, km = 0, maxDist = 0, maxTime = 0, bestPace = 0, secs = 0, raceDone = false;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (!e || !e.done) return;
    done++;
    const d = parseFloat(String(e.distance || "").replace(",", ".")) || 0;
    km += d;
    if (d > maxDist) maxDist = d;
    const t = parseTime(e.time) || 0;
    secs += t;
    if (t > maxTime) maxTime = t;
    const p = paceSeconds(e.distance, e.time);
    if (p && (bestPace === 0 || p < bestPace)) bestPace = p;
    if (s.week === LAST_SESSION.week && s.day === LAST_SESSION.day) raceDone = true;
  });
  let streak = 0, run = 0;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (e && e.done) { run++; streak = Math.max(streak, run); } else run = 0;
  });
  let fullWeeks = 0;
  PLAN.forEach((w) => {
    if (w.sessions.every((s) => log[sid(w.week, s.day)]?.done)) fullWeeks++;
  });
  const klaar = (a) => !!log[sid(a.week, a.day)]?.done;
  const testDone = klaar(TEST_SESSION), marathonDone = klaar(MARATHON_SESSION);
  const mt = parseTime(log[sid(MARATHON_SESSION.week, MARATHON_SESSION.day)]?.time) || 0;
  const sub4 = marathonDone && mt > 0 && mt < 4 * 3600;
  return { done, total: totalSessions, km, maxDist, maxTime, bestPace, secs, raceDone, testDone, marathonDone, sub4, streak, fullWeeks };
}

function currentWeek() {
  const diff = Math.floor((Date.now() - schedStartMs()) / (7 * 864e5));
  /* Uit PLAN afleiden, niet uit TOTAL_WEEKS: anders blijft de huidige week
     hangen op de oude laatste week zodra er weken bijkomen. */
  return Math.min(PLAN[PLAN.length - 1].week, Math.max(1, diff + 1));
}

/* ================================================================== *
 *  Rendering
 * ================================================================== */
const $ = (id) => document.getElementById(id);

function animateCount(el, to, suffix = "") {
  const dur = 700, t0 = performance.now();
  const dec = to % 1 !== 0;
  function step(t) {
    const k = Math.min(1, (t - t0) / dur);
    const v = to * (1 - Math.pow(1 - k, 3));
    el.textContent = (dec ? v.toFixed(1).replace(".", ",") : Math.round(v)) + suffix;
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function renderHero(stats) {
  $("runnerName").textContent = RUNNER;
  $("goalText").textContent = GOAL;
  const pct = Math.round((stats.done / stats.total) * 100);
  $("ringPct").textContent = `${pct}%`;
  const r = 52, c = 2 * Math.PI * r;
  const fg = $("ringFg");
  fg.style.strokeDasharray = c;
  fg.style.strokeDashoffset = c;
  requestAnimationFrame(() => { fg.style.strokeDashoffset = c * (1 - pct / 100); });
  const mottos = CONFIG.mottos || ["Zet 'm op, strijder!", "Lekker bezig, strijder!", "Je bouwt 'm rustig op, strijder.", "Halverwege, knap volgehouden! ⚡", "Bijna race-klaar, strijder!", "Finisher! Wat een prestatie, strijder. 🏅"];
  $("heroMotto").textContent =
    stats.raceDone ? mottos[5] : pct >= 80 ? mottos[4] : pct >= 50 ? mottos[3] : pct >= 20 ? mottos[2] : pct > 0 ? mottos[1] : mottos[0];
  renderCountdown();
  renderSubgoal();
}

function raceTarget() {
  /* Het eerstvolgende doel dat nog moet komen. Gelopen = datum voorbij óf afgevinkt.
     Via dateAtDay rekenen, niet met milliseconden: dat schuift bij de zomertijd. */
  const vandaag = new Date().setHours(0, 0, 0, 0);
  const datumVan = (w) => {
    const d = w.sessions[w.sessions.length - 1].day;
    /* Flexibele dag: het doel kan de hele week, dus pas na zondag is het voorbij. */
    return dateAtDay((w.week - 1) * 7 + (/^d\d+$/.test(d) ? 6 : (DAY_OFFSET[d] ?? 6))).setHours(0, 0, 0, 0);
  };
  const doelen = PLAN.filter((w) => w.race || w.finish || w.tuneup);
  const gelopen = (w) => {
    const d = w.sessions[w.sessions.length - 1].day;
    return datumVan(w) < vandaag || !!log[sid(w.week, d)]?.done;
  };
  const volgende = doelen.find((w) => !gelopen(w));
  const rw = volgende || doelen[doelen.length - 1] || PLAN[PLAN.length - 1];
  const rs = rw.sessions[rw.sessions.length - 1];
  return { rw, rs, date: new Date(datumVan(rw)), allesGelopen: !volgende };
}

function raceInfo() {
  const { rs, date, allesGelopen } = raceTarget();
  const days = Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
  return { days: allesGelopen ? -1 : days, name: rs.countdown || rs.title.replace(/^[^\p{L}\d]+/u, "").trim() };
}

const NL_DAG = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const NL_MAAND = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
function renderSubgoal() {
  const el = document.querySelector(".hero-subgoal");
  if (!el) return;
  const { rw, rs, date, allesGelopen } = raceTarget();
  const d = new Date(date);
  const voorbij = allesGelopen || new Date(date).setHours(12, 0, 0, 0) < new Date().setHours(0, 0, 0, 0);
  const soort = rw.race ? "🏁 Doelrace" : rw.finish ? "🎉 Finale" : "🎯 Tussendoel";
  /* Flexibele trainingen hebben geen vaste dag: dan noemen we de week. */
  const ma = dateAtDay((rw.week - 1) * 7);
  const wanneer = /^d\d+$/.test(rs.day)
    ? `week van ${ma.getDate()} ${NL_MAAND[ma.getMonth()]}`
    : `${NL_DAG[d.getDay()]} ${d.getDate()} ${NL_MAAND[d.getMonth()]}`;
  const kop = `${voorbij ? "🎉 Gelopen" : soort} · ${wanneer}`;
  el.innerHTML = `<span>${kop}</span><strong>${rw.raceSub || rs.title.replace(/^[^\p{L}\d]+/u, "").trim()}</strong>`;
}

function renderCountdown() {
  const motto = $("heroMotto");
  if (!motto) return;
  let el = $("raceCountdown");
  if (!el) {
    el = document.createElement("p");
    el.id = "raceCountdown";
    el.className = "hero-countdown";
    motto.after(el);
  }
  const { days, name } = raceInfo();
  /* Flexibele dagen: de training kan elke dag van die week, dus tellen we in weken. */
  const { rw: doelWeek, rs: doelSessie } = raceTarget();
  if (/^d\d+$/.test(doelSessie.day) && days >= 0) {
    const over = doelWeek.week - (Math.floor((Date.now() - schedStartMs()) / (7 * 864e5)) + 1);
    el.textContent =
      over <= 0 ? `🔥 deze week: ${name}!` :
      over === 1 ? `🗓️ volgende week: ${name}` :
      `🗓️ nog ${over} weken tot je ${name}`;
    return;
  }
  const wks = Math.round(days / 7), mon = Math.round(days / 30);
  el.textContent =
    days > 180 ? `🗓️ jouw grote doel: over ~${mon} maanden, ${name}` :
    days > 14 ? `🗓️ nog ${wks} weken tot je ${name}` :
    days > 1 ? `🗓️ nog ${days} dagen tot je ${name}` :
    days === 1 ? `🗓️ morgen is het zover: ${name}!` :
    days === 0 ? `🔥 vandaag is het zover: ${name}!` :
    `🎉 ${name} volbracht, chapeau!`;
}

function renderStats(stats) {
  animateCount($("statDone"), stats.done);
  animateCount($("statKm"), Math.round(stats.km * 10) / 10, " km");
  animateCount($("statStreak"), stats.streak);
  const cw = currentWeek();
  const wk = PLAN.find((w) => w.week === cw);
  const wkDone = wk.sessions.filter((s) => log[sid(cw, s.day)]?.done).length;
  $("statWeek").textContent = `${wkDone}/${wk.sessions.length}`;
}

function renderNextUp() {
  const cw = currentWeek();
  const next =
    flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done) ||
    flatSessions.find((s) => !log[sid(s.week, s.day)]?.done);
  const box = $("nextUp");
  if (!next) {
    box.innerHTML = `<div class="nextup-card done"><span class="nextup-eyebrow">🏅 Schema compleet</span><strong>Alles afgevinkt, chapeau, ${RUNNER}!</strong></div>`;
    return;
  }
  const z = zoneByKey[next.zone];
  box.innerHTML = `
    <button class="nextup-card zone-${next.zone}" data-week="${next.week}" data-day="${next.day}">
      <span class="nextup-eyebrow">Volgende training · week ${next.week} · ${next.dayLabel}</span>
      <strong>${next.title}</strong>
      <span class="nextup-meta">${nlNum(next[UNIT])} ${UNIT_LABEL} · ${z.name}</span>
      <span class="nextup-go">Openen ›</span>
    </button>`;
  box.querySelector(".nextup-card").addEventListener("click", () => openDetail(next.week, next.day));
}

const PLANNING_META = {
  race: {
    icon: "🏁", label: "Tussentijdse race",
    advice: "Laat deze race je lange training vervangen. Houd de training ervoor rustig en plan daarna minimaal één hersteldag.",
  },
  vacation: {
    icon: "🌴", label: "Vakantie",
    advice: "Gemiste trainingen hoef je niet in te halen. Pak bij thuiskomst de eerstvolgende rustige training op.",
  },
  rest: {
    icon: "🩹", label: "Rust / blessure",
    advice: "Herstel gaat voor het schema. Hervat pas pijnvrij en bouw de eerste week extra rustig op.",
  },
};

function formatPlanDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" });
}

function renderPlanning() {
  const list = $("planningList");
  if (!list) return;
  const entries = [...planningEntries()].sort((a, b) => a.start.localeCompare(b.start));
  if (!entries.length) {
    list.innerHTML = `<div class="planning-empty"><span>🗓️</span><p>Nog niets gepland. Voeg een vakantie of oefenwedstrijd toe zodra je die weet.</p></div>`;
    return;
  }
  list.innerHTML = entries.map((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    const period = entry.end && entry.end !== entry.start
      ? `${formatPlanDate(entry.start)} – ${formatPlanDate(entry.end)}`
      : formatPlanDate(entry.start);
    return `<article class="planning-item plan-${entry.type}">
      <span class="planning-icon">${meta.icon}</span>
      <div class="planning-copy">
        <span class="planning-type">${meta.label} · ${period}</span>
        <strong>${escapeHtml(entry.title)}</strong>
        ${entry.note ? `<p>${escapeHtml(entry.note)}</p>` : ""}
        <p class="planning-advice"><b>Coachadvies:</b> ${meta.advice}</p>
      </div>
      <button class="planning-remove" type="button" data-plan-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(entry.title)} verwijderen">×</button>
    </article>`;
  }).join("");
  list.querySelectorAll(".planning-remove").forEach((button) => {
    button.addEventListener("click", () => {
      log.__planning = planningEntries().filter((entry) => entry.id !== button.dataset.planId);
      saveLog();
      renderAll();
      toast("Uit je planning verwijderd");
    });
  });
}

function renderZones() {
  $("zonesList").innerHTML = ZONES.map((z) => `
    <div class="zone-row zone-${z.key}">
      <span class="zone-dot"></span>
      <div class="zone-main"><strong>${z.name}</strong><span>${z.info}</span></div>
      <span class="zone-pace">${z.pace}${ZONE_SUFFIX ? `<small>${ZONE_SUFFIX}</small>` : ""}</span>
    </div>`).join("");
}

function renderChart() {
  const volumeSub = document.querySelector("#volumeChart")?.closest(".panel")?.querySelector(".panel-sub");
  if (volumeSub) volumeSub.textContent = `${(typeof UNIT !== "undefined" ? UNIT : "min") === "min" ? "minuten" : "kilometers"} · gepland · gedaan`;
  const cwBar = currentWeek();
  const max = Math.max(...PLAN.map((w) => w.sessions.reduce((n, s) => n + s[UNIT], 0)));
  $("volumeChart").innerHTML = PLAN.map((w) => {
    const planned = w.sessions.reduce((n, s) => n + s[UNIT], 0);
    const doneMin = w.sessions.reduce((n, s) => n + (log[sid(w.week, s.day)]?.done ? s[UNIT] : 0), 0);
    const h = Math.round((planned / max) * 100);
    const fill = planned ? Math.round((doneMin / planned) * 100) : 0;
    const cls = ((w.race || w.tuneup || w.finish) ? "is-race" : w.recovery ? "is-rest" : "") + (w.week === cwBar ? " is-now" : "");
    return `
      <div class="bar ${cls}" title="Week ${w.week}: ${nlNum(Math.round(planned * 10) / 10)} ${UNIT_LABEL} gepland">
        <div class="bar-track" style="height:${h}%">
          <div class="bar-fill" style="height:${fill}%"></div>
        </div>
        <span class="bar-x">${w.week}</span>
      </div>`;
  }).join("");
}

function tagOf(w) {
  if (w.finish) return `<span class="week-tag tag-race">Finale</span>`;
  if (w.race) return `<span class="week-tag tag-race">Raceweek</span>`;
  if (w.tuneup) return `<span class="week-tag tag-tuneup">${w.tuneupTag || "Wedstrijd"}</span>`;
  if (w.recovery) return `<span class="week-tag tag-rest">Herstel</span>`;
  if (w.taper) return `<span class="week-tag tag-taper">Taper</span>`;
  return "";
}

function renderWeeks() {
  const cw = currentWeek();
  const todayIso = isoDate(new Date());
  let html = "", lastPhase = "";
  PLAN.forEach((w, i) => {
    if (w.phase !== lastPhase) { html += `<h4 class="sub-phase reveal">${w.phase}</h4>`; lastPhase = w.phase; }
    const sess = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const z = zoneByKey[s.zone];
      const pace = fmtPace(paceSeconds(e.distance, e.time));
      const bits = [];
      if (e.distance) bits.push(`${e.distance} km`);
      if (pace) bits.push(pace);
      if (e.hr) bits.push(`${e.hr} bpm`);
      const logged = bits.length ? `<span class="session-logged">📊 ${bits.join(" · ")}</span>` : "";
      const lastDay = w.sessions[w.sessions.length - 1].day;
      const isRaceSession = (w.race || w.tuneup || w.finish) && s.day === lastDay;
      const isToday = isoDate(sessionDate(w.week, s.day)) === todayIso;
      const raceKicker = isRaceSession
        ? `<span class="session-race-kicker">${w.raceLabel || (w.race ? "🏅 Doelrace" : w.tuneup ? "🏁 Wedstrijd" : "🏁 Finale")}</span>`
        : "";
      const isFlexibleSlot = /^d\d+$/.test(s.day);
      const badgeLabel = isFlexibleSlot ? s.day.slice(1) : s.dayLabel.slice(0, 2);
      return `
        <button class="session zone-${s.zone} ${isRaceSession ? "is-race-session" : ""} ${e.done ? "is-done" : ""} ${isToday ? "is-today" : ""}" data-week="${w.week}" data-day="${s.day}">
          <span class="session-day ${isFlexibleSlot ? "is-slot" : ""}" title="${s.dayLabel}">${isRaceSession ? "<small>🏁</small>" : ""}${badgeLabel}</span>
          <span class="session-body">
            ${raceKicker}
            <span class="session-title">${s.title}${isToday ? ' <span class="today-badge">Vandaag</span>' : ""}</span>
            <span class="session-meta">${nlNum(s[UNIT])} ${UNIT_LABEL} · ${s.kind}</span>
            ${logged}
          </span>
          <span class="session-check">${e.done ? "✓" : ""}</span>
        </button>`;
    }).join("");
    const weekPlans = planningForWeek(w.week);
    const planStrip = weekPlans.length ? `<div class="week-planning">${weekPlans.map((entry) => {
      const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
      return `<span>${meta.icon} ${escapeHtml(entry.title)}</span>`;
    }).join("")}</div>` : "";
    html += `
      <article class="week-card reveal ${w.tuneup ? "is-tuneup-week" : ""} ${w.race ? "is-goal-race-week" : ""} ${w.week === cw ? "is-current" : ""} ${w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? "is-complete" : "is-missed") : ""}" style="--i:${i % 4}">
        <header class="week-head">
          <div><span class="week-no">Week ${w.week}</span><span class="week-dates">${weekDateLabel(w)}</span></div>
          ${w.week === cw ? `<span class="week-tag tag-now">Nu</span>` : w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? `<span class="week-tag tag-done">✓ af</span>` : `<span class="week-tag tag-missed">gemist</span>`) : tagOf(w)}
        </header>
        ${planStrip}
        <div class="session-list">${sess}</div>
      </article>`;
  });
  $("weeksList").innerHTML = html;
  /* Koppen altijd kloppend met het schema */
  const schemaKop = [...document.querySelectorAll(".phase-head")].find((e) => /Het schema/.test(e.textContent));
  if (schemaKop) schemaKop.textContent = `Het schema · ${PLAN.length} weken`;
  $("weeksList").querySelectorAll(".session").forEach((b) =>
    b.addEventListener("click", () => openDetail(+b.dataset.week, b.dataset.day)));
  observeReveals();
}

function renderBadges(stats) {
  $("badgeGrid").innerHTML = BADGES.map((b) => {
    const got = b.test(stats);
    return `
      <div class="badge ${got ? "got" : "locked"}" title="${b.desc}">
        <span class="badge-icon">${got ? b.icon : "🔒"}</span>
        <strong>${b.name}</strong>
        <span class="badge-desc">${b.desc}</span>
      </div>`;
  }).join("");
}

function renderInfo() {
  /* Open kaarten blijven open als de lijst opnieuw wordt getekend. */
  const open = new Set([...document.querySelectorAll("#infoList details[open]")].map((d) => d.dataset.i));
  const eerste = !document.querySelector("#infoList details");
  $("infoList").innerHTML = INFO.map((c, i) => `
    <details class="info-card" data-i="${i}" ${(eerste && i === 0) || open.has(String(i)) ? "open" : ""}>
      <summary><span class="info-icon">${c.icon}</span><span class="info-title">${c.title}</span></summary>
      <ul>${c.items.map((t) => `<li>${t}</li>`).join("")}</ul>
    </details>`).join("");
}

/* ----- Snelknop: gelijk naar je trainingen ------------------------------ */
function renderNaarTrainingen() {
  const hero = document.querySelector("#listView .hero");
  if (!hero) return;
  let btn = document.getElementById("naarTrainingen");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "naarTrainingen";
    btn.type = "button";
    btn.className = "naar-trainingen";
    btn.addEventListener("click", naarTrainingen);
    hero.insertAdjacentElement("afterend", btn);
  }
  const cw = currentWeek();
  const laatste = PLAN[PLAN.length - 1].week;
  const volgende = flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done);
  const sub = volgende
    ? `Week ${cw} van ${laatste} · volgende: ${volgende.title.replace(/^[^\p{L}\d]+/u, "").trim()}`
    : `Week ${cw} van ${laatste} · bekijk je schema`;
  const emoji = (typeof CONFIG !== "undefined" && CONFIG.footEmoji) || "🏃";
  btn.setAttribute("aria-label", `Gelijk naar je trainingen. ${sub}`);
  btn.innerHTML = `<span class="nt-icoon" aria-hidden="true">${emoji}</span>` +
    `<span class="nt-tekst"><strong>Gelijk naar je trainingen</strong><small>${escapeHtml(sub)}</small></span>` +
    `<span class="nt-pijl" aria-hidden="true">↓</span>`;
}
function naarTrainingen() {
  const doel = document.querySelector(".week-card.is-current") || document.querySelector(".weeks");
  if (!doel) return;
  doel.classList.add("in");
  const bar = document.querySelector(".topbar");
  const y = doel.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 8;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function addJumpButton() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head || document.getElementById("jumpNow")) return;
  const btn = document.createElement("button");
  btn.id = "jumpNow";
  btn.type = "button";
  btn.className = "jump-now";
  btn.textContent = "Naar deze week ↓";
  btn.addEventListener("click", () =>
    document.querySelector(".week-card.is-current")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  head.insertAdjacentElement("afterend", btn);
}

/* ----- Extra's: begroeting, records, consistentie ------------------- */
function greetingWord() {
  const h = new Date().getHours();
  return h < 6 ? "Goedenacht" : h < 12 ? "Goedemorgen" : h < 18 ? "Goedemiddag" : "Goedenavond";
}
function renderGreeting() {
  const copy = document.querySelector(".hero-copy");
  if (!copy) return;
  let el = document.getElementById("heroGreeting");
  if (!el) {
    el = document.createElement("p");
    el.id = "heroGreeting";
    el.className = "hero-greeting";
    copy.insertBefore(el, copy.firstChild);
  }
  el.textContent = `${greetingWord()}, ${RUNNER.split(" ")[0]} 👋`;
}
function renderRecords(stats) {
  const anchor = document.querySelector(".weeks");
  if (!anchor) return;
  let sec = document.getElementById("recordsPanel");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "recordsPanel";
    sec.className = "panel reveal";
    anchor.parentNode.insertBefore(sec, anchor);
  }
  const pace = fmtPace(stats.bestPace);
  const longest = UNIT === "min"
    ? (stats.maxTime ? `${Math.round(stats.maxTime / 60)} min` : "–")
    : (stats.maxDist ? `${nlNum(stats.maxDist)} km` : "–");
  const totaalMin = stats.secs ? `${Math.round(stats.secs / 60)} min` : "–";
  const rows = UNIT === "min"
    ? [
        stats.bestPace ? ["⚡ Snelste tempo", pace] : ["✅ Trainingen gedaan", String(stats.done)],
        ["⏱️ Langste loop", longest],
        ["📊 Totaal gelopen", totaalMin],
        ["🔥 Langste reeks", String(stats.streak)],
      ]
    : [
        ["⚡ Snelste tempo", pace || "–"],
        ["🏔️ Verste loop", longest],
        ["📊 Totaal gelopen", `${nlNum(Math.round(stats.km * 10) / 10)} km`],
        ["🔥 Langste reeks", String(stats.streak)],
      ];
  sec.innerHTML = `<h3 class="panel-head">Jouw records</h3>
    <div class="records">${rows.map(([l, v]) =>
      `<div class="record"><span class="record-val">${v}</span><span class="record-label">${l}</span></div>`).join("")}</div>`;
}
function renderConsistency() {
  const grid = document.querySelector(".stats-grid");
  if (!grid) return;
  let sec = document.getElementById("consistencyStrip");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "consistencyStrip";
    sec.className = "panel consistency-panel reveal";
    grid.parentNode.insertBefore(sec, grid.nextSibling);
  }
  const todayIso = isoDate(new Date());
  const cw = currentWeek();
  let done = 0, total = 0;
  const cols = PLAN.map((w) => {
    const cells = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const dIso = isoDate(sessionDate(w.week, s.day));
      total++;
      if (e.done) done++;
      const cls = e.done ? "is-done" : dIso < todayIso ? "is-missed" : "is-todo";
      return `<span class="ccell ${cls}${dIso === todayIso ? " is-today" : ""}" title="Week ${w.week} \u00b7 ${s.dayLabel}"></span>`;
    }).join("");
    return `<div class="cweek${w.week === cw ? " is-current" : ""}"><div class="ccells">${cells}</div><span class="cweek-no">${w.week}</span></div>`;
  }).join("");
  const pct = total ? Math.round((done / total) * 100) : 0;
  sec.innerHTML = `
    <h3 class="panel-head">Consistentie <span class="panel-sub">elk blokje is een training</span></h3>
    <div class="cweeks">${cols}</div>
    <div class="cons-foot">
      <div class="cons-legend"><span><i class="ck ck-done"></i>afgerond</span><span><i class="ck ck-missed"></i>gemist</span><span><i class="ck ck-todo"></i>komt nog</span></div>
      <span class="cons-score"><strong>${done}/${total}</strong> gedaan \u00b7 ${pct}%</span>
    </div>`;
}

/* ----- Schema opschuiven (drukke week) ------------------------------ */
const NL_MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
function weekOffset() { return (log && log.__weekOffset) || 0; }
function schedStartMs() { return START_DATE.getTime() + weekOffset() * 7 * 864e5; }
function weekDateLabel(w) {
  if (!weekOffset()) return w.dates;
  const mon = dateAtDay((w.week - 1) * 7), sun = dateAtDay((w.week - 1) * 7 + 6);
  return `${mon.getDate()} ${NL_MND[mon.getMonth()]}–${sun.getDate()} ${NL_MND[sun.getMonth()]}`;
}
function renderShiftControl() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head) return;
  let el = document.getElementById("shiftControl");
  if (!el) {
    el = document.createElement("div");
    el.id = "shiftControl";
    el.className = "shift-control reveal";
    head.insertAdjacentElement("afterend", el);
  }
  const off = weekOffset();
  const wk = (n) => `${n} week${n > 1 ? "en" : ""}`;
  el.innerHTML = off > 0
    ? `<div class="shift-copy"><strong>Schema ${wk(off)} opgeschoven</strong><span>Je hele schema loopt nu ${wk(off)} langer. Niks staat op gemist.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Nog een week</button><button id="shiftReset" type="button" class="ghost">Ongedaan maken</button></div>`
    : `<div class="shift-copy"><strong>Drukke week gehad?</strong><span>Schuif je hele schema een week op, dan raak je niks kwijt.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Schuif 1 week op ↦</button></div>`;
  el.querySelector("#shiftMore").addEventListener("click", () => {
    if (!confirm("Je hele schema een week opschuiven?\n\nAlle trainingen schuiven mee. Je kunt dit altijd terugzetten.")) return;
    log.__weekOffset = weekOffset() + 1; saveLog(); renderAll();
    toast("Schema een week opgeschoven 📅");
  });
  const rs = el.querySelector("#shiftReset");
  if (rs) rs.addEventListener("click", () => {
    log.__weekOffset = 0; saveLog(); renderAll();
    toast("Opschuiven ongedaan gemaakt");
  });

  /* Duidelijke melding bovenaan: een per ongeluk verschoven schema moet je
     meteen zien, niet pas als je ver naar beneden scrollt. */
  const hero = document.querySelector(".hero");
  let notice = document.getElementById("shiftNotice");
  if (off > 0 && hero) {
    if (!notice) {
      notice = document.createElement("div");
      notice.id = "shiftNotice";
      notice.className = "shift-notice";
      hero.insertAdjacentElement("afterend", notice);
    }
    notice.innerHTML = `<div class="shift-copy"><strong>\u{1F4C5} Je schema staat ${wk(off)} opgeschoven</strong><span>Daardoor sta je ${wk(off)} eerder in je schema dan de kalender. Klopt dat niet? Zet het gewoon terug.</span></div><div class="shift-btns"><button id="noticeReset" type="button">Zet terug</button></div>`;
    notice.querySelector("#noticeReset").addEventListener("click", () => {
      log.__weekOffset = 0; saveLog(); renderAll();
      toast("Schema teruggezet \u{1F4C5}");
    });
  } else if (notice) {
    notice.remove();
  }
}

function renderAll() {
  const stats = computeStats();
  renderHero(stats);
  renderNaarTrainingen();
  renderStats(stats);
  renderGreeting();
  renderConsistency();
  renderNextUp();
  renderPlanning();
  renderChart();
  renderZones();
  renderWeeks();
  addJumpButton();
  renderShiftControl();
  renderBadges(stats);
  renderRecords(stats);
  renderInfo();
  observeReveals();
}

/* ----- Detailweergave ------------------------------------------------ */
function openDetail(week, day) {
  const w = PLAN.find((x) => x.week === week);
  const s = w.sessions.find((x) => x.day === day);
  /* Alleen de wedstrijd zelf is een wedstrijd, niet de andere trainingen in die week. */
  const isRaceDetail = (w.race || w.tuneup || w.finish) && s.day === w.sessions[w.sessions.length - 1].day;
  const id = sid(week, day);
  const e = log[id] || {};
  const z = zoneByKey[s.zone];
  const enteredTime = durationParts(e.time);

  $("detailTitle").textContent = `Week ${week} · ${s.dayLabel}`;
  $("detailBody").innerHTML = `
    <div class="detail-hero zone-${s.zone}">
      <span class="detail-kind">${s.kind} · ${nlNum(s[UNIT])} ${UNIT_LABEL}</span>
      <h2>${s.title}</h2>
      <p class="detail-goal">${s.goal}</p>
      <span class="detail-zone">${z.name} · ${z.info}</span>
    </div>

    <div class="coach-bubble">
      <div class="coach-ava">
        <img src="${CONFIG.coachPhoto}" alt="${CONFIG.coachName}" onerror="this.style.display='none'">
        <span>${COACH_INITIAL}</span>
      </div>
      <div class="coach-text">
        <strong>${CONFIG.coachName} <span class="coach-handle">${CONFIG.coachHandle}</span></strong>
        <p>${coachLine(s.zone)}</p>
      </div>
    </div>

    <section class="detail-block why">
      <h4>${isRaceDetail ? (s.kind === "Testloop" ? "Waarom deze testloop" : w.finish ? "Waarom deze mijlpaal" : "Waarom deze wedstrijd") : "Waarom deze training"}</h4>
      <p>${s.why || WHY[s.zone] || ""}</p>
    </section>

    <section class="detail-block">
      <h4>Opbouw</h4>
      <ol class="block-list">${s.blocks.map((b) => `<li>${b}</li>`).join("")}</ol>
    </section>

    <section class="detail-block">
      <h4>${isRaceDetail ? (s.kind === "Testloop" ? "Invullen na je testloop" : w.finish ? "Invullen na je mijlpaal" : "Invullen na de wedstrijd") : "Invullen na de training"}</h4>
      <div class="form-grid">
        <label>Afstand (km)
          <input id="fDistance" type="text" inputmode="decimal" placeholder="bv. 6,2" value="${escapeHtml(e.distance ?? "")}">
        </label>
        <label>Tijd
          <span class="duration-input">
            <input id="fTimeMinutes" type="number" inputmode="numeric" min="0" max="999" placeholder="36" value="${enteredTime.minutes || ""}" aria-label="Minuten">
            <span>min</span>
            <input id="fTimeSeconds" type="number" inputmode="numeric" min="0" max="59" placeholder="30" value="${enteredTime.seconds || ""}" aria-label="Seconden">
            <span>sec</span>
          </span>
        </label>
        <label class="full">Gemiddeld tempo
          <output id="fPace" class="pace-out">${fmtPace(paceSeconds(e.distance, e.time)) || "–"}</output>
        </label>
        <label>Hartslag (bpm)
          <input id="fHr" type="number" inputmode="numeric" placeholder="bv. 152" value="${escapeHtml(e.hr ?? "")}">
        </label>
        <label>Gevoel / zwaarte
          <select id="fFeel">
            ${["", "1 · heel licht", "2 · licht", "3 · prima", "4 · pittig", "5 · zwaar"]
              .map((o) => `<option value="${o}" ${String(e.feel ?? "") === o ? "selected" : ""}>${o || "Kies…"}</option>`).join("")}
          </select>
        </label>
        <label class="full">Notitie
          <textarea id="fNote" rows="2" placeholder="Hoe ging het?">${escapeHtml(e.note ?? "")}</textarea>
        </label>
      </div>
    </section>

    <div class="detail-actions">
      <button id="toggleDone" class="btn-primary ${e.done ? "is-done" : ""}">${e.done ? "✓ Gedaan" : "Markeer als gedaan"}</button>
      <button id="saveSession" class="btn-ghost">Opslaan</button>
    </div>`;

  const readTime = () => {
    if (!$("fTimeMinutes").value && !$("fTimeSeconds").value) return "";
    return durationValue($("fTimeMinutes").value, $("fTimeSeconds").value);
  };
  const recalc = () => ($("fPace").textContent = fmtPace(paceSeconds($("fDistance").value, readTime())) || "–");
  $("fDistance").addEventListener("input", recalc);
  $("fTimeMinutes").addEventListener("input", recalc);
  $("fTimeSeconds").addEventListener("input", () => {
    if (+$("fTimeSeconds").value > 59) $("fTimeSeconds").value = "59";
    recalc();
  });

  const collect = () => ({
    ...log[id],
    distance: $("fDistance").value.trim(),
    time: readTime(),
    hr: $("fHr").value.trim(),
    feel: $("fFeel").value,
    note: $("fNote").value.trim(),
  });

  $("saveSession").addEventListener("click", () => {
    log[id] = collect(); saveLog();
    toast("Opgeslagen 💾");
    closeDetail();
  });
  $("toggleDone").addEventListener("click", () => {
    const cur = collect();
    cur.done = !cur.done;
    log[id] = cur; saveLog();
    if (cur.done) {
      celebrate();
      toast(!isRaceDetail
        ? DONE[Math.floor(Math.random() * DONE.length)]
        : w.race
          ? "🏅 Rotterdam uitgelopen! Wat een strijder, Jorne!"
          : "🎯 Testloop gedaan! Vul je tijd in, dan stel ik je tempo bij.");
    }
    closeDetail();
  });

  showView("detail");
}

function closeDetail() { renderAll(); showView("list"); }

function showView(name) {
  const list = $("listView"), detail = $("detailView"), back = $("backButton");
  if (name === "detail") {
    list.classList.add("hidden");
    detail.classList.remove("hidden");
    requestAnimationFrame(() => detail.classList.add("is-in"));
    back.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    detail.classList.remove("is-in");
    back.classList.add("hidden");
    setTimeout(() => {
      detail.classList.add("hidden");
      list.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, 280);
  }
}

/* ----- Invliegende beelden -------------------------------------------- */
let io, initialRevealDone = false;
function observeReveals() {
  // Na de eerste keer: nieuw getekende blokken meteen tonen (geen her-animatie bij navigeren)
  if (initialRevealDone) {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    return;
  }
  io = io || new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

/* ----- Toast ----------------------------------------------------------- */
let toastT;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ----- Confetti --------------------------------------------------------- */
function celebrate() {
  const cv = $("confetti");
  const ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const cs = getComputedStyle(document.documentElement);
  const colors = ["--volt", "--flame", "--pastel-blue", "--violet"]
    .map((v) => cs.getPropertyValue(v).trim()).filter(Boolean).concat("#ffffff");
  const parts = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2, y: innerHeight / 3,
    vx: (Math.random() - 0.5) * 14, vy: Math.random() * -16 - 4,
    s: Math.random() * 7 + 4, c: colors[(Math.random() * colors.length) | 0],
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
  }));
  let frame = 0;
  (function loop() {
    frame++;
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach((p) => {
      p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      ctx.restore();
    });
    if (frame < 120) requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ================================================================== *
 *  Init
 * ================================================================== */
/* Branding uit CONFIG zetten (zodat templaten makkelijk is) */
document.title = `${CONFIG.appName}, ${CONFIG.coachHandle}`;
if ($("appName")) $("appName").textContent = CONFIG.appName;
if ($("brandHandle")) $("brandHandle").textContent = CONFIG.coachHandle;
if ($("footCredit")) {
  $("footCredit").innerHTML =
    `<span class="catch">${CONFIG.catchphrase}</span>` +
    `Coaching door ${CONFIG.coachName} · TikTok <strong>${CONFIG.coachHandle}</strong> ${CONFIG.footEmoji || "🏃\u200d♀️"}`;
}

function setPlanningForm(open) {
  const form = $("planningForm");
  const toggle = $("togglePlanningForm");
  form.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "× Sluiten" : "＋ Toevoegen";
  if (open && !$("planStart").value) $("planStart").value = isoDate(new Date());
}

$("togglePlanningForm").addEventListener("click", () => {
  setPlanningForm($("planningForm").classList.contains("hidden"));
});
$("cancelPlanning").addEventListener("click", () => setPlanningForm(false));
$("planningForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const start = $("planStart").value;
  const end = $("planEnd").value || start;
  if (end < start) {
    toast("De einddatum ligt vóór de startdatum");
    return;
  }
  const entry = {
    id: `plan-${Date.now()}`,
    type: $("planType").value,
    title: $("planTitle").value.trim(),
    start,
    end,
    note: $("planNote").value.trim(),
  };
  log.__planning = [...planningEntries(), entry];
  saveLog();
  $("planningForm").reset();
  setPlanningForm(false);
  renderAll();
  toast("Toegevoegd aan je schema 🗓️");
});

$("backButton").addEventListener("click", closeDetail);
$("resetButton").addEventListener("click", () => {
  if (confirm("Alle ingevulde voortgang wissen?")) { log = {}; saveLog(); renderAll(); toast("Voortgang gewist"); }
});

/* ----- Back-up: exporteren / importeren ------------------------------- */
function downloadJSON(filename, obj) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function downloadText(filename, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function icsEscape(value) {
  return String(value || "")
    .replaceAll("\\", "\\\\")
    .replaceAll(/\r?\n/g, "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}

function icsDay(value) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : value;
  return isoDate(date).replaceAll("-", "");
}

function addDays(value, amount) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : new Date(value);
  date.setDate(date.getDate() + amount);
  return date;
}

function calendarFile() {
  const stamp = new Date().toISOString().replaceAll(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "PRODID:-//bartlopen//Run Coach//NL",
    `X-WR-CALNAME:${icsEscape(CONFIG.appName)} · ${icsEscape(RUNNER)}`,
  ];
  flatSessions.forEach((session) => {
    const date = sessionDate(session.week, session.day);
    const z = zoneByKey[session.zone];
    lines.push(
      "BEGIN:VEVENT",
      `UID:${sid(session.week, session.day)}-${icsDay(date)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(date)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(date, 1))}`,
      `SUMMARY:${icsEscape(`${CONFIG.footEmoji || "🏃\u200d♀️"} ${session.title}`)}`,
      `DESCRIPTION:${icsEscape(`${nlNum(session[UNIT])} ${UNIT_LABEL} · ${z.name}\n${session.goal}\n\n${session.blocks.join("\n")}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  planningEntries().forEach((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${icsEscape(entry.id)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(entry.start)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(entry.end || entry.start, 1))}`,
      `SUMMARY:${icsEscape(`${meta.icon} ${entry.title}`)}`,
      `DESCRIPTION:${icsEscape(`${entry.note ? `${entry.note}\n\n` : ""}Coachadvies: ${meta.advice}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return `${lines.join("\r\n")}\r\n`;
}
$("exportBtn").addEventListener("click", () => {
  downloadJSON(`${CONFIG.appName.replace(/\s+/g, "-")}-voortgang.json`, {
    app: "bartlopen-runcoach", storeKey: STORE_KEY, runner: RUNNER,
    exportedAt: new Date().toISOString(), log,
  });
  toast("Back-up opgeslagen ⬇︎");
});
$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const incoming = data && data.log ? data.log : data;
      if (!incoming || typeof incoming !== "object") throw new Error("ongeldig");
      log = { ...log, ...incoming };
      saveLog(); renderAll();
      toast("Back-up geladen ⬆︎, welkom terug!");
    } catch {
      toast("Kon dit bestand niet lezen");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

$("calendarBtn").addEventListener("click", () => {
  downloadText(`${CONFIG.appName.replace(/\s+/g, "-")}-schema.ics`, calendarFile(), "text/calendar;charset=utf-8");
  toast("Agenda-bestand staat klaar 🗓️");
});

$("pdfBtn").addEventListener("click", () => {
  document.body.classList.add("print-schema");
  const cleanup = () => document.body.classList.remove("print-schema");
  window.addEventListener("afterprint", cleanup, { once: true });
  window.print();
  setTimeout(cleanup, 1500);
});

/* Alles tekenen */
renderAll();
renderLaatstOpgeslagen();
herstelUitBackup();
/* Na de intro-animatie geen her-fade meer; failsafe die alles zeker toont */
setTimeout(() => { initialRevealDone = true; }, 900);
setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in")), 1600);

/* Intro-splash netjes weg laten faden (tikken slaat 'm over) */
(function () {
  const splash = $("splash");
  if (!splash) return;
  const hide = () => splash.classList.add("gone");
  setTimeout(hide, 1100);
  splash.addEventListener("click", hide);
  setTimeout(() => splash.remove(), 1700);
})();

/* Service worker voor offline gebruik (alleen op http/https, niet via file://) */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  /* Auto-verversen: nieuwe versie neemt over -> pagina herlaadt zichzelf een keer */
  const hadController = !!navigator.serviceWorker.controller;
  let autoReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || autoReloaded) return;
    autoReloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

/* Vraag de browser om je voortgang echt te bewaren. Zonder dit mag een
   browser opgeslagen gegevens opruimen als er ruimte nodig is, en dan ben
   je je afgevinkte trainingen kwijt. */
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persisted()
    .then((al) => (al ? true : navigator.storage.persist()))
    .catch(() => {});
}
