// The TV picks the films from your own server, shows a code, and keeps the score itself: there is no server of ours.
// Two free public relays only pass the messages on. The TV speaks to the phones through ntfy.sh (which keeps a message for twelve hours,
// so a phone that joins late still gets the films); the phones answer through ppng.io (a web page may not post to ntfy.sh).
// What goes through them: the films of the round (name, year, rating, plot and IMDb number) and the numbers of the ones a phone liked.
// Nobody's name, account or address.

const WORDS = {
  en: { one: "Scan the code with both phones", two: "Swipe right on films you'd watch", three: "The first one you both like opens here", any: "Anything", from: "Choose from", phone: "Phone {n}", films: "{seen} of {all}", wait: "Waiting for a second phone", scan: "Waiting for your phones", match: "You both like it", matches: "You both like these", oneAll: "Scan the code with every phone", threeAll: "The first one you all like opens here", matchAll: "You all like it", matchesAll: "You all like these", again: "New round", shows: "Shows", min: "min", picking: "Picking films…", none: "There are too few films in here. Choose something else.", off: "The relay doesn't answer. Try again in a minute.", type: "No camera? Open {page} and type {code}", full: "The free relay's daily limit is reached. It works again in about {t}.", later: "The free relay's daily limit is reached. Try again later.", h: "h" },
  de: { one: "Scannt den Code mit beiden Handys", two: "Wischt nach rechts, was ihr sehen würdet", three: "Der erste, den ihr beide mögt, öffnet sich hier", any: "Egal was", from: "Auswählen aus", phone: "Handy {n}", films: "{seen} von {all}", wait: "Warte auf ein zweites Handy", scan: "Warte auf eure Handys", match: "Den mögt ihr beide", matches: "Die mögt ihr beide", oneAll: "Scannt den Code mit allen Handys", threeAll: "Der erste, den ihr alle mögt, öffnet sich hier", matchAll: "Den mögt ihr alle", matchesAll: "Die mögt ihr alle", again: "Neue Runde", shows: "Serien", min: "Min.", picking: "Suche Filme aus…", none: "Hier sind zu wenige Filme. Wählt etwas anderes.", off: "Die Vermittlung antwortet nicht. Versucht es in einer Minute noch einmal.", type: "Ohne Kamera? {page} öffnen und {code} eingeben", full: "Das Tageslimit der kostenlosen Vermittlung ist erreicht. In etwa {t} geht es wieder.", later: "Das Tageslimit der kostenlosen Vermittlung ist erreicht. Versucht es später noch einmal.", h: "Std." },
  es: { one: "Escanead el código con los dos móviles", two: "Deslizad a la derecha lo que veríais", three: "La primera que os guste a los dos se abre aquí", any: "Lo que sea", from: "Elegir de", phone: "Móvil {n}", films: "{seen} de {all}", wait: "Esperando otro móvil", scan: "Esperando vuestros móviles", match: "Os gusta a los dos", matches: "Os gustan a los dos", oneAll: "Escanead el código con todos los móviles", threeAll: "La primera que os guste a todos se abre aquí", matchAll: "Os gusta a todos", matchesAll: "Os gustan a todos", again: "Otra ronda", shows: "Series", min: "min", picking: "Eligiendo películas…", none: "Aquí hay muy pocas películas. Elegid otra cosa.", off: "El repetidor no responde. Probad de nuevo en un minuto.", type: "¿Sin cámara? Abrid {page} y escribid {code}", full: "El repetidor gratuito ha llegado a su límite diario. Vuelve a funcionar en aproximadamente {t}.", later: "El repetidor gratuito ha llegado a su límite diario. Probad de nuevo más tarde.", h: "h" },
  fr: { one: "Scannez le code avec les deux téléphones", two: "Glissez à droite ce que vous regarderiez", three: "Le premier qui vous plaît à tous les deux s’ouvre ici", any: "Peu importe", from: "Choisir dans", phone: "Téléphone {n}", films: "{seen} sur {all}", wait: "En attente d’un deuxième téléphone", scan: "En attente de vos téléphones", match: "Il vous plaît à tous les deux", matches: "Ils vous plaisent à tous les deux", oneAll: "Scannez le code avec tous les téléphones", threeAll: "Le premier qui vous plaît à tous s’ouvre ici", matchAll: "Il vous plaît à tous", matchesAll: "Ils vous plaisent à tous", again: "Nouvelle partie", shows: "Séries", min: "min", picking: "Choix des films…", none: "Il y a trop peu de films ici. Choisissez autre chose.", off: "Le relais ne répond pas. Réessayez dans une minute.", type: "Pas de caméra ? Ouvrez {page} et tapez {code}", full: "Le relais gratuit a atteint sa limite quotidienne. Il fonctionnera de nouveau dans environ {t}.", later: "Le relais gratuit a atteint sa limite quotidienne. Réessayez plus tard.", h: "h" },
  it: { one: "Scansionate il codice con entrambi i telefoni", two: "Scorrete a destra ciò che guardereste", three: "Il primo che piace a entrambi si apre qui", any: "Qualsiasi cosa", from: "Scegli da", phone: "Telefono {n}", films: "{seen} di {all}", wait: "In attesa di un altro telefono", scan: "In attesa dei vostri telefoni", match: "Piace a tutti e due", matches: "Piacciono a tutti e due", oneAll: "Scansionate il codice con tutti i telefoni", threeAll: "Il primo che piace a tutti si apre qui", matchAll: "Piace a tutti", matchesAll: "Piacciono a tutti", again: "Nuovo giro", shows: "Serie", min: "min", picking: "Scelgo i film…", none: "Qui ci sono troppo pochi film. Scegliete altro.", off: "Il relay non risponde. Riprovate tra un minuto.", type: "Senza fotocamera? Aprite {page} e scrivete {code}", full: "Il relay gratuito ha raggiunto il limite giornaliero. Torna a funzionare tra circa {t}.", later: "Il relay gratuito ha raggiunto il limite giornaliero. Riprovate più tardi.", h: "h" },
  pt: { one: "Leiam o código com os dois telemóveis", two: "Deslizem para a direita o que veriam", three: "O primeiro de que os dois gostarem abre aqui", any: "Qualquer coisa", from: "Escolher de", phone: "Telemóvel {n}", films: "{seen} de {all}", wait: "À espera de outro telemóvel", scan: "À espera dos telemóveis", match: "Os dois gostam", matches: "Os dois gostam destes", oneAll: "Leiam o código com todos os telemóveis", threeAll: "O primeiro de que todos gostarem abre aqui", matchAll: "Todos gostam", matchesAll: "Todos gostam destes", again: "Nova ronda", shows: "Séries", min: "min", picking: "A escolher filmes…", none: "Há poucos filmes aqui. Escolham outra coisa.", off: "O serviço de ligação não responde. Tentem de novo daqui a um minuto.", type: "Sem câmara? Abram {page} e escrevam {code}", full: "O serviço de ligação gratuito atingiu o limite diário. Volta a funcionar daqui a cerca de {t}.", later: "O serviço de ligação gratuito atingiu o limite diário. Tentem de novo mais tarde.", h: "h" },
  hi: { one: "दोनों फ़ोन से कोड स्कैन करें", two: "जो फ़िल्म देखेंगे, उसे दाएँ स्वाइप करें", three: "जो पहली दोनों को पसंद आए, वह यहाँ खुलेगी", any: "कुछ भी", from: "यहाँ से चुनें", phone: "फ़ोन {n}", films: "{all} में से {seen}", wait: "दूसरे फ़ोन का इंतज़ार", scan: "आपके फ़ोन का इंतज़ार", match: "दोनों को पसंद है", matches: "ये दोनों को पसंद हैं", oneAll: "सभी फ़ोन से कोड स्कैन करें", threeAll: "जो पहली सबको पसंद आए, वह यहाँ खुलेगी", matchAll: "यह सबको पसंद है", matchesAll: "ये सबको पसंद हैं", again: "नया राउंड", shows: "शो", min: "मिनट", picking: "फ़िल्में चुन रहे हैं…", none: "यहाँ बहुत कम फ़िल्में हैं। कुछ और चुनें।", off: "रिले जवाब नहीं दे रहा। एक मिनट बाद फिर कोशिश करें।", type: "कैमरा नहीं? {page} खोलें और {code} लिखें", full: "मुफ़्त रिले की आज की सीमा पूरी हो गई है। लगभग {t} में फिर चलेगा।", later: "मुफ़्त रिले की आज की सीमा पूरी हो गई है। बाद में फिर कोशिश करें।", h: "घंटे" },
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
let room = null;          // {code, deck: the round on the TV, last: the newest round that was sent, phones, told}
let films = new Map();    // the round's films by ID, as your server gave them
let order = [];           // their IDs in the order the phones have them
let matches = [];         // IDs, the newest first
let from = "";            // the library that was chosen, empty for anything
let places = null;        // the libraries with films or shows
let visible = false;      // our page is on the screen
let round = 0;            // changes whenever other films are chosen
let ears = false;         // somebody is already listening at the door
let ticking = false;
let shut = 0;             // the relay has had the day's messages from this home: the time from which it takes messages again (0: it takes them)
let timed = false;        // the relay said when that is (if not, it is asked again an hour later)
let out = false;          // the films of the round have all reached the relay: the phones have something to play
let wish = false;         // a new round was asked for while the relay was shut: it starts by itself once the relay is back
let owed = false;         // the phones have not heard the newest state of the room yet

const page = () => ((app.settings.get("page") ?? "").trim() || PAGE).replace(/#.*$/, "");
const topic = () => "swipe-together-" + room.code;
const live = () => out && films.size > 0;                           // there is a round the phones can play
const bytes = text => { let n = 0; for (const c of text) { const p = c.codePointAt(0); n += p < 0x80 ? 1 : p < 0x800 ? 2 : p < 0x10000 ? 3 : 4; } return n; };

// The free relay takes 250 messages a day from one home. Once it says that they are used up it is left alone until it takes messages
// again (it says how long that is, and a minute is the least that is waited; an hour if it doesn't say), instead of being asked
// again with every swipe.
async function say(message) {
  if (Date.now() < shut) throw new Error("the relay's daily limit is reached");
  const answer = await fetch(RELAY + topic(), { method: "POST", body: JSON.stringify(message) }), told = await answer.json();
  if (told.code === 42908 || /daily/i.test(told.error ?? "")) {
    const after = Number(answer.headers?.get?.("retry-after"));
    timed = after > 0; shut = Date.now() + 1000 * (timed ? Math.min(Math.max(after, 60), 86400) + 5 : 3600);
    const mark = shut; wait(shut - Date.now() + 2000).then(() => again(mark));
  }
  if (!told.id) throw new Error(told.error ?? "not taken");
}
// The relay takes messages again: its timer says so, or the page's own clock if the timer came late (a TV that slept). A page
// without a round starts one, and so does a page where a new round was asked for meanwhile; a round that simply went on tells the
// phones what they missed. If the page is not on the screen just then, the same happens when it is opened.
function again(mark) {
  if (!shut || mark !== shut || Date.now() < shut || !visible || app.get("busy") === "yes") return;
  shut = 0;
  if (!live() || wish) begin(from); else { status(); tell(); }
}
// What the page says while the relay is shut: when it works again, as "40 min" or "3 h" (the number stays on one line with its word).
function full() {
  const min = Math.ceil((shut - Date.now()) / 60000);
  return timed ? put(words.full, { t: min < 90 ? `${Math.max(2, min)}\u00A0${words.min}` : `${Math.round(min / 60)}\u00A0${words.h}` }) : words.later;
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
  let gone = false;       // the round before is no longer the one on the TV
  if (films.size && !out) drop();       // a start before this one was still sending its films: the phones never got them all
  from = place; wish = false; app.set({ view: "code", note: words.picking, busy: "yes", off: "" }); app.refresh("places");
  try {
    if (Date.now() < shut) throw new Error("the relay's daily limit is reached");
    const list = await choose(place);
    if (mine !== round) return;
    if (list.length < 8) return app.set({ note: words.none, busy: "", off: live() ? "" : "yes" });
    if (!room) { room = { code: Array.from({ length: 8 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join(""), deck: 0, last: 0, phones: new Map(), told: "" }; app.refresh("phones"); }
    // The first films go out before anything changes on the TV: if the relay refuses them, the round before simply goes on.
    const send = parts(list.map(forPhone)), n = ++room.last;
    await say({ k: "deck", n, i: 0, of: send.length, films: send[0] });
    if (mine !== round) return;
    gone = true; out = false; films = new Map(list.map(f => [f.Id, f])); order = list.map(f => f.Id); matches = []; room.deck = n;
    for (const p of room.phones.values()) { p.seen = 0; p.likes = new Set(); }
    app.set("view", "code"); app.refresh("matches"); app.refresh("phones");
    for (let i = 1; i < send.length; i++) { await say({ k: "deck", n, i, of: send.length, films: send[i] }); if (mine !== round) return; }
    out = true;
    console.log(`room ${room.code}, round ${room.deck}: ${list.length} films in ${send.length} messages from ${place ? places.find(p => p.Id === place)?.Name : "anywhere"}`);
    app.set({ qr: QR + encodeURIComponent(page() + "#" + room.code), busy: "", back: app.image(list.find(f => f.BackdropImageTags?.length) ?? list[0], "Backdrop") });
    status(); listen();
    room.told = ""; await tell();
  } catch (e) {
    console.warn("no room: " + e.message);
    if (mine === round) fail(gone);
  }
}
// The films did not go out. If the phones have no round to play, nothing on the page may look as if they had: no code to type,
// no square for it, no phones under it. The page then tries again the next time it is opened, and by itself as soon as the relay
// takes messages again. If the round before is still the one on the TV, that one simply goes on; and if it was the day's limit
// that stood in the way, the new round follows by itself when the relay is back.
function fail(gone) {
  if (gone) drop();
  const day = Date.now() < shut;
  wish = day && live() && visible;
  app.set({ note: day ? full() : words.off, busy: "", off: live() ? "" : "yes" });
}
// No round is out (any more): no films, no matches, no code, no phones under it.
function drop() { films = new Map(); order = []; matches = []; out = false; app.set({ view: "code", n: "0", qr: "" }); app.refresh("matches"); }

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
// While a round goes on, the note is about the phones even if the relay is shut (the TV still counts, and still shows the match).
// It is about the relay only when something that was asked for cannot be had: no round at all, or a new round that has to wait.
function status() {
  if (!live()) return;
  const n = room ? party().length : 0, all = n > 2;
  app.set({
    n: String(n), one: all ? words.oneAll : words.one, three: all ? words.threeAll : words.three,
    heading: matches.length > 1 ? (all ? words.matchesAll : words.matches) : all ? words.matchAll : words.match,
    note: wish && Date.now() < shut ? full() : n > 1 ? "" : `${n ? words.wait : words.scan}\n${put(words.type, { page: page().replace(/^https?:\/\/|\/$/g, ""), code: room?.code ?? "" })}`,
  });
}

// The phones get the state of the room whenever it changes: {k: "st", n: the round, phones: how many, matches: [numbers of the films]}.
// While the relay is shut the news waits: the TV goes on counting, and the phones hear the newest state once the relay is back.
async function tell() {
  if (!live()) return;
  const state = JSON.stringify({ k: "st", n: room.deck, phones: party().length, matches: matches.map(id => order.indexOf(id)) });
  if (state === room.told) return;
  if (Date.now() < shut) { owed = true; return; }
  room.told = state;
  try { await say(JSON.parse(state)); owed = false; } catch (e) { room.told = ""; owed = true; console.warn("not told: " + e.message); }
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
  if (news.length) { wish = false; matches = [...news.reverse(), ...matches]; console.log("match: " + films.get(matches[0]).Name); app.refresh("matches"); }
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
// A page that was closed is noticed here, without anybody saying anything. And while the relay is shut, the time on the page
// counts down; when it is over and the timer has not said so (a TV that slept), the page goes on from here.
async function tick() {
  if (ticking) return;
  ticking = true;
  while (visible) {
    await wait(30000);
    if (!visible || app.get("busy") === "yes") continue;
    if (shut && Date.now() >= shut) again(shut); else if (shut && (wish || !live())) app.set("note", full());
    if (room && live()) { const n = JSON.stringify(party().map(p => p.here)); if (n !== room.seen) { room.seen = n; await look(); } }
  }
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
  if (shut && Date.now() >= shut) shut = 0;
  if (live()) { if (app.get("busy") !== "yes") { app.set("view", matches.length ? "match" : "code"); status(); } listen(); if (owed) tell(); }
  else if (!films.size) begin(from);                    // (films that are still going out are left to arrive)
  tick();
});
app.on("close", () => { visible = false; wish = false; });
