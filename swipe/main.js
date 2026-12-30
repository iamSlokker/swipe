// The TV picks the films from your own server, shows a code, and keeps the score itself: there is no server of ours.
// Two free public relays only pass the messages on. The TV speaks to the phones through ntfy.sh (which keeps a message for twelve hours,
// so a phone that joins late still gets the films); the phones answer through ppng.io (a web page may not post to ntfy.sh).
// What goes through them: the films of the round (name, year, rating, plot and IMDb number) and the numbers of the ones a phone liked.
// Nobody's name, account or address.

const WORDS = {
  en: { one: "Scan the code with both phones", two: "Swipe right on films you'd watch", three: "The first one you both like opens here", any: "Anything", from: "Choose from", phone: "Phone {n}", films: "{seen} of {all}", wait: "Waiting for a second phone", scan: "Waiting for your phones", match: "You both like it", matches: "You both like these", oneAll: "Scan the code with every phone", threeAll: "The first one you all like opens here", matchAll: "You all like it", matchesAll: "You all like these", again: "New round", shows: "Shows", min: "min", picking: "Picking films…", none: "There are too few films in here. Choose something else.", off: "The relay doesn't answer. Try again in a minute.", type: "No camera? Open {page} and type {code}" },
  de: { one: "Scannt den Code mit beiden Handys", two: "Wischt nach rechts, was ihr sehen würdet", three: "Der erste, den ihr beide mögt, öffnet sich hier", any: "Egal was", from: "Auswählen aus", phone: "Handy {n}", films: "{seen} von {all}", wait: "Warte auf ein zweites Handy", scan: "Warte auf eure Handys", match: "Den mögt ihr beide", matches: "Die mögt ihr beide", oneAll: "Scannt den Code mit allen Handys", threeAll: "Der erste, den ihr alle mögt, öffnet sich hier", matchAll: "Den mögt ihr alle", matchesAll: "Die mögt ihr alle", again: "Neue Runde", shows: "Serien", min: "Min.", picking: "Suche Filme aus…", none: "Hier sind zu wenige Filme. Wählt etwas anderes.", off: "Die Vermittlung antwortet nicht. Versucht es in einer Minute noch einmal.", type: "Ohne Kamera? {page} öffnen und {code} eingeben" },
  es: { one: "Escanead el código con los dos móviles", two: "Deslizad a la derecha lo que veríais", three: "La primera que os guste a los dos se abre aquí", any: "Lo que sea", from: "Elegir de", phone: "Móvil {n}", films: "{seen} de {all}", wait: "Esperando otro móvil", scan: "Esperando vuestros móviles", match: "Os gusta a los dos", matches: "Os gustan a los dos", oneAll: "Escanead el código con todos los móviles", threeAll: "La primera que os guste a todos se abre aquí", matchAll: "Os gusta a todos", matchesAll: "Os gustan a todos", again: "Otra ronda", shows: "Series", min: "min", picking: "Eligiendo películas…", none: "Aquí hay muy pocas películas. Elegid otra cosa.", off: "El repetidor no responde. Probad de nuevo en un minuto.", type: "¿Sin cámara? Abrid {page} y escribid {code}" },
  fr: { one: "Scannez le code avec les deux téléphones", two: "Glissez à droite ce que vous regarderiez", three: "Le premier qui vous plaît à tous les deux s’ouvre ici", any: "Peu importe", from: "Choisir dans", phone: "Téléphone {n}", films: "{seen} sur {all}", wait: "En attente d’un deuxième téléphone", scan: "En attente de vos téléphones", match: "Il vous plaît à tous les deux", matches: "Ils vous plaisent à tous les deux", oneAll: "Scannez le code avec tous les téléphones", threeAll: "Le premier qui vous plaît à tous s’ouvre ici", matchAll: "Il vous plaît à tous", matchesAll: "Ils vous plaisent à tous", again: "Nouvelle partie", shows: "Séries", min: "min", picking: "Choix des films…", none: "Il y a trop peu de films ici. Choisissez autre chose.", off: "Le relais ne répond pas. Réessayez dans une minute.", type: "Pas de caméra ? Ouvrez {page} et tapez {code}" },
  it: { one: "Scansionate il codice con entrambi i telefoni", two: "Scorrete a destra ciò che guardereste", three: "Il primo che piace a entrambi si apre qui", any: "Qualsiasi cosa", from: "Scegli da", phone: "Telefono {n}", films: "{seen} di {all}", wait: "In attesa di un altro telefono", scan: "In attesa dei vostri telefoni", match: "Piace a tutti e due", matches: "Piacciono a tutti e due", oneAll: "Scansionate il codice con tutti i telefoni", threeAll: "Il primo che piace a tutti si apre qui", matchAll: "Piace a tutti", matchesAll: "Piacciono a tutti", again: "Nuovo giro", shows: "Serie", min: "min", picking: "Scelgo i film…", none: "Qui ci sono troppo pochi film. Scegliete altro.", off: "Il relay non risponde. Riprovate tra un minuto.", type: "Senza fotocamera? Aprite {page} e scrivete {code}" },
  pt: { one: "Leiam o código com os dois telemóveis", two: "Deslizem para a direita o que veriam", three: "O primeiro de que os dois gostarem abre aqui", any: "Qualquer coisa", from: "Escolher de", phone: "Telemóvel {n}", films: "{seen} de {all}", wait: "À espera de outro telemóvel", scan: "À espera dos telemóveis", match: "Os dois gostam", matches: "Os dois gostam destes", oneAll: "Leiam o código com todos os telemóveis", threeAll: "O primeiro de que todos gostarem abre aqui", matchAll: "Todos gostam", matchesAll: "Todos gostam destes", again: "Nova ronda", shows: "Séries", min: "min", picking: "A escolher filmes…", none: "Há poucos filmes aqui. Escolham outra coisa.", off: "O serviço de ligação não responde. Tentem de novo daqui a um minuto.", type: "Sem câmara? Abram {page} e escrevam {code}" },
  hi: { one: "दोनों फ़ोन से कोड स्कैन करें", two: "जो फ़िल्म देखेंगे, उसे दाएँ स्वाइप करें", three: "जो पहली दोनों को पसंद आए, वह यहाँ खुलेगी", any: "कुछ भी", from: "यहाँ से चुनें", phone: "फ़ोन {n}", films: "{all} में से {seen}", wait: "दूसरे फ़ोन का इंतज़ार", scan: "आपके फ़ोन का इंतज़ार", match: "दोनों को पसंद है", matches: "ये दोनों को पसंद हैं", oneAll: "सभी फ़ोन से कोड स्कैन करें", threeAll: "जो पहली सबको पसंद आए, वह यहाँ खुलेगी", matchAll: "यह सबको पसंद है", matchesAll: "ये सबको पसंद हैं", again: "नया राउंड", shows: "शो", min: "मिनट", picking: "फ़िल्में चुन रहे हैं…", none: "यहाँ बहुत कम फ़िल्में हैं। कुछ और चुनें।", off: "रिले जवाब नहीं दे रहा। एक मिनट बाद फिर कोशिश करें।", type: "कैमरा नहीं? {page} खोलें और {code} लिखें" },
};
const words = WORDS[app.language.slice(0, 2)] ?? WORDS.en;
const put = (text, values) => text.replace(/\{(\w+)\}/g, (_, name) => values[name]);
const wait = ms => new Promise(done => setTimeout(done, ms));
const MANY = 40;          // films in one round
const FIELDS = "Overview,Genres,ProviderIds,CommunityRating";
const RELAY = "https://ntfy.sh/";                                   // the TV speaks here; keeps a message for twelve hours
const DOOR = "https://ppng.io/";                                    // the phones answer here: the question waits until a phone speaks
const PAGE = "https://iamslokker.github.io/swipe/";                 // the page for the phones; the setting can name another one
const QR = "https://api.qrserver.com/v1/create-qr-code/?size=444x444&margin=0&ecc=M&data=";   // draws the code
const LETTERS = "abcdefghjkmnpqrstuvwxyz23456789";
const PART = 3400;        // the relay takes 4,096 bytes in one message
let room = null;          // {code, deck, phones, told}
let films = new Map();    // the round's films by ID, as your server gave them
let order = [];           // their IDs in the order the phones have them
let matches = [];         // IDs, the newest first
let from = "";            // the library that was chosen, empty for anything
let places = null;        // the libraries with films or shows
let visible = false;      // our page is on the screen
let round = 0;            // changes whenever other films are chosen
let ears = false;         // somebody is already listening at the door
let ticking = false;

