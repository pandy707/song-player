// Pulls the public Musi playlists into playlists.json (run by the GitHub Action).
import { writeFileSync } from 'node:fs';
const LISTS = [['Music','zfyvy7'],['Favorites','jxwchm'],['Aux','swtr75'],['Smoking','v6qutc']];
const out = [];
for (const [name, code] of LISTS) {
  const r = await fetch(`https://feelthemusi.com/api/v4/playlists/fetch/${code}`);
  if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  const j = await r.json();
  const d = JSON.parse(j.success.data);
  const songs = d.data.filter(s => /^[\w-]{11}$/.test(s.video_id))
    .map(s => ({ v: s.video_id, t: s.video_name, c: s.video_creator, d: s.video_duration }));
  if (!songs.length) throw new Error(`${name}: empty`);
  out.push({ name, code, songs });
}
writeFileSync('playlists.json', JSON.stringify({ updated: new Date().toISOString(), lists: out }));
console.log(out.map(l => `${l.name} ${l.songs.length}`).join(', '));
