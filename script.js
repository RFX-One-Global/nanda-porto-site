/* Nanda Porto Beauty: comportamento do site (sem bibliotecas) */
(function () {
  'use strict';
  var DICT = {"pt": {"skip": "Ir para o conteúdo", "close": "Fechar", "scroll": "Rolar para baixo", "nav_about": "Quem sou eu", "nav_perfume": "Perfumaria", "nav_also": "Cosméticos & Acessórios", "alt1": "Nanda Porto", "alt2": "Nanda Porto apresentando perfumes", "alt3": "Nanda Porto experimentando um perfume", "hero_copy": "Curadoria de fragrâncias exclusivas por Nanda Porto: jornalista, maquiadora e criadora apaixonada por revelar a essência de cada mulher através do perfume.", "hero_btn1": "Ver no TikTok Shop", "hero_btn2": "Participe da minha comunidade", "brands_label": "Marcas de perfumaria árabe", "alt_about": "Nanda Porto", "about_eyebrow": "Quem sou eu", "about_h2": "Exclusividade que revela sua melhor essência", "about_creds": "Jornalista · Maquiadora Profissional · Criadora de Conteúdo", "about_p1": "Movida por uma verdadeira paixão pelo universo da perfumaria, transformei meu amor pelas fragrâncias em uma missão: revelar a melhor essência de cada mulher por meio de perfumes exclusivos que despertam emoções, elevam a autoestima e deixam marcas inesquecíveis.", "about_p2": "Especialista em perfumes femininos árabes, acredito que cada fragrância possui uma identidade única, e que cada nota olfativa conta uma história.", "about_badge": "Entre as 10 criadoras que mais cresceram no TikTok Shop", "perf_eyebrow": "Especialidade", "perf_h2": "Perfumaria", "perf_p": "Especialista em perfumes femininos árabes, apresento cada fragrância de forma personalizada, ajudando mulheres exigentes a encontrarem o perfume que traduz sua personalidade, sua elegância e sua força. Um perfume vai muito além de um aroma: é uma assinatura.", "add_photo": "Adicionar foto aqui", "view_tiktok": "Ver no TikTok", "prod_name": "[Nome do produto]", "also_eyebrow": "Também atua em", "cos_h3": "Cosméticos", "cos_p": "Curadoria de maquiagem para realçar a beleza natural e a autoestima de cada mulher.", "acc_h3": "Acessórios", "acc_p": "Peças selecionadas que valorizam o estilo e a personalidade feminina com sofisticação.", "links_eyebrow": "Me encontre em", "links_h2": "Onde me seguir", "links_shopee": "Shopee: [link da loja]", "links_insta": "Instagram: @nandaportobeauty", "float_community": "Comunidade WhatsApp", "links_wa": "Entre para minha comunidade", "mentor_h2": "Deseja realizar uma mentoria especializada de perfumes?", "mentor_p": "Aprenda a escolher e entender perfumes com orientação especializada. Entre na comunidade do WhatsApp e saiba como participar.", "mentor_btn": "Quero fazer uma mentoria", "d_casablanca": "Sofisticado, versátil e luxuoso", "d_jasmere": "Sofisticado, luxuoso e fácil de agradar", "d_miraamour": "Feminino, sensual e sofisticado", "d_miracoco": "Elegante, sofisticado e de cheiro nicho", "d_midnight": "Luxuoso, versátil e fácil de agradar", "zoom_label": "Ampliar imagem"}, "en": {"skip": "Skip to content", "close": "Close", "scroll": "Scroll down", "nav_about": "About", "nav_perfume": "Fragrances", "nav_also": "Cosmetics & Accessories", "alt1": "Nanda Porto", "alt2": "Nanda Porto presenting perfumes", "alt3": "Nanda Porto trying a perfume", "hero_copy": "A curation of exclusive fragrances by Nanda Porto: journalist, makeup artist and creator, passionate about revealing the essence of every woman through perfume.", "hero_btn1": "Shop on TikTok", "hero_btn2": "Join my community", "brands_label": "Arabic perfume houses", "alt_about": "Nanda Porto", "about_eyebrow": "About me", "about_h2": "Exclusivity that reveals your best essence", "about_creds": "Journalist · Professional Makeup Artist · Content Creator", "about_p1": "Driven by a true passion for the world of perfumery, I turned my love of fragrance into a mission: to reveal the best essence of every woman through exclusive perfumes that stir emotions, lift self-esteem and leave unforgettable marks.", "about_p2": "A specialist in Arabic women’s fragrances, I believe every perfume has a unique identity, and that every olfactory note tells a story.", "about_badge": "Among the 10 creators who grew the most on TikTok Shop", "perf_eyebrow": "Specialty", "perf_h2": "Fragrances", "perf_p": "As a specialist in Arabic women’s fragrances, I present each perfume in a personal way, helping discerning women find the scent that expresses their personality, their elegance and their strength. A perfume is far more than a scent: it is a signature.", "add_photo": "Add photo here", "view_tiktok": "View on TikTok", "prod_name": "[Product name]", "also_eyebrow": "Also working in", "cos_h3": "Cosmetics", "cos_p": "A makeup curation to enhance the natural beauty and self-esteem of every woman.", "acc_h3": "Accessories", "acc_p": "Selected pieces that celebrate feminine style and personality with sophistication.", "links_eyebrow": "Find me on", "links_h2": "Where to follow me", "links_shopee": "Shopee: [store link]", "links_insta": "Instagram: @nandaportobeauty", "float_community": "WhatsApp Community", "links_wa": "Join my community", "mentor_h2": "Would you like a specialized perfume mentorship?", "mentor_p": "Learn to choose and understand perfumes with expert guidance. Join the WhatsApp community and find out how to take part.", "mentor_btn": "I want a mentorship", "d_casablanca": "Sophisticated, versatile and luxurious", "d_jasmere": "Sophisticated, luxurious and easy to love", "d_miraamour": "Feminine, sensual and sophisticated", "d_miracoco": "Elegant, sophisticated, with a niche-perfume feel", "d_midnight": "Luxurious, versatile and easy to love", "zoom_label": "Enlarge image"}, "es": {"skip": "Ir al contenido", "close": "Cerrar", "scroll": "Desplazar hacia abajo", "nav_about": "Quién soy", "nav_perfume": "Perfumería", "nav_also": "Cosméticos y Accesorios", "alt1": "Nanda Porto", "alt2": "Nanda Porto presentando perfumes", "alt3": "Nanda Porto probando un perfume", "hero_copy": "Una curaduría de fragancias exclusivas por Nanda Porto: periodista, maquilladora y creadora, apasionada por revelar la esencia de cada mujer a través del perfume.", "hero_btn1": "Ver en TikTok Shop", "hero_btn2": "Participa en mi comunidad", "brands_label": "Marcas de perfumería árabe", "alt_about": "Nanda Porto", "about_eyebrow": "Quién soy", "about_h2": "Exclusividad que revela tu mejor esencia", "about_creds": "Periodista · Maquilladora Profesional · Creadora de Contenido", "about_p1": "Movida por una verdadera pasión por el universo de la perfumería, transformé mi amor por las fragancias en una misión: revelar la mejor esencia de cada mujer a través de perfumes exclusivos que despiertan emociones, elevan la autoestima y dejan huellas inolvidables.", "about_p2": "Especialista en perfumes femeninos árabes, creo que cada fragancia tiene una identidad única y que cada nota olfativa cuenta una historia.", "about_badge": "Entre las 10 creadoras que más crecieron en TikTok Shop", "perf_eyebrow": "Especialidad", "perf_h2": "Perfumería", "perf_p": "Especialista en perfumes femeninos árabes, presento cada fragancia de forma personalizada, ayudando a mujeres exigentes a encontrar el perfume que traduce su personalidad, su elegancia y su fuerza. Un perfume es mucho más que un aroma: es una firma.", "add_photo": "Añadir foto aquí", "view_tiktok": "Ver en TikTok", "prod_name": "[Nombre del producto]", "also_eyebrow": "También trabaja en", "cos_h3": "Cosméticos", "cos_p": "Una curaduría de maquillaje para realzar la belleza natural y la autoestima de cada mujer.", "acc_h3": "Accesorios", "acc_p": "Piezas seleccionadas que realzan el estilo y la personalidad femenina con sofisticación.", "links_eyebrow": "Encuéntrame en", "links_h2": "Dónde seguirme", "links_shopee": "Shopee: [enlace de la tienda]", "links_insta": "Instagram: @nandaportobeauty", "float_community": "Comunidad de WhatsApp", "links_wa": "Entra en mi comunidad", "mentor_h2": "¿Deseas una mentoría especializada en perfumes?", "mentor_p": "Aprende a elegir y entender perfumes con orientación especializada. Entra en la comunidad de WhatsApp y descubre cómo participar.", "mentor_btn": "Quiero hacer una mentoría", "d_casablanca": "Sofisticado, versátil y lujoso", "d_jasmere": "Sofisticado, lujoso y fácil de agradar", "d_miraamour": "Femenino, sensual y sofisticado", "d_miracoco": "Elegante, sofisticado y de aroma nicho", "d_midnight": "Lujoso, versátil y fácil de agradar", "zoom_label": "Ampliar imagen"}};
  var LOJA_TIKTOK = 'https://vt.tiktok.com/ZSbovrbfb/?page=TikTokShop'; // abre a vitrine no app (só celular/tablet)
  var root = document.documentElement;

  /* ----- idioma (PT / EN / ES) ----- */
  var lang = 'pt';
  function applyLang(l) {
    if (!DICT[l]) return;
    lang = l;
    root.lang = l === 'pt' ? 'pt-BR' : l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var t = DICT[l][el.getAttribute('data-i18n')];
      if (t !== undefined) el.textContent = t;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (p) {
        var a = p.split(':'); var t = DICT[l][a[1]];
        if (t !== undefined) el.setAttribute(a[0], t);
      });
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false');
    });
    try { localStorage.setItem('np-lang', l); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });
  try { var saved = localStorage.getItem('np-lang'); if (saved && saved !== 'pt') applyLang(saved); } catch (e) {}

  /* ----- cabeçalho: transparente no topo, sólido depois de rolar ----- */
  var header = document.querySelector('.site-header');
  var ticking = false;
  function updateHeader() { header.classList.toggle('is-solid', (window.pageYOffset || 0) > 14); ticking = false; }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(updateHeader); } }, { passive: true });
  updateHeader();

  /* ----- menu mobile ----- */
  var menu = document.querySelector('.mobile-menu');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  document.querySelectorAll('[data-menu-open]').forEach(function (b) { b.addEventListener('click', function () { setMenu(true); }); });
  document.querySelectorAll('[data-menu-close]').forEach(function (b) { b.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });

  /* ----- animações ao rolar ----- */
  var els = document.querySelectorAll('[data-reveal],[data-stagger],.reveal-img,.draw');
  if (!root.classList.contains('js')) {
    /* celular: animações desligadas (modo leve), nada a observar */
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ----- ampliar imagem dos perfumes ----- */
  var lb = document.querySelector('.lightbox');
  var lbImg = lb.querySelector('img');
  var lastFocus = null;
  function closeLb() {
    lb.hidden = true; lbImg.src = '';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('[data-zoom]').forEach(function (b) {
    b.addEventListener('click', function () {
      lastFocus = b;
      lbImg.src = b.getAttribute('data-zoom');
      lbImg.alt = b.getAttribute('data-zoom-alt') || '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    });
  });
  lb.addEventListener('click', function (e) { if (e.target !== lbImg) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ----- Loja do TikTok: o link curto só funciona com o app instalado, então só em celular/tablet ----- */
  var ua = navigator.userAgent || '';
  var mobile = /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(ua) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 0) ||
    !!(navigator.userAgentData && navigator.userAgentData.mobile);
  if (mobile) document.querySelectorAll('a[data-shop]').forEach(function (a) { a.setAttribute('href', LOJA_TIKTOK); });
})();
