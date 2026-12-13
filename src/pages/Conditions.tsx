import { SUPPORT_EMAIL, TERMS_UPDATED_CS, TERMS_VERSION } from '../legal';

export default function Conditions() {
    return (
        <div className="conditions-container">
            <h1>Podmínky používání</h1>
            <p className="updated">Poslední aktualizace: {TERMS_UPDATED_CS} (verze {TERMS_VERSION})</p>

            <h2>1. Úvod</h2>
            <p>Správcem osobních údajů a těchto podmínek používání („Podmínky") ve smyslu Nařízení GDPR je <b>Robert Darvaš</b>, e-mail: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>, tel.: <a href="tel:+420606419436">+420 606 419 436</a> (dále jen „správce", „my" nebo „nám").</p>
            <p>Zápisem do beta programu s podmínkami souhlasíte a zavazujete se jimi řídit. Pokud s něčím zde nesouhlasíte, neregistrujte se.</p>

            <div className="warning">
                <b>⚠️ Důležité upozornění pro beta verzi:</b> Služba je ve vývoji a je poskytována „jak je". Data mohou být kdykoliv smazána, služba může být nedostupná a mohou se vyskytnout chyby. Nepoužívejte citlivé údaje ani hesla, která používáte jinde. Pokud se aplikace dokončí a dočká oficiálního vydání, všechna data z beta verze budou smazána (o tom vás budeme informovat e-mailem).
            </div>

            <h2 id="gdpr">2. Zpracování osobních údajů (GDPR)</h2>
            <h3>2.1 Jaké údaje zpracováváme?</h3>
            <p><b>Při návštěvě webu a aplikace</b> (qero.chat, app.qero.chat a další subdomény):</p>
            <ul>
                <li><b>IP adresu a technické údaje požadavku</b> (čas, navštívená adresa, typ prohlížeče) - server je automaticky zapisuje do svých záznamů (logů). Slouží jen k ochraně proti útokům a zneužití a k řešení technických problémů.</li>
            </ul>
            <p><b>Při registraci, přihlášení a obnově hesla</b> (ochrana proti botům):</p>
            <ul>
                <li><b>Ověření, že nejste robot</b> - formuláře chrání služba <b>Cloudflare Turnstile</b>. Ta k ověření zpracovává vaši IP adresu, údaje o prohlížeči a zařízení a technické signály z ověřovacího okénka. My od ní dostaneme jen výsledek (prošlo/neprošlo) a nic dalšího si z ověření neukládáme.</li>
            </ul>
            <p><b>Při registraci</b> (formulář v aplikaci):</p>
            <ul>
                <li><b>Jméno/Přezdívku, e-mail a heslo</b> - k založení účtu (podrobnosti níže v části V aplikaci).</li>
                <li><b>Volbu zasílání novinek</b> - zda chcete dostávat e-maily o vývoji projektu.</li>
                <li><b>Informace o souhlasu</b> - souhlas s podmínkami, potvrzení věkové hranice a verzi podmínek, se kterou jste souhlasili.</li>
            </ul>
            <p>Jméno, e-mail, heslo a souhlas s podmínkami jsou pro registraci nutné, bez nich účet založit nelze. Odběr novinek je nepovinný.</p>
            <p><b>Při dřívějším zápisu do beta programu</b> (do 13. prosince 2026 přes formulář na webu) jsme ukládali e-mail, volbu zasílání novinek, informace o souhlasu (souhlas s podmínkami, potvrzení věkové hranice, verzi podmínek a čas zápisu) a čas odeslání pozvánky. Pokud se na stejný e-mail zaregistrujete, zápis propojíme s vaším účtem.</p>
            <p><b>Když nám napíšete</b> na {SUPPORT_EMAIL} nebo zavoláte, zpracováváme vaši adresu či číslo a obsah zprávy, abychom vám mohli odpovědět.</p>
            <p><b>V aplikaci</b> zpracováváme k vašemu účtu:</p>
            <ul>
                <li><b>E-mail</b> - identifikace vlastníka účtu, přihlášení a obnova hesla.</li>
                <li><b>Jméno/Přezdívka</b> - aby ostatní věděli, s kým si píšou.</li>
                <li><b>Kód přítele</b> - náhodný kód, podle kterého si vás ostatní přidají do přátel. Vidíte ho jen vy, sdílíte ho, s kým chcete, a kdykoliv si můžete vygenerovat nový (starý tím přestane platit).</li>
                <li><b>Heslo</b> - k ověření vlastnictví účtu. Ukládáme v hashované podobě, to znamená, že ani my vaše heslo nevíme.</li>
                <li><b>Profilová fotka a banner</b> - je v rámci aplikace nepovinné. Pokud nic nenahrajete, aplikace použije výchozí.</li>
                <li><b>Stav a textový status</b> - slouží k oznámení přátelům, že jste online a mohou vám napsat. Pokud se vám nelíbí automatické přiřazování, můžete ho změnit např. na OFFLINE. Textový status je prvek pro upravitelnost vašeho profilu.</li>
                <li><b>Vámi vytvořený obsah</b> - zprávy v chatech a názvy a ikony chatů, které jste vytvořili.</li>
                <li><b>Přátelé, žádosti o přátelství a blokace</b> - aby aplikace věděla, s kým si můžete psát. Po registraci nebo přijetí pozvánky do bety vás automaticky přidáme do přátel s autorem projektu, abyste měli kam psát dotazy a nahlášení chyb.</li>
                <li><b>Přihlášená zařízení</b> - ke každému přihlášení ukládáme čas přihlášení a poslední aktivity, volbu „Zapamatuj si mě“ a údaj o prohlížeči a systému (tzv. user agent). Slouží k bezpečnosti účtu: díky tomu vás nemusíme často odhlašovat, poznáme zneužitý přihlašovací token a v nastavení vám ukážeme, kde všude jste přihlášení, a dovolíme vám jednotlivá zařízení odhlásit.</li>
                <li><b>Stav přečtení chatů</b> - kdy jste který chat naposledy otevřeli, abychom vám mohli ukázat počet nepřečtených zpráv.</li>
                <li><b>Jednorázové odkazy</b> - pozvánka do bety, obnova hesla a potvrzení nového e-mailu. Ukládáme jen jejich otisk (hash), u změny e-mailu i novou adresu (šifrovaně).</li>
                <li><b>Záznamy o činnosti účtu</b> - registrace, přihlášení, přijetí pozvánky, změna hesla nebo e-mailu (včetně původní a nové adresy), žádost o obnovu hesla, nahrání souboru a smazání účtu. Slouží k zabezpečení služby a řešení incidentů.</li>
            </ul>
            <p>Nedochází k automatizovanému rozhodování ani profilování ve smyslu čl. 22 GDPR.</p>

            <h3>2.2 Právní základ zpracování</h3>
            <p>Zpracování vašich osobních údajů probíhá na základě následujících právních titulů:</p>
            <ul>
                <li><b>Souhlas (čl. 6(1)(a) GDPR)</b> - zasílání e-mailů s novinkami (jen pokud jste ho zaškrtli).</li>
                <li><b>Plnění smlouvy (čl. 6(1)(b) GDPR)</b> - registrace a založení účtu, dříve zápis do bety a zaslání pozvánky, provoz účtu, přihlášení, posílání zpráv, zobrazení stavu přátelům a dobrovolně nahrané profilové fotky, bannery a ikony chatů.</li>
                <li><b>Oprávněný zájem (čl. 6(1)(f) GDPR)</b> - zajištění bezpečnosti webu a služby, prevence zneužití, technická údržba a ochrana před útoky (serverové záznamy, omezení počtu požadavků, ověření proti botům, záznamy o činnosti účtu, přihlášená zařízení), vyřizování vašich dotazů na podpoře a zachování smyslu konverzací ostatních uživatelů po smazání účtu (viz 2.3).</li>
            </ul>

            <h3>2.3 Doba uchování vašich dat</h3>
            <ul>
                <li><b>Účet</b> - do doby, než ho smažete (v nastavení aplikace), nebo nás o smazání požádáte.</li>
                <li><b>Dřívější zápis do beta programu</b> - do konce beta testu, do smazání vašeho účtu, nebo dokud nás nepožádáte o jeho smazání. Souhlas se zasíláním novinek můžete odvolat kdykoli.</li>
                <li><b>Nahrané obrázky</b> (profilová fotka, banner, ikona chatu) - když je nahradíte, odstraníte nebo smažete účet či chat, smažeme je i z úložiště, zpravidla hned, nejpozději do 2 dnů. Stejně mažeme obrázky, které jste nahráli, ale nikde nepoužili.</li>
                <li><b>Jednorázové odkazy</b> - platí 15 minut (obnova hesla), 30 minut (potvrzení e-mailu), nebo 7 dní (pozvánka) a po vypršení je do hodiny mažeme.</li>
                <li><b>Záznamy o činnosti účtu</b> - automaticky mažeme po 90 dnech.</li>
                <li><b>Přihlášená zařízení</b> - po dobu přihlášení (nejdéle 90 dní se „Zapamatuj si mě“, jinak 1 den; zařízení, které 30 dní nepoužijete, odhlásíme automaticky) a poté maximálně 8 dní, než je automaticky smažeme. To platí i po odhlášení zařízení nebo změně hesla.</li>
                <li><b>Serverové záznamy (logy) s IP adresou</b> - automaticky mažeme po 14 dnech.</li>
                <li><b>E-maily na podporu</b> - po dobu vyřízení žádosti a poté nejdéle 1 rok (kdyby se problém opakoval).</li>
                <li><b>Zálohy</b> - běží v rotaci, to znamená, že se staré zálohy postupně nahrazují za nové. Doba rotace je aktuálně 4 dny.</li>
            </ul>
            <p><b>Co se stane při smazání účtu:</b> jméno, e-mail, heslo, profilovou fotku, banner, status a odznaky okamžitě odstraníme, stejně jako žádosti o přátelství, jednorázové odkazy a zápis do bety. Ze všech zařízení vás odhlásíme. Vaše odeslané zprávy ve společných chatech ale zůstanou, aby konverzace dávala ostatním dál smysl. Váš profil od nich bude trvale odpojen a zobrazíte se u nich jen jako „Smazaný uživatel“. Společné chaty včetně názvu a ikony zůstanou i druhému účastníkovi.</p>
            <p>V případě beta testu budou data smazána také tehdy, pokud se aplikace dočká oficiálního vydání. O tom vás dostatečně předem upozorníme e-mailem nebo přímo v aplikaci.</p>

            <h3>2.4 Kdo má k údajům přístup?</h3>
            <p>K údajům májí přístup pouze někteří členové našeho týmu. Zejména se jedná o hlavního vývojáře a správce sítě. Údaje (včetně nahraných obrázků) jsou uloženy na našich serverech v ČR. Výjimkou jsou služby, které pro nás jako zpracovatelé podle čl. 28 GDPR zajišťují externí poskytovatelé:</p>
            <ul>
                <li><b>Cloudflare</b> - službou Turnstile ověřuje, že registraci, přihlášení a obnovu hesla neodesílá robot. Zpracovává IP adresu a technické údaje o prohlížeči a zařízení, a to jen pro účely ochrany proti botům, ne pro reklamu ani sledování.</li>
                <li><b>Mailgun</b> - odesílá automatické e-maily (pozvánky, obnova hesla, potvrzení e-mailu, dříve i potvrzení zápisu do bety). Dostává jen adresu příjemce a obsah e-mailu.</li>
                <li><b>Seznam.cz</b> - provozuje naši schránku podpory {SUPPORT_EMAIL}. Ukládá e-maily, které nám pošlete a naše odpovědi.</li>
            </ul>
            <p>Ostatní uživatelé vidí jen to, co je potřeba pro správné fungování aplikace: vaši přezdívku, fotku, banner, odznaky, stav a status vidí přátelé, zprávy vidí jen účastníci daného chatu. Váš e-mail ostatním uživatelům nezobrazujeme a nikdo vás podle něj v aplikaci nemůže vyhledat.</p>
            <p>Další výjimkou jsou přihlášky do týmu, které sbíráme přes Google Forms (viz 2.10).</p>

            <h3>2.5 Vaše práva</h3>
            <p>Vy jakožto uživatel aplikace QeroChat máte právo na:</p>
            <ul>
                <li><b>Přístup:</b> kdykoliv si můžete vyžádat kopii vašich dat.</li>
                <li><b>Opravu:</b> většinu údajů (přezdívku, fotku, banner, status, heslo, e-mail) změníte sami v nastavení aplikace. O opravu ostatních nás můžete požádat.</li>
                <li><b>Výmaz:</b> účet můžete kdykoliv smazat sami v nastavení aplikace, nebo nás o smazání údajů požádat. Smažeme vše, co nemusíme nebo nesmíme uchovat (viz 2.3). Výjimkou jsou zprávy, které jste poslali do společných chatů - ty zůstanou bez vazby na váš profil.</li>
                <li><b>Omezení zpracování:</b> v případech podle čl. 18 GDPR (např. když napadnete přesnost údajů) můžete požádat, abychom vaše údaje jen uchovávali a jinak s nimi do vyřešení věci nepracovali.</li>
                <li><b>Přenositelnost:</b> údaje, které jste nám sami poskytli a které zpracováváme na základě souhlasu nebo smlouvy, vám na požádání pošleme ve strojově čitelném formátu (nejčastěji .json), včetně nahraných obrázků.</li>
                <li><b>Námitku (čl. 21 GDPR):</b> kdykoliv můžete vznést námitku proti zpracování, které provádíme na základě oprávněného zájmu (zabezpečení služby). Zpracování pak ukončíme, pokud nedoložíme závažné důvody, které převažují nad vašimi zájmy.</li>
                <li><b>Odvolání souhlasu:</b> souhlas se zasíláním novinek můžete kdykoliv odvolat e-mailem. Odvolání nemá vliv na váš účet. Pokud chcete ukončit i účet, smažte ho v nastavení, nebo požádejte o jeho smazání (právo na výmaz).</li>
                <li><b>Podání stížnosti:</b> máte právo podat stížnost u Úřadu pro ochranu osobních údajů (ÚOOÚ), pokud se domníváte, že zpracování vašich dat probíhá v rozporu se zákonem.</li>
            </ul>

            <h3>2.6 Jak mohu svá práva uplatnit?</h3>
            <p>Svá práva můžete uplatnit kontaktováním našeho týmu na e-mailu <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Pro ušetření našeho i vašeho času pište vždy z e-mailu, který máte u účtu uvedený.</p>
            <p>Na žádosti nejčastěji odpovídáme do 2 až 3 dnů, nejpozději však do jednoho měsíce od jejich obdržení. Jen ve výjimečných případech (složitá žádost nebo velký počet žádostí) můžeme lhůtu prodloužit o další dva měsíce. O tom vás vždy informujeme do jednoho měsíce i s důvodem.</p>
            <p>Pokud by nastal případ, kdy by data musela být smazána manuálně, informujeme vás o tom a data smažeme také v této lhůtě.</p>

            <h3>2.7 Zabezpečení</h3>
            <ul>
                <li><b>Šifrované spojení</b> - veškerá komunikace s webem i aplikací probíhá přes HTTPS a zabezpečený WebSocket.</li>
                <li><b>Šifrované ukládání</b> - zprávy, názvy chatů, textový status, záznamy o činnosti účtu, údaje o prohlížeči a systému u přihlášených zařízení a údaje v jednorázových odkazech ukládáme na serveru šifrovaně.</li>
                <li><b>Hesla</b> - ukládáme jen jako hash.</li>
                <li><b>Přihlášení</b> - přihlašovací token platí krátce a aplikace ho průběžně obnovuje. Pokud by někdo použil starší, už vyměněný token, přihlášení na daném zařízení zrušíme. Změna hesla odhlásí všechna ostatní zařízení, obnova hesla přes e-mail odhlásí úplně všechna.</li>
                <li><b>Ochrana proti zneužití</b> - omezení počtu požadavků (rate limiting), ověření proti botům u přihlášení, obnovy hesla a zápisu do bety (Cloudflare Turnstile) a jednorázové odkazy s krátkou platností.</li>
            </ul>
            <p>Zprávy <b>nejsou</b> šifrované end-to-end. Server je musí umět dešifrovat, aby je mohl doručit druhé straně. <b>Proto do chatu nepište hesla ani jiné citlivé údaje.</b></p>
            <p>Nikdo vám nemůže zaručit 100% bezpečí, a tedy ani my ne. Pokud zjistíme únik osobních údajů, který by pro vás mohl představovat vysoké riziko, budeme vás bez zbytečného odkladu informovat.</p>

            <h3>2.8 Cookies a úložiště v prohlížeči</h3>
            <p>Naše služby neobsahují žádné cookies třetí strany pro monitorování návštěvnosti, nebo zobrazování reklam.</p>
            <p>Pro fungování aplikace využíváme následující úložiště v prohlížeči:</p>
            <ul>
                <li><b>Session storage</b> - přihlašovací token a základní údaje vašeho profilu pro aktuální relaci (data jsou smazána po zavření prohlížeče). Token aplikace sama průběžně obnovuje.</li>
                <li><b>Local storage</b> - přihlašovací token a základní údaje profilu (jen při volbě „Zapamatuj si mě“), zvolený motiv vzhledu, zda jste prošli průvodcem v aplikaci a seznam webů, u kterých jste zaškrtli, že se vás už nemáme ptát před otevřením odkazu. Data přetrvávají i po zavření prohlížeče, token a profil smaže odhlášení.</li>
            </ul>
            <p>Při přihlášení, obnově hesla a zápisu do bety se ze serverů Cloudflare načítá ověřovací okénko Turnstile (viz 2.4). Slouží výhradně k ochraně proti botům, nepoužívá se ke sledování ani k reklamě.</p>
            <p>Webová stránka qero.chat sama nic neukládá. Úložiště v aplikaci je technicky nezbytné pro její fungování (§ 89 odst. 3 zákona o elektronických komunikacích), a proto k němu váš souhlas nepotřebujeme.</p>

            <h3>2.9 Předávání mimo EU</h3>
            <p>Naše servery běží přímo v České republice. E-maily přes Mailgun odesíláme z jeho evropského regionu. Mailgun je ale součástí mezinárodní skupiny se zázemím i v USA, a pokud by k údajům došlo k přístupu mimo EU, děje se tak jen se zárukami podle kapitoly V GDPR (standardní smluvní doložky, případně rámec EU-USA pro ochranu osobních údajů). Schránka podpory u Seznam.cz je také v ČR. Ověření proti botům zajišťuje Cloudflare, americká společnost s celosvětovou sítí serverů. Údaje z ověření tak mohou být zpracovány i mimo EU, a to se zárukami podle kapitoly V GDPR (rámec EU-USA pro ochranu osobních údajů, standardní smluvní doložky). Další výjimkou jsou náborové formuláře, které zpracovává společnost Google.</p>

            <h3>2.10 Přihlášky do týmu</h3>
            <p>Pokud se hlásíte do našeho týmu, vyplňujete formulář služby <b>Google Forms</b>. Zpracováváme jen to, co do přihlášky sami napíšete (např. jméno nebo přezdívku, kontakt, informace o zkušenostech a odkazy na ukázky práce).</p>
            <ul>
                <li><b>Účel a právní základ:</b> vyřízení vaší přihlášky a domluva spolupráce, tedy kroky před uzavřením dohody na vaši žádost (čl. 6(1)(b) GDPR).</li>
                <li><b>Doba uchování:</b> po skončení náboru přihlášky smažeme. Pokud se k nám přidáte, ponecháme si jen údaje potřebné ke spolupráci.</li>
                <li><b>Kdo má přístup:</b> členové týmu, kteří nábor vyřizují, a společnost Google jako zpracovatel podle čl. 28 GDPR. Google může údaje zpracovávat i mimo EU, a to se zárukami podle kapitoly V GDPR (rámec EU-USA pro ochranu osobních údajů a standardní smluvní doložky).</li>
                <li><b>Vaše práva:</b> o přístup, opravu nebo smazání přihlášky můžete kdykoli požádat na <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</li>
            </ul>
            <p>Do přihlášky prosím nevyplňujte citlivé údaje (např. o zdraví) ani hesla. Pokud vám ještě nebylo 15 let, přihlášku podejte jen se souhlasem zákonného zástupce.</p>

            <h2>3. Podmínky používání</h2>
            <h3>3.1 Co je QeroChat?</h3>
            <p>QeroChat je moderní chatovací platforma od hráčů pro hráče, která vznikla primárně za účelem rozšíření portfolia autorů a nemá za cíl stát se globální platformou.</p>
            <p>Zaměřujeme se na jednoduchost, originální funkce a možnost mít vše na jednom místě.</p>

            <h3>3.2 Kdo může službu používat?</h3>
            <p>Služba je tvořená primárně pro Čechy a Slováky, ale může ji používat prakticky kdokoliv, kdo neporušuje zákony své země ani zákony na ochranu dětí a mladistvých.</p>
            <p>Zapsat se do bety a používat službu můžete od 15 let v ČR a od 16 let na Slovensku. V ostatních zemích platí věková hranice podle místního práva, nejméně však 16 let. Mladší uživatelé mohou službu používat jen se souhlasem zákonného zástupce. Pokud zjistíme, že věkovou hranici nesplňujete a souhlas zákonného zástupce nemáte, vyhrazujeme si právo zápis nebo účet smazat.</p>

            <h3>3.3 Pravidla chování</h3>
            <p>V celé síti webů, které jsou spravovány pod doménou qero.chat musíte dodržovat zákony ČR a také námi stanovená pravidla, konkrétně se jedná o:</p>
            <p><b>3.3.1 Zodpovědnost uživatele:</b> Uživatel je zodpovědný za zabezpečení svého účtu. Jedná se zejména o to nastavit silné heslo, které nepoužíváte jinde.</p>
            <p><b>3.3.2</b> Uživatel musí dodržovat pravidla slušného chování a neporušovat zákony ČR: Je zakázána jakákoliv forma obtěžování, vydírání, zesměšňování, vyhrožování a měli byste se vyhnout vulgaritám na konkrétní osobu. Nabádání k sebevraždě, nebo propagace sebepoškozování je vysoce trestaná!</p>
            <p><b>3.3.3</b> Je zakázaná jakákoliv forma propagace nacismu, rasismu či xenofobie.</p>
            <p><b>3.3.4</b> Je zakázáno zneužívat chyby systému. Uživatel je povinen chyby nahlásit například prostřednictvím nahlašovacího systému v aplikaci a to jak v beta verzi, tak i při oficiálním vydání.</p>
            <p><b>3.3.5</b> Je zakázáno jakkoliv záměrně zatěžovat náš systém. Jedná se zejména o spam, DOS/DDOS či jiné útoky s cílem shodit náš systém. Útoky typu DOS/DDOS jsou v České republice trestné! Jako spam je považováno psání neustále stejných zpráv dokola.</p>
            <p><b>3.3.6</b> Je zakázáno záměrně sdělovat nepravdivé informace, nebo sdílet deepfake videa.</p>
            <p><b>3.3.7</b> Je zakázáno obcházet udělené permanentní či časově omezené tresty jako například vytvářením nových účtů.</p>
            <p><b>3.3.8</b> Je zakázáno šířit osobní údaje o sobě, nebo jiných uživatelech. Myslete na své soukromí i soukromí jiných.</p>
            <p><b>3.3.9</b> Je zakázáno nahrávat nevhodný obsah. Profilovka/banner obsahující 18+ (zejména pornografický) obsah, nebo znázornující násilí a to platí i pro nevhodné přezdívky.</p>
            <p><b>3.3.10</b> Je zakázáno navádět jiné uživatele k porušování pravidel.</p>
            <p><b>3.3.11</b> Je zakázáno posílat závadné odkazy (zejména se jedná o malware, scam, nebo stránky zobrazující nahotu a 18+ obsah).</p>
            <p><b>3.3.12</b> Je zakázáno zneužívat díry v těchto pravidlech. Nalezené díry je nutné nahlásit stejně jako chyby systému.</p>
            <p><b>3.3.13</b> Je zakázáno svůj účet dále přeprodávat, nebo předávat ostatním za účelem obcházení trestu, nebo za účelem obcházení omezeného přístupu beta verze.</p>

            <h3>3.4 Odpovědnost a záruky</h3>
            <p>Služba je poskytovaná tak, „jak je". V rámci beta verze a v rozsahu, který připouští právní předpisy, neodpovídáme za případné výpadky, ztrátu dat či chyby a ani za obsah tvořený uživateli. Tím nejsou dotčena vaše práva, která vám zákon zaručuje a která nelze smluvně vyloučit (např. odpovědnost za škodu způsobenou úmyslně nebo z hrubé nedbalosti).</p>
            <p>Za vše co u nás publikujete včetně (obrázků, profilových fotek, bannerů, samotných zpráv) nesete plnou odpovědnost vy. Neručíme za případné zneužití vámi nahraných dat.</p>

            <h3>3.5 Ukončení účtu</h3>
            <p>Vy máte právo svůj účet smazat kdykoliv a my si vyhrazujeme právo váš účet pozastavit (zabanovat) kdykoliv, pokud porušíte tyto podmínky. Proti tomu se můžete odvolat pomocí e-mailové komunikace.</p>

            <h3>3.6 Duševní vlastnictví</h3>
            <p>Vše od kódu po loga a texty patří nám. Tím, že nahrajete svoji profilovou fotku, banner, nebo ikonku chatu, nám dáváte bezúplatnou licenci tento obsah uložit a zobrazovat ostatním uživatelům, a to jen pro účely provozu služby a jen do doby, než ho smažete nebo zrušíte účet.</p>

            <h3>3.7 Změny podmínek</h3>
            <p>Podmínky můžeme přiměřeně měnit (nové funkce, zákon, bezpečnost). O podstatných změnách vašich práv, nebo povinností vás informujeme e-mailem alespoň 14 dní předem. Kdo nesouhlasí, může do té doby zrušit účet, nebo zápis do bety na {SUPPORT_EMAIL}, jinak změna platí od data účinnosti. Drobné úpravy jen zveřejníme zde s datem aktualizace. Změny nutné kvůli zákonu, nebo bezpečnosti mohou platit dříve.</p>

            <h3>3.8 Řešení sporů</h3>
            <p>Jakékoliv spory řešte zejména prostřednictvím e-mailové komunikace s námi. Tyto podmínky se řídí právem České republiky, a tak v případě nouze máte plné právo využít soudní cestu.</p>
        </div>
    );
}