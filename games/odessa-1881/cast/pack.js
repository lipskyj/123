// Many small pictures in one file, so that a game asks the server for less.
// The file: 4 bytes with the length of the list, the list as JSON { name: [start, length] }, then the pictures one after the other.
const packs = {};
export const pack = url => packs[url] ||= fetch(url).then(r => { if (!r.ok) throw Error(url + ' ' + r.status); return r.arrayBuffer(); }).then(b => { const n = new DataView(b).getUint32(0, true), list = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), at = {}; for (const k in list) { const [s, l] = list[k]; at[k] = URL.createObjectURL(new Blob([new Uint8Array(b, 4 + n + s, l)], { type: 'image/webp' })); } return at; }).catch(e => { delete packs[url]; throw e; });
