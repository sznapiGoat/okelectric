export const SITE_URL = "https://okelectric.cz";

export const NAP = {
  name: "OKelectric",
  legalName: "OKelectric",
  tagline: "Jsme vaši elektrikáři a topenáři",
  phone: "+420739664789",
  phoneDisplay: "+420 739 664 789",
  email: "krejci@okelectric.cz",
  /**
   * Adresa a souřadnice přesně podle profilu firmy na Googlu (Mapy Google), aby se
   * údaje o firmě na webu a v profilu shodovaly. Při změně upravit na obou místech.
   * Firma nemá vlastní IČO, každý z týmu je samostatná OSVČ, viz TEAM.
   */
  // Hlavní je od 8. 12. 2026 profil Krejčího (Protivín, má recenze), Lesákův
  // profil ve Smetanově Lhotě se ruší. Profil uvádí jen "Husova, 398 11 Protivín",
  // číslo popisné 304 je z ARES a má se doplnit i do profilu.
  streetAddress: "Husova 304",
  addressLocality: "Protivín",
  addressRegion: "Jihočeský kraj",
  postalCode: "398 11",
  addressCountry: "CZ",
  // Střed ulice Husova podle OpenStreetMap, přesný bod domu v OSM není.
  geo: { latitude: 49.2066, longitude: 14.2168 },
  /**
   * Otevírací doba podle profilu firmy na Googlu. Musí se shodovat s profilem,
   * jinak Google bere údaje o firmě jako nespolehlivé.
   */
  // Profil má Po–So 8–17 (8. 12. 2026). Sobota zatím není potvrzená, viz README.
  openingHours: { days: "Po–Pá", opens: "08:00", closes: "17:00" },
  /**
   * Profil firmy na Mapách Google. Odkazuje na něj kontakt i strukturovaná data.
   * Odkaz přes CID profilu, platí i po přejmenování.
   */
  googleMaps: "https://maps.google.com/?cid=16346818538660126167",
  // Facebook a Instagram firma má, ale nikdo se o ně nestará, proto na webu nejsou
  // (8. 12. 2026). Až se o ně někdo začne starat: facebook.com/okelectriccz
  // a instagram.com/okelectric.cz.
} as const;

/**
 * Kam chodí poptávky z formuláře (domluveno 7. 12. 2026). Majitel této schránky je
 * zároveň správcem údajů z formuláře, viz stránka Zpracování osobních údajů.
 */
export const FORM_TO = "lesak@okelectric.cz";

/**
 * Působnost. Web říká, ODKUD firma je, ne KDE působí.
 *
 * Firma nechce působit jako celostátní, ale nechce se ani uzavřít do jednoho regionu.
 * Viditelný text proto jmenuje jen sídlo ("u Písku") a dosah dokládá konkrétními
 * zakázkami, ne hranicí. Výčty obcí zůstávají jen ve
 * strukturovaných datech, titulcích a meta popiscích, kde pomáhají vyhledávačům
 * a návštěvník je jako hranici nevnímá.
 */
export const BASE_LINE = "Sídlo máme u Písku";

/**
 * Tři úrovně dojezdu podle druhu práce, ne podle zeměpisu. Vykreslují se
 * u schématu okruhů na homepage.
 */
/**
 * Celkový počet realizací firmy (350, potvrzeno 14. 9. 2026). Na webu je nafocený
 * jen zlomek, proto se číslo nepočítá z referencí. V hero se napočítá
 * "{číslo}+ realizací". Při null by tam stál text "Stovky realizací s fotkou".
 */
export const REALIZATIONS_COUNT: number | null = 350;

export const COVERAGE = {
  core: {
    label: "Servis a drobné opravy",
    promise: "Po okolí sídla přijedeme i na jednu zásuvku nebo kapající ventil.",
  },
  extended: {
    label: "Montáže a rekonstrukce",
    promise:
      "Elektroinstalace, kotelny, fotovoltaiky i klimatizace stavíme tam, kde nás zákazník potřebuje.",
  },
  nationwide: {
    label: "Velké a specializované zakázky",
    promise:
      "Velké zakázky realizujeme po celé ČR. Vzdálenost řešíme až u nabídky.",
  },
} as const;

