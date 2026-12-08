import Link from "next/link";
import { FORM_TO, NAP, TEAM } from "@/content/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  title: "Zpracování osobních údajů | OKelectric",
  description:
    "Jaké osobní údaje OKelectric zpracovává, když nám zavoláte, napíšete nebo pošlete poptávku, jak dlouho je držíme a jaká máte práva.",
  path: "/ochrana-osobnich-udaju",
  image: "/og/kontakt.jpg",
});

const crumbs = [
  { name: "Úvod", path: "/" },
  { name: "Zpracování osobních údajů", path: "/ochrana-osobnich-udaju" },
];

/** Datum poslední úpravy textu. Při změně posunout i v sitemap.ts. */
const UPDATED = "8. 12. 2026";

/*
 * Správcem údajů z formuláře je majitel schránky, kam poptávky chodí (FORM_TO),
 * u e-mailu na webu (NAP.email) majitel té adresy.
 */
const formController = TEAM.find((m) => m.email === FORM_TO) ?? TEAM[0];
const mailController = TEAM.find((m) => m.email === NAP.email) ?? TEAM[0];

function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-12 scroll-mt-28">
      <h2 className="font-display text-display-sm text-balance">{title}</h2>
      <div className="prose-body mt-4">{children}</div>
    </section>
  );
}

const LIST = "mt-4 list-disc space-y-2 pl-5 text-[1.0625rem] leading-[1.72] text-ink-soft";
const LINK = "text-brand-deep underline underline-offset-4 hover:text-ink";

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <article className="shell max-w-3xl pb-20 pt-8 sm:pb-28 sm:pt-10">
        <Breadcrumbs crumbs={crumbs} />

        <h1 className="mt-10 font-display text-display-lg text-balance">
          Zpracování osobních údajů
        </h1>
        <p className="mt-6 text-[1.15rem] leading-[1.6] text-ink-soft text-pretty">
          Údaje, které nám dáte, potřebujeme, abychom se vám mohli ozvat, připravit nabídku a
          zakázku udělat. Nikomu je neprodáváme a reklamu podle nich necílíme.
        </p>

        <Section title="Kdo údaje zpracovává">
          <p>
            Pod značkou OKelectric pracují samostatní podnikatelé. Správcem údajů z poptávkového
            formuláře je {formController.name}, IČO {formController.ico}, {formController.address}.
            {formController !== mailController && (
              <>
                {" "}
                Správcem údajů z e-mailu {NAP.email} je {mailController.name}, IČO{" "}
                {mailController.ico}, {mailController.address}.
              </>
            )}
          </p>
          <p>
            Když zavoláte nebo napíšete přímo někomu jinému z týmu, správcem je ten, s kým jednáte.
            Kontakty a IČO všech jsou na stránce{" "}
            <Link href="/o-nas#tym" className={LINK}>
              O nás
            </Link>
            .
          </p>
        </Section>

        <Section title="Jaké údaje a proč">
          <p>
            Z formuláře, e-mailu nebo telefonátu: jméno, telefon, e-mail, obec nebo adresu zakázky a
            to, co nám o zakázce napíšete. Použijeme je k tomu, abychom se vám ozvali, domluvili
            prohlídku a poslali nabídku. Právním základem je jednání o smlouvě na vaši žádost
            (čl. 6 odst. 1 písm. b GDPR).
          </p>
          <p>
            Když zakázku uděláme, zpracováváme navíc údaje potřebné k fakturaci a k dokladům, které
            k práci patří (třeba revizní zprávy). Tady jde o plnění smlouvy a o povinnosti, které
            nám ukládají zákony o účetnictví, dani a revizích (čl. 6 odst. 1 písm. b a c GDPR).
          </p>
        </Section>

        <Section title="Jak dlouho je držíme">
          <ul className={LIST}>
            <li>Poptávku, ze které zakázka nebude, smažeme nejpozději do jednoho roku.</li>
            <li>
              Údaje k hotové zakázce držíme po dobu záruky a promlčení případných nároků, faktury
              a účetní doklady tak dlouho, jak to vyžaduje zákon (nejčastěji 10 let).
            </li>
          </ul>
        </Section>

        <Section title="Kdo další k údajům má přístup">
          <p>Jen služby, bez kterých by web a pošta nefungovaly:</p>
          <ul className={LIST}>
            <li>poskytovatel hostingu, který provozuje web a vede technické záznamy o přístupech,</li>
            <li>poskytovatel e-mailových schránek.</li>
          </ul>
          <p className="mt-4">
            Všichni údaje zpracovávají jen podle našich pokynů. Pokud některý z nich data přenáší
            mimo EU (například do USA), děje se tak na základě standardních smluvních doložek
            schválených Evropskou komisí, případně rámce EU–USA pro ochranu osobních údajů.
          </p>
        </Section>

        <Section id="cookies" title="Cookies a měření návštěvnosti">
          <p>
            Základní návštěvnost měříme nástrojem, který cookies neukládá
            a jednotlivé návštěvníky nerozlišuje déle než jeden den. Vidíme jen souhrnná čísla,
            třeba kolik lidí přišlo na stránku fotovoltaiky. Běží proto i bez vašeho souhlasu.
          </p>
          <p>
            Podrobnější přehled nám dává Google Analytics od společnosti Google Ireland Limited.
            Zapne se jen tehdy, když v liště dole na stránce kliknete na „Přijmout“. Do té doby web
            od Googlu nic nenačítá. Po souhlasu Google uloží do prohlížeče cookies <code>_ga</code>{" "}
            a <code>_ga_P3VJ2GXD5V</code> (platí až 2 roky) a dozví se, které stránky jste
            prohlíželi, z jakého zařízení a přibližně odkud. Data mohou putovat i na servery
            Googlu v USA, které jsou zapojené do rámce EU–USA pro ochranu údajů. K reklamě
            ani k cílení je nepoužíváme.
          </p>
          <p>
            Souhlas můžete kdykoli odvolat odkazem „Nastavení cookies“ v patičce každé stránky.
            Cookies Google Analytics pak smažeme a měření se vypne.
          </p>
        </Section>

        <Section title="Vaše práva">
          <p>
            Můžete chtít vědět, jaké údaje o vás máme, nechat je opravit nebo smazat, omezit jejich
            zpracování, vznést námitku nebo je dostat ve strojově čitelné podobě. Stačí napsat na{" "}
            <a href={`mailto:${mailController.email}`} className={LINK}>
              {mailController.email}
            </a>{" "}
            nebo zavolat na{" "}
            <a href={`tel:${mailController.phone}`} className={LINK}>
              {mailController.phoneDisplay}
            </a>
            . Odpovíme nejpozději do měsíce.
          </p>
          <p>
            Pokud se vám nebude líbit, jak s údaji zacházíme, můžete si stěžovat u Úřadu pro
            ochranu osobních údajů (
            <a href="https://uoou.gov.cz" target="_blank" rel="noopener noreferrer" className={LINK}>
              uoou.gov.cz
            </a>
            ).
          </p>
        </Section>

        <p className="mt-14 text-[0.875rem] text-ink-faint">Platné od {UPDATED}.</p>
      </article>
    </>
  );
}