const page = () => ((app.settings.get("page") ?? "").trim() || PAGE).replace(/#.*$/, "");
const topic = () => "swipe-together-" + room.code;
const bytes = text => { let n = 0; for (const c of text) { const p = c.codePointAt(0); n += p < 0x80 ? 1 : p < 0x800 ? 2 : p < 0x10000 ? 3 : 4; } return n; };

async function say(message) {
  const told = await (await fetch(RELAY + topic(), { method: "POST", body: JSON.stringify(message) })).json();
  if (!told.id) throw new Error(told.error ?? "not taken");
}
const shuffle = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
const items = async query => (await app.jellyfin("/Items", { recursive: true, filters: "IsUnplayed", fields: FIELDS, ...query }))?.Items ?? [];

async function libraries() {
  if (!places) places = ((await app.jellyfin("/UserViews"))?.Items ?? []).filter(v => ["movies", "tvshows", undefined, null, "", "mixed"].includes(v.CollectionType));
  return places;
}

// Films nobody here has seen, of at least 70 minutes, that have a poster on the phone and are really out: not newer than ten weeks, unless the library
// is for new ones at home.
async function choose(place) {
  const long = new Date(Date.now() - 70 * 86400000).toISOString(), all = await libraries(), known = new Set(), good = [];
  const take = (list, fresh) => { for (const f of list) if (!known.has(f.Id) && known.add(f.Id) && f.ProviderIds?.Imdb && !f.UserData?.Played && (f.CommunityRating ?? 0) >= 6 && !(f.Type === "Movie" && f.RunTimeTicks && f.RunTimeTicks < 42e9) && f.PremiereDate && (fresh || f.PremiereDate < long)) good.push(f); };
  const isNew = v => /digital|new release|neuheit|lançament|estren|sorties/i.test(v.Name);
  if (place) {
    const v = all.find(p => p.Id === place);
    for (const list of await Promise.all([0, 100].map(startIndex => items({ parentId: place, includeItemTypes: "Movie,Series", limit: 100, startIndex }).catch(() => [])))) take(list, isNew(v));
  } else if (all.length <= 4) {
    take(await items({ includeItemTypes: "Movie", sortBy: "Random", limit: 150 }), false);   // an ordinary server mixes them itself
  } else {
    const some = shuffle(all.filter(p => p.CollectionType !== "tvshows" && !/trend|popular|beliebt/i.test(p.Name))).slice(0, 8);   // four at a time, so the code is there soon
    for (let i = 0; i < some.length && good.length < 90; i += 4) (await Promise.all(some.slice(i, i + 4).map(v => items({ parentId: v.Id, includeItemTypes: "Movie", limit: 60 }).catch(() => [])))).forEach((list, j) => take(list, isNew(some[i + j])));
  }
  return shuffle(good).slice(0, MANY);
}

const short = (text, most) => (text.length > most ? text.slice(0, most - 1).replace(/\s+\S*$/, "") + "…" : text);
const forPhone = f => ({ title: f.Name, year: f.ProductionYear, imdb: f.ProviderIds.Imdb, genres: (f.Genres ?? []).slice(0, 2), rating: f.CommunityRating ? Math.round(f.CommunityRating * 10) / 10 : undefined, minutes: Math.round((f.RunTimeTicks ?? 0) / 6e8) || undefined, plot: short(f.Overview ?? "", 260) });
const facts = f => [f.ProductionYear, f.RunTimeTicks ? `${Math.round(f.RunTimeTicks / 6e8)} ${words.min}` : "", (f.Genres ?? []).slice(0, 2).join(", "), f.CommunityRating ? `★ ${f.CommunityRating.toFixed(1)}` : ""].filter(Boolean).join("  ·  ");
// The films in as few messages as the relay's size allows.
function parts(list) {
  const all = [[]]; let size = 60;
  for (const f of list) { const n = bytes(JSON.stringify(f)) + 1; if (size + n > PART && all.at(-1).length) { all.push([]); size = 60; } all.at(-1).push(f); size += n; }
  return all;
}

async function begin(place) {
  const mine = ++round;
  from = place; matches = []; app.set({ view: "code", note: words.picking, busy: "yes" }); app.refresh("places"); app.refresh("matches");
  try {
    const list = await choose(place);
    if (mine !== round) return;
    if (list.length < 8) return app.set({ note: words.none, busy: "" });
    if (!room) { room = { code: Array.from({ length: 8 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join(""), deck: 0, phones: new Map(), told: "" }; app.refresh("phones"); }
    films = new Map(list.map(f => [f.Id, f])); order = list.map(f => f.Id); room.deck++;
    for (const p of room.phones.values()) { p.seen = 0; p.likes = new Set(); }
    const send = parts(list.map(forPhone));
    for (let i = 0; i < send.length; i++) await say({ k: "deck", n: room.deck, i, of: send.length, films: send[i] });
    room.told = ""; await tell();
    if (mine !== round) return;
    console.log(`room ${room.code}, round ${room.deck}: ${list.length} films in ${send.length} messages from ${place ? places.find(p => p.Id === place)?.Name : "anywhere"}`);
    app.set({ qr: QR + encodeURIComponent(page() + "#" + room.code), busy: "", back: app.image(list.find(f => f.BackdropImageTags?.length) ?? list[0], "Backdrop") });
    status(); listen();
  } catch (e) {
    console.warn("no room: " + e.message);
    if (mine === round) app.set({ note: words.off, busy: "" });
  }
}

// Who takes part: a phone whose page is open (it says so every minute or two), and one that swiped in this round and was then put
// away. What that one answered still counts, its yes and its no; it just doesn't hold the others up over films it never saw. A page
// that was opened and closed again without a swipe is forgotten, so the same phone never counts twice for long.
const OPEN = 150;         // seconds without a word after which a page counts as closed
function party() {
  const now = Date.now() / 1000;
  for (const [name, p] of room.phones) { p.here = p.last > now - OPEN; if (!p.here && !p.seen) room.phones.delete(name); }
  return [...room.phones.values()];
}
// "n" tells the page how many phones to make room for: one or two get a pill with words, three to eight a row of small phones.
// With three or more the words say "all" where they said "both".
function status() {
  const n = room ? party().length : 0, all = n > 2;
  app.set({
    n: String(n), one: all ? words.oneAll : words.one, three: all ? words.threeAll : words.three,
    heading: matches.length > 1 ? (all ? words.matchesAll : words.matches) : all ? words.matchAll : words.match,
    note: n > 1 ? "" : `${n ? words.wait : words.scan}\n${put(words.type, { page: page().replace(/^https?:\/\/|\/$/g, ""), code: room?.code ?? "" })}`,
  });
}

// The phones get the state of the room whenever it changes: {k: "st", n: the round, phones: how many, matches: [numbers of the films]}.
async function tell() {
  const state = JSON.stringify({ k: "st", n: room.deck, phones: party().length, matches: matches.map(id => order.indexOf(id)) });
  if (state === room.told) return;
  room.told = state;
  try { await say(JSON.parse(state)); } catch (e) { room.told = ""; console.warn("not told: " + e.message); }
}
// A phone tells where it is: {p: its own made-up name, n: the round, seen: how many, likes: [numbers of the films]}. With "bye: true"
// its page is being closed: what it says still counts, and it no longer holds the others up.
function take(m) {
  if (!m || typeof m.p !== "string" || !m.p || m.p.length > 24) return false;
  let p = room.phones.get(m.p);
  if (!p) {
    if (m.bye) return false;
    if (room.phones.size >= 8 && party().length >= 8) {   // eight is the most: a new one takes the place of the one that has been away longest
      const away = [...room.phones].filter(([, q]) => !q.here).sort((x, y) => x[1].last - y[1].last)[0];
      if (!away) return false;
      room.phones.delete(away[0]);
    }
    p = { seen: 0, likes: new Set() }; room.phones.set(m.p, p);
  }
  p.last = m.bye ? 0 : Date.now() / 1000;
  if (m.n === room.deck && Array.isArray(m.likes)) { p.seen = Math.max(0, Math.min(order.length, m.seen | 0)); p.likes = new Set(m.likes.filter(i => Number.isInteger(i) && i >= 0 && i < order.length)); }
  return true;
}
// After anything changed: the lists on the TV, a match, and the news for the phones.
// A match is a film that at least two phones like, that nobody said no to, and that nobody whose page is open has yet to answer.
// (A phone goes through the films in order, so it has answered film i when it has seen more than i films.)
async function look() {
  const all = party();
  const news = order.filter((id, i) => !matches.includes(id) && all.filter(p => p.likes.has(i)).length > 1 && all.every(p => p.likes.has(i) || (!p.here && i >= p.seen)));
  if (news.length) { matches = [...news.reverse(), ...matches]; console.log("match: " + films.get(matches[0]).Name); app.refresh("matches"); }
  app.refresh("phones"); status();
  if (news.length && visible) app.set("view", "match");
  await tell();
}
// Waits at the door for whatever a phone says next. One question at a time; it is answered the moment a phone speaks.
// RealFin gives up a question after 30 seconds: that is no fault, the next one follows at once. Anything else waits longer each time.
async function listen() {
  if (ears) return;
  ears = true;
  let fails = 0;
  while (visible && room) {
    let heard = false, quiet = false;
    try { heard = take(JSON.parse(await (await fetch(DOOR + topic())).text())); } catch (e) { quiet = /time/i.test(e.message); if (!quiet && fails === 0) console.warn("door: " + e.message); }
    if (heard) { fails = 0; await look(); } else if (quiet) { fails = 0; await wait(200); } else await wait(Math.min(1000 * ++fails, 10000));
  }
  ears = false;
}
// A page that was closed is noticed here, without anybody saying anything.
async function tick() {
  if (ticking) return;
  ticking = true;
  while (visible) { await wait(30000); if (visible && room && app.get("busy") !== "yes") { const n = JSON.stringify(party().map(p => p.here)); if (n !== room.seen) { room.seen = n; await look(); } } }
  ticking = false;
}

app.list("places", async () => {
  const all = await libraries().catch(() => []);
  return [{ id: "", title: words.any, watched: !from }, ...all.map(v => ({ id: v.Id, title: v.CollectionType === "tvshows" && all.some(o => o !== v && o.Name === v.Name) ? `${v.Name} · ${words.shows}` : v.Name, watched: v.Id === from }))];
}, { onSelect: item => begin(item.id) });
// Numbered in the order they came. "watched" says that the page is open right now.
app.list("phones", () => (room ? party().map((p, i) => ({ id: String(i + 1), title: put(words.phone, { n: i + 1 }), meta: String(i + 1), label2: put(words.films, { seen: p.seen, all: order.length }), progress: order.length ? p.seen / order.length : 0, watched: p.here })) : []));
// The list keeps its selection from the last round, and that was on "New round". So between two matches it holds one
// thing nobody sees, and "New round" has another name each round: the next match then starts on the film.
app.list("matches", () => (matches.length ? [
  ...matches.map(id => films.get(id)).map(f => ({ id: f.Id, title: f.Name, label2: facts(f), plot: f.Overview ?? "", thumb: app.image(f, "Primary"), fanart: app.image(f, "Backdrop"), logo: app.image(f, "Logo") })),
  { id: "again-" + room.deck, title: words.again, favorite: true },
] : [{ id: "nothing", title: "" }]), { onSelect: item => (item.id.startsWith("again-") ? begin(from) : item.id === "nothing" ? undefined : app.details(item.id)) });

app.set({ one: words.one, two: words.two, three: words.three, from: words.from, view: "code", n: "0" });
app.on("open", () => {
  if (visible) return;
  visible = true;
  if (!room || !films.size) begin(from); else { app.set("view", matches.length ? "match" : "code"); listen(); }
  tick();
});
app.on("close", () => { visible = false; });
