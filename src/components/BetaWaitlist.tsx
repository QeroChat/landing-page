import { useRef, useState, type FormEvent } from 'react';
import Turnstile, { CAPTCHA_MISSING, TURNSTILE_SITE_KEY, type TurnstileHandle } from './Turnstile';
import { SUPPORT_EMAIL, TERMS_VERSION } from '../legal';
import { APP_URL } from '../config';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function BetaWaitlist() {
    const [email, setEmail] = useState('');
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [agreeAge, setAgreeAge] = useState(false);
    const [agreeNews, setAgreeNews] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [captchaToken, setCaptchaToken] = useState('');
    const captchaRef = useRef<TurnstileHandle>(null);
    const [message, setMessage] = useState<{ type: 'ok' | 'err' | ''; text: string }>({ type: '', text: '' });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        const cleanEmail = email.trim().toLowerCase();
        if (!EMAIL_RE.test(cleanEmail)) {
            setMessage({ type: 'err', text: 'Zadej platný e-mail.' });
            return;
        }
        if (!agreeTerms) {
            setMessage({ type: 'err', text: 'Musíš souhlasit s podmínkami používání.' });
            return;
        }
        if (!agreeAge) {
            setMessage({ type: 'err', text: 'Pro registraci musíš mít alespoň 15 let.' });
            return;
        }
        if (TURNSTILE_SITE_KEY && !captchaToken) {
            setMessage({ type: 'err', text: CAPTCHA_MISSING });
            return;
        }

        setIsSubmitting(true);
        try {
            const API_BASE = import.meta.env.VITE_API_BASE || '';
            const res = await fetch(`${API_BASE}/v1/beta/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: cleanEmail,
                    agreeNews,
                    agreeTerms,
                    ageConfirmed: agreeAge,
                    termsVersion: TERMS_VERSION,
                    captchaToken,
                }),
            });
            const data: { message?: unknown } = await res.json().catch(() => ({}));
            const serverMsg = typeof data.message === 'string' && data.message.trim() ? data.message : '';
            if (res.status === 429) {
                throw new Error(serverMsg || 'Příliš mnoho pokusů. Zkus to prosím za chvíli.');
            }
            if (res.status >= 500) {
                throw new Error((serverMsg || 'Na serveru se něco pokazilo.')
                    + ' Pokud ti při dalším pokusu web napíše, že je e-mail už zaregistrovaný, jsi na seznamu.');
            }
            if (!res.ok) {
                throw new Error(serverMsg || `Chyba serveru (${res.status}). Zkus to prosím později.`);
            }

            setMessage({ type: 'ok', text: serverMsg || `✔ Jsi na seznamu! Potvrzení jsme poslali na ${cleanEmail}.` });
            setEmail('');
            setAgreeTerms(false);
            setAgreeAge(false);
            setAgreeNews(false);
        } catch (err) {
            setMessage({
                type: 'err',
                text: err instanceof TypeError
                    ? 'Nepodařilo se spojit se serverem. Zkontroluj připojení a zkus to znovu.'
                    : err instanceof Error ? err.message : 'Odeslání selhalo. Zkus to prosím později.',
            });
        } finally {
            setIsSubmitting(false);
            captchaRef.current?.reset();
        }
    };

    return (
    <form className="join-card" onSubmit={handleSubmit} noValidate>
        <h3>Zajisti si místo ve frontě</h3>
        <p className="sub">Pozvánky posíláme postupně podle pořadí zápisu. Čím dříve se zapíšeš, tím dřív se dostaneš dovnitř.</p>

        <div className="join-row">
            <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="tvuj@email.cz"
                autoComplete="email"
                required
            />
            <button
                className="btn-gradient"
                type="submit"
                disabled={isSubmitting || !agreeTerms || !agreeAge}
            >
                {isSubmitting ? 'Odesílám…' : 'Chci early access'}
            </button>
        </div>

        <div className="checkbox-group">
            <div className="checkbox-row">
                <input
                    type="checkbox"
                    id="agree-terms"
                    checked={agreeTerms}
                    onChange={e => setAgreeTerms(e.target.checked)}
                    required
                />
                <label htmlFor="agree-terms">
                    Souhlasím s <a href="/conditions" target="_blank" rel="noopener noreferrer">podmínkami používání</a> a beru na vědomí <a href="/conditions#gdpr" target="_blank" rel="noopener noreferrer">zpracování osobních údajů</a>
                </label>
            </div>
            <div className="checkbox-row">
                <input
                    type="checkbox"
                    id="agree-age"
                    checked={agreeAge}
                    onChange={e => setAgreeAge(e.target.checked)}
                    required
                />
                <label htmlFor="agree-age">Je mi alespoň 15 let (v SR 16 let), nebo mám souhlas zákonného zástupce</label>
            </div>
            <div className="checkbox-row">
                <input
                    type="checkbox"
                    id="agree-news"
                    checked={agreeNews}
                    onChange={e => setAgreeNews(e.target.checked)}
                />
                <label htmlFor="agree-news">Chci dostávat e-maily o novinkách a vývoji projektu (nepovinné, odhlásit se můžu kdykoli e-mailem na {SUPPORT_EMAIL})</label>
            </div>
        </div>

        <Turnstile ref={captchaRef} action="beta_signup" theme="dark" onToken={setCaptchaToken} />

        <p className="join-note">
            Už máš pozvánku? <a href={APP_URL}>Přihlas se v aplikaci →</a>
        </p>

        {message.text && (
            <div className={`form-msg ${message.type}`} role="status" aria-live="polite">
                {message.text}
            </div>
        )}

        <p className="join-note">⚠️ Služba je ve vývoji a je poskytována „jak je“. Data mohou být kdykoli smazána, služba může být nedostupná a mohou se vyskytnout chyby. Nepoužívej hesla, která používáš jinde.</p>
    </form>
    );
}
