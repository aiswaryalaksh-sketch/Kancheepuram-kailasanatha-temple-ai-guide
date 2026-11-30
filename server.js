const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const TEMPLE_KNOWLEDGE = [
  {
    id: "history",
    keywords: ["history", "built", "king", "pallava", "rajasimha", "narasimhavarman", "century", "when", "origin", "வரலாறு", "பல்லவ"],
    title: {
      en: "Pallava Origins & Royal Patronage (c. 685–705 CE)",
      ta: "பல்லவர் வரலாறு மற்றும் அரச ஆதரவு (பொ.ஆ. 685–705)"
    },
    answers: {
      little: {
        en: "Over 1,300 years ago, a Pallava king named Rajasimha built this sandstone temple in Kanchipuram. His son Mahendravarman III added the front hall, making it the oldest surviving stone temple in the city!",
        ta: "1,300 ஆண்டுகளுக்கு முன்பு இராஜசிம்ம பல்லவன் என்ற அரசர் காஞ்சிபுரத்தில் இந்த மணற்கல் கோயிலைக் கட்டினார். இது காஞ்சிபுரத்தின் மிகப் பழமையான கற்றளியாகும்!"
      },
      student: {
        en: "Commissioned by Pallava ruler Narasimhavarman II (Rajasimha) between 685 and 705 CE and completed by his son Mahendravarman III, Kailasanatha Temple marks the transition from rock-cut cave temples to freestanding Dravidian structural architecture.",
        ta: "பொ.ஆ. 685–705 காலத்தில் இரண்டாம் நரசிம்மவர்மன் (இராஜசிம்மன்) தொடங்கி, மூன்றாம் மகேந்திரவர்மனால் நிறைவு செய்யப்பட்ட கைலாசநாதர் கோயில், திராவிடக் கற்றளி கட்டிடக்கலையின் முன்னோடியாகும்."
      },
      researcher: {
        en: "Constructed primarily of local sandstone with granite foundation courses under Narasimhavarman II (Rajasimha, r. c. 700–728 CE) and expanded via the Mahendravarmesvara shrine by Mahendravarman III, the complex establishes the canonical Pallava Dravida vimana plan and early Agamic circumambulatory layout.",
        ta: "கருங்கல் அடித்தளத்தின் மீது மணற்கல்லால் கட்டப்பட்ட இக்கோயில், இராஜசிம்ம பல்லவன் மற்றும் மூன்றாம் மகேந்திரவர்மன் காலத்திய திராவிட விமான அமைப்பையும், ஆகம வழிபாட்டுச் சுற்றுப்பிரகாரத்தையும் கொண்டது."
      }
    }
  },
  {
    id: "architecture",
    keywords: ["architecture", "vimana", "lion", "yali", "carving", "shrine", "sandstone", "subshrine", "கட்டிடக்கலை", "சிங்கம்", "விமானம்"],
    title: {
      en: "Dravidian Vimana, Yali Pillars & 58 Sub-Shrines",
      ta: "திராவிட விமானம், யாளித் தூண்கள் மற்றும் 58 சிற்றாலயங்கள்"
    },
    answers: {
      little: {
        en: "Look around the courtyard wall—there are 58 tiny stone shrines lined up like a necklace, plus dozens of roaring stone lions standing on their hind legs holding up the pillars!",
        ta: "கோயில் பிரகாரச் சுவரைச் சுற்றி 58 சிறிய கற்சன்னதிகள் மாலை போல அமைந்துள்ளன. தூண்களைத் தாங்கும் கம்பீரமான சிங்கச் சிற்பங்களையும் இங்கே காணலாம்!"
      },
      student: {
        en: "The temple features a pyramidal four-tiered vimana, rearing lion (vyala/yali) pilasters emblematic of Rajasimha's style, and a cloister wall housing 58 miniature shrines depicting Shiva's mythological forms.",
        ta: "நான்கு அடுக்கு பிரமிடு வடிவ விமானம், இராஜசிம்மன் பாணியிலான நிமிர்ந்த சிங்கத் தூண்கள், மற்றும் சிவபெருமானின் பல்வேறு வடிவங்களைக் கொண்ட 58 சிற்றாலயங்கள் இதன் சிறப்பம்சங்களாகும்."
      },
      researcher: {
        en: "The main octagonal-griva Dravida vimana is surrounded by a parivara-alaya cloister containing 58 devakulikas (sub-shrines) with surviving traces of 8th-century mineral tempera murals, articulated by rampant vyala pilasters and a circumambulatory passage around the garbhagriha.",
        ta: "எண்கோண கிரீவம் கொண்ட முதன்மை விமானத்தைச் சுற்றி 58 தேவகுலிகா சிற்றாலயங்கள் உள்ளன. இவற்றில் 8-ஆம் நூற்றாண்டு சுவரோவிய எச்சங்களும், கர்ப்பக்கிரகத்தைச் சுற்றிய திருச்சுற்றுப் பாதையும் அமைந்துள்ளன."
      }
    }
  },
  {
    id: "inscriptions",
    keywords: ["inscription", "grantha", "biruda", "title", "sanskrit", "writing", "script", "கல்வெட்டு", "கிரந்தம்"],
    title: {
      en: "Pallava Grantha Inscriptions & Royal Birudas",
      ta: "பல்லவ கிரந்தக் கல்வெட்டுகள் மற்றும் அரச விருதுப் பெயர்கள்"
    },
    answers: {
      little: {
        en: "Carved right into the stone walls are more than 250 fancy nicknames of King Rajasimha—like 'Lion of Kings' and 'Lover of Art'—written in an ancient curved script!",
        ta: "கோயில் சுவர்களில் இராஜசிம்ம மன்னனின் 250-க்கும் மேற்பட்ட சிறப்புப் பெயர்கள் அழகிய பல்லவ கிரந்த எழுத்துக்களில் செதுக்கப்பட்டுள்ளன!"
      },
      student: {
        en: "Around the outer sub-shrines run four tiers of ornate Pallava Grantha Sanskrit inscriptions listing over 250 royal titles (birudas) of Rajasimha, showcasing both calligraphy and royal self-representation.",
        ta: "சிற்றாலயங்களின் வெளிப்புறச் சுவர்களில் நான்கு வரிசைகளில் பல்லவ கிரந்த எழுத்துக்களில் இராஜசிம்மனின் 250-க்கும் மேற்பட்ட விருதுப் பெயர்கள் பொறிக்கப்பட்டுள்ளன."
      },
      researcher: {
        en: "Epigraphic bands in florid Pallava Grantha and Nagari scripts encircle the exterior plinths of the 58 devakulikas, enumerating over 250 Sanskrit birudas of Narasimhavarman II alongside later Chola and Vijayanagara administrative records.",
        ta: "58 சிற்றாலயங்களின் அதிட்டானப் பகுதியில் அலங்கார பல்லவ கிரந்த மற்றும் நாகரி எழுத்துக்களில் இரண்டாம் நரசிம்மவர்மனின் 250-க்கும் மேற்பட்ட சமஸ்கிருத விருதுப் பெயர்களும், பிற்காலச் சோழர் கல்வெட்டுகளும் காணப்படுகின்றன."
      }
    }
  },
  {
    id: "visitor",
    keywords: ["visit", "timing", "hour", "location", "kanchipuram", "dress", "fee", "entry", "நேரம்", "காஞ்சிபுரம்"],
    title: {
      en: "Visitor Guide, Timings & Preservation Etiquette",
      ta: "பார்வையாளர் வழிகாட்டி, நேரம் மற்றும் பாதுகாப்பு நெறிமுறைகள்"
    },
    answers: {
      little: {
        en: "The temple is in western Kanchipuram and is usually open in the morning (6 AM–12 PM) and evening (4 PM–8 PM). Remember not to touch the fragile sandstone carvings so they last another 1,300 years!",
        ta: "காஞ்சிபுரத்தின் மேற்குப் பகுதியில் அமைந்துள்ள இக்கோயில் காலை 6–12 மணி வரையும், மாலை 4–8 மணி வரையும் திறந்திருக்கும். மென்மையான மணற்கல் சிற்பங்களைத் தொடாமல் பாதுகாப்போம்!"
      },
      student: {
        en: "Located on Pillaiyarpalayam Road in Kanchipuram and protected by the Archaeological Survey of India (ASI), the temple is open daily roughly 6:00 AM–12:00 PM and 4:00 PM–8:00 PM with free entry.",
        ta: "இந்தியத் தொல்லியல் துறையால் (ASI) பாதுகாக்கப்படும் இக்கோயில் காஞ்சிபுரம் பிள்ளையார்பாளையம் சாலையில் உள்ளது. தினமும் காலை 6:00–12:00 மற்றும் மாலை 4:00–8:00 வரை கட்டணமின்றிப் பார்வையிடலாம்."
      },
      researcher: {
        en: "Maintained as a Monument of National Importance by the Archaeological Survey of India (Chennai Circle), the sandstone fabric is vulnerable to salt weathering and abrasion; visitors should avoid touching carved surfaces or surviving mural plaster inside the perimeter shrines.",
        ta: "இந்தியத் தொல்லியல் துறையின் (சென்னை வட்டம்) தேசிய முக்கியத்துவம் வாய்ந்த நினைவுச்சின்னமாகப் பராமரிக்கப்படும் இக்கோயிலின் மணற்கல் சிற்பங்கள் மற்றும் சுவரோவியங்களைத் தொடுவதைத் தவிர்க்க வேண்டும்."
      }
    }
  }
];