/**
 * Obce pro strukturovaná data. Ve viditelném obsahu se nepoužívají.
 * Jsou to místa s doloženou realizací, ne přání.
 */
export const REGIONS_LOCAL = [
  "Písek",
  "Protivín",
  "Blatná",
  "Vodňany",
  "Čimelice",
  "Smetanova Lhota",
  "Mirovice",
  "Milevsko",
  "Strakonice",
  "Horažďovice",
  "České Budějovice",
  "Tábor",
  "Prachatice",
] as const;

export const REGIONS_EXTENDED = [
  ...REGIONS_LOCAL,
  "Praha",
  "Plzeň",
  "Brno",
  "Ostrava",
] as const;

/** Věta o dojezdu pod postupem na stránce služby, liší se podle druhu práce. */
export function coverageLine(reach: "local" | "national") {
  return reach === "national"
    ? "Za touhle prací jezdíme i daleko, vzdálenost řešíme až u nabídky."
    : "Servis a menší práce děláme hlavně v okolí, větší zakázku probereme kdekoli.";
}

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  town: string;
  /** Obory, které dělá. Na kartě člena týmu se podsvítí mezi všemi obory firmy. */
  handles: string[];
  /**
   * Podnikatelské údaje, které musí OSVČ uvádět na webu (§13a živnostenského zákona).
   * Převzato z ARES 14. 10. 2026, při změně ověřit tam.
   */
  ico: string;
  /** Jen u plátců DPH. DIČ od klienta, 15. 10. 2026. */
  dic?: string;
  address: string;
  /** Městský úřad, u kterého je vedený v živnostenském rejstříku. */
  tradeOffice: string;
};

export const TEAM: TeamMember[] = [
  {
    slug: "ondrej-krejci",
    name: "Ing. Ondřej Krejčí",
    role: "Poptávky, nabídky, konzultace a koordinace akcí, elektrikář",
    phone: "+420739664789",
    phoneDisplay: "+420 739 664 789",
    email: "krejci@okelectric.cz",
    town: "Protivín",
    handles: [
      "kotelny-tepelna-cerpadla",
      "fotovoltaika",
      "rekuperace",
      "elektroinstalace",
      "instalaterske-topenarske-prace",
      "klimatizace",
      "elektrorevize",
    ],
    ico: "09891374",
    dic: "CZ8803231371",
    address: "Husova 304, 398 11 Protivín",
    tradeOffice: "Písek",
  },
  {
    slug: "ondrej-lesak",
    name: "Ing. Ondřej Lesák",
    role: "Zabezpečení, alarmy, chytrá domácnost, dokumentace, elektrikář",
    phone: "+420776229279",
    phoneDisplay: "+420 776 229 279",
    email: "lesak@okelectric.cz",
    town: "Čimelice",
    handles: [
      "alarmy-zabezpeceni",
      "elektrorevize",
      "elektroinstalace",
      "fotovoltaika",
      "rekuperace",
    ],
    ico: "72118245",
    address: "Smetanova Lhota 12, 398 04 Smetanova Lhota",
    tradeOffice: "Písek",
  },
  {
    slug: "martin-vones",
    name: "Bc. Martin Voneš",
    role: "Elektrikář, realizace akcí",
    phone: "+420739764282",
    phoneDisplay: "+420 739 764 282",
    email: "vones@okelectric.cz",
    town: "Blatná",
    handles: ["elektroinstalace", "fotovoltaika", "rekuperace"],
    ico: "14224551",
    address: "Za Malým vrchem 1542, 388 01 Blatná",
    tradeOffice: "Blatná",
  },
  {
    slug: "milan-stecha",
    name: "Milan Štěcha",
    role: "Elektrikář",
    phone: "+420775338093",
    phoneDisplay: "+420 775 338 093",
    email: "stecha@okelectric.cz",
    town: "Písek",
    handles: ["elektroinstalace", "rekuperace"],
    ico: "23358661",
    address: "Denisova 1245, 397 01 Písek",
    tradeOffice: "Písek",
  },
];

