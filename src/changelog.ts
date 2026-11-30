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
