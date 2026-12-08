/* All the translation tables, merged by language. Each part file is { en: {...}, es: {...}, de: {...}, pt: {...}, fr: {...} }
   and owns the texts of its part of the app; a new part file is added here. */
import genel from './genel.js';
import bugun from './bugun.js';
import program from './program.js';
import beslenme from './beslenme.js';
import gelisim from './gelisim.js';
import hareket from './hareket.js';
import besin from './besin.js';
import kart from './kart.js';
import yz from './yz.js';
import antrenman from './antrenman.js';

const T = {};
for (const parca of [genel, bugun, program, beslenme, gelisim, hareket, besin, kart, yz, antrenman])
  for (const [dil, tablo] of Object.entries(parca)) Object.assign((T[dil] ||= {}), tablo);
export default T;
