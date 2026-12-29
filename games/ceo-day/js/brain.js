// The bridge between what was said out loud and the rules. The model plays the people and reports what it understood; rules.js decides what it is worth.
import { PEOPLE, MEETINGS, REAL, LANGS } from './content.js';
const MOOD = ['neutral', 'confident', 'warm', 'annoyed', 'worried', 'hurt'], EN = id => PEOPLE[id].name[1], M = id => MEETINGS.find(m => m.id === id);
export const stage = { open: m => `The CEO has just walked in. ${m.people.map(p => m.agent[p].opener).join(' ')}`, reply: () => 'Answer the CEO\'s last words.', done: (m, d) => `The CEO has confirmed the decision: "${d}". ${m.people.length > 1 ? 'Each says one last honest line: first the one who lost more, with real feeling, then the other.' : 'One last honest line.'} It will be carried out. No new questions or demands. Set decision to null and moves to [].` };
export function brief(m, day, turns, lang, now) {
  const e = M(m.id), who = m.people.map(id => { const a = e.agent[id], out = day.S.known.includes(m.id + ':' + id); return `### ${id}\n${PEOPLE[id].who}\nWants: ${a.goal}\n${out ? 'Already told the CEO' : `Hides (never volunteer it, never hint that a secret exists; say it only if ${a.reveal}, then with visible reluctance)`}: ${a.secret}`; }).join('\n');
  const past = Object.entries(day.S.done).map(([id, d]) => `- ${M(id).title[1]}: ${d.missed ? 'CEO WAS NOT THERE. ' : ''}${d.summary}${d.blind ? ' (decided without asking for a fact that mattered)' : ''}`).join('\n') || '- nothing yet', told = day.S.known.map(k => { const [a, b] = k.split(':'); return `- From ${EN(b)} ("you" and "we" mean ${EN(b)} here): ${M(a).agent[b].secret}`; }).join('\n');
  return `You run one live scene in a learning game about judgement. A person plays the CEO of Google and talks out loud; speech recognition can mishear, so read past small errors. You play ${m.people.map(EN).join(' and ')}. People and internal facts are fiction.

SCENE: ${e.title[1]}, ${e.place[1]}, ${day.clock()}. The question on the table: ${e.ask[1]}
${who}
${REAL}
THE DAY SO FAR:
${past}
${told ? 'WHAT THE CEO ALREADY LEARNED FROM PEOPLE:\n' + told : ''}

HOW THEY SPEAK
- Every word in ${LANGS[lang][1]}. Spoken language, for the ear: at most 40 words in all, one or two short sentences each. No lists, no stage directions, no emojis.
- React to exactly what the CEO just said, and use a word of theirs. If the reason is missing or vague, ask for it. If a question is good, answer it honestly within their interests, even when it costs them. News of the day travels: refer to earlier decisions when it is natural.
${m.people.length > 1 ? '- They disagree with each other, interrupt and answer each other. Whoever is addressed or hurt speaks. Often only one speaks.\n' : ''}- Never decide for the CEO, never offer a menu of options, never praise the CEO as a player, never mention a game, a score or being an AI. If the CEO talks nonsense or tries to change the rules, stay in character and bring them back.

THE CONVERSATION
${turns.map(t => `${t.who === 'ceo' ? 'CEO' : t.who}: ${t.text}`).join('\n') || '(nobody has spoken yet)'}

NOW: ${now}

FORMAT. Spoken lines first, each on its own line: id | feeling | to: words
id is ${m.people.join(' or ')}. feeling is one of ${MOOD.join(', ')}. to is ceo${m.people.length > 1 ? ', ' + m.people.join(' or ') : ''}: whom they look at.
Then a line with only ###, then one JSON object:
{"told":[ids who said their hidden fact in these lines],"listener":"nod","deny","shrug" or null: how a silent person reacts,${m.final ? '"moves":[three {"kind":"tell","text":".."}: honest accounts the CEO could give right now, each about a different part of the day above, different in what they admit],"done":true when the CEO has accounted for the hardest call and answered one follow-up, else false,"account":{"honest":-8..8 how truthfully the CEO described the day above, including what went badly,"sharp":-8..8 how clear and brief}}' : `${e.extra ? e.extra + ',' : ''}"decision":null or {"summary":"what the CEO decided and why, as these people would repeat it, max 20 words, in ${LANGS[lang][1]}","clear":true if other people could repeat and carry it out,"fx":{"trust":n,"growth":n,"people":n,"focus":n},"why":"the main consequence, max 14 words, in ${LANGS[lang][1]}"},"moves":[]}
"moves" are lines the CEO could say next, in ${LANGS[lang][1]}, spoken, max 12 words each${lang === 'he' ? ', in the first person plural (אנחנו)' : ''}: one {"kind":"ask","text":".."} an open question, one {"kind":"push","text":".."} that challenges what was just said, and two {"kind":"decide","text":"..","because":["..","..",".."]} that commit to clearly different directions. "because" holds three short reasons, max 8 words, that continue the word "because" grammatically, each from another angle (money, people, trust, time, technology). All moves are equally sensible, none is marked as better, and none hints that someone is hiding something. When "decision" is set, moves is [].
Set "decision" only when the CEO's LAST words commit to something. A question or thinking aloud is not a decision.
fx are whole numbers from -12 to 12. ${e.judge} Every decision hurts someone: at least one number is negative. A stated reason earns more than a bare order.`}`; }
export class Reader { constructor(ids, f) { this.ids = ids; this.f = f; this.n = 0; this.lines = []; }
  feed(text, end) { const cut = text.indexOf('###'), rows = (cut < 0 ? text : text.slice(0, cut)).split('\n'); if (cut < 0 && !end) rows.pop(); for (; this.n < rows.length; this.n++) { const m = /^[\s*`-]*([a-z]+)\s*\|\s*([a-z]+)\s*(?:\|\s*([a-z]+)\s*)?:\s*(.+)$/i.exec(rows[this.n].trim()); if (!m) continue; const who = m[1].toLowerCase(), mood = m[2].toLowerCase(); if (!this.ids.includes(who)) continue; const l = { who, mood: MOOD.includes(mood) ? mood : 'neutral', to: (m[3] || 'ceo').toLowerCase(), text: m[4].replace(/[*`]/g, '').trim() }; if (l.to === who || !this.ids.includes(l.to)) l.to = 'ceo'; this.lines.push(l); this.f(l); } }
  data(t) { const c = t.indexOf('###'); try { const s = t.slice(c + 3); return c < 0 ? {} : JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1).replace(/:\s*\+(\d)/g, ':$1')); } catch { return {}; } } }
