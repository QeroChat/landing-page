import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP_URL, WIKI_URL } from '../config';

export default function Navbar() {
    const location = useLocation();
    const isHome = location.pathname === '/';
    const [open, setOpen] = useState(false);
    const navRef = useRef<HTMLElement>(null);

    useEffect(() => setOpen(false), [location.pathname, location.hash]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
        const onPointer = (e: PointerEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
        };
        const onResize = () => { if (window.innerWidth > 700) setOpen(false); };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        window.addEventListener('resize', onResize);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
            window.removeEventListener('resize', onResize);
        };
    }, [open]);

    const close = () => setOpen(false);

    return (
        <nav ref={navRef}>
            <Link to="/" className="nav-logo">
                <img src="/icon.png" alt="QeroChat Logo" className="logo-img" />
                QeroChat
            </Link>

            {isHome ? (
                <div id="nav-menu" className={'nav-links' + (open ? ' open' : '')}>
                    <Link to="/recruitment" onClick={close}>Nábor</Link>
                    <a href="#funkce" onClick={close}>Funkce</a>
                    <a href="#ukazky" onClick={close}>Ukázky</a>
                    <a href="#o-projektu" onClick={close}>O projektu</a>
                    <a href="#team" onClick={close}>Team</a>
                    <a href="#faq" onClick={close}>FAQ</a>
                    <Link to="/changelog" onClick={close}>Changelog</Link>
                    <a href={WIKI_URL} target="_blank" rel="noopener noreferrer" onClick={close}>Wiki ↗</a>
                </div>
            ) : (
                <Link to="/" style={{ marginLeft: 'auto', color: 'var(--muted)', fontWeight: 600, fontSize: 14 }}>
                    ← Zpět na hlavní stránku
                </Link>
            )}

            {isHome && <a className="btn-gradient" href={APP_URL}>Otevřít aplikaci</a>}

            {isHome && (
                <button
                    type="button"
                    className={'nav-burger' + (open ? ' open' : '')}
                    aria-label={open ? 'Zavřít menu' : 'Otevřít menu'}
                    aria-expanded={open}
                    aria-controls="nav-menu"
                    onClick={() => setOpen(o => !o)}
                >
                    <span />
                    <span />
                    <span />
                </button>
            )}
        </nav>
    );
}
