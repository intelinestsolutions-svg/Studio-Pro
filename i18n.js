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

    'nav.why': 'Tentang kami',
    'contact.link': 'Hubungi',
    'nav.web': 'Laman Web',
    'nav.care': 'Pelan Penjagaan',
    'nav.work': 'Hasil Kerja',
    'nav.news': 'Buletin',
    'nav.cta': 'Dapatkan Sebut Harga',

    'hero.eyebrow': 'Reka bentuk UX/UI + wireframe · Reka bentuk web · SEO · Kota Kinabalu, Sabah',
    'hero.title': 'Laman web yang terlihat profesional — dan benar-benar dapat memikat pelanggan.',
    'hero.lead': 'Studio Pro mereka bentuk dan mengekod laman web tersuai yang pantas untuk perniagaan di Sabah — kemudian memastikannya selamat, sentiasa dikemas kini dan mudah ditemui dalam carian, dengan satu Pelan Penjagaan bulanan yang ringkas. Tiada templat, tiada kejutan, tiada ikatan.',    'hero.cta1': 'Sebut harga percuma',
    'hero.cta2': 'Lihat hasil kerja kami',
    'hero.p1': 'Reka bentuk tersuai — bukan templat',
    'hero.p2': 'Harga tetap, dipersetujui lebih awal',
    'hero.p3': 'Pasukan tempatan yang boleh anda hubungi',
    'hero.float1': 'Prestasi',
    'hero.float1b': 'Dikod tangan',
    'hero.float2a': 'Mudah ditemui',
    'hero.float2b': 'dalam carian Google',
    'trust.label': 'Dipercayai oleh perniagaan tempatan',

    'why.eyebrow': 'Kenapa Studio Pro',
    'why.title': 'Boleh dipercayai, tempatan dan harga tetap dari awal',
    'why.sub': 'Lebih peribadi daripada agensi. Lebih boleh dipercayai daripada freelancer. Lebih kemas daripada DIY.',
    'why.f1t': 'Harga tetap, tiada kejutan',
    'why.f1d': 'Semua harga kami tersenarai. Anda tahu jumlahnya sebelum kami mula, dan jumlah itu tidak berubah.',
    'why.f2t': 'Pantas secara lalai',
    'why.f2d': 'Dikod tangan dan dioptimumkan untuk Core Web Vitals, jadi laman anda dimuat dengan pantas dan kekal ringan.',
    'why.f3t': 'Dibina untuk ditemui',
    'why.f3d': 'Asas SEO on-page dan SEO tempatan disertakan, supaya pelanggan berhampiran dapat menemui anda.',
    'why.f4t': 'Sokongan yang menjawab',
    'why.f4d': 'Satu orang untuk dihubungi yang mengenali laman anda — dan Pelan Penjagaan yang menjaganya setiap bulan.',
    'why.standards': '<strong>Kami sendiri amalkan apa yang kami sarankan.</strong> Laman web ini dimuatkan dengan pantas dan memperoleh 100/100 dalam Lighthouse untuk Kebolehcapaian, Amalan Terbaik dan SEO — piawaian yang sama yang kami bina untuk setiap pelanggan.',

    'sv.eyebrow': 'Pembinaan laman web',
    'sv.title': 'Pilih pakej yang sesuai dengan perniagaan anda',
    'sv.sub': 'Direka tersuai, mesra mudah alih dan sedia untuk carian Google. Harga sekali sahaja — domain dan hosting <strong>percuma untuk tahun pertama</strong>.',

    'tier.starter': 'Starter',
    'sv.t1.desc': 'Nampak profesional dan mudah ditemui.',
    'sv.t1.meta': 'Sekali sahaja · siap ~2 minggu',
    'sv.t1.l1': 'Sehingga 3 halaman (Utama, Tentang, Hubungi)',
    'sv.t1.l2': 'Reka bentuk tersuai, mengutamakan mudah alih, pantas',
    'sv.t1.l3': 'Asas SEO on-page (tajuk, meta, schema)',
    'sv.t1.l4': 'Borang hubungan + WhatsApp klik-untuk-sembang',
    'sv.t1.l5': 'Domain + hosting — <strong>percuma tahun pertama</strong>',
    'sv.t1.l6': 'Penyediaan Analytics &amp; Search Console',
    'sv.t1.l7': '1 pusingan semakan',
    'sv.t1.btn': 'Mula dengan Starter',
    'sv.badge': 'Disyorkan',

    'tier.business': 'Business',
    'sv.t2.desc': 'Mudah ditemui dan mendatangkan pertanyaan pelanggan.',
    'sv.t2.meta': 'Sekali sahaja · siap ~3–4 minggu',
    'sv.t2.l1': 'Sehingga 8 halaman termasuk perkhidmatan + blog/berita',
    'sv.t2.l2': 'Domain + hosting — <strong>percuma tahun pertama</strong>',
    'sv.t2.l3': 'Pengemasan teks — kami kemaskan tulisan anda',
    'sv.t2.l4': 'SEO on-page penuh + Google Business Profile',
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
    'sv.t3.l5': 'Copywriting atau penghasilan kandungan',
    'sv.t3.l6': 'Pilihan berbilang bahasa',
    'sv.t3.l7': 'Semakan sehingga diluluskan (dalam skop)',
    'sv.t3.btn': 'Bincang tentang Pro',

    'sv.notice': '<strong>Percuma untuk tahun pertama.</strong> Setiap pembinaan laman web termasuk <strong>nama domain dan hosting percuma selama 12 bulan pertama</strong>. Selepas tahun pertama, kekalkan di bawah Pelan Penjagaan (dari RM99/bulan) atau perbaharui pada kadar standard — pilihan anda, tanpa ikatan.',
    'ad.label': 'Tambahan',
    'ad.1': 'Logo / kit jenama RM800–2,500',
    'ad.2': 'Halaman tambahan RM250/halaman',
    'ad.3': 'Penulisan salinan RM150/halaman',
    'ad.4': 'Penghantaran segera +30%',
    'ad.5': 'Migrasi dari hos lama RM300',

    'pc.eyebrow': 'Harga dalam konteks',
    'pc.title': 'Kedudukan harga kami',
    'pc.sub': 'Kami bukan yang termurah, dan kami bukan agensi. Ini perbandingan yang jujur dengan pasaran tempatan.',
    'pc.h1': 'Pilihan',
    'pc.h2': 'Harga biasa',
    'pc.h3': 'Apa yang anda dapat',
    'pc.r1n': 'Freelancer / pasaran termurah',
    'pc.r1p': 'RM500 – 1,500',
    'pc.r1w': 'Bila siap diserahkan, anda bersendirian — tiada sokongan, tiada SEO.',
    'pc.r2n': 'Templat DIY (Wix / WordPress)',
    'pc.r2p': 'RM0 – 600 / thn',
    'pc.r2e': '+ masa anda',
    'pc.r2w': 'Anda bina dan selenggarakan sendiri — dan biasanya kelihatan seperti templat.',
    'pc.r3n': 'Studio Pro',
    'pc.r3p': 'RM1,600 – 7,500',
    'pc.r3e': '+ RM99/bln',
    'pc.r3w': 'Tersuai, pantas, bersedia SEO dan dijaga — dengan pasukan tempatan yang boleh anda hubungi.',
    'pc.r4n': 'Agensi Kota Kinabalu',
    'pc.r4p': 'RM5,000 – 15,000',
    'pc.r4w': 'Dilayan melalui pengurus akaun dan sering diupahkan kepada pihak lain — lebih perlahan, dengan lapisan antara anda dan pembina.',
    'pc.note': 'Julat pasaran biasa, bukan sebut harga. Beritahu skop anda dan kami beri satu harga tetap.',

    'cp.eyebrow': 'Pelan Penjagaan',
    'cp.title': 'Laman web perlu dijaga. Itu tugas kami.',
    'cp.sub': 'Hosting, keselamatan, kemas kini, sandaran dan sokongan dalam satu pelan bulanan. Bil setiap tahun dan dua bulan daripadanya percuma.',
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
    'cp.badge': 'Disyorkan',
    'tier.growth': 'Growth',
    'cp.t2.desc': 'Mudah ditemui dan terus berkembang.',
    'cp.t2.meta': 'Dibil bulanan · tahunan = 2 bulan percuma',
    'cp.t2.l1': 'Semua dalam Essential',
    'cp.t2.l2': 'Suntingan kandungan (penggunaan wajar)',
    'cp.t2.l3': 'Laporan prestasi bulanan',
    'cp.t2.l4': 'Siaran Google Business Profile',
    'cp.t2.l5': 'Tugasan SEO tempatan',
    'cp.t2.l6': 'Sokongan dalam 1 hari bekerja',
    'cp.t2.l7': 'Diskaun 5% untuk kerja baharu',
    'cp.t2.btn': 'Pilih Growth',
    'tier.pro2': 'Pro',
    'cp.t3.desc': 'Iklan, SEO dan kandungan — diuruskan untuk anda.',
    'cp.t3.meta': 'Dibil bulanan · tahunan = 2 bulan percuma',
    'cp.t3.l1': 'Semua dalam Growth',
    'cp.t3.l2': 'Suntingan mengikut keperluan (penggunaan wajar)',
    'cp.t3.l3': '1 artikel SEO sebulan',
    'cp.t3.l4': 'Pengurusan iklan (belanja iklan berasingan)',
    'cp.t3.l5': 'Panggilan strategi setiap suku tahun',
    'cp.t3.l6': 'Sokongan keutamaan dalam 4 jam',
    'cp.t3.l7': 'Diskaun 10% untuk kerja baharu',
    'cp.t3.btn': 'Pilih Pro',

    'wk.eyebrow': 'Hasil kerja terpilih',
    'wk.title': 'Laman web sebenar yang beroperasi sekarang',
    'wk.sub': 'Dikod tangan, pantas dan direka khas untuk perniagaan masing-masing.',
    'wk.open': 'Lihat laman',
    'wk.c1': 'Pembekal akuakultur — katalog produk dan aliran pertanyaan.',
    'wk.c2': 'Platform komuniti untuk penghibur tempatan.',
    'wk.c3': 'Studio kecantikan — perkhidmatan, galeri dan tempahan.',
    'wk.c4': 'Perkhidmatan profesional — laman web yang membina keyakinan pelanggan.',
    'wk.c5': 'Pasaran untuk menempah persembahan tempatan.',
    'wk.c6': 'Laman web aplikasi dan aliran pendaftaran.',

    'pr.eyebrow': 'Cara ia berfungsi',
    'pr.title': 'Mudah, jujur dan pantas',
    'pr.sub': 'Daripada mesej pertama hingga laman web yang siap dan terjaga dalam beberapa minggu — bukan bulan.',
    'pr.s1t': 'Sebut harga percuma',
    'pr.s1d': 'Beritahu kami tentang perniagaan dan matlamat anda. Kami balas dalam satu hari bekerja dengan harga tetap.',
    'pr.s2t': 'Penemuan',
    'pr.s2d': 'Panggilan ringkas untuk memahami pelanggan anda, kemudian kami syorkan pakej dan Pelan Penjagaan yang sesuai.',
    'pr.s3t': 'Reka bentuk &amp; bina',
    'pr.s3d': 'Deposit 50% untuk mula. Anda lihat reka bentuk awal, kami perhalusi bersama, kemudian kami lancarkan.',
    'pr.s4t': 'Penyerahan &amp; penjagaan',
    'pr.s4d': 'Latihan, laman anda dilancarkan, dan Pelan Penjagaan memastikannya selamat, dikemas kini dan mudah ditemui dalam carian.',

    'ts.eyebrow': 'Testimoni',
    'ts.title': 'Apa kata pelanggan kami',
    'ts.q1': '“Laman kami akhirnya kelihatan seperti perniagaan yang kami jalankan. Ia pantas dan kemas, dan pelanggan mudah menghubungi kami.”',
    'ts.q2': '“Satu orang untuk dihubungi, harga tetap, dan seseorang yang menjawab apabila ada yang perlu diubah. Itu sangat bernilai.”',
    'ts.q3': '“Dengan Pelan Penjagaan, hosting, sandaran dan kemas kini semuanya diuruskan — saya tidak perlu memikirkannya.”',
    'ts.loc1': 'Kota Kinabalu',
    'ts.loc2': 'Sabah',
    'ts.n1': 'Pembekal akuakultur',
    'ts.n2': 'Firma perkhidmatan profesional',
    'ts.n3': 'Studio kecantikan',

    'nl.eyebrow': 'Buletin',
    'nl.title': 'Langgan buletin kami',
    'nl.lead': 'Petua praktikal untuk mengembangkan perniagaan tempatan dalam talian — nasihat laman web dan SEO, perubahan di Google, dan berita Studio Pro sekali-sekala.',
    'nl.p1': 'Satu e-mel pendek, kira-kira sekali sebulan',
    'nl.p2': 'Ditulis untuk perniagaan kecil di Sabah',
    'nl.p3': 'Peribadi, dan satu klik untuk berhenti melanggan',
    'nl.h3': 'Sertai senarai',
    'nl.sub': 'Isi butiran anda dan kami akan hantar buletin seterusnya kepada anda.',
    'nl.name': 'Nama <span class="optional">(pilihan)</span>',
    'nl.email': 'Alamat e-mel',
    'nl.consent': 'Saya bersetuju menerima e-mel sekali-sekala daripada Studio Pro dan menerima <a href="privacy.html">Dasar Privasi</a>.',
    'nl.btn': 'Langgan buletin',
    'nl.trust': 'Sulit dan satu klik sahaja untuk berhenti melanggan.',
    'ph.name': 'Nama anda',
    'ph.email': 'anda@perniagaan.com',
    'ph.message': 'Laman web baharu, reka bentuk semula, Pelan Penjagaan…',

    'ct.eyebrow': 'Mula sekarang',
    'ct.title': 'Mari bina sesuatu yang hebat bersama',
    'ct.sub': 'Beritahu kami tentang perniagaan anda dan apa yang anda perlukan. Kami balas dalam satu hari bekerja dengan harga tetap dan langkah seterusnya yang jelas.',
    'ct.phone': 'Telefon / WhatsApp',
    'ct.email': 'E-mel',
    'ct.where': 'Lokasi kami',
    'ct.location': 'Kota Kinabalu, Sabah, Malaysia',
    'ct.name': 'Nama',
    'ct.phone2': 'Telefon / WhatsApp <span class="optional">(pilihan)</span>',
    'ct.message': 'Apa yang anda perlukan?',
    'ct.btn': 'Hantar pertanyaan',
    'ct.trust': 'Kami akan balas dalam 1 hari bekerja. Tiada obligasi, tiada spam. Butiran anda kekal peribadi.',

    'ft.tagline': 'Reka bentuk &amp; pembangunan web.<br />Dibuat tangan di Kota Kinabalu, Sabah.',
    'ft.note': 'Kami membina laman web profesional yang membantu perniagaan anda berkembang.',
    'ft.explore': 'Jelajah',
    'ft.builds': 'Pembinaan laman web',
    'ft.selected': 'Hasil kerja terpilih',
    'ft.contact': 'Hubungi',
    'ft.privacy': 'Dasar Privasi',
    'ft.rights': 'Hak cipta terpelihara.',
    'ft.made': 'Dikod tangan di Sabah 🇲🇾',

    'lb.open': 'Buka laman ↗',
    'aiw.label': 'Tanya AI kami',

    /* Document meta — the fallback title/description for any page that has no
       data-i18n-title / data-i18n-desc override (index.html and 404.html). */
    'doc.title': 'Studio Pro — Reka Bentuk & Pembangunan Web di Kota Kinabalu, Sabah',
    'doc.desc': 'Studio Pro membina laman web tersuai yang pantas untuk perniagaan di Kota Kinabalu — kemudian memastikannya selamat, dikemas kini dan mudah ditemui dalam carian dengan Pelan Penjagaan bulanan. Satu pembina, satu harga tetap, sokongan sebenar.',

    /* Privacy page */
    'pv.doc.title': 'Dasar Privasi — Studio Pro',
    'pv.doc.desc': 'Bagaimana Studio Pro mengumpul, menggunakan dan melindungi data peribadi anda di bawah PDPA 2010 Malaysia.',
    'pv.eyebrow': 'Perundangan',
    'pv.h1': 'Dasar Privasi',
    'pv.updated': 'Kemas kini terakhir: Oktober 2026',
    'pv.intro': 'Studio Pro (“kami”) menghormati privasi anda. Dasar ini menerangkan data peribadi yang kami kumpul, sebab kami mengumpulnya, dan pilihan yang anda ada. Ia ditulis selaras dengan Akta Perlindungan Data Peribadi 2010 (PDPA) Malaysia.',
    'pv.h.collect': 'Apa yang kami kumpul',
    'pv.collect.1': '<strong>Buletin:</strong> nama anda (pilihan) dan alamat e-mel, serta persetujuan anda.',
    'pv.collect.2': '<strong>Pertanyaan pelanggan:</strong> nama, e-mel, nombor telefon (pilihan) dan mesej yang anda hantar kepada kami.',
    'pv.collect.3': '<strong>Data teknikal asas:</strong> log pelayan standard untuk memastikan laman ini selamat dan berfungsi.',
    'pv.h.use': 'Bagaimana kami gunakannya',
    'pv.use.1': 'Menghantar buletin yang anda minta.',
    'pv.use.2': 'Menjawab pertanyaan anda dan memberi sebut harga atau perkhidmatan.',
    'pv.use.3': 'Memastikan laman web kami selamat dan berfungsi dengan betul.',
    'pv.h.dont': 'Apa yang kami tidak lakukan',
    'pv.dont.1': 'Kami tidak menjual atau menyewa data peribadi anda.',
    'pv.dont.2': 'Kami tidak berkongsi dengan pihak ketiga melainkan pembekal perkhidmatan yang membantu kami beroperasi (contohnya hosting atau penghantaran e-mel), dengan perlindungan yang sewajarnya.',
    'pv.dont.3': 'Kami tidak menghantar e-mel pemasaran kepada sesiapa yang tidak memberi persetujuan.',
    'pv.h.keep': 'Berapa lama kami simpan',
    'pv.keep': 'Data buletin disimpan sehingga anda berhenti melanggan. Data pertanyaan pelanggan disimpan hanya selama yang perlu untuk memberi khidmat kepada anda dan untuk rekod kami. Anda boleh minta kami memadamnya bila-bila masa.',
    'pv.h.rights': 'Hak anda',
    'pv.rights': 'Di bawah PDPA, anda boleh meminta akses, pembetulan atau pemadaman data peribadi anda, dan boleh menarik balik persetujuan bila-bila masa. Untuk berbuat demikian, e-mel <a href="mailto:sales@prostudio.my">sales@prostudio.my</a>. Setiap e-mel pemasaran juga mengandungi pautan berhenti melanggan dengan satu klik.',
    'pv.h.contact': 'Hubungi kami',
    'pv.back': 'Kembali ke laman utama',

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

    /* 404 page */
    'nf.eyebrow': 'Ralat 404',
    'nf.title': 'Halaman ini tidak dijumpai.',
    'nf.sub': 'Pautan mungkin rosak atau halaman sudah berpindah. Mari kita kembalikan anda ke landasan.',
    'nf.back': 'Kembali ke laman utama',

    'ct.map': 'Lihat di Google Maps',
    'ct.whatsapp': 'Sembang di WhatsApp',
    'ct.cta': 'Dapatkan sebut harga percuma',
    'ct.whatsapp.aria': 'Sembang di WhatsApp',
    'wk.aria1': 'Lihat laman utama Danis Aquaculture',
    'wk.aria2': 'Lihat laman utama Sabah Buskers',
    'wk.aria3': 'Lihat laman utama ZZ Beauty',
    'wk.aria4': 'Lihat laman utama ProArt Solutions',
    'wk.aria5': 'Lihat laman utama Buskers Marketplace',
    'wk.aria6': 'Lihat laman utama Buskers Apps',
    'aiw.fab.aria': 'Buka sembang AI Studio Pro',
    'aiw.close.aria': 'Tutup sembang',
    'lt.close.aria': 'Tutup pratonton',
    'nav.toggle.aria': 'Buka/tutup menu',
    'stars.aria': '5 daripada 5',
    'trust.aria': 'Dipercayai oleh perniagaan tempatan',
    'compare.aria': 'Bagaimana harga kami dibandingkan dengan pasaran tempatan',

    'faq.eyebrow': 'Soalan lazim',
    'faq.title': 'Semua yang anda perlu tahu',
    'faq.sub': 'Jawapan terus, tiada jargon. Jika soalan anda tidak ada di sini, <a href="#contact">tanya kami sahaja</a>.',
    'faq.q1': 'Berapa lama masa yang diperlukan untuk laman web?',
    'faq.a1': 'Starter: ~2 minggu. Business: ~3–4 minggu. Pro/Commerce: ~5–8 minggu. Kami setujui garis masa secara bertulis sebelum mula.',
    'faq.q2': 'Apa maksud "harga tetap" sebenarnya?',
    'faq.a2': 'Harga yang kami kutip adalah harga yang anda bayar. Tiada kadar jam, tiada invois kejutan. Jika skop berubah, kami setujui pesanan ubahsuaian terlebih dahulu.',
    'faq.q3': 'Adakah SEO termasuk?',
    'faq.a3': 'Ya. Setiap tier termasuk SEO dalam halaman (tajuk, meta, schema, sitemap). Business dan Pro menambah SEO tempatan (Google Business Profile, NAP, schema tempatan).',
    'faq.q4': 'Bagaimana dengan hosting dan domain selepas tahun pertama?',
    'faq.a4': 'Tahun pertama percuma. Selepas itu, kekal pada Pelan Penjagaan (dari RM99/bln) dan hosting serta domain masih termasuk. Atau perbaharui pada kadar standard — pilihan anda, tanpa ikatan.',
    'faq.q5': 'Berapa pusingan semakan yang dibenarkan?',
    'faq.a5': 'Starter: 1 pusingan. Business: 3 pusingan. Pro: semakan sehingga diluluskan (dalam skop). Kami tunjuk reka bentuk awal supaya semakan berfokus, bukan berlarutan.',
    'faq.q6': 'Adakah kami menulis kandungan?',
    'faq.a6': 'Tier Business termasuk pengemasan salinan (kami kemaskan teks anda). Pro menambah penulisan salinan/penghasilan kandungan penuh. Starter: anda sediakan teks, kami bantu susun strukturnya.',
    'faq.q7': 'Apa jadi jika ada yang rosak selepas pelancaran?',
    'faq.a7': 'Pada Pelan Penjagaan, kami betulkan. Essential: dalam 3 hari bekerja. Growth: 1 hari bekerja. Pro: 4 jam. Tiada pelan? Kami beri sebut harga untuk baikan tersebut.',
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

  /* aria-label needs translating too. A hard-coded English aria-label that
     sits on top of a translated visible label makes the accessible name
     disagree with what the visitor can see (axe: label-content-name-mismatch). */
  var ariaNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-aria]'));
  ariaNodes.forEach(function (el) {
    el.setAttribute('data-i18n-aria-en', el.getAttribute('aria-label') || '');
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

    ariaNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var en = el.getAttribute('data-i18n-aria-en');
      el.setAttribute('aria-label', isMs && MS[key] != null ? MS[key] : en);
    });

    // Document language + meta (with optional per-page override via data-i18n-title / data-i18n-desc)
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    var titleKey = document.documentElement.getAttribute('data-i18n-title') || 'doc.title';
    var descKey = document.documentElement.getAttribute('data-i18n-desc') || 'doc.desc';
    document.title = isMs && MS[titleKey] != null ? MS[titleKey] : EN_META.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isMs && MS[descKey] != null ? MS[descKey] : EN_META.desc);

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
