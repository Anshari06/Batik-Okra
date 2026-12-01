-- B2: Seed 20 produk asli Batik Okra (sumber: 20 motif di frame Katalog Figma).
-- kode = slug nama motif, dipakai di URL /produk/[kode].
-- image_url memakai foto yang sudah ada di public/assets (di-commit di repo).
-- created_at diisi eksplisit supaya sort "Terbaru" tidak acak; BTK-0001 paling baru.
--
-- Hanya untuk seed awal. Hapus dulu 12 baris seed lama supaya kode lamanya
-- (mis. kawung-biru, sogan-klasik) tidak tertinggal. Produk yang ditambah admin
-- tidak disentuh. Jangan jalankan ulang setelah ada produk asli.

delete from products where kode in (
  'parang-okra', 'kawung-biru', 'mega-mendung-cirebon', 'truntum-sogan',
  'sogan-klasik', 'kontemporer-senja', 'parang-rusak-pekalongan', 'kawung-hijau',
  'mega-mendung-monokrom', 'truntum-emas', 'kontemporer-biru-laut', 'sogan-pekalongan'
);

insert into products (kode, nama, kategori, warna, pola, asal, harga, status, deskripsi, image_url, created_at) values
('parang-okra', 'Parang Okra', 'parang', array['biru','hitam'], 'geometris', 'Surabaya', 250000, 'TERSEDIA',
  'Motif Parang Okra terinspirasi dari bentuk daun okra yang khas, dikombinasikan dengan pola parang klasik Jawa. Warna dominan cokelat keemasan dengan aksen krem dan hitam. Garis-garis diagonal yang mengalir menciptakan kesan elegan dan dinamis.',
  '/assets/7294f764bcb45b67237c2ef1fe337545.jpg', '2026-11-20T10:00:00+07:00'),

('kawung-coklat', 'Kawung Coklat', 'kawung', array['coklat','kuning'], 'geometris', 'Yogyakarta', 280000, 'TERJUAL',
  'Motif Kawung Coklat menampilkan pola kawung klasik dengan nuansa cokelat tanah yang hangat. Empat lingkaran simetris membentuk pola berulang yang elegan, terinspirasi dari buah kolang-kaling.',
  '/assets/fc5018e319501ad44a67ce2fd04a5dde.jpg', '2026-11-19T10:00:00+07:00'),

('mega-mendung', 'Mega Mendung', 'mega-mendung', array['coklat','merah'], 'organik', 'Cirebon', 320000, 'TERSEDIA',
  'Motif Mega Mendung merupakan batik tulis khas Cirebon dengan warna dominan coklat dan merah. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/3e63b45c6e052ea919102e30bc69922c.jpg', '2026-11-18T10:00:00+07:00'),

('truntum', 'Truntum', 'truntum', array['hijau'], 'organik', 'Solo', 275000, 'TERSEDIA',
  'Motif Truntum merupakan batik tulis khas Solo dengan warna dominan hijau. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/495cf0eaaeb26366a9f9fd35d1e80064.jpg', '2026-11-17T10:00:00+07:00'),

('kawung-merah', 'Kawung Merah', 'kawung', array['merah','hitam'], 'geometris', 'Yogyakarta', 290000, 'TERSEDIA',
  'Motif Kawung Merah merupakan batik tulis khas Yogyakarta dengan warna dominan merah dan hitam. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/2b91405ad62da2641636ef117e36c804.jpg', '2026-11-16T10:00:00+07:00'),

('truntum-kotak', 'Truntum Kotak', 'truntum', array['abu','coklat'], 'organik', 'Solo', 260000, 'TERJUAL',
  'Motif Truntum Kotak merupakan batik tulis khas Solo dengan warna dominan abu dan coklat. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/4496ea6d71a991675ac79de1811198a5.jpg', '2026-11-15T10:00:00+07:00'),

('parang-okra-merah', 'Parang Okra Merah', 'parang', array['merah','hitam'], 'geometris', 'Surabaya', 300000, 'TERSEDIA',
  'Motif Parang Okra Merah merupakan batik tulis khas Surabaya dengan warna dominan merah dan hitam. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/25b0f6862c206772d5bc7db2ea26044a.jpg', '2026-11-14T10:00:00+07:00'),

('alas-ijo', 'Alas Ijo', 'kawung', array['hijau','kuning'], 'geometris', 'Pekalongan', 310000, 'TERSEDIA',
  'Motif Alas Ijo merupakan batik tulis khas Pekalongan dengan warna dominan hijau dan kuning. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/c8b99042441ca12b4ab75e13dd973473.jpg', '2026-11-13T10:00:00+07:00'),

