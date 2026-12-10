import { useEffect, useState } from 'react';
import { store, useUI, type Settings, type NotebookEntry } from '../game/store';

const g = () => (window as any).game;

function Title() {
  const hasSave = useUI((s) => s.hasSave);
  return (
    <div className="overlay title">
      <div className="tag">ריוקן, נורווגיה · דצמבר 1913</div>
      <h1>עולם של אור</h1>
      <p className="lede">
        בעיירה שלך, בעמק עמוק בין הרים, השמש לא מגיעה לרחובות במשך כל החורף.
        אבל שם למעלה, על המדרון הצפוני, היא עדיין זורחת.
        את אינגריד. תסתובבי, תתנסי, ותגלי מה אפשר לעשות עם אור.
      </p>
      <div className="btnrow">
        {hasSave && <button className="go" onClick={() => g()?.continueGame()}>להמשיך מאיפה שעצרתי</button>}
        <button className={hasSave ? 'go ghost' : 'go'} onClick={() => g()?.newGame()}>משחק חדש</button>
      </div>
      <div className="keys">
        <span><b>W A S D</b> הליכה</span><span><b>עכבר</b> מבט</span><span><b>Shift</b> ריצה</span><span><b>רווח</b> קפיצה</span>
        <span><b>E</b> פעולה / לקחת</span><span><b>F</b> להשתמש במה שביד</span><span><b>Q</b> להניח / לשחרר</span><span><b>I</b> תיק</span>
        <span><b>Tab</b> מחברת</span><span><b>H</b> רמז</span><span><b>Esc</b> הפסקה</span><span><b>גלגלת</b> מרחק מצלמה</span>
      </div>
      <SeedRow />
    </div>
  );
}

/** Developer overlay (` key): live sim numbers, generated opportunities with their verified
 *  solutions, and local telemetry export. Never shown to players unless toggled. */
