<h1 align="center">QeroChat · Landing page</h1>

<p align="center">
  Webová prezentace <a href="https://qero.chat">QeroChat</a>, real-time chatu pro hráče, který je aktuálně ve veřejné betě.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6" alt="TypeScript 6">
  <img src="https://img.shields.io/badge/Vite-8-646CFF" alt="Vite 8">
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/licence-PolyForm%20Shield%201.0.0-lightgrey" alt="Licence PolyForm Shield 1.0.0"></a>
</p>

---

## O projektu

Landing page běží na `qero.chat`. Představuje aplikaci, ukazuje, jak vypadá, a sbírá přihlášky do bety. Přihlášky posílá na [QeroChat backend](https://github.com/QeroChat/backend), který pak rozesílá pozvánky.

## Funkce

- Přihláška do bety s ochranou proti botům přes Cloudflare Turnstile
- Ukázky aplikace s galerií obrázků
- Changelog s historií verzí
- Nábor do týmu
- Obchodní podmínky
- Responzivní rozhraní pro mobil i desktop

## Technologie

- **React 19** + **TypeScript**
- **Vite** pro vývoj i build
- **oxlint** pro kontrolu kódu

## Spuštění

Potřebuješ Node.js 20+.

```bash
npm install
npm run dev
```

Konfigurace je v souboru `.env.development` (pro build `.env.production`):

| Proměnná | Popis |
|---|---|
| `VITE_API_BASE` | adresa backendu |
| `VITE_APP_URL` | adresa webové aplikace (odkaz na přihlášení) |
| `VITE_TURNSTILE_SITE_KEY` | veřejný klíč Cloudflare Turnstile |

Produkční build:

```bash
npm run build
```

Výsledek je ve složce `dist/` a stačí ho servírovat jako statický web s přesměrováním všech cest na `index.html`.

## Přispívání

Nahlášení chyb, nápady i pull requesty jsou vítané. Za nalezené chyby a přijaté příspěvky tě rád uvedu na webu.

### Práva k příspěvkům

Odesláním pull requestu, nebo jiného příspěvku (kód, dokumentace, grafika, návrhy) do tohoto repozitáře:

- potvrzuješ, že jsi autorem příspěvku, nebo k němu máš všechna potřebná práva a že jeho poskytnutím neporušuješ práva nikoho dalšího;
- udělíš autorovi projektu, **bezplatnou, nevýhradní, trvalou, neodvolatelnou a celosvětovou licenci** k užití příspěvku jakýmkoli způsobem, zejména k jeho rozmnožování, úpravám, spojení s jinými díly, šíření, zveřejnění a poskytování dalších licencí (sublicencí), a to i pod jinou licencí než PolyForm Shield;
- souhlasíš s tím, že za příspěvek ti nevzniká nárok na odměnu a že autor projektu není povinen příspěvek použít.

Pokud s těmito podmínkami nesouhlasíš, pull request prosím neposílej.

## Licence

Projekt je **source-available**, ne open source. Je licencován pod **[PolyForm Shield 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/)**.

Zjednodušeně (závazné je pouze plné znění v [LICENSE.md](LICENSE.md)):

- ✅ kód si můžeš prohlížet, stáhnout, spustit, upravovat a posílat pull requesty;
- ✅ kód můžeš použít i k jiným účelům, pokud tím nevytváříš produkt, který QeroChatu konkuruje;
- ❌ kód ani jeho části nesmíš použít k vytvoření nebo provozu konkurenční aplikace, a to ani zdarma;
- ❌ licence se nevztahuje na názvy „Qero“ a „QeroChat“ ani na loga.

---

<p align="center">Vytvořil s ❤️ <a href="https://github.com/Rob24Dev">Rob24Dev</a> s pomocí Claude AI</p>
