/* Vocam landing demo vocabulary. Translations are limited to languages checked for this page. */
window.VOCAM_LANGS = [
  { id: "zh", name: "Chinese", native: "中文", speech: "zh-CN" },
  { id: "is", name: "Icelandic", native: "Íslenska", speech: "is-IS" },
  { id: "es", name: "Spanish", native: "Español", speech: "es-ES" },
  { id: "fr", name: "French", native: "Français", speech: "fr-FR" },
  { id: "de", name: "German", native: "Deutsch", speech: "de-DE" },
  { id: "ja", name: "Japanese", native: "日本語", speech: "ja-JP" }
];

window.VOCAM_WORDS = {
  wardrobe: {
    en: "wardrobe",
    t: {
      zh: { word: "衣柜", reading: "yī guì", audio: "zh-yigui-wardrobe.mp3" },
      is: { word: "fataskápur", audio: "is-fataskapur.mp3" },
      es: { word: "armario", audio: "es-armario.mp3" },
      fr: { word: "armoire", audio: "fr-armoire.mp3" },
      de: { word: "Kleiderschrank", audio: "de-kleiderschrank.mp3" },
      ja: { word: "衣装だんす", reading: "ishō dansu", audio: "ja-ishoudansu.mp3" }
    },
    example: {
      zh: {
        text: "我们把衣柜搬到了客厅。",
        reading: "wǒ men bǎ yī guì bān dào le kè tīng.",
        en: "We moved the wardrobe into the living room.",
        audio: "zh-yigui-example.mp3"
      }
    }
  },
  backpack: {
    en: "backpack",
    t: {
      zh: { word: "背包", reading: "bēi bāo", audio: "zh-beibao.mp3" },
      is: { word: "bakpoki", audio: "is-bakpoki.mp3" },
      es: { word: "mochila", audio: "es-mochila.mp3" },
      fr: { word: "sac à dos", audio: "fr-sac-a-dos.mp3" },
      de: { word: "Rucksack", audio: "de-rucksack.mp3" },
      ja: { word: "リュック", reading: "ryukku", audio: "ja-ryukku.mp3" }
    }
  },
  bedding: {
    en: "bedding",
    t: {
      zh: { word: "寝具", reading: "qǐn jù", audio: "zh-qinju.mp3" },
      is: { word: "rúmföt", audio: "is-rumfot.mp3" },
      es: { word: "ropa de cama", audio: "es-ropa-de-cama.mp3" },
      fr: { word: "literie", audio: "fr-literie.mp3" },
      de: { word: "Bettwäsche", audio: "de-bettwaesche.mp3" },
      ja: { word: "寝具", reading: "shingu", audio: "ja-shingu.mp3" }
    }
  },
  bed: {
    en: "bed",
    t: {
      zh: { word: "床", reading: "chuáng", audio: "zh-chuang.mp3" },
      is: { word: "rúm", audio: "is-rum.mp3" },
      es: { word: "cama", audio: "es-cama.mp3" },
      fr: { word: "lit", audio: "fr-lit.mp3" },
      de: { word: "Bett", audio: "de-bett.mp3" },
      ja: { word: "ベッド", reading: "beddo", audio: "ja-beddo.mp3" }
    }
  },
  lamp: {
    en: "lamp",
    t: {
      zh: { word: "灯", reading: "dēng", audio: "zh-deng.mp3" },
      is: { word: "lampi", audio: "is-lampi.mp3" },
      es: { word: "lámpara", audio: "es-lampara.mp3" },
      fr: { word: "lampe", audio: "fr-lampe.mp3" },
      de: { word: "Lampe", audio: "de-lampe.mp3" },
      ja: { word: "ランプ", reading: "ranpu", audio: "ja-ranpu.mp3" }
    },
    example: {
      is: {
        text: "Nýja lampinn lítur vel út í herberginu okkar.",
        en: "The new lamp looks great in our room.",
        audio: "is-lampi-example.mp3"
      }
    }
  },
  apartment: {
    en: "apartment",
    t: {
      zh: { word: "公寓", reading: "gōng yù", audio: "zh-gongyu.mp3" },
      is: { word: "íbúð", audio: "is-ibud.mp3" },
      es: { word: "apartamento", audio: "es-apartamento.mp3" },
      fr: { word: "appartement", audio: "fr-appartement.mp3" },
      de: { word: "Wohnung", audio: "de-wohnung.mp3" },
      ja: { word: "アパート", reading: "apāto", audio: "ja-apaato.mp3" }
    }
  },
  window: {
    en: "window",
    t: {
      zh: { word: "窗户", reading: "chuāng hu", audio: "zh-chuanghu.mp3" },
      is: { word: "gluggi", audio: "is-gluggi.mp3" },
      es: { word: "ventana", audio: "es-ventana.mp3" },
      fr: { word: "fenêtre", audio: "fr-fenetre.mp3" },
      de: { word: "Fenster", audio: "de-fenster.mp3" },
      ja: { word: "窓", reading: "mado", audio: "ja-mado.mp3" }
    }
  },
  pillow: {
    en: "pillow",
    t: {
      zh: { word: "枕头", reading: "zhěn tou", audio: "zh-zhentou.mp3" },
      is: { word: "koddi", audio: "is-koddi.mp3" },
      es: { word: "almohada", audio: "es-almohada.mp3" },
      fr: { word: "oreiller", audio: "fr-oreiller.mp3" },
      de: { word: "Kissen", audio: "de-kissen.mp3" },
      ja: { word: "枕", reading: "makura", audio: "ja-makura.mp3" }
    }
  },
  curtain: {
    en: "curtain",
    t: {
      zh: { word: "窗帘", reading: "chuāng lián", audio: "zh-chuanglian.mp3" },
      is: { word: "gluggatjöld", audio: "is-gluggatjold.mp3" },
      es: { word: "cortina", audio: "es-cortina.mp3" },
      fr: { word: "rideau", audio: "fr-rideau.mp3" },
      de: { word: "Vorhang", audio: "de-vorhang.mp3" },
      ja: { word: "カーテン", reading: "kāten", audio: "ja-kaaten.mp3" }
    }
  },
  rug: {
    en: "rug",
    t: {
      zh: { word: "地毯", reading: "dì tǎn", audio: "zh-ditan.mp3" },
      is: { word: "teppi", audio: "is-teppi.mp3" },
      es: { word: "alfombra", audio: "es-alfombra.mp3" },
      fr: { word: "tapis", audio: "fr-tapis.mp3" },
      de: { word: "Teppich", audio: "de-teppich.mp3" },
      ja: { word: "じゅうたん", reading: "jūtan", audio: "ja-juutan.mp3" }
    }
  },
  plant: {
    en: "plant",
    t: {
      zh: { word: "植物", reading: "zhí wù", audio: "zh-zhiwu.mp3" },
      is: { word: "planta", audio: "is-planta.mp3" },
      es: { word: "planta", audio: "es-planta.mp3" },
      fr: { word: "plante", audio: "fr-plante.mp3" },
      de: { word: "Pflanze", audio: "de-pflanze.mp3" },
      ja: { word: "植物", reading: "shokubutsu", audio: "ja-shokubutsu.mp3" }
    }
  },
  cup: {
    en: "cup",
    t: {
      zh: { word: "杯子", reading: "bēi zi", audio: "zh-beizi.mp3" },
      is: { word: "bolli", audio: "is-bolli.mp3" },
      es: { word: "taza", audio: "es-taza.mp3" },
      fr: { word: "tasse", audio: "fr-tasse.mp3" },
      de: { word: "Tasse", audio: "de-tasse.mp3" },
      ja: { word: "コップ", reading: "koppu", audio: "ja-koppu.mp3" }
    }
  },
  book: {
    en: "book",
    t: {
      zh: { word: "书", reading: "shū", audio: "zh-shu.mp3" },
      is: { word: "bók", audio: "is-bok.mp3" },
      es: { word: "libro", audio: "es-libro.mp3" },
      fr: { word: "livre", audio: "fr-livre.mp3" },
      de: { word: "Buch", audio: "de-buch.mp3" },
      ja: { word: "本", reading: "hon", audio: "ja-hon.mp3" }
    }
  },
  apple: {
    en: "apple",
    t: {
      zh: { word: "苹果", reading: "píng guǒ", audio: "zh-pingguo.mp3" },
      is: { word: "epli", audio: "is-epli.mp3" },
      es: { word: "manzana", audio: "es-manzana.mp3" },
      fr: { word: "pomme", audio: "fr-pomme.mp3" },
      de: { word: "Apfel", audio: "de-apfel.mp3" },
      ja: { word: "りんご", reading: "ringo", audio: "ja-ringo.mp3" }
    }
  },
  bottle: {
    en: "bottle",
    t: {
      zh: { word: "水瓶", reading: "shuǐ píng", audio: "zh-shuiping.mp3" },
      is: { word: "vatnsflaska", audio: "is-vatnsflaska.mp3" },
      es: { word: "botella", audio: "es-botella.mp3" },
      fr: { word: "bouteille", audio: "fr-bouteille.mp3" },
      de: { word: "Flasche", audio: "de-flasche.mp3" },
      ja: { word: "ボトル", reading: "botoru", audio: "ja-botoru.mp3" }
    }
  }
};