function DevPanel({ fps }: { fps: number }) {
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((x) => x + 1), 500); return () => clearInterval(t); }, []);
  const G = g();
  if (!G) return null;
  const res = G.light.result;
  const p = G.player.pos;
  const download = () => {
    const blob = new Blob([G.telemetry.export()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'rjukan-telemetry.json'; a.click();
  };
  return (
    <div className="dev" dir="ltr">
      <div>fps {fps} · seed {G.cfg.seed} · pos {p.x.toFixed(1)},{p.y.toFixed(1)},{p.z.toFixed(1)} · sun {G.sunElev.toFixed(2)}°</div>
      <div>receipts {res?.receipts.size ?? 0} · segments {res?.segments.length ?? 0} · chains {(res?.chains ?? []).map((c: any) => `${c.source}→${c.terminalKey}(${c.reflections})`).join(' ')}</div>
      <div>stage {G.hints.current()} · npcs {G.people.npcs.filter((n: any) => n.visible).length}/{G.people.npcs.length}</div>
      <div>opportunities: {G.opps.list.map((o: any) => `${o.id}[${o.kind}${o.done ? ' ✓' : ''}] ledge ${o.solution.ledge.map((v: number) => v.toFixed(0)).join(',')}${o.solution.via ? ' via ' + o.solution.via.map((v: number) => v.toFixed(0)).join(',') : ''}`).join(' | ')}</div>
      <div className="btnrow"><button className="small" onClick={download}>export telemetry</button><button className="small" onClick={() => navigator.clipboard?.writeText(G.telemetry.export()).catch(() => {})}>copy telemetry</button><button className="small" onClick={() => G.telemetry.clear()}>clear</button></div>
    </div>
  );
}

function SeedRow() {
  const [seed, setSeed] = useState(() => new URLSearchParams(location.search).get('seed') || 'rjukan-1913');
  return (
    <div className="seed">
      <label>זרע העולם</label>
      <input value={seed} onChange={(e) => setSeed(e.target.value)} dir="ltr" />
      <button className="small" onClick={() => { const u = new URL(location.href); u.searchParams.set('seed', seed); location.href = u.toString(); }}>צרי עולם</button>
    </div>
  );
}

function Compass() {
  const yaw = useUI((s) => s.compass);
  // camera looks toward (-sin yaw, -cos yaw); north is -z
  const heading = ((-yaw * 180) / Math.PI + 360 * 10) % 360;
  const marks = [['צ', 0], ['מז', 90], ['ד', 180], ['מע', 270]] as const;
  return (
    <div className="compass" aria-label="מצפן">
      {marks.map(([l, a]) => {
        let d = a - heading; d = ((d + 540) % 360) - 180;
        if (Math.abs(d) > 80) return null;
        return <span key={l} style={{ left: `calc(50% + ${d * 1.4}px)` }} className={l === 'צ' ? 'n' : ''}>{l}</span>;
      })}
      <i />
    </div>
  );
}

function HUD() {
  const s = useUI((x) => x);
  if (s.screen === 'title' || s.screen === 'loading') return null;
  return (
    <div className="hud">
      <div className="tl">
        <div className="clock">{s.time}</div>
        <div className="date">{s.date}</div>
        <div className={'sun ' + (s.inSun ? 'lit' : '')}>{s.sunNote}</div>
        <div className="zone">{s.zone}</div>
      </div>
      <Compass />
      <div className="tr">
        <button className="hbtn" onClick={() => g()?.openScreen('inventory')}>תיק <kbd>I</kbd></button>
        <button className="hbtn" onClick={() => g()?.openScreen('notebook')}>מחברת <kbd>Tab</kbd>{s.notebookNew > 0 && <em>{s.notebookNew}</em>}</button>
      </div>
      {s.held && (
        <div className="held"><span className="ico">{s.held.icon}</span><div><small>ביד</small><b>{s.held.name}</b></div></div>
      )}
      {(s.prompt || s.prompt2) && s.screen === 'playing' && (
        <div className="prompt">{s.prompt && <div>{s.prompt}</div>}{s.prompt2 && <div className="p2">{s.prompt2}</div>}</div>
      )}
      {s.adjust && <AdjustPanel a={s.adjust} />}
      {s.hint && <div className="hintbox">{s.hint}</div>}
      <div className="toasts">{s.toasts.map((t) => <div key={t.id} className={'toast ' + t.kind}>{t.text}</div>)}</div>
      <div className="bubbles">
        {s.bubbles.filter((b) => b.visible).map((b) => (
          <div key={b.id} className={'bubble' + (s.settings.subtitlesLarge ? ' big' : '')} style={{ left: b.x, top: b.y }}><b>{b.speaker}</b>{b.text}</div>
        ))}
      </div>
      <div className="crosshair" />
      {s.dev && <DevPanel fps={s.fps} />}
    </div>
  );
}

function AdjustPanel({ a }: { a: NonNullable<ReturnType<typeof store.get>['adjust']> }) {
  return (
    <div className="adjust">
      <h4>מכוונת: {a.name}</h4>
      <div className="dials">
        <div><small>סיבוב</small><b>{Math.round(a.yaw)}°</b></div>
        <div><small>הטיה</small><b>{Math.round(a.tilt)}°</b></div>
        {a.incidence != null && <div className="ang"><small>זווית פגיעה</small><b>{a.incidence.toFixed(0)}°</b></div>}
        {a.reflection != null && <div className="ang"><small>זווית החזרה</small><b>{a.reflection.toFixed(0)}°</b></div>}
      </div>
      <p>{a.hint}</p>
      <small className="mount">{a.mount}</small>
    </div>
  );
}

function Pause() {
  const st = useUI((s) => s.settings);
  const set = (p: Partial<Settings>) => { store.set({ settings: { ...st, ...p } }); store.saveSettings(); g()?.applySettings(); };
  return (
    <div className="overlay panel">
      <h3>הפסקה</h3>
      <div className="settings">
        <label>רגישות עכבר <input type="range" min={0.3} max={3} step={0.1} value={st.sensitivity} onChange={(e) => set({ sensitivity: +e.target.value })} /> <span>{st.sensitivity.toFixed(1)}</span></label>
        <label><input type="checkbox" checked={st.invertY} onChange={(e) => set({ invertY: e.target.checked })} /> היפוך ציר אנכי</label>
        <label>עוצמת צלילים <input type="range" min={0} max={1} step={0.05} value={st.volume} onChange={(e) => set({ volume: +e.target.value })} /></label>
        <label>מוזיקה <input type="range" min={0} max={1} step={0.05} value={st.music} onChange={(e) => set({ music: +e.target.value })} /></label>
        <label>מהירות הזמן <input type="range" min={0} max={60} step={1} value={st.timeSpeed} onChange={(e) => set({ timeSpeed: +e.target.value })} /> <span>×{st.timeSpeed}</span></label>
        <label><input type="checkbox" checked={st.freezeTime} onChange={(e) => set({ freezeTime: e.target.checked })} /> לעצור את השמש (מצב כיתה)</label>
        <label><input type="checkbox" checked={st.speech} onChange={(e) => set({ speech: e.target.checked })} /> קול לדמויות (אם הדפדפן תומך בעברית)</label>
        <label><input type="checkbox" checked={st.subtitlesLarge} onChange={(e) => set({ subtitlesLarge: e.target.checked })} /> כתוביות גדולות</label>
        <label><input type="checkbox" checked={st.reduceMotion} onChange={(e) => set({ reduceMotion: e.target.checked })} /> פחות תנועה (בלי שלג נופל)</label>
        <label>איכות גרפיקה
          <select value={st.quality} onChange={(e) => set({ quality: e.target.value as Settings['quality'] })}>
            <option value="low">נמוכה</option><option value="medium">בינונית</option><option value="high">גבוהה</option>
          </select> <small>(נכנס לתוקף אחרי טעינה מחדש)</small>
        </label>
      </div>
      <div className="btnrow">
        <button className="go" onClick={() => g()?.resume()}>להמשיך</button>
        <button className="go ghost" onClick={() => g()?.saveGame(true)}>לשמור</button>
        <button className="go ghost" onClick={() => g()?.toTitle()}>למסך הפתיחה</button>
      </div>
    </div>
  );
}

function Inventory() {
  const items = useUI((s) => s.inventory);
  const held = useUI((s) => s.held);
  return (
    <div className="overlay panel inv">
      <h3>התיק של אינגריד</h3>
      {items.length === 0 && <p className="muted">התיק ריק. אפשר לאסוף חפצים בעולם עם <kbd>E</kbd>.</p>}
      <div className="grid">
        {items.map((it) => (
          <button key={it.uid} className="slot" onClick={() => g()?.holdFromInventory(it.uid)} title={it.desc}>
            <span className="ico">{it.icon}</span><b>{it.name}</b><small>{it.desc}</small>
          </button>
        ))}
      </div>
      {held && <p className="muted">ביד: {held.name}. אפשר להחזיר לתיק עם <kbd>R</kbd>.</p>}
      <div className="btnrow"><button className="go" onClick={() => g()?.resume()}>סגירה</button></div>
    </div>
  );
}

const KIND_HE: Record<NotebookEntry['kind'], string> = { observation: 'תצפית', experiment: 'ניסוי', principle: 'עיקרון', person: 'אנשים', place: 'מקום', idea: 'רעיון' };

function Notebook() {
  const entries = useUI((s) => s.notebook);
  const [tab, setTab] = useState<'all' | NotebookEntry['kind']>('all');
  useEffect(() => { store.set({ notebookNew: 0 }); }, []);
  const shown = entries.filter((e) => tab === 'all' || e.kind === tab).slice().reverse();
  return (
    <div className="overlay panel notebook">
      <h3>המחברת שלי</h3>
      <div className="tabs">
        {(['all', 'observation', 'experiment', 'principle', 'person', 'place', 'idea'] as const).map((k) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{k === 'all' ? 'הכול' : KIND_HE[k]}</button>
        ))}
      </div>
      <div className="pages">
        {shown.length === 0 && <p className="muted">עוד לא כתבתי כלום. אולי כדאי לנסות משהו ולראות מה קורה?</p>}
        {shown.map((e) => (
          <article key={e.id} className={'entry ' + e.kind}>
            <header><span>{KIND_HE[e.kind]}</span><time>{e.t}</time></header>
            <h5>{e.title}</h5>
            <p>{e.body}</p>
          </article>
        ))}
      </div>
      <div className="btnrow"><button className="go" onClick={() => g()?.resume()}>סגירה</button></div>
    </div>
  );
}

function Dialogue() {
  const d = useUI((s) => s.dialogue);
  const big = useUI((s) => s.settings.subtitlesLarge);
  if (!d) return null;
  return (
    <div className={'dialogue' + (big ? ' big' : '')}>
      <div className="who"><b>{d.name}</b><small>{d.role}</small></div>
      <p>{d.line}</p>
      <div className="opts">
        {d.options.map((o, i) => <button key={o.id} onClick={() => g()?.dialogueChoose(o.id)}><kbd>{i + 1}</kbd>{o.label}</button>)}
      </div>
    </div>
  );
}

function Loading() {
  const t = useUI((s) => s.loadingText);
  return <div className="overlay title loading"><h1>עולם של אור</h1><p className="lede">{t}</p><div className="spinner" /></div>;
}

export function App() {
  const screen = useUI((s) => s.screen);
  return (
    <>
      <HUD />
      {screen === 'loading' && <Loading />}
      {screen === 'title' && <Title />}
      {screen === 'paused' && <Pause />}
      {screen === 'inventory' && <Inventory />}
      {screen === 'notebook' && <Notebook />}
      {screen === 'dialogue' && <Dialogue />}
    </>
  );
}
