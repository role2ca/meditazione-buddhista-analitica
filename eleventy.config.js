import { eleventyImageTransformPlugin as immagini } from '@11ty/eleventy-img';

const iso = d => d instanceof Date ? d.toISOString().slice(0, 10) : String(d || '').slice(0, 10);
const oggi = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
const dire = (d, o) => new Date(iso(d) + 'T12:00:00Z').toLocaleDateString('it-IT', { timeZone: 'UTC', ...o });

export default function (c) {
  c.addPassthroughCopy('src/assets');
  c.addPassthroughCopy('src/img');
  // Le foto caricate dall'editor vengono ridotte da sole per telefono e computer.
  c.addPlugin(immagini, { formats: ['webp'], widths: [480, 960, 1600], htmlOptions: { imgAttributes: { sizes: '(max-width: 760px) 100vw, 50vw', loading: 'lazy', decoding: 'async' } } });
  c.addFilter('iso', iso);
  c.addFilter('passato', d => iso(d) < oggi());
  c.addFilter('inPausa', d => !!d && iso(d) > oggi());
  c.addFilter('giornoEsteso', d => dire(d, { weekday: 'long', day: 'numeric', month: 'long' }));
  c.addFilter('anno', d => iso(d).slice(0, 4));
  c.addFilter('periodo', (a, b) => {
    b = b || a;
    const g = d => +iso(d).slice(8), m = d => dire(d, { month: 'long' });
    if (iso(a) === iso(b)) return `${g(a)} ${m(a)}`;
    return iso(a).slice(0, 7) === iso(b).slice(0, 7) ? `dal ${g(a)} al ${g(b)} ${m(a)}` : `dal ${g(a)} ${m(a)} al ${g(b)} ${m(b)}`;
  });
  c.addFilter('prossimi', l => l.filter(e => iso(e.data.fine || e.data.inizio) >= oggi()));
  const visibili = l => l.filter(e => e.data.visibile !== false);
  c.addCollection('eventi', a => visibili(a.getFilteredByGlob('src/eventi/*.md')).sort((x, y) => iso(x.data.inizio).localeCompare(iso(y.data.inizio))));
  c.addCollection('corsi', a => visibili(a.getFilteredByGlob('src/corsi/*.md')).sort((x, y) => (x.data.ordine ?? 99) - (y.data.ordine ?? 99)));
}
export const config = { dir: { input: 'src', output: '_site' }, markdownTemplateEngine: false, htmlTemplateEngine: 'njk' };
