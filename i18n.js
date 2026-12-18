// metinler burda, tr en fr
(() => {
  const T = {
    nav_tech:   { tr: 'tech', en: 'tech', fr: 'tech' },
    nav_art:    { tr: 'art', en: 'art', fr: 'art' },
    nav_about:  { tr: 'hakkında', en: 'about', fr: 'à propos' },
    tech_lead:  { tr: 'Görüntü, ses ve zamanla çalışmak için yazılım, araç ve eklentiler.',
                  en: 'Software, tools and plug-ins for working with image, sound and time.',
                  fr: 'Logiciels, outils et plug-ins pour travailler l’image, le son et le temps.' },
    tools:      { tr: 'Araçlar', en: 'Tools', fr: 'Outils' },
    empty:      { tr: 'Henüz listelenmiş araç yok.', en: 'No tools listed yet.', fr: 'Aucun outil répertorié pour l’instant.' },
    aside:      { tr: 'ardiyé aynı zamanda bir sanat kolektifi.', en: 'ardiyé is also an art collective.', fr: 'ardiyé est aussi un collectif d’art.' },
    aside_link: { tr: 'Sanat işleri →', en: 'Art works →', fr: 'Œuvres →' },
    art_h:      { tr: 'Sanat', en: 'Art', fr: 'Art' },
    art_lead:   { tr: 'ardiyé, bitmemiş işler için bir alan.', en: 'ardiyé, a space for the unfinished.', fr: 'ardiyé, un espace pour l’inachevé.' },
    amb_meta:   { tr: 'ses yerleştirmesi · 2024 · sürüyor', en: 'sound installation · 2024 · ongoing', fr: 'installation sonore · 2024 · en cours' },
    amb_p:      { tr: 'Dört kanallı mekânsal ses yerleştirmesi. Bant döngüleri ve dronlardan oluşan açık bir arşiv.',
                  en: 'A four-channel spatial sound installation. An open archive of tape loops and drones.',
                  fr: 'Installation sonore spatiale à quatre canaux. Une archive ouverte de boucles de bande et de drones.' },
    nov_meta:   { tr: 'yerleştirme · 2024 · sürüyor', en: 'installation · 2024 · ongoing', fr: 'installation · 2024 · en cours' },
    nov_p:      { tr: 'Işık, tuzlu sıvı ve askıda polimerlerle mekâna özgü bir yerleştirme.',
                  en: 'A site-specific installation of light, saline fluid and suspended polymers.',
                  fr: 'Une installation in situ faite de lumière, de liquide salin et de polymères suspendus.' },
    film_t:     { tr: 'filmler', en: 'films', fr: 'films' },
    film_meta:  { tr: 'film', en: 'film', fr: 'cinéma' },
    film_p:     { tr: 'Ham sinematografi, aralık, ritim.', en: 'Raw cinematography, interval, cadence.', fr: 'Cinématographie brute, intervalle, cadence.' },
    about_h:    { tr: 'Hakkında', en: 'About', fr: 'À propos' },
    about_lead: { tr: 'ardiyé; teknoloji ve sanat üzerine çalışan bağımsız bir stüdyo.',
                  en: 'ardiyé is an independent studio working with technology and art.',
                  fr: 'ardiyé est un studio indépendant qui travaille entre technologie et art.' },
    role:       { tr: 'Kurucu. Film yapımcısı ve yönetmen.', en: 'Founder. Filmmaker and director.', fr: 'Fondateur. Cinéaste et réalisateur.' },
    nf_h:       { tr: 'Bu sayfa yok.', en: 'This page does not exist.', fr: 'Cette page n’existe pas.' },
    nf_link:    { tr: 'Ana sayfaya dön →', en: 'Back to the start →', fr: 'Retour à l’accueil →' },
  };
  const LANGS = ['tr', 'en', 'fr'];
  let lang;
  try { lang = localStorage.getItem('ardiye-lang'); } catch (e) {}
  if (!LANGS.includes(lang)) {
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    lang = LANGS.includes(nav) ? nav : 'en';
  }
  const apply = l => {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-t]').forEach(el => { const v = T[el.dataset.t]; if (v) el.textContent = v[l]; });
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'));
  };
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    try { localStorage.setItem('ardiye-lang', b.dataset.lang); } catch (e) {}
    apply(b.dataset.lang);
  }));
  apply(lang);
})();