export type Qualification = { label: string; detail: string };

export const QUALIFICATIONS: Qualification[] = [
  {
    label: "§6, §7 a §8 NV č. 194/2022",
    detail:
      "Platná oprávnění pro práci na elektrických zařízeních, obor 26-51-H, podle zákona č. 250/2021 Sb.",
  },
  {
    label: "Profesní kvalifikace 26-014-H",
    detail: "Montáž fotovoltaických systémů.",
  },
  {
    label: "Profesní kvalifikace 26-074-M",
    detail: "Instalatér soustav s tepelnými čerpadly a mělkých geotermálních systémů.",
  },
  {
    label: "Revize vyhrazených elektrických zařízení",
    detail:
      "Oprávnění TIČR podle zákona č. 250/2021 Sb. Výchozí i periodické revize elektroinstalací, hromosvodů a fotovoltaik.",
  },
  {
    label: "Koncesovaná živnost",
    detail: "Montáž, opravy a údržba zabezpečovací techniky.",
  },
];

/**
 * Značky, se kterými firma pracuje. Loga jsou stažená z webů výrobců a na webu se
 * vykreslují jednobarevně, aby pás nepůsobil jako reklamní plocha. Logo vždy vede
 * na web výrobce. Pokud se seznam vyprázdní, obě místa, kde se vykresluje, ho přeskočí.
 * `logoHeight` vyrovnává opticky rozdílné proporce log, v pixelech při výšce řádku.
 */
export type Partner = {
  name: string;
  detail: string;
  url: string;
  logo: string;
  logoHeight: number;
};

export const PARTNERS: Partner[] = [
  {
    name: "NIBE",
    detail: "Tepelná čerpadla",
    url: "https://www.nibe.eu/cz/cs/",
    logo: "/partners/nibe.svg",
    logoHeight: 20,
  },
  {
    name: "Zehnder",
    detail: "Rekuperace",
    url: "https://www.zehnder.cz/cs",
    // Jen nápis z loga, bez červeného čtverce: ve ztlumené jednobarevné řadě
    // z celého loga zbyl šedý čtverec a nápis v něm nebyl čitelný.
    logo: "/partners/zehnder-napis.svg",
    logoHeight: 34,
  },
  {
    name: "Jablotron",
    detail: "Alarmy a zabezpečení",
    url: "https://www.jablotron.com/",
    logo: "/partners/jablotron.svg",
    logoHeight: 20,
  },
  {
    name: "Hotjet",
    detail: "Tepelná čerpadla",
    url: "https://www.hotjet.cz/",
    logo: "/partners/hotjet.png",
    logoHeight: 26,
  },
  {
    name: "GoodWe",
    detail: "Střídače pro fotovoltaiku",
    url: "https://cz.goodwe.com/",
    logo: "/partners/goodwe.svg",
    logoHeight: 18,
  },
  {
    name: "SolaX",
    detail: "Střídače a baterie",
    url: "https://www.solaxpower.com/",
    logo: "/partners/solax.png",
    logoHeight: 22,
  },
  {
    name: "Daikin",
    detail: "Klimatizace",
    url: "https://www.daikin.cz/",
    logo: "/partners/daikin.svg",
    logoHeight: 20,
  },
  {
    name: "SolarEdge",
    detail: "Optimizéry a střídače",
    url: "https://www.solaredge.com/",
    logo: "/partners/solaredge.svg",
    logoHeight: 20,
  },
  {
    name: "Victron Energy",
    detail: "Bateriové systémy a měniče",
    url: "https://www.victronenergy.com/",
    logo: "/partners/victron.svg",
    logoHeight: 30,
  },
  {
    name: "DEHN",
    detail: "Ochrana před bleskem a přepětím",
    url: "https://www.dehn.cz/cs",
    logo: "/partners/dehn.svg",
    logoHeight: 24,
  },
];