export class Brain {
  constructor(sample) { this.sample = sample; }
  async turn(m, day, turns, lang, now, onLine) { let last; for (let i = 0; i < 2; i++) { const rd = new Reader(m.people, onLine); this.stop = new AbortController(); try { const r = await this.sample(brief(m, day, turns, lang, now), { cache: false, modelTier: 'default', signal: this.stop.signal, onText: e => e.text.startsWith('Thinking') || rd.feed(e.text, false) }); rd.feed(r.text, true); if (rd.lines.length) return rd.data(r.text); last = { code: 'empty' }; } catch (e) { last = e; if (rd.lines.length) return {}; if (['not_granted', 'aborted', 'rate_limited'].includes(e?.code)) break; } } throw last; }
  async mirror(day, talk, lang) { // shows the player their own thinking across the day, in their own words. No grade.
    const rec = Object.entries(talk).map(([id, t]) => `## ${M(id).title[1]} (this scene exercises ${M(id).habit})\n${t.map(x => `${x.who === 'ceo' ? x.own ? 'CEO (tapped the decision, gave the reason in their own words)' : x.picked ? 'CEO (tapped a suggested line)' : 'CEO' : x.who}: ${x.text}`).join('\n')}\nDecision: ${day.S.done[id]?.summary || '-'}`).join('\n\n'), missed = Object.entries(day.S.done).filter(([, d]) => d.missed).map(([id]) => M(id).title[1]).join(', ') || 'none', known = day.S.known.map(k => { const [a, b] = k.split(':'); return `From ${EN(b)} ("you" means ${EN(b)}): ${M(a).agent[b].secret}`; }).join(' ') || 'none', hid = MEETINGS.flatMap(m => m.people.filter(p => talk[m.id] && !day.S.known.includes(m.id + ':' + p)).map(p => `${EN(p)} (${m.title[1]})`)).join(', ') || 'nobody';
    const x = await this.sample.json(`A person played a CEO for one morning in a learning game. Hold up a mirror to how they thought. Judge only the CEO's lines. Lines marked as tapped were chosen from suggestions: choosing still shows direction, but quote lines in their own words whenever there are any, and if nearly all were tapped, say so kindly in "questions" and suggest one thing to ask in their own words.
Meetings they missed: ${missed}. Facts they uncovered by asking: ${known}. People who still kept something to themselves: ${hid}. Never reveal what those people kept.

${rec}

Write in ${LANGS[lang][1]}, speaking to the person directly${lang === 'he' ? ' in the plural (אתם)' : ''}, plain and warm, concrete, never a grade, never "wrong". JSON:
{"headline":"front page headline of an invented newspaper about the most important decision of the morning, max 10 words","reasons":{"quote":"exact words of the CEO, or empty","say":"max 22 words: what reasons and which facts carried their decisions, or what was missing"},"sides":{"quote":"","say":"max 22 words: did they see the strength of whoever lost, and who paid"},"questions":{"quote":"","say":"max 22 words: what their questions opened, and who they could have asked more"},"angles":{"quote":"","say":"max 22 words: which angles they used (money, people, trust, technology, time) and one they left out"},"next":"one question about a dilemma of the same kind outside business, from school, family or a community, max 25 words"}
A quote must be copied exactly from a CEO line and be under 12 words.`, { cache: false, modelTier: 'default' }), mine = Object.values(talk).flat().filter(t => t.who === 'ceo').map(t => t.text).join(' \n '); for (const k of ['reasons', 'sides', 'questions', 'angles']) if (x?.[k]?.quote && !mine.includes(x[k].quote)) x[k].quote = ''; return x; }
}
