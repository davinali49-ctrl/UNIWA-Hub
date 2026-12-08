import { useState, useEffect } from 'react';
import './Beranda.css';

const BERITA_URL = 'http://localhost:5000/api/berita';

// Data Mahasiswa
const DATA_MAHASISWA = [
  { nama: "Muhammad Anggoro Wijaya", nilai: 80 },
  { nama: "Andhika Wahyu Rizky", nilai: 70 },
  { nama: "Muhammad Kholil Arsyad Ramadhan", nilai: 90 },
  { nama: "Kaka Dino Riady", nilai: 60 },
  { nama: "Muhammad Faqih Ali Ridho", nilai: 75 },
  { nama: "Daffa Al Fariz", nilai: 50 },
  { nama: "Tazkiya Latifatun Nadhiroh", nilai: 100 },
];

function getInitials(nama) {
  return nama
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((kata) => kata[0])
    .join('')
    .toUpperCase();
}

function formatTanggal(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

export default function Beranda() {
  const [keyword, setKeyword] = useState('');
  const [mhsTerpilih, setMhsTerpilih] = useState(null);
  const [berita, setBerita] = useState([]);
  const [loadingBerita, setLoadingBerita] = useState(true);
  const [errorBerita, setErrorBerita] = useState('');

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        setLoadingBerita(true);
        setErrorBerita('');

        const response = await fetch(BERITA_URL);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Gagal memuat berita.');
        }

        setBerita(result.data || []);
      } catch (err) {
        setErrorBerita(err.message || 'Gagal memuat berita.');
      } finally {
        setLoadingBerita(false);
      }
    };

    fetchBerita();
  }, []);

  // Filter daftar mahasiswa berdasarkan keyword
  const hasilFilter = DATA_MAHASISWA.filter((mhs) =>
    mhs.nama.toLowerCase().includes(keyword.toLowerCase().trim())
  );

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setKeyword(val);

    if (val.trim() === '') {
      setMhsTerpilih(null);
    }
  };

  const handleResetPencarian = () => {
    setKeyword('');
    setMhsTerpilih(null);
  };

  const lulus = mhsTerpilih ? mhsTerpilih.nilai >= 70 : false;

  return (
    <main className="beranda-page">

      <header className="beranda-hero">
        <div>
          <p className="beranda-kicker">UNIWA Hub</p>
          <h1>Beranda</h1>
          <p className="beranda-subtitle">
            Cari data mahasiswa dan baca pengumuman terbaru kampus dalam
            satu halaman.
          </p>
        </div>

        <span className="beranda-badge">Portal Akademik</span>
      </header>

      <section className="beranda-search" aria-labelledby="judul-pencarian">
        <div className="beranda-heading">
          <div>
            <h2 id="judul-pencarian">Pencarian Mahasiswa</h2>
            <span>Ketik nama untuk melihat nilai dan status kelulusan.</span>
          </div>
        </div>

        <form
          className="search-form"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="q">Nama mahasiswa</label>

          <div className="search-input-row">
            <input
              id="q"
              name="q"
              type="search"
              placeholder="Ketik nama mahasiswa..."
              autoComplete="off"
              value={keyword}
              onChange={handleSearchChange}
            />

            {keyword.trim() !== '' && (
              <button
                type="button"
                className="search-clear"
                onClick={handleResetPencarian}
              >
                Hapus
              </button>
            )}
          </div>
        </form>

        <div className="mhs-grid">
          <div className="mhs-panel">
            <div className="panel-heading">
              <h3>Hasil Pencarian</h3>
              <span className="beranda-count">
                {keyword.trim() === ''
                  ? 'Belum dicari'
                  : `${hasilFilter.length} hasil`}
              </span>
            </div>

            {keyword.trim() === '' ? (
              <p className="beranda-empty">
                Ketik nama di kotak pencarian untuk mulai mencari.
              </p>
            ) : hasilFilter.length > 0 ? (
              <ul className="mhs-list">
                {hasilFilter.map((mhs) => {
                  const aktif = mhsTerpilih?.nama === mhs.nama;

                  return (
                    <li key={mhs.nama}>
                      <button
                        type="button"
                        className={aktif ? 'mhs-item active' : 'mhs-item'}
                        onClick={() => setMhsTerpilih(mhs)}
                        aria-pressed={aktif}
                      >
                        <span className="mhs-initial">
                          {getInitials(mhs.nama)}
                        </span>

                        <span className="mhs-name">{mhs.nama}</span>

                        <span
                          className={
                            mhs.nilai >= 70
                              ? 'status-badge lulus'
                              : 'status-badge tidak-lulus'
                          }
                        >
                          {mhs.nilai >= 70 ? 'Lulus' : 'Tidak Lulus'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="beranda-empty">
                Tidak ada mahasiswa yang cocok dengan “{keyword}”.
              </p>
            )}
          </div>

          <div className="mhs-panel">
            <div className="panel-heading">
              <h3>Detail Mahasiswa</h3>
            </div>

            {!mhsTerpilih ? (
              <p className="beranda-empty">
                Klik nama mahasiswa di sebelah kiri untuk melihat detail
                nilai.
              </p>
            ) : (
              <div className="mhs-detail">
                <div className="mhs-avatar">
                  {getInitials(mhsTerpilih.nama)}
                </div>

                <h4>{mhsTerpilih.nama}</h4>

                <div className="mhs-detail-grid">
                  <div>
                    <span>Nilai</span>
                    <strong>{mhsTerpilih.nilai}</strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong
                      className={lulus ? 'text-lulus' : 'text-tidak-lulus'}
                    >
                      {lulus ? 'Lulus' : 'Tidak Lulus'}
                    </strong>
                  </div>
                </div>

                <div
                  className="score-bar"
                  role="img"
                  aria-label={`Nilai ${mhsTerpilih.nilai} dari 100`}
                >
                  <span
                    className={lulus ? 'score-fill lulus' : 'score-fill tidak-lulus'}
                    style={{ width: `${mhsTerpilih.nilai}%` }}
                  />
                </div>

                <p className="detail-note">
                  Nilai minimal kelulusan adalah 70.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        className="beranda-announcements"
        aria-labelledby="judul-pengumuman"
      >
        <div className="beranda-heading">
          <div>
            <h2 id="judul-pengumuman">Berita Terbaru</h2>
            <span>Informasi dan kegiatan terbaru di lingkungan kampus.</span>
          </div>
          {!loadingBerita && !errorBerita && (
            <span className="beranda-count">
              {berita.length} berita
            </span>
          )}
        </div>

        {loadingBerita && (
          <p className="beranda-empty">Memuat berita...</p>
        )}

        {errorBerita && (
          <p className="beranda-empty">{errorBerita}</p>
        )}

        {!loadingBerita && !errorBerita && berita.length === 0 && (
          <p className="beranda-empty">Belum ada berita untuk ditampilkan.</p>
        )}

        {!loadingBerita && !errorBerita && berita.length > 0 && (
          <div className="announcement-list">
            {berita.map((item) => (
              <article className="announcement-card" key={item._id}>
                <div className="announcement-top">
                  <span className="announcement-category">Berita</span>
                  <time dateTime={item.tanggal}>{formatTanggal(item.tanggal)}</time>
                </div>

                <h3>{item.judul}</h3>
                <p>{item.isi}</p>
              </article>
            ))}
          </div>
        )}
      </section>

    </main>
  );
}
