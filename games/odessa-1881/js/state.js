// What this game remembers. One object, saved after every choice.
export const KEY = 'odessa.6';
export const blank = () => ({ at: 'title', day: 0, min: 1050, place: 'street', x: 7, f: {}, tr: {}, said: {}, kept: [], cards: [], visits: [], missed: [], lineT: null, // the open city: day, hour, place; what happened; who trusts him; what was said; what he collected
  bag: [], cash: 0, vows: [], fate: {}, out: {}, shown: [], sorry: '', // what he carries, what he has left, whom he promised what, where each thing ended
  home: {}, take: '', pins: { papa: [], mama: [], hana: [] }, advice: '', final: '', why2: '', sent: 0, hind: '', hindWhy: '', // Balta: how he said goodbye, what he took; the three questions and what answers them; what he wrote home
  step: '', want: '', talks: [], knows: {}, inner: '', held: false, back: '', sure: '', line: -1, why: '', next: '', // the reading hall and the letter
  tav: { asked: [], stage: 'table', heard: [], why: [], shown: [], claims: [], toast: '' }, // the tavern: what was asked, what Stepan answered, what reached the table
  rm: { heard: [], said: {}, stage: 'hear', day: 0, saw: [], links: [], known: '', base: '', unknown: '', refused: [], next: '', why: '' } }); // the room: three explanations, the evidence, the headline
export const G = { S: blank(), busy: false, cards: null };
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(G.S)); } catch {} };
export function restore() { try { const o = JSON.parse(localStorage.getItem(KEY)); if (o?.at) { const b = blank(); G.S = { ...b, ...o, pins: { ...b.pins, ...o.pins }, tav: { ...b.tav, ...o.tav }, rm: { ...b.rm, ...o.rm } }; } } catch {} }
export function wipe() { try { localStorage.removeItem(KEY); } catch {} G.S = blank(); }