('belah-ketupat', 'Belah Ketupat', 'kawung', array['merah','abu'], 'geometris', 'Surabaya', 285000, 'TERSEDIA',
  'Motif Belah Ketupat merupakan batik tulis khas Surabaya dengan warna dominan merah dan abu. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/5e898b28b9c1556a692a0cbae908d6ca.jpg', '2026-11-12T10:00:00+07:00'),

('jajar-genjang', 'Jajar Genjang', 'parang', array['kuning','coklat'], 'geometris', 'Pekalongan', 250000, 'TERSEDIA',
  'Motif Jajar Genjang merupakan batik tulis khas Pekalongan dengan warna dominan kuning dan coklat. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/e8ea76aef7654c2375ce059e7d098e53.jpg', '2026-11-11T10:00:00+07:00'),

('pattern-batik', 'Pattern Batik', 'mega-mendung', array['hitam','abu'], 'organik', 'Solo', 270000, 'TERSEDIA',
  'Motif Pattern Batik merupakan batik tulis khas Solo dengan warna dominan hitam dan abu. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/8eff4bacd78d6e139241f3dc0b8b81cc.jpg', '2026-11-10T10:00:00+07:00'),

('kontemporer', 'Kontemporer', 'mega-mendung', array['hijau','merah','kuning'], 'organik', 'Cirebon', 295000, 'TERSEDIA',
  'Motif Kontemporer merupakan batik tulis khas Cirebon dengan warna dominan hijau dan merah dan kuning. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/d6c898ee0d45bdae961ac47a57aff43a.jpg', '2026-11-09T10:00:00+07:00'),

('sekar-kedaton', 'Sekar Kedaton', 'parang', array['coklat','kuning'], 'geometris', 'Surabaya', 340000, 'TERSEDIA',
  'Motif Sekar Kedaton merupakan batik tulis khas Surabaya dengan warna dominan coklat dan kuning. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/26315143c4b71582f9d4e5043e8c2cfa.jpg', '2026-11-08T10:00:00+07:00'),

('mega-mendung-biru', 'Mega Mendung Biru', 'mega-mendung', array['biru','hitam'], 'organik', 'Pekalongan', 325000, 'TERJUAL',
  'Motif Mega Mendung Biru merupakan batik tulis khas Pekalongan dengan warna dominan biru dan hitam. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/26ee8fb305779d835219f84c64bb88a1.jpg', '2026-11-07T10:00:00+07:00'),

('truntum-kembang', 'Truntum Kembang', 'truntum', array['merah','kuning'], 'organik', 'Solo', 265000, 'TERSEDIA',
  'Motif Truntum Kembang merupakan batik tulis khas Solo dengan warna dominan merah dan kuning. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/2fdf149a3c0975e8ec0e5b11b4fae611.jpg', '2026-11-06T10:00:00+07:00'),

('kawung-sari', 'Kawung Sari', 'kawung', array['coklat','abu'], 'geometris', 'Yogyakarta', 295000, 'TERSEDIA',
  'Motif Kawung Sari merupakan batik tulis khas Yogyakarta dengan warna dominan coklat dan abu. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/49a624a05fbc82c035f46969e3d6731b.jpg', '2026-11-05T10:00:00+07:00'),

('parang-klithik', 'Parang Klithik', 'parang', array['hitam','abu'], 'geometris', 'Cirebon', 310000, 'TERSEDIA',
  'Motif Parang Klithik merupakan batik tulis khas Cirebon dengan warna dominan hitam dan abu. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/870ef9542256e13e6f918c54c78db827.jpg', '2026-11-04T10:00:00+07:00'),

('sido-mukti', 'Sido Mukti', 'truntum', array['biru','hijau'], 'organik', 'Surabaya', 350000, 'TERSEDIA',
  'Motif Sido Mukti merupakan batik tulis khas Surabaya dengan warna dominan biru dan hijau. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/b96c860e08bd0c16423bd9d073c336d5.jpg', '2026-11-03T10:00:00+07:00'),

('mega-mendung-kelabu', 'Mega Mendung Kelabu', 'mega-mendung', array['abu','biru'], 'organik', 'Pekalongan', 285000, 'TERJUAL',
  'Motif Mega Mendung Kelabu merupakan batik tulis khas Pekalongan dengan warna dominan abu dan biru. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/c0272d9e8c90379268d925412e74ab13.jpg', '2026-11-02T10:00:00+07:00'),

('kawung-sogan', 'Kawung Sogan', 'kawung', array['coklat','kuning'], 'geometris', 'Solo', 275000, 'TERSEDIA',
  'Motif Kawung Sogan merupakan batik tulis khas Solo dengan warna dominan coklat dan kuning. Setiap helai dibuat satu per satu dengan canting, sehingga tidak ada motif yang persis sama.',
  '/assets/c85f3b2f3ab52a7b30b7309d4b8d8944.jpg', '2026-11-01T10:00:00+07:00');
