import React, { useEffect, useMemo, useState } from "react";

// --- Helper types (optional) ---
/** @typedef {{ticker:string, thesis:string, buyZone:string, catalysts:string[], status:"A surveiller"|"Achat"|"Renforcer"|"Alléger"|"Vendre"}} WatchItem */
/** @typedef {{asset:string, weight:number, costBasis:number, price:number, pnl:number, note?:string}} Position */

// --- Demo seed data (modifiable in the UI) ---
const SEED_WATCHLIST = /** @type {WatchItem[]} */ ([
  { ticker: "ABSI", thesis: "Plateforme d'IA pour la découverte d'anticorps (Merck, deals potentiels)", buyZone: "2.8 – 3.3 $", catalysts: ["Mise à jour R&D", "Deals pharma"], status: "A surveiller" },
  { ticker: "TNGX", thesis: "Onco de précision (TNG462/TNG260) – data 2H25", buyZone: "7.5 – 9.0 $", catalysts: ["Lectures cliniques", "Partenariats"], status: "A surveiller" },
  { ticker: "INOD", thesis: "Data/AI enablement, relais IA – regain de croissance?", buyZone: "7 – 8.5 $", catalysts: ["Contracts", "Guidance"], status: "A surveiller" },
  { ticker: "SOUN", thesis: "Voice AI licensing – deals auto/consumer", buyZone: "4.2 – 5.0 $", catalysts: ["Livraisons OEM", "Résultats"], status: "A surveiller" },
]);

const SEED_PORTFOLIO = /** @type {Position[]} */ ([
  { asset: "ABSI", weight: 36.8, costBasis: 3.10, price: 3.45, pnl: 11.3, note: "Core position" },
  { asset: "TNGX", weight: 25.6, costBasis: 8.90, price: 9.20, pnl: 3.4, note: "Catalyseurs 2H25" },
  { asset: "INOD", weight: 8.2, costBasis: 7.60, price: 7.10, pnl: -6.6 },
  { asset: "SOUN", weight: 5.0, costBasis: 5.30, price: 5.70, pnl: 7.5 },
]);

// --- Utilities ---
const fmtPct = (v:number) => `${v.toFixed(1)}%`;
const cls = (...xs:string[]) => xs.filter(Boolean).join(" ");

