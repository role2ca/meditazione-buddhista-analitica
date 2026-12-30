// Una scheda con "Visibile" spento non viene pubblicata.
export default { layout: 'evento.njk', permalink: d => d.visibile === false ? false : `/eventi/${d.page.fileSlug}/` };
