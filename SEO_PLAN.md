# SEO plan za organiziRUN

Želimo da osoba koja dogovara trčanje s ekipom pronađe organiziRUN, razumije kako se određuje zajednički tempo i stvori pozivnicu. Pojedinačne pozivnice trebaju ostati izvan rezultata pretraživanja.

## Lokalno stanje nakon provedbe

- Dovršene su sve tri stavke prve objave te favicon, Open Graph i WebSite JSON-LD iz druge objave.
- Lokalno su provjereni produkcijski build, HTML, sitemap, robots.txt, dijeljenje i prikaz na mobitelu. Stvaranje pozivnice i prijava provjereni su s testnim API-jem.
- Pravilo za API provjereno je u lokalnom Caddyju. Pri objavi treba ažurirati i Caddy prema [uputama za produkciju](DEPLOYMENT.md#caddy). Sam lokalni Next.js prosljeđuje API zahtjeve bez tog zaglavlja.
- Google Search Console, mjerenje rezultata, optimizacija performansi i dodatni vodiči ostaju izvan ove izmjene.

## Što smo provjerili

Na [produkciji](https://organizirun.skovacic.dev/) 23. 12. 2026. pregledani su HTTP odgovori i početni HTML. Stanje Googleova indeksa i broj pretraživanja nisu poznati.

| Nalaz                                                                                                                                        | Što mijenjamo                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `/`, `/create`, `/privacy` i `/cookies` vraćaju 200, isti naslov „organiziRUN” i opis „Tempo koji radi za sve.”                              | Svakoj stranici dati naslov i opis koji objašnjavaju njezinu svrhu.                         |
| Naslovnica već ima `lang="hr"`, primjer pozivnice i poveznicu na obrazac. U naslovu i uvodu ne piše da se radi o trčanju.                    | Zadržati primjer i objasniti kako ekipa dobiva prijedlog tempa.                             |
| Probni URL s izmišljenim tokenom vraća 200 bez `noindex`. Tek JavaScript provjerava postoji li pozivnica.                                    | Isključiti cijelu rutu iz indeksiranja već u prvom odgovoru.                                |
| `/sitemap.xml` i `/favicon.ico` vraćaju 404. `/robots.txt` vraća 200 i samo komentare. Javne stranice nemaju canonical ni Open Graph oznake. | Uvesti mapu javnih stranica, provjeriti odgovor iza Cloudflarea i urediti prikaz poveznica. |

## Prva objava

### 1. Odvojiti javne stranice od pozivnica

- U novom poslužiteljskom `app/r/[token]/layout.tsx` postaviti `robots.index: false` i generički naslov „Pozivnica za trčanje | organiziRUN”. Pravilo vrijedi za aktivne, istekle i nepostojeće pozivnice. Izostaviti token, mjesto, vrijeme i podatke sudionika iz opisa, društvenih kartica i strukturiranih podataka.
- Ne stavljati `/r/` u sitemap ni blokirati rutu u `robots.txt`. [Google mora moći pročitati oznaku noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Svatko s poveznicom i dalje može otvoriti važeću pozivnicu.
- Za odgovore `/api/runs/*` predvidjeti `X-Robots-Tag: noindex` u `deploy/Caddyfile.organizirun` ili na backendu. U produkciji Caddy šalje API zahtjeve izravno Spring Bootu. Provjeriti primjenu na stvarnoj konfiguraciji poslužitelja.

### 2. Prilagoditi naslovnicu i obrazac hrvatskim upitima

Početna pretpostavka je da korisnik već ima ekipu i želi organizirati zajedničko trčanje. Fokus su dogovor termina, pozivnica i tempo grupe. Potražnju za tim pojmovima treba provjeriti u Search Consoleu.

| Stranica  | Predloženi naslov u tražilici                          | Predloženi opis                                                                                                                |
| --------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `/`       | Organiziraj zajedničko trčanje s ekipom \| organiziRUN | Dogovori mjesto, vrijeme i udaljenost u jednoj pozivnici. Kad se ekipa prijavi, organiziRUN predlaže zajednički tempo trčanja. |
| `/create` | Stvori pozivnicu za trčanje \| organiziRUN             | Unesi termin, mjesto okupljanja, udaljenost i svoj lagani tempo. Pozivnicu zatim pošalji ekipi putem poveznice.                |

U `app/page.tsx` predlažem H1 **Organiziraj trčanje s ekipom**. Zadržati slogan „Tempo koji radi za sve.” i primjer s Jaruna. Gumb **Stvori pozivnicu za trčanje** vodi na postojeći `/create`. Ispod gumba dodati kratko objašnjenje.

#### Kako dogovaramo tempo?

1. Odaberi kada i gdje trčite te koliko kilometara planirate.
2. Pošalji poveznicu ekipi. Svatko upisuje nadimak i svoj uobičajeni tempo laganog trčanja u min/km.
3. Kad se prijave barem dva trkača, na pozivnici se prikazuje prijedlog zajedničkog tempa.

Uz polje „easy pace” na `/create` objasniti da „5:45” znači 5 minuta i 45 sekundi po kilometru. Uvod i primjer trebaju ostati čitljivi na mobitelu i uz otvoren banner za kolačiće.

### 3. Povezati metapodatke i javne URL-ove

- U `app/layout.tsx` postaviti `metadataBase` na `https://organizirun.skovacic.dev` i predložak naslova za podstranice. Iz iste konfiguracije graditi adrese u sitemapu. Svaka javna stranica dobiva [vlastiti canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) bez parametara. Ne nasljeđivati canonical naslovnice na drugim rutama.
- U `app/page.tsx`, `app/privacy/page.tsx` i `app/cookies/page.tsx` definirati [zasebne naslove](https://developers.google.com/search/docs/appearance/title-link) i [opise](https://developers.google.com/search/docs/appearance/snippet). Za `/create` koristiti novi `app/create/layout.tsx` jer je postojeća stranica klijentska komponenta, a [Next.js metapodatke izvozi iz poslužiteljskih komponenti](https://nextjs.org/docs/app/getting-started/metadata-and-og-images).
- U `app/sitemap.ts` izričito navesti `/`, `/create`, `/privacy` i `/cookies` kao trajne javne stranice. U `app/robots.ts` dodati apsolutnu adresu [sitemapa](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Nakon objave provjeriti konačni sadržaj obiju datoteka jer [Cloudflare može dodati vlastita pravila](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/).

## Provjera i mjerenje

- **Prije objave** zabilježiti dostupne podatke za prethodnih 28 dana u Google Search Consoleu. Ako mjerenje tek počinje, prva puna četiri tjedna koristiti kao polazište.
- **Pri izradi** pokrenuti `npm run lint` i `npm run build`. Na produkcijskoj verziji bez izvršavanja JavaScripta provjeriti četiri različita naslova i opisa, ispravne canonical adrese te `noindex` na testnoj pozivnici. Lokalno provjeriti i stvaranje, kopiranje i otvaranje pozivnice.
- **Nakon objave** provjeriti da sitemap vraća XML i status 200, sadrži samo četiri javne HTTPS adrese i da je naveden u `robots.txt`. U Search Consoleu predati sitemap te provjeriti `/` i `/create` alatom URL Inspection. Ne slati stvarne pozivnice vanjskim alatima.
- **Nakon 28 dana** usporediti [prikaze, klikove i CTR](https://support.google.com/webmasters/answer/7576553?hl=en) za `/` i `/create` s prethodnim razdobljem. Glavni pokazatelj je rast klikova s relevantnih upita koji ne sadrže naziv organiziRUN. Ako je uzorak malen, produljiti razdoblje prije zaključivanja.
- **Za broj stvorenih pozivnica** provjeriti je li GA4 uključen i prima li postojeći `run_created` uz privolu. `lib/analytics.ts` trenutačno isključuje automatski `page_view`, skriva izvornu putanju i prazni referrer. Ukupan broj događaja ne pokazuje koliko je pozivnica došlo iz pretrage. Za tu mjeru zasebno provjeriti atribuciju uz privolu i bez slanja tokena ili osobnih podataka.

## Druga objava

1. Dodati `app/icon.svg`, zajedničku sliku za dijeljenje i Open Graph podatke. Samo na naslovnici dodati [WebSite JSON-LD za naziv organiziRUN](https://developers.google.com/search/docs/appearance/site-names). Za pozivnice provjeriti da je prikaz pri dijeljenju generički.
2. Na mobitelu izmjeriti učitavanje i pomicanje sadržaja. Ako udaljeni Google Fonts usporavaju prikaz, zamijeniti `@import` iz `app/globals.css` s `next/font` i usporediti rezultate uz provjeru znakova č, ć, đ, š i ž.
3. Ako upiti pokazuju interes za tempo grupe, dodati vodič „Kako odabrati tempo kad trčimo različitim brzinama?” s primjerom za dvoje trkača, poveznicom na obrazac i ulazom s naslovnice. Ako stranice dobivaju prikaze uz malo klikova, prvo prilagoditi naslove i uvod stvarnim upitima.