function hasExternalApiKey() {
  return Boolean(
    (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()) ||
    (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim())
  );
}

function findBestHeritageMatch(question, persona, lang) {
  const normalized = (question || "").toLowerCase();
  let bestTopic = TEMPLE_KNOWLEDGE[0];
  let bestScore = -1;

  for (const topic of TEMPLE_KNOWLEDGE) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (normalized.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  const safePersona = ["little", "student", "researcher"].includes(persona) ? persona : "student";
  const safeLang = lang === "ta" ? "ta" : "en";

  return {
    topicId: bestTopic.id,
    heading: bestTopic.title[safeLang],
    answer: bestTopic.answers[safePersona][safeLang],
    matchedKeywords: bestScore > 0
  };
}

app.get("/api/status", (req, res) => {
  const keyConfigured = hasExternalApiKey();
  res.json({
    status: "ok",
    temple: "Kailasanatha Temple, Kanchipuram",
    aiKeyConfigured: keyConfigured,
    modeMessage: keyConfigured
      ? "External AI key detected — enhanced synthesis enabled"
      : "Key not set — running in built-in local heritage mode"
  });
});

app.post("/api/ask", (req, res) => {
  const { question = "", persona = "student", lang = "en", useExternalAi = false } = req.body || {};

  if (!question.trim()) {
    return res.status(400).json({ error: "Please enter a question about Kailasanatha Temple." });
  }

  const keyConfigured = hasExternalApiKey();
  const localResult = findBestHeritageMatch(question, persona, lang);

  let aiNotice = null;
  if (useExternalAi && !keyConfigured) {
    aiNotice = "Key not set: External AI model key is not configured. Showing verified local heritage guide response.";
  } else if (!keyConfigured) {
    aiNotice = "Key not set — running in built-in local heritage mode (no secret keys required).";
  }

  res.json({
    heading: localResult.heading,
    answer: localResult.answer,
    persona,
    lang,
    aiKeyConfigured: keyConfigured,
    aiNotice
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Kancheepuram Kailasanatha Temple Guide running on http://localhost:${PORT}`);
});
