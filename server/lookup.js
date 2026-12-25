// Things an AI model cannot know by itself: the date, the time and the weather.
// The weather comes from Open-Meteo, which is free and needs no key for a site
// without ads. It asks for a credit link next to the weather (see LINKS in
// src/components/ask/questions.js).
const TIMEOUT_MS = 4_000;
const HOME_TIMEZONE = "Asia/Kolkata";

const SKY = {
  0: "clear sky", 1: "mainly clear", 2: "partly cloudy", 3: "overcast", 45: "fog", 48: "freezing fog",
  51: "light drizzle", 53: "drizzle", 55: "heavy drizzle", 56: "light freezing drizzle", 57: "freezing drizzle",
  61: "light rain", 63: "rain", 65: "heavy rain", 66: "light freezing rain", 67: "freezing rain",
  71: "light snow", 73: "snow", 75: "heavy snow", 77: "snow grains",
  80: "light rain showers", 81: "rain showers", 82: "violent rain showers", 85: "light snow showers", 86: "heavy snow showers",
  95: "thunderstorm", 96: "thunderstorm with light hail", 97: "heavy thunderstorm", 99: "thunderstorm with heavy hail",
};

export const timeIn = (timeZone, now) => {
  const format = { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true, timeZone };
  // Some versions of Node write a comma after the weekday.
  return new Intl.DateTimeFormat("en-GB", format).format(now).replace(",", "").replace(/\s+/g, " ");
};

