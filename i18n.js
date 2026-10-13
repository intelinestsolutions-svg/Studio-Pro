/* =========================================================
   Studio Pro — bilingual switcher (EN default, MS optional)
   English lives in the HTML; this file only holds Malay.
   ========================================================= */
(function () {
  'use strict';

  var STORAGE_KEY = 'sp.lang';
  var DEFAULT_LANG = 'en';              // English is the default
  var SUPPORTED = ['en', 'ms'];

  /* ---------- Malay translations (keyed to data-i18n) ---------- */
  var MS = {
    'a11y.skip': 'Langkau ke kandungan',

    'nav.why': 'Kenapa kami',
    'nav.web': 'Laman Web',
    'nav.care': 'Pelan Penjagaan',
    'nav.work': 'Hasil Kerja',
    'nav.news': 'Surat Berita',
    'nav.cta': 'Dapatkan sebut harga',

    'hero.eyebrow': 'Studio reka bentuk web · Kota Kinabalu, Sabah',
    'hero.title': 'Laman web yang kelihatan profesional — dan benar-benar menghasilkan pertanyaan.',
    'hero.lead': 'Studio Pro mereka bentuk dan mengekod laman web tersuai yang pantas untuk perniagaan di Sabah, kemudian memastikannya selamat, sentiasa dikemas kini dan menduduki kedudukan teratas dengan satu Pelan Penjagaan bulanan yang mudah.',
    'hero.cta1': 'Sebut harga percuma',
    'hero.cta2': 'Lihat hasil kerja kami',
    'hero.p1': 'Reka bentuk tersuai — bukan templat',
    'hero.p2': 'Harga tetap, dipersetujui lebih awal',
    'hero.p3': 'Pasukan tempatan yang boleh anda hubungi',
    'hero.float1': 'Skor mudah alih',
    'hero.float2a': 'No. 1',
    'hero.float2b': 'reka web KK',
    'trust.label': 'Dipercayai perniagaan tempatan',

    'why.eyebrow': 'Kenapa Studio Pro',
    'why.title': 'Boleh dipercayai, tempatan dan harga telus',
    'why.sub': 'Lebih peribadi daripada DIY. Lebih boleh diharap daripada freelancer. Lebih murah daripada agensi.',
    'why.f1t': 'Harga tetap, tiada kejutan',
    'why.f1d': 'Setiap pakej diterbitkan. Anda tahu harganya sebelum kami mula, dan ia tidak berubah.',
    'why.f2t': 'Pantas secara lalai',
    'why.f2d': 'Dikod tangan dan dioptimumkan untuk Core Web Vitals, jadi laman anda dimuat dalam kira-kira satu saat.',
    'why.f3t': 'Dibina untuk ditemui',
    'why.f3d': 'Asas SEO dalam halaman dan tempatan disertakan, supaya pelanggan berhampiran dapat menemui anda.',
    'why.f4t': 'Sokongan yang menjawab',
    'why.f4d': 'Satu titik hubungan yang mengenali laman anda — dan Pelan Penjagaan yang menjaganya setiap bulan.',

    'sv.eyebrow': 'Pembinaan laman web',
    'sv.title': 'Pilih pakej yang sesuai dengan perniagaan anda',
    'sv.sub': 'Direka tersuai, mengutamakan mudah alih dan bersedia untuk Google. Harga sekali sahaja — domain dan hosting <strong>percuma untuk tahun pertama</strong>.',

    'tier.starter': 'Starter',
    'sv.t1.desc': 'Kelihatan kredibel dan mudah ditemui.',
    'sv.t1.meta': 'Sekali sahaja · siap ~2 minggu',
    'sv.t1.l1': 'Sehingga 3 halaman (Utama, Tentang, Hubungi)',
    'sv.t1.l2': 'Reka bentuk tersuai, mengutamakan mudah alih, pantas',
    'sv.t1.l3': 'Asas SEO dalam halaman (tajuk, meta, schema)',
    'sv.t1.l4': 'Borang hubungan + WhatsApp klik-untuk-sembang',
    'sv.t1.l5': 'Domain + hosting — <strong>percuma tahun pertama</strong>',
    'sv.t1.l6': 'Penyediaan Analytics &amp; Search Console',
    'sv.t1.l7': '1 pusingan semakan',
    'sv.t1.btn': 'Mula dengan Starter',
    'sv.badge': 'Paling popular',

    'tier.business': 'Business',
    'sv.t2.desc': 'Mudah ditemui dan menukar pertanyaan.',
    'sv.t2.meta': 'Sekali sahaja · siap ~3–4 minggu',
    'sv.t2.l1': 'Sehingga 8 halaman termasuk perkhidmatan + blog/berita',
    'sv.t2.l2': 'Domain + hosting — <strong>percuma tahun pertama</strong>',
    'sv.t2.l3': 'Pengemasan teks — kami kemaskan tulisan anda',
    'sv.t2.l4': 'SEO dalam halaman penuh + Google Business Profile',
    'sv.t2.l5': 'Asas SEO tempatan (NAP, sitemap, schema)',
    'sv.t2.l6': 'Pengoptimuman foto, galeri, testimoni',
    'sv.t2.l7': 'Integrasi tempahan / pertanyaan',
    'sv.t2.l8': '3 pusingan semakan',
    'sv.t2.btn': 'Mula dengan Business',

    'tier.pro': 'Pro / E-Dagang',
    'sv.t3.desc': 'Kedai, pengendali pelancongan dan jenama.',
    'sv.t3.cur': 'dari RM',
    'sv.t3.meta': 'Sekali sahaja · ~5–8 minggu, sebut harga selepas penemuan',
    'sv.t3.l1': '10+ halaman, e-dagang atau sistem tempahan',
    'sv.t3.l2': 'Domain + hosting — <strong>percuma tahun pertama</strong>',
    'sv.t3.l3': 'Integrasi lanjutan (pembayaran, CRM, e-mel)',
    'sv.t3.l4': 'WebGL / 3D / animasi',
    'sv.t3.l5': 'Penulisan salinan atau penghasilan kandungan',
    'sv.t3.l6': 'Pilihan berbilang bahasa',
    'sv.t3.l7': 'Semakan tanpa had dalam skop',
    'sv.t3.btn': 'Bincang tentang Pro',

    'sv.notice': '<strong>Percuma untuk tahun pertama.</strong> Setiap pembinaan laman web termasuk <strong>nama domain dan hosting percuma selama 12 bulan pertama</strong>. Selepas tahun pertama, kekalkan dengan Pelan Penjagaan (dari RM99/bulan) atau perbaharui pada kadar standard — pilihan anda, tanpa ikatan.',
    'ad.label': 'Tambahan',
    'ad.1': 'Logo / kit jenama RM800–2,500',
    'ad.2': 'Halaman tambahan RM250/halaman',
    'ad.3': 'Penulisan salinan RM150/halaman',
    'ad.4': 'Penghantaran segera +30%',
    'ad.5': 'Migrasi dari hos lama RM300',

    'pc.eyebrow': 'Harga dalam konteks',
    'pc.title': 'Kedudukan harga kami',
    'pc.sub': 'Kami bukan yang termurah, dan kami bukan agensi. Inilah perbandingan jujur dengan pasaran tempatan.',
    'pc.h1': 'Pilihan',
    'pc.h2': 'Harga biasa',
    'pc.h3': 'Apa yang anda dapat',
    'pc.r1n': 'Freelancer / pasaran termurah',
    'pc.r1p': 'RM500 – 1,500',
    'pc.r1w': 'Siap dihantar, kemudian anda bersendirian — tanpa sokongan, tanpa SEO.',
    'pc.r2n': 'Templat DIY (Wix / WordPress)',
    'pc.r2p': 'RM0 – 600 / thn',
    'pc.r2e': '+ masa anda',
    'pc.r2w': 'Anda sendiri membina dan menyelenggaranya; ia cenderung kelihatan seperti templat.',
    'pc.r3n': 'Studio Pro',
    'pc.r3p': 'RM1,600 – 7,500',
    'pc.r3e': '+ RM99/bln',
    'pc.r3w': 'Tersuai, pantas, bersedia SEO dan dijaga — dengan pasukan tempatan yang boleh anda hubungi.',
    'pc.r4n': 'Agensi Kota Kinabalu',
    'pc.r4p': 'RM5,000 – 15,000',
    'pc.r4w': 'Diurus akaun dan sering dioutsource — lebih perlahan, dengan lapisan antara anda dan pembina.',
    'pc.note': 'Julat pasaran biasa, bukan sebut harga. Beritahu skop anda dan kami beri satu harga tetap.',

    'cp.eyebrow': 'Pelan Penjagaan',
    'cp.title': 'Laman web perlu dijaga. Itu tugas kami.',
    'cp.sub': 'Hosting, keselamatan, kemas kini, sandaran dan sokongan dalam satu pelan bulanan. Bilangan tahunan dapat dua bulan percuma.',
    'tier.essential': 'Essential',
    'cp.t1.desc': 'Yang penting, diuruskan.',
    'cp.t1.meta': 'Dibil bulanan · boleh batal bila-bila masa',
    'cp.t1.l1': 'Hosting terurus + domain + SSL',
    'cp.t1.l2': 'Sandaran harian + pemantauan uptime',
    'cp.t1.l3': 'Keselamatan, malware &amp; firewall',
    'cp.t1.l4': 'Kemas kini teras &amp; plugin',
    'cp.t1.l5': '1 suntingan kandungan kecil sebulan',
    'cp.t1.l6': 'Sokongan dalam 3 hari bekerja',
    'cp.t1.btn': 'Pilih Essential',
    'cp.badge': 'Nilai terbaik',
    'tier.growth': 'Growth',
    'cp.t2.desc': 'Mudah ditemui dan terus berkembang.',
    'cp.t2.meta': 'Dibil bulanan · tahunan = 2 bulan percuma',
    'cp.t2.l1': 'Semua dalam Essential',
    'cp.t2.l2': 'Suntingan kandungan penggunaan berpatutan',
    'cp.t2.l3': 'Laporan prestasi bulanan',
    'cp.t2.l4': 'Siaran Google Business Profile',
    'cp.t2.l5': 'Tugasan SEO tempatan',
    'cp.t2.l6': 'Sokongan dalam 1 hari bekerja',
    'cp.t2.l7': 'Diskaun 5% untuk kerja baharu',
    'cp.t2.btn': 'Pilih Growth',
    'tier.pro2': 'Pro',
    'cp.t3.desc': 'Kuasa pemasaran yang diuruskan sepenuhnya.',
    'cp.t3.meta': 'Dibil bulanan · tahunan = 2 bulan percuma',
    'cp.t3.l1': 'Semua dalam Growth',
    'cp.t3.l2': 'Suntingan tanpa had (penggunaan berpatutan)',
    'cp.t3.l3': '1 artikel SEO sebulan',
    'cp.t3.l4': 'Pengurusan iklan (belanja iklan berasingan)',
    'cp.t3.l5': 'Panggilan strategi setiap suku tahun',
    'cp.t3.l6': 'Sokongan keutamaan dalam 4 jam',
    'cp.t3.l7': 'Diskaun 10% untuk kerja baharu',
    'cp.t3.btn': 'Pilih Pro',

    'wk.eyebrow': 'Hasil kerja terpilih',
    'wk.title': 'Laman sebenar, langsung sekarang',
    'wk.sub': 'Dikod tangan, pantas dan dibina mengelilingi perniagaan di belakangnya.',
    'wk.open': 'Lihat laman',
    'wk.c1': 'Pembekal akuakultur — katalog produk dan aliran pertanyaan.',
    'wk.c2': 'Platform komuniti untuk penghibur tempatan.',
    'wk.c3': 'Studio kecantikan — perkhidmatan, galeri dan tempahan.',
    'wk.c4': 'Perkhidmatan profesional — laman brosur pembina kepercayaan.',
    'wk.c5': 'Pasaran untuk menempah persembahan tempatan.',
    'wk.c6': 'Laman web aplikasi dan aliran pendaftaran.',

    'pr.eyebrow': 'Cara ia berfungsi',
    'pr.title': 'Mudah, tetap dan pantas',
    'pr.sub': 'Dari mesej pertama hingga laman web yang hidup dan terjaga dalam beberapa minggu — bukan bulan.',
    'pr.s1t': 'Sebut harga percuma',
    'pr.s1d': 'Beritahu kami tentang perniagaan dan matlamat anda. Kami balas dalam satu hari bekerja dengan harga tetap.',
    'pr.s2t': 'Penemuan',
    'pr.s2d': 'Panggilan ringkas untuk memahami pelanggan anda, kemudian kami syorkan pakej dan Pelan Penjagaan yang sesuai.',
    'pr.s3t': 'Reka bentuk &amp; bina',
    'pr.s3d': 'Deposit 50% untuk mula. Anda lihat reka bentuk awal, kami perhalusi bersama, kemudian kami lancarkan.',
    'pr.s4t': 'Penyerahan &amp; penjagaan',
    'pr.s4d': 'Latihan, laman anda dilancarkan, dan Pelan Penjagaan memastikannya selamat, dikemas kini dan menduduki kedudukan teratas.',

    'ts.eyebrow': 'Apa kata pelanggan',
    'ts.title': 'Impak sebenar untuk perniagaan tempatan',
    'ts.q1': '“Laman kami akhirnya kelihatan seperti perniagaan yang kami jalankan. Ia dimuat dalam kira-kira satu saat dan kami menerima pertanyaan melalui borang setiap minggu.”',
    'ts.q2': '“Satu orang untuk dihubungi, harga tetap, dan seseorang yang menjawab apabila ada yang perlu diubah. Itu sangat bernilai.”',
    'ts.q3': '“Pelan Penjagaan bermakna saya tidak perlu memikirkan hosting, sandaran atau kemas kini lagi. Ia berjalan lancar.”',
    'ts.loc1': 'Kota Kinabalu',
    'ts.loc2': 'Sabah',

    'nl.eyebrow': 'Surat Berita',
    'nl.title': 'Langgan surat berita kami',
    'nl.lead': 'Petua praktikal untuk mengembangkan perniagaan tempatan dalam talian — nasihat laman web dan SEO, perubahan di Google, dan berita Studio Pro sekali-sekala.',
    'nl.p1': 'Satu e-mel pendek, kira-kira sekali sebulan',
    'nl.p2': 'Ditulis untuk perniagaan kecil di Sabah',
    'nl.p3': 'Peribadi, dan satu klik untuk berhenti melanggan',
    'nl.h3': 'Sertai senarai',
    'nl.sub': 'Masukkan butiran anda dan kami akan tambahkan anda ke isu seterusnya.',
    'nl.name': 'Nama <span class="optional">(pilihan)</span>',
    'nl.email': 'Alamat e-mel',
    'nl.consent': 'Saya bersetuju menerima e-mel sekali-sekala daripada Studio Pro dan menerima <a href="privacy.html">Dasar Privasi</a>.',
    'nl.btn': 'Langgan surat berita',
    'ph.name': 'Nama anda',
    'ph.email': 'anda@perniagaan.com',
    'ph.message': 'Laman web baharu, reka bentuk semula, Pelan Penjagaan…',

    'ct.eyebrow': 'Mula sekarang',
    'ct.title': 'Mari bina sesuatu yang berkesan',
    'ct.sub': 'Beritahu kami tentang perniagaan anda dan apa yang anda perlukan. Kami balas dalam satu hari bekerja dengan harga tetap dan langkah seterusnya yang jelas.',
    'ct.phone': 'Telefon / WhatsApp',
    'ct.email': 'E-mel',
    'ct.where': 'Lokasi kami',
    'ct.location': 'Kota Kinabalu, Sabah, Malaysia',
    'ct.name': 'Nama',
    'ct.phone2': 'Telefon / WhatsApp <span class="optional">(pilihan)</span>',
    'ct.message': 'Apa yang anda perlukan?',
    'ct.btn': 'Hantar pertanyaan',

    'ft.tagline': 'Reka bentuk &amp; pembangunan web.<br />Kota Kinabalu, Sabah, Malaysia.',
    'ft.note': 'Menghasilkan laman web profesional yang berkesan.',
    'ft.explore': 'Jelajah',
    'ft.builds': 'Pembinaan laman web',
    'ft.selected': 'Hasil kerja terpilih',
    'ft.contact': 'Hubungi',
    'ft.privacy': 'Dasar Privasi',
    'ft.rights': 'Hak cipta terpelihara.',
    'ft.made': 'Dikod tangan di Sabah 🇲🇾',

    'lb.open': 'Buka laman ↗',
    'aiw.label': 'Tanya AI kami',

    /* Document meta */
    'doc.title': 'Studio Pro — Reka Bentuk & Pembangunan Web di Kota Kinabalu, Sabah',
    'doc.desc': 'Studio Pro membina laman web tersuai yang pantas untuk perniagaan di Kota Kinabalu — kemudian memastikannya selamat, dikemas kini dan menduduki kedudukan teratas dengan Pelan Penjagaan bulanan. Satu pembina, satu harga tetap, sokongan sebenar.',

    /* Form feedback (used by script.js) */
    'form.emailInvalid': 'Sila masukkan alamat e-mel yang sah.',
    'form.consent': 'Sila tanda kotak untuk mengesahkan anda bersetuju menerima e-mel.',
    'form.subscribing': 'Sedang melanggan…',
    'form.subscribed': 'Terima kasih — anda kini dalam senarai. Sila semak peti masuk anda untuk e-mel aluan.',
    'form.unreachable': 'Kami tidak dapat menghubungi pelayan. Sila e-mel sales@prostudio.my untuk melanggan.',
    'form.fillFields': 'Sila isi ruangan yang ditandakan.',
    'form.sending': 'Sedang menghantar…',
    'form.sent': 'Terima kasih — pertanyaan anda diterima. Kami balas dalam satu hari bekerja.',
    'form.contactUnreachable': 'Kami tidak dapat menghubungi pelayan. Sila e-mel sales@prostudio.my atau WhatsApp 013-869 9933.',

    'ct.map': 'Lihat di Google Maps',
    'ct.whatsapp': 'Sembang di WhatsApp',
    'ct.cta': 'Dapatkan sebut harga percuma',

    'faq.eyebrow': 'Soalan lazim',
    'faq.title': 'Semua yang anda perlu tahu',
    'faq.sub': 'Jawapan terus. Tiada jargon. Jika soalan anda tidak ada di sini, <a href="#contact">tanya kami terus</a>.',
    'faq.q1': 'Berapa lama masa yang diperlukan untuk laman web?',
    'faq.a1': 'Starter: ~2 minggu. Business: ~3–4 minggu. Pro/Commerce: ~5–8 minggu. Kami setujui garis masa secara bertulis sebelum mula.',
    'faq.q2': 'Apa maksud "harga tetap" sebenarnya?',
    'faq.a2': 'Harga yang kami kutip adalah harga yang anda bayar. Tiada kadar jam, tiada invois kejutan. Jika skop berubah, kami setujui pesanan ubahsuaian terlebih dahulu.',
    'faq.q3': 'Adakah SEO termasuk?',
    'faq.a3': 'Ya. Setiap tier termasuk SEO dalam halaman (tajuk, meta, schema, sitemap). Business dan Pro menambah SEO tempatan (Google Business Profile, NAP, schema tempatan).',
    'faq.q4': 'Bagaimana dengan hosting dan domain selepas tahun pertama?',
    'faq.a4': 'Tahun pertama percuma. Selepas itu, kekal pada Pelan Penjagaan (dari RM99/bln) dan hosting+domain kekal terhasil. Atau perbaharui pada kadar standard — pilihan anda, tanpa ikatan.',
    'faq.q5': 'Berapa pusingan semakan yang dibenarkan?',
    'faq.a5': 'Starter: 1 pusingan. Business: 3 pusingan. Pro: tidak terhad dalam skop. Kami tunjuk reka bentuk awal supaya semakan berfokus, bukan tidak berujung.',
    'faq.q6': 'Adakah kami menulis kandungan?',
    'faq.a6': 'Tier Business termasuk pengemasan salinan (kami kemaskan teks anda). Pro menambah penulisan salinan/penghasilan kandungan penuh. Starter: anda sediakan teks, kami pandu struktur.',
    'faq.q7': 'Apa jadi jika ada yang rosak selepas pelancaran?',
    'faq.a7': 'Pada Pelan Penjagaan, kami betulkan. Essential: dalam 3 hari bekerja. Growth: 1 hari. Pro: 4 jam. Tiada pelan? Kami kutip baikan sekali.',
    'faq.q8': 'Siapa pemilik laman web?',
    'faq.a8': 'Anda. 100%. Kod, reka bentuk, kandungan, domain — semua milik anda. Kami serahkan semua pada pelancaran. Tiada ikatan, tiada CMS proprietary.',
  };

  var EN_META = {
    title: document.title,
    desc: (document.querySelector('meta[name="description"]') || {}).content || ''
  };

  /* ---------- Capture the English that is already in the DOM ---------- */
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  nodes.forEach(function (el) {
    el.setAttribute('data-i18n-en', el.innerHTML);
  });

  var phNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-ph]'));
  phNodes.forEach(function (el) {
    el.setAttribute('data-i18n-ph-en', el.getAttribute('placeholder') || '');
  });

  /* ---------- Apply a language ---------- */
  function apply(lang) {
    var isMs = lang === 'ms';

    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var en = el.getAttribute('data-i18n-en');
      el.innerHTML = isMs && MS[key] != null ? MS[key] : en;
    });

    phNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      var en = el.getAttribute('data-i18n-ph-en');
      el.setAttribute('placeholder', isMs && MS[key] != null ? MS[key] : en);
    });

    // Document language + meta
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    document.title = isMs ? MS['doc.title'] : EN_META.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isMs ? MS['doc.desc'] : EN_META.desc);

    // Toggle buttons
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  /* ---------- Public helpers (used by script.js for form messages) ---------- */
  window.spLang = function () { return document.documentElement.getAttribute('data-lang') || DEFAULT_LANG; };
  window.spT = function (key, fallback) {
    return window.spLang() === 'ms' && MS[key] != null ? MS[key] : fallback;
  };

  /* ---------- Wire the toggle ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      if (SUPPORTED.indexOf(lang) === -1) return;
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      apply(lang);
    });
  });

  /* ---------- Boot: English by default ---------- */
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  apply(SUPPORTED.indexOf(saved) !== -1 ? saved : DEFAULT_LANG);
})();
