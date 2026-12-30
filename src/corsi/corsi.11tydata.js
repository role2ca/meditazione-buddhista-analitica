// Una scheda con "Visibile" spento non viene pubblicata.
export default { layout: 'corso.njk', permalink: d => d.visibile === false ? false : `/corsi/${d.page.fileSlug}/` };