// AI models read words in chunks, not letters, so they often miscount the R's in
// "strawberry". For such a question the server does the counting.
const COUNTING = /\b(how many|count|number of|how often|spell|backwards?|reverse)\b/i;
const LETTER = /\b(letters?|characters?|vowels?|consonants?|spell|backwards?|reverse)\b|(?<![a-z'’])(?!(?:as|is|us|[ai])\b)[a-z]['’]?s?(?![a-z'’])/i;
const NOT_THE_WORD = /^(how|many|often|times?|the|are|there|does|have|has|had|and|for|you|can|letters?|characters?|vowels?|consonants?|words?|count|number|spell(ed)?|backwards?|reverse|what|tell|please|appear|occurs?|contain|total|with|this|that|her|his)$/i;

export const spellingIn = (question) => {
  if (!COUNTING.test(question) || !LETTER.test(question)) return null;
  const words = (question.match(/(?<![a-z'’])[a-z]{3,40}(?![a-z'’])/gi) ?? []).map((word) => word.toLowerCase()).filter((word) => !NOT_THE_WORD.test(word));
  if (!words.length) return null;
  return Object.fromEntries(
    [...new Set(words)].slice(0, 4).map((word) => {
      const count = {};
      for (const letter of word) count[letter] = (count[letter] ?? 0) + 1;
      return [word, { spelled: [...word].join("-"), backwards: [...word].reverse().join(""), letters: word.length, count_of_each: count }];
    }),
  );
};

// The plain form, such as "How many R's are in strawberry?", is answered here and
// not by the AI: even with the right count in front of it, it sometimes said two.
const LETTER_IN_WORD = new RegExp(
  "\\b(?:how many|count|number of)\\s+(?:times\\s+)?(?:(?:does|do|is|are|the|letters?|of|there)\\s+)*" +
    "[\"'“‘]?([a-z])[\"'’”]*s?[\"'’”]?\\s+(?:(?:letters?|are|is|there|appears?|occurs?|do|does|you|we|see|find|present|used)\\s+)*(?:in\\s+)?" +
    "(?:the\\s+)?(?:(?:word|name|spelling|of)\\s+)*[\"'“‘]?([a-z]{3,40})[\"'’”]?(?:\\s+(?:have|has|contain))?\\s*[?.!]*$",
  "i",
);

export const countLetter = (question) => {
  const [, letter, word] = question.match(LETTER_IN_WORD) ?? [];
  if (!word || NOT_THE_WORD.test(word)) return null;
  const count = [...word.toLowerCase()].filter((l) => l === letter.toLowerCase()).length;
  const name = letter.toUpperCase();
  if (!count) return `There is no ${name} in "${word}".`;
  return `There ${count === 1 ? "is" : "are"} ${count} ${name}${count === 1 ? "" : "'s"} in "${word}": ${[...word.toLowerCase()].map((l) => (l === letter.toLowerCase() ? name : l)).join("-")}.`;
};

const isTimezone = (timeZone) => {
  try {
    return Boolean(timeZone && new Intl.DateTimeFormat("en", { timeZone }));
  } catch {
    return false;
  }
};

const decode = (text) => {
  try {
    return decodeURIComponent(text);
  } catch {
    return "";
  }
};

// Vercel works out roughly where a visitor is. One decimal is about 10 km, which
// is enough for the weather and does not point at anybody's home.
export const visitorPlace = (headers) => {
  const get = (name) => headers.get(`x-vercel-ip-${name}`) ?? "";
  const timezone = get("timezone");
  const at = [get("latitude"), get("longitude")].map((n) => (n.trim() ? Number(Number(n).toFixed(1)) : NaN));
  return {
    timezone: isTimezone(timezone) ? timezone : HOME_TIMEZONE,
    knowsTime: isTimezone(timezone),
    ...(at.every(Number.isFinite) && { name: decode(get("city")) || "your area", latitude: at[0], longitude: at[1] }),
  };
};

const getJson = async (call, url, params) => {
  const response = await call(`${url}?${new URLSearchParams(params)}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`status ${response.status}`);
  return response.json();
};

const findPlace = async (call, name) => {
  const { results } = await getJson(call, "https://geocoding-api.open-meteo.com/v1/search", { name, count: 1, language: "en" });
  if (!results?.length) return null;
  const [{ name: found, country, latitude, longitude, timezone }] = results;
  return { name: [found, country].filter(Boolean).join(", "), latitude, longitude, timezone };
};

const degrees = (celsius) => `${Math.round(celsius)}°C (${Math.round(celsius * 1.8 + 32)}°F)`;

const weatherAt = async (call, { latitude, longitude }) => {
  const { current, daily } = await getJson(call, "https://api.open-meteo.com/v1/forecast", {
    latitude, longitude, timezone: "auto", forecast_days: 2,
    current: "temperature_2m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
  });
  const day = (i) => ({
    sky: SKY[daily.weather_code[i]] ?? "mixed",
    low: degrees(daily.temperature_2m_min[i]),
    high: degrees(daily.temperature_2m_max[i]),
    chance_of_rain: `${daily.precipitation_probability_max[i] ?? 0}%`,
  });
  return { now: { sky: SKY[current.weather_code] ?? "mixed", temperature: degrees(current.temperature_2m) }, today: day(0), tomorrow: day(1) };
};

// Gives back the facts for the AI, and a plain sentence for when the AI fails.
export const lookUp = async ({ kind, place, here, now, call }) => {
  const name = place.trim().slice(0, 60);
  try {
    const spot = name ? await findPlace(call, name) : here;
    if (!spot) return { facts: { problem: `no place called ${name} was found` }, plain: "I couldn't find that place. Which city do you mean?" };
    if (kind === "time") {
      const local = timeIn(spot.timezone, now);
      return { facts: { place: spot.name, local_time: local }, plain: `In ${spot.name ?? (spot.knowsTime ? "your area" : "India")} it's ${local}.` };
    }
    if (spot.latitude === undefined) {
      return { facts: { problem: "the visitor's city is not known, so ask for it" }, plain: "Which city would you like the weather for?" };
    }
    const weather = await weatherAt(call, spot);
    return {
      facts: { place: spot.name, ...weather },
      plain: `It's ${weather.now.temperature} in ${spot.name} right now, ${weather.now.sky}. Today goes from ${weather.today.low} to ${weather.today.high}, with a ${weather.today.chance_of_rain} chance of rain.`,
      link: "weather",
    };
  } catch (error) {
    console.error("ask: looking up the", kind, "failed,", error.message);
    return { facts: { problem: `the ${kind} service did not answer` }, plain: `I couldn't check the ${kind} just now. Please try again in a minute.` };
  }
};
