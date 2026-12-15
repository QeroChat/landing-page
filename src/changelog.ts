export type ChangeType = 'new' | 'improved' | 'fixed';
export type ChangeArea = 'app' | 'web';

export type Release = {
    version: string;
    date: string;
    title?: string;
    changes: { type: ChangeType; area: ChangeArea; text: string }[];
};

export const CHANGE_LABELS: Record<ChangeType, string> = {
    new: 'Nové',
    improved: 'Vylepšeno',
    fixed: 'Opraveno'
};

export const AREA_LABELS: Record<ChangeArea, string> = {
    app: 'Aplikace',
    web: 'Web',
};

export const RELEASES: Release[] = [
    {
        version: '1.1.4-beta',
        date: '15.12. 2026',
        title: 'Hot fix #2',
        changes: [
            { type: 'improved', area: 'app', text: 'Stav Online je <b>teď zelený</b>, aby se nepletl s Nerušit.' },
            { type: 'fixed', area: 'app', text: 'Nové zprávy zase chodí hned i po obnovení stránky.' }
        ],
    },
    {
        version: '1.1.3-beta',
        date: '13. 12. 2026',
        title: 'Nový systém zapamatování uživatele',
        changes: [
            { type: 'new', area: 'app', text: 'Nově si vás systém <b>pamatuje až 90 dní</b>, takže vás nebude každý den odhlašovat. <b>Je potřeba se znovu přihlásit!</b>' },
            { type: 'new', area: 'app', text: 'V nastavení vidíte všechny své zařízení a můžete je případně odhlásit. Při neaktivitě 30 dní se sami smažou.' }
        ],
    },
    {
        version: '1.1.2-beta',
        date: '13. 12. 2026',
        title: 'Otevřená registrace',
        changes: [
            { type: 'new', area: 'app', text: 'Do QeroChatu se teď můžete <b>rovnou zaregistrovat</b>, bez čekání na pozvánku. Stačí jméno, e-mail a heslo.' }
        ],
    },
    {
        version: '1.1.0-beta',
        date: '5. 12. 2026',
        title: 'Odpovědi, aplikace na plochu a první vlna velkého updatu',
        changes: [
            { type: 'new', area: 'app', text: 'Na zprávy teď můžete <b>odpovídat</b>. Najedete na zprávu a klikněte na ↩️.' },
            { type: 'new', area: 'app', text: 'QeroChat stránku si můžete <b>nainstalovat jako aplikaci</b> na počítač i mobil. V prohlížeči stačí kliknout na ikonu instalace, nebo na mobilu zvolit „Přidat na plochu“.' },
            { type: 'new', area: 'app', text: 'Byly přidány směrovací odkazy, takže pokud otevřete chat, zůstane otevřený i po znovu načtení stránky. Přidáno díky: <span class="credit">@pavelkalas</span>' },
            { type: 'new', area: 'app', text: 'Byl přidán ukazatel nepřečtených zpráv.' },
            { type: 'fixed', area: 'app', text: 'Vaše zpráva se při pomalém připojení už na chvíli nezobrazí dvakrát.' },
            { type: 'fixed', area: 'app', text: 'Zprávy, které jste si přečetli s otevřeným chatem, se po obnovení stránky už neukazují jako nepřečtené.' }
        ],
    },
    {
        version: '1.0.1-beta',
        date: '30. 11. 2026',
        title: 'První Hotfix & Nové odznaky',
        changes: [
            { type: 'new', area: 'app', text: 'Byly přidány nové odznaky: <b>Komunitní a Aktivní tester</b>, které získáváte za nahlašování bugů, nebo vymýšlení nápadů. Více informací už brzy na chystané Qero wiki. Přidáno s pomocí: <span class="credit">@Frosty_ejj</span>' },
            { type: 'new', area: 'web', text: 'Přidán navbar(nabídka výběru stránek) na landing page pro všechny zařízení.' },
            { type: 'improved', area: 'app', text: 'Ke kontaktům bylo přidáno jméno, aby se kontatky se stejnou profilovkou nepletly. Přidáno díky: <span class="credit">@PianoDev</span>' },
            { type: 'improved', area: 'app', text: 'Nově se vám box, do kterého píšete zprávu rozšiřuje, takže máte větší přehled o delších zprávách.' },
            { type: 'fixed', area: 'web', text: 'Bylo opraveno rozbité stylování na mobilu. '}
        ],
    },
    {
        version: '1.0.0-beta',
        date: '28. 11. 2026',
        title: 'Spuštění bety',
        changes: [
            { type: 'new', area: 'app', text: 'Spuštění aplikace pro veřejnost.' }
        ],
    },
];
