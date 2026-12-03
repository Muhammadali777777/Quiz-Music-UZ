const titles = [
  "Titanic (1997 film)",
  "Home Alone",
  "The Lion King",
  "Frozen (2013 film)",
  "Shrek",
  "Toy Story",
  "Finding Nemo",
  "Harry Potter and the Philosopher's Stone (film)",
  "Spider-Man (2002 film)",
  "The Avengers (2012 film)",
  "Jurassic Park (film)",
  "The Matrix",
  "Inception",
  "Forrest Gump",
  "The Godfather",
  "Star Wars (film)",
  "Pirates of the Caribbean: The Curse of the Black Pearl",
  "Kung Fu Panda",
  "The Mask (1994 film)",
  "Avatar (2009 film)",
  "Interstellar (film)",
  "Coco (2017 film)",
  "Despicable Me",
  "How to Train Your Dragon (film)",
  "Paddington (film)",
  "Moana (2016 film)",
  "Night of the Living Dead",
  "A Trip to the Moon",
  "The Searchers",
  "Nosferatu",
  "King Kong (1933 film)",
  "Casablanca (film)",
  "Singin' in the Rain",
  "It's a Wonderful Life",
  "The Wizard of Oz (1939 film)",
  "Steamboat Willie",
];

const ruTitles = [
  "Шум бола",
  "Абдуллажон (фильм)",
  "Махалля (фильм)",
  "Келинлар қўзғолони",
  "Суюнчи (фильм)",
  "Минувшие дни (фильм, 1969)",
  "Тахир и Зухра (фильм)",
  "Ёр-ёр (фильм)",
];

async function pageImages(lang, list) {
  const url =
    `https://${lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&pithumbsize=1000&pilimit=50&titles=` +
    encodeURIComponent(list.join("|"));
  const res = await fetch(url, { headers: { "User-Agent": "MusicQuizUZ/1.0 (local educational quiz)" } });
  const json = await res.json();
  const pages = Object.values(json.query?.pages || {});
  for (const p of pages) {
    console.log(`${lang}\t${p.title}\t${p.pageimage || ""}\t${p.thumbnail?.source || "NOIMG"}`);
  }
}

async function restSummary(lang, title) {
  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`;
  const res = await fetch(url, { headers: { "User-Agent": "MusicQuizUZ/1.0 (local educational quiz)" } });
  if (!res.ok) {
    console.log(`${lang}\t${title}\tHTTP ${res.status}`);
    return;
  }
  const json = await res.json();
  console.log(`${lang}\t${json.title}\t${json.thumbnail?.source || "NOIMG"}`);
}

for (const t of titles) await restSummary("en", t);
console.log("---RU---");
for (const t of ruTitles) await restSummary("ru", t);
