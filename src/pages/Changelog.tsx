import { useSearchParams } from 'react-router-dom';
import { AREA_LABELS, CHANGE_LABELS, RELEASES, type ChangeArea, type Release } from '../changelog';

type Filter = 'all' | ChangeArea;

const FILTERS: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Vše' },
    { value: 'app', label: 'Aplikace' },
    { value: 'web', label: 'Web' },
];

const AREAS: ChangeArea[] = ['app', 'web'];

function ChangeList({ changes }: { changes: Release['changes'] }) {
    return (
        <ul>
            {changes.map((change, j) => (
                <li key={j}>
                    <span className={'change-tag change-' + change.type}>{CHANGE_LABELS[change.type]}</span>
                    <span className="change-text" dangerouslySetInnerHTML={{ __html: change.text }} />
                </li>
            ))}
        </ul>
    );
}

export default function Changelog() {
    const [params, setParams] = useSearchParams();
    const raw = params.get('oblast');
    const filter: Filter = raw === 'app' || raw === 'web' ? raw : 'all';

    const selectFilter = (value: Filter) => {
        const next = new URLSearchParams(params);
        if (value === 'all') next.delete('oblast');
        else next.set('oblast', value);
        setParams(next, { replace: true, preventScrollReset: true });
    };

    const releases = RELEASES
        .map(release => ({
            ...release,
            changes: filter === 'all' ? release.changes : release.changes.filter(c => c.area === filter),
        }))
        .filter(release => release.changes.length > 0);

    return (
        <div className="changelog">
            <header className="changelog-head">
                <p className="eyebrow">Co je nového</p>
                <h1>Changelog<span>.</span></h1>
                <p>Všechny změny v QeroChatu na jednom místě, od nejnovější verze.</p>
            </header>

            <div className="changelog-filter" role="group" aria-label="Zobrazit změny">
                {FILTERS.map(f => (
                    <button
                        key={f.value}
                        type="button"
                        className={filter === f.value ? 'active' : ''}
                        aria-pressed={filter === f.value}
                        onClick={() => selectFilter(f.value)}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {releases.length === 0 ? (
                <p className="changelog-empty">Tady zatím žádné změny nejsou.</p>
            ) : (
                <ol className="releases">
                    {releases.map((release, i) => {
                        const groups = AREAS
                            .map(area => ({ area, changes: release.changes.filter(c => c.area === area) }))
                            .filter(g => g.changes.length > 0);
                        return (
                            <li key={release.version} className="release" id={'v' + release.version}>
                                <div className="release-meta">
                                    <span className="release-version">v{release.version}</span>
                                    {i === 0 && <span className="release-latest">Aktuální</span>}
                                    <time className="release-date">{release.date}</time>
                                </div>
                                <div className="release-card">
                                    {release.title && <h2>{release.title}</h2>}
                                    {filter === 'all' && groups.length > 1 ? (
                                        groups.map(g => (
                                            <div key={g.area} className="release-group">
                                                <h3>{AREA_LABELS[g.area]}</h3>
                                                <ChangeList changes={g.changes} />
                                            </div>
                                        ))
                                    ) : (
                                        <ChangeList changes={release.changes} />
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ol>
            )}
        </div>
    );
}