window.VOCAM_SCENES = {
  bedroom: {
    image: "media/art/bedroom-scene.webp",
    alt: "Illustrated bedroom with a wardrobe, backpack, bed, lamp, window, and plants",
    objects: [
      { id: "wardrobe", label: "Wardrobe", x: 1, y: 6, w: 28, h: 72 },
      { id: "backpack", label: "Backpack", x: 9, y: 62, w: 16, h: 33 },
      { id: "curtain", label: "Curtain", x: 30, y: 3, w: 9, h: 52 },
      { id: "window", label: "Window", x: 39, y: 8, w: 19, h: 38 },
      { id: "bed", label: "Bed", x: 38, y: 40, w: 50, h: 50 },
      { id: "bedding", label: "Bedding", x: 40, y: 54, w: 42, h: 28 },
      { id: "pillow", label: "Pillow", x: 64, y: 42, w: 22, h: 16 },
      { id: "lamp", label: "Lamp", x: 88, y: 38, w: 10, h: 20 },
      { id: "plant", label: "Plant", x: 87.5, y: 17, w: 11, h: 16 },
      { id: "rug", label: "Rug", x: 22, y: 73, w: 70, h: 25 }
    ]
  },
  kitchen: {
    image: "media/art/kitchen-scene.webp",
    alt: "Illustrated kitchen table with a cup, book, apple, bottle, and plant",
    objects: [
      { id: "window", label: "Window", x: 0, y: 0, w: 24, h: 50 },
      { id: "cup", label: "Cup", x: 18, y: 48, w: 16, h: 28 },
      { id: "book", label: "Book", x: 33, y: 52, w: 28, h: 22 },
      { id: "apple", label: "Apple", x: 60, y: 54, w: 12, h: 18 },
      { id: "bottle", label: "Bottle", x: 70, y: 40, w: 13, h: 34 },
      { id: "plant", label: "Plant", x: 80, y: 26, w: 19, h: 46 }
    ]
  }
};