export default function NasdaqDailySite() {
  const [watchlist, setWatchlist] = useState<WatchItem[]>(() => {
    const raw = localStorage.getItem("nd_watchlist");
    return raw ? JSON.parse(raw) : SEED_WATCHLIST;
  });
  const [portfolio, setPortfolio] = useState<Position[]>(() => {
    const raw = localStorage.getItem("nd_portfolio");
    return raw ? JSON.parse(raw) : SEED_PORTFOLIO;
  });
  const [editMode, setEditMode] = useState(false);
  const [wlDraft, setWlDraft] = useState(JSON.stringify(watchlist, null, 2));
  const [pfDraft, setPfDraft] = useState(JSON.stringify(portfolio, null, 2));

  useEffect(() => {
    localStorage.setItem("nd_watchlist", JSON.stringify(watchlist));
  }, [watchlist]);
  useEffect(() => {
    localStorage.setItem("nd_portfolio", JSON.stringify(portfolio));
  }, [portfolio]);

  const lastUpdated = useMemo(() => {
    const d = new Date();
    return d.toLocaleString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  const totalWeight = useMemo(() => portfolio.reduce((s, p) => s + (p.weight || 0), 0), [portfolio]);
  const avgPnL = useMemo(() => {
    if (!portfolio.length) return 0;
    const weighted = portfolio.reduce((s, p) => s + (p.pnl || 0) * (p.weight || 0), 0);
    return weighted / (totalWeight || 1);
  }, [portfolio, totalWeight]);

  function saveDrafts() {
    try {
      const wl = JSON.parse(wlDraft);
      const pf = JSON.parse(pfDraft);
      setWatchlist(wl);
      setPortfolio(pf);
      setEditMode(false);
    } catch (e:any) {
      alert("JSON invalide. Vérifie la syntaxe (guillemets, virgules, crochets).");
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-neutral-950/70 border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Nasdaq Daily — Nathan</h1>
              <p className="text-xs text-neutral-400">Watchlist · Portefeuille Revolut · Updates quotidiens</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-3 text-sm">
            <a href="#updates" className="px-3 py-2 rounded-xl hover:bg-neutral-800">Updates</a>
            <a href="#watchlist" className="px-3 py-2 rounded-xl hover:bg-neutral-800">Watchlist</a>
            <a href="#portfolio" className="px-3 py-2 rounded-xl hover:bg-neutral-800">Portefeuille</a>
            <a href="#about" className="px-3 py-2 rounded-xl hover:bg-neutral-800">À propos</a>
            <button onClick={() => setEditMode((v) => !v)} className="ml-2 px-3 py-2 rounded-xl bg-neutral-100 text-neutral-900 hover:opacity-90">
              {editMode ? "Annuler" : "Modifier les données"}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">Mes actions préférées, en toute transparence.</h2>
            <p className="mt-4 text-neutral-300 text-lg">Chaque jour, je partage ma <span className="font-semibold">watchlist à potentiel</span> et l'état de mon <span className="font-semibold">portefeuille Revolut</span> — focus Nasdaq. Rien de financierement conseillé, juste ma passion pour l'investissement.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#watchlist" className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-900 font-medium">Voir la watchlist</a>
              <a href="#portfolio" className="px-4 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800">Mon portefeuille</a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800 inline-flex items-center gap-2">
                <TikTokIcon className="w-4 h-4" /> Suivre sur TikTok
              </a>
            </div>
            <p className="mt-4 text-sm text-neutral-400">Dernière mise à jour : {lastUpdated}</p>
          </div>
          <div className="rounded-3xl border border-neutral-800 p-6 bg-gradient-to-b from-neutral-900 to-neutral-950 shadow-2xl">
            <div className="grid grid-cols-3 gap-4">
              <KpiCard label="Titres en watchlist" value={watchlist.length.toString()} sub="en suivi" />
              <KpiCard label="Poids total" value={fmtPct(totalWeight)} sub="portefeuille" />
              <KpiCard label="Perf moy." value={`${avgPnL.toFixed(1)}%`} sub="pondérée" />
            </div>
            <div className="mt-6 rounded-2xl border border-neutral-800 p-4">
              <h3 className="text-sm font-semibold text-neutral-300">Mini‑changelog du jour</h3>
              <ul className="mt-2 text-sm list-disc pl-5 text-neutral-300">
                <li>Ajout d'un bouton "Modifier les données" (localStorage).</li>
                <li>Templates watchlist & portefeuille prêts à l'emploi.</li>
                <li>Design minimal, lisible, sombre.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Edit panels */}
      {editMode && (
        <section className="max-w-6xl mx-auto px-4 pb-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-neutral-800 p-4">
              <h3 className="font-semibold">Éditer la Watchlist (JSON)</h3>
              <p className="text-sm text-neutral-400">Colle tes valeurs (ticker, thèse, zone d'achat, catalyseurs, statut). Sauvegardées localement.</p>
              <textarea value={wlDraft} onChange={(e)=>setWlDraft(e.target.value)} className="mt-3 w-full h-72 bg-neutral-950 border border-neutral-800 rounded-xl p-3 font-mono text-sm" />
            </div>
            <div className="rounded-2xl border border-neutral-800 p-4">
              <h3 className="font-semibold">Éditer le Portefeuille (JSON)</h3>
              <p className="text-sm text-neutral-400">Champs: asset, weight (en %), costBasis, price, pnl (%), note.</p>
              <textarea value={pfDraft} onChange={(e)=>setPfDraft(e.target.value)} className="mt-3 w-full h-72 bg-neutral-950 border border-neutral-800 rounded-xl p-3 font-mono text-sm" />
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-4 mt-4 flex gap-3">
            <button onClick={saveDrafts} className="px-4 py-2 rounded-xl bg-green-500 text-neutral-900 font-semibold">Enregistrer</button>
            <button onClick={()=>{setWlDraft(JSON.stringify(watchlist,null,2));setPfDraft(JSON.stringify(portfolio,null,2));setEditMode(false);}} className="px-4 py-2 rounded-xl border border-neutral-700">Annuler</button>
          </div>
        </section>
      )}

      {/* Daily Updates */}
      <section id="updates" className="max-w-6xl mx-auto px-4 py-10">
        <h3 className="text-2xl font-bold">Update du jour</h3>
        <div className="grid md:grid-cols-3 gap-6 mt-4">
          <Card title="Actions du jour" desc="Mes mouvements / idées rapides (journal)">
            <ul className="text-sm text-neutral-300 list-disc pl-5">
              <li>Surveillance renfort: ABSI si retour sur 3.00–3.10$.</li>
              <li>Attente news cliniques TNGX (pas de FOMO).</li>
              <li>INOD: attente signaux de reprise volumes.</li>
            </ul>
          </Card>
          <Card title="À surveiller" desc="Catalyseurs à court terme">
            <ul className="text-sm text-neutral-300 list-disc pl-5">
              <li>Résultats trimestriels (prochaines semaines)</li>
              <li>PR/partenariats IA santé</li>
              <li>Flux Reddit/finfluencers</li>
            </ul>
          </Card>
          <Card title="Rappel risque" desc="Ce n'est PAS un conseil financier">
            <p className="text-sm text-neutral-300">Je partage mes opinions pour la transparence et l'échange. Faites vos propres recherches. Marchés volatils, capital à risque.</p>
          </Card>
        </div>
      </section>

      {/* Watchlist */}
      <section id="watchlist" className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-end justify-between">
          <h3 className="text-2xl font-bold">Watchlist — Nasdaq</h3>
          <span className="text-sm text-neutral-400">Met à jour via "Modifier les données"</span>
        </div>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-neutral-800">
          <table className="w-full min-w-[700px] text-sm">
            <thead className="bg-neutral-900">
              <tr>
                <Th>Ticker</Th>
                <Th>Thèse (1 ligne)</Th>
                <Th>Zone d'achat</Th>
                <Th>Catalyseurs</Th>
                <Th>Statut</Th>
              </tr>
            </thead>
            <tbody>
              {watchlist.map((w, i) => (
                <tr key={i} className="border-t border-neutral-800 hover:bg-neutral-900/60">
                  <Td><TickerPill text={w.ticker} /></Td>
                  <Td>{w.thesis}</Td>
                  <Td className="tabular-nums">{w.buyZone}</Td>
                  <Td>
                    <div className="flex flex-wrap gap-2">
                      {w.catalysts?.map((c, j) => (
                        <span key={j} className="px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-200">{c}</span>
                      ))}
                    </div>
                  </Td>
                  <Td>
                    <span className={cls(
                      "px-2 py-1 rounded-lg text-xs font-semibold",
                      w.status === "Achat" || w.status === "Renforcer" ? "bg-green-500/20 text-green-400 border border-green-700/40" :
                      w.status === "Alléger" || w.status === "Vendre" ? "bg-amber-500/20 text-amber-400 border border-amber-700/40" :
                      "bg-neutral-800 text-neutral-200 border border-neutral-700/40"
                    )}>{w.status}</span>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="max-w-6xl mx-auto px-4 py-6">
        <h3 className="text-2xl font-bold">Portefeuille Revolut (déclaratif)</h3>
        <p className="text-sm text-neutral-400 mt-1">Poids, PRU, prix et P/L sont indicatifs et saisis manuellement. Transparence avant tout.</p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-neutral-800">
          <table className="w-full min-w-[800px] text-sm">
            <thead className="bg-neutral-900">
              <tr>
                <Th>Actif</Th>
                <Th>Poids</Th>
                <Th>PRU ($)</Th>
                <Th>Prix ($)</Th>
                <Th>P/L (%)</Th>
                <Th>Note</Th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((p, i) => (
                <tr key={i} className="border-t border-neutral-800 hover:bg-neutral-900/60">
                  <Td><TickerPill text={p.asset} /></Td>
                  <Td className="tabular-nums">{fmtPct(p.weight)}</Td>
                  <Td className="tabular-nums">{p.costBasis.toFixed(2)}</Td>
                  <Td className="tabular-nums">{p.price.toFixed(2)}</Td>
                  <Td className={cls("tabular-nums", p.pnl >= 0 ? "text-green-400" : "text-red-400")}>{p.pnl.toFixed(1)}%</Td>
                  <Td className="text-neutral-300">{p.note || "—"}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-neutral-500 mt-2">Somme des poids: {totalWeight.toFixed(1)}% — viser 100% (ou expliciter le cash).</p>
      </section>

      {/* Newsletter / socials */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-neutral-800 p-6">
            <h3 className="text-xl font-bold">S'abonner par email</h3>
            <p className="text-sm text-neutral-400 mt-1">Reçois l'update du jour. (Prototype — connecte à Mailchimp/Substack plus tard.)</p>
            <form onSubmit={(e)=>{e.preventDefault(); alert("Merci ! (à connecter à un service d'email)");}} className="mt-4 flex gap-2">
              <input required type="email" placeholder="ton@email" className="flex-1 px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800" />
              <button className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-900 font-semibold">S'abonner</button>
            </form>
          </div>
          <div className="rounded-2xl border border-neutral-800 p-6">
            <h3 className="text-xl font-bold">Réseaux</h3>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <a className="px-3 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800 inline-flex items-center gap-2" href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
                <TikTokIcon className="w-4 h-4" /> TikTok
              </a>
              <a className="px-3 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800 inline-flex items-center gap-2" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                <InstaIcon className="w-4 h-4" /> Instagram
              </a>
              <a className="px-3 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800 inline-flex items-center gap-2" href="https://x.com/" target="_blank" rel="noreferrer">
                <XIcon className="w-4 h-4" /> X (Twitter)
              </a>
              <a className="px-3 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800 inline-flex items-center gap-2" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <LinkedInIcon className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-4 pb-16">
        <div className="rounded-3xl border border-neutral-800 p-6">
          <h3 className="text-2xl font-bold">À propos</h3>
          <p className="mt-2 text-neutral-300">Je m'appelle Nathan Moulin. Je publie chaque jour mes actions préférées, ma watchlist Nasdaq et l'évolution de mon portefeuille Revolut. Objectif : <span className="font-semibold">partager, débattre et apprendre</span>. Tout ce que je publie reflète mon point de vue personnel.</p>
          <p className="mt-3 text-sm text-neutral-400">Disclaimer : Ceci n'est pas un conseil en investissement. Faites vos propres recherches. Les marchés comportent des risques de perte en capital.</p>
        </div>
      </section>

      <footer className="border-t border-neutral-800 py-8">
        <div className="max-w-6xl mx-auto px-4 text-sm text-neutral-500 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Nathan Moulin — Nasdaq Daily</span>
          <span>Construit avec ❤️ · Mise à jour manuelle quotidienne</span>
        </div>
      </footer>
    </div>
  );
}

function Card({ title, desc, children }:{title:string, desc?:string, children?:React.ReactNode}){
  return (
    <div className="rounded-2xl border border-neutral-800 p-5 bg-neutral-950">
      <h4 className="font-semibold">{title}</h4>
      {desc && <p className="text-sm text-neutral-400 mt-1">{desc}</p>}
      <div className="mt-3">{children}</div>
    </div>
  );
}

function KpiCard({label, value, sub}:{label:string, value:string, sub?:string}){
  return (
    <div className="rounded-2xl border border-neutral-800 p-4 bg-neutral-950">
      <div className="text-xs text-neutral-400">{label}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      {sub && <div className="text-xs text-neutral-500">{sub}</div>}
    </div>
  );
}

function Th({children}:{children:React.ReactNode}){
  return <th className="text-left px-4 py-3 text-neutral-300 font-semibold">{children}</th>;
}
function Td({children}:{children:React.ReactNode}){
  return <td className="px-4 py-3 align-top">{children}</td>;
}

function TickerPill({text}:{text:string}){
  return <span className="px-2 py-0.5 rounded-lg border border-neutral-700 bg-neutral-900 font-mono text-xs">{text}</span>;
}

function Logo(){
  return (
    <div className="w-10 h-10 rounded-2xl bg-neutral-100 text-neutral-900 grid place-items-center font-black">NM</div>
  );
}

function TikTokIcon({className}:{className?:string}){
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.5 3c.3 1.8 1.6 3.4 3.3 3.9v3.1c-1.2 0-2.4-.4-3.3-1.1v6.6c0 3-2.5 5.5-5.6 5.5S5.3 18.5 5.3 15.5c0-3.1 2.5-5.6 5.6-5.6.3 0 .6 0 .9.1v3.1c-.3-.1-.6-.1-.9-.1-1.3 0-2.4 1.1-2.4 2.5 0 1.3 1.1 2.4 2.4 2.4s2.5-1.1 2.5-2.4V3h2.1Z"/>
    </svg>
  );
}
function XIcon({className}:{className?:string}){
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.1 3H21l-6.5 7.4L22 21h-5.9l-4.6-5.7L6 21H3l6.9-7.9L2.3 3H8l4.1 5.2L18.1 3Zm-2.1 16h1.6L8.1 5H6.5l9.5 14Z"/>
    </svg>
  );
}
function InstaIcon({className}:{className?:string}){
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5Zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5Zm6.25-3.25a1 1 0 1 1-1-1 1 1 0 0 1 1 1Z"/>
    </svg>
  );
}
function LinkedInIcon({className}:{className?:string}){
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4V23h-4V8Zm7 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-7.2c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.8V23h-4V8Z"/>
    </svg>
  );
}
