/* A1-grammatikk med forenklede setninger inspirert av avistekstene. */
window.RP = window.RP || {};
RP.GRAMMAR_LESSONS = {
  "intro": "Grammatikkleksjoner med korte, forenklede eksempler inspirert av avistekstene.",
  "lessons": [
    {
      "id": "play-v-hockey",
      "title": "Играть в + akkusativ",
      "summary": "Snakk om sport: spille hockey eller fotball.",
      "rule": "Verbet играть brukes ofte med в når vi snakker om en sport eller et spill. Etter в står akkusativ: играть в хоккей. Хоккей er hankjønn og ikke-levende. Derfor ser akkusativ entall lik ut som nominativ: хоккей.",
      "note": "Avisen hadde den lengre setningen «Он играет в НХЛ за клуб…». Her bruker vi en kort A1-versjon: «Он играет в хоккей».",
      "examples": [
        {
          "ru": "Он играет в хоккей.",
          "no": "Han spiller ishockey.",
          "source": "Forenklet fra Sport: Ovetsjkin-saken"
        }
      ],
      "exercise": {
        "prompt": "Он играет в ___.",
        "options": [
          "хоккей",
          "хоккея"
        ],
        "answer": "хоккей",
        "explanation": "Etter играть в står sporten i akkusativ. Her ser хоккей lik ut som grunnformen."
      }
    },
    {
      "id": "play-conjugation",
      "title": "Играть i presens",
      "summary": "Bøy et vanlig verb mens du snakker om sport.",
      "rule": "Играть er et imperfektivt verb. I presens bøyes det etter hvem som spiller. Endelsen endrer seg med personen.",
      "forms": [
        [
          "я",
          "играю"
        ],
        [
          "ты",
          "играешь"
        ],
        [
          "он / она",
          "играет"
        ],
        [
          "мы",
          "играем"
        ],
        [
          "вы",
          "играете"
        ],
        [
          "они",
          "играют"
        ]
      ],
      "examples": [
        {
          "ru": "Он играет в хоккей.",
          "no": "Han spiller ishockey.",
          "source": "Forenklet fra Sport: Ovetsjkin-saken"
        }
      ],
      "exercise": {
        "prompt": "Она ___ в хоккей.",
        "options": [
          "играет",
          "играю"
        ],
        "answer": "играет",
        "explanation": "«Она» betyr hun. Med он / она bruker vi играть-formen играет."
      }
    },
    {
      "id": "accusative-feminine",
      "title": "Akkusativ: вспышка → вспышку",
      "summary": "Si hva noen ser eller legger merke til.",
      "rule": "Akkusativ svarer ofte på «hvem?» eller «hva?» etter et verb. Hunkjønnsord som slutter på -а endrer vanligvis -а til -у i akkusativ entall: вспышка → вспышку.",
      "note": "I avissaken om meteoren så folk et sterkt lysglimt. Denne forenklede setningen øver på akkurat denne formen.",
      "examples": [
        {
          "ru": "Люди видят вспышку.",
          "no": "Folk ser et lysglimt.",
          "source": "Forenklet fra Vitenskap: lysglimtet over Karelen"
        }
      ],
      "exercise": {
        "prompt": "Люди видят ___.",
        "options": [
          "вспышка",
          "вспышку"
        ],
        "answer": "вспышку",
        "explanation": "Вспышка slutter på -а. Som direkte objekt blir formen вспышку."
      }
    }
  ]
};
