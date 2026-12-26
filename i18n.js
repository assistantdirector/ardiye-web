// metinler burda, en tr fr
(() => {
  const T = {
    nav_tech:   { tr: 'tech', en: 'tech', fr: 'tech' },
    nav_art:    { tr: 'art', en: 'art', fr: 'art' },
    nav_about:  { tr: 'hakkında', en: 'about', fr: 'à propos' },
    tools:      { tr: 'Araçlar', en: 'Tools', fr: 'Outils' },
    empty:      { tr: 'Henüz listelenmiş araç yok.', en: 'No tools listed yet.', fr: 'Aucun outil répertorié pour l’instant.' },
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
    film_p:     { tr: 'Ham sinematografi, aralık, ritim.', en: 'Raw cinematography, interval, cadence.', fr: 'Cinématographie brute, intervalle, cadence.' },
    about_h:    { tr: 'Hakkında', en: 'About', fr: 'À propos' },
    about_lead: { tr: 'Ham, cilasız ve parçalı malzeme burada küratörlük yapılmadan, çözülmeden bir araya getirilir. ardiyé’nin sakladığı bitmiş iş değil, işin oluşumunun kaydıdır.',
                  en: 'Raw, unpolished and fragmentary material is gathered here, uncurated and unresolved. What ardiyé keeps is not the finished work but the record of its becoming.',
                  fr: 'Une matière brute, non polie et fragmentaire y est rassemblée, sans curation ni résolution. Ce qu’ardiyé conserve n’est pas l’œuvre achevée, mais la trace de son devenir.' },
    about_tag: { tr: 'İş birliğine açık. Kalıcı olarak bitmemiş.',
                  en: 'Open to collaboration. Permanently unfinished.',
                  fr: 'Ouvert aux collaborations. Durablement inachevé.' },
    role: { tr: 'Nazım Kahramantürk (kurucu), hareketli görüntü, ses, yerleştirme ve yazılım arasında çalışan çok disiplinli bir üreticidir. Pratiğinde araçlar malzeme olarak ele alınır: bir kamera, bir satır kod ya da bir bant döngüsü aynı dikkatle işlenir ve işler sonuçlandırılmak yerine açık bırakılır. Çözülmemiş imge, bir düşünme biçimi olarak kadans ve bir sürecin geride bıraktığı tortu, işlerinde tekrar eden meselelerdir.',
                  en: 'Nazım Kahramantürk (founder) is a multidisciplinary creator working across moving image, sound, installation and software. In his practice, tools are treated as material: a camera, a line of code or a tape loop is approached with the same attention, and works are left open rather than concluded. Recurring concerns include the unresolved image, cadence as a mode of thought, and the residue a process leaves behind.',
                  fr: 'Nazım Kahramantürk (fondateur) est un créateur pluridisciplinaire qui travaille entre image en mouvement, son, installation et logiciel. Dans sa pratique, les outils sont traités comme une matière : une caméra, une ligne de code ou une boucle de bande reçoivent la même attention, et les œuvres restent ouvertes plutôt que conclues. Parmi ses préoccupations récurrentes : l’image non résolue, la cadence comme mode de pensée, et le résidu qu’un processus laisse derrière lui.' },
    nf_h:       { tr: 'Bu sayfa yok.', en: 'This page does not exist.', fr: 'Cette page n’existe pas.' },
    nf_link:    { tr: 'Ana sayfaya dön →', en: 'Back to the start →', fr: 'Retour à l’accueil →' },
  };
  const LANGS = ['en', 'tr', 'fr'];
  let lang;
  try { lang = localStorage.getItem('ardiye-language'); } catch (e) {}
  if (!LANGS.includes(lang)) lang = 'en';
  const apply = l => {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-t]').forEach(el => { const v = T[el.dataset.t]; if (v) el.textContent = v[l]; });
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'));
  };
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    try { localStorage.setItem('ardiye-language', b.dataset.lang); } catch (e) {}
    apply(b.dataset.lang);
  }));
  apply(lang);
})();

const views = { 'index.html': 'tech', '': 'tech', 'art.html': 'art', 'about.html': 'about' };
document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || a.protocol === 'mailto:') return;
  if (a.origin !== location.origin || a.pathname === location.pathname) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  document.documentElement.dataset.next = views[a.pathname.split('/').pop()] || 'tech';
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('leaving')));
  setTimeout(() => { location.href = a.href; }, 520);
});
document.querySelectorAll('nav a, a.name').forEach(a => a.addEventListener('pointerenter', () => {
  if (a.pathname === location.pathname || document.querySelector(`link[href="${a.href}"]`)) return;
  document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: a.href }));
}, { once: true }));
addEventListener('pageshow', () => document.documentElement.classList.remove('leaving'));
