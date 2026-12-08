import { useState, useEffect } from 'react';
import './Berita.css';

const BERITA_URL = 'http://localhost:5000/api/berita';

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

export default function Berita() {
    const [berita, setBerita] = useState([]);
    const [status, setStatus] = useState('memuat');
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setStatus('memuat');
                setError('');

                const response = await fetch(BERITA_URL);
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || 'Gagal memuat berita.');
                }

                setBerita(result.data || []);
                setStatus('Berhasil');
            } catch (err) {
                setError(err.message || 'Terjadi kesalahan saat memuat berita.');
                setStatus('gagal');
            }
        };

        fetchData();
    }, []);

    return (
        <main className="berita-page">
            <header className="berita-hero">
                <div>
                    <p className="berita-kicker">UNIWA Hub</p>
                    <h1>Berita</h1>
                    <p className="berita-subtitle">
                        Kumpulan informasi dan berita terbaru untuk kamu ikuti.
                    </p>
                </div>

                <span className="berita-badge">Informasi Kampus</span>
            </header>

            <section className="berita-section" aria-labelledby="judul-berita">
                <div className="berita-heading">
                    <div>
                        <h2 id="judul-berita">Daftar Berita</h2>
                        <span>
                            {status === 'Berhasil'
                                ? 'Informasi terbaru yang dipublikasikan oleh admin.'
                                : 'Memuat informasi terbaru untukmu.'}
                        </span>
                    </div>

                    {status === 'Berhasil' && (
                        <span className="berita-count">{berita.length} berita</span>
                    )}
                </div>

                {status === 'memuat' && (
                    <div className="berita-state" role="status" aria-live="polite">
                        <span className="berita-spinner" aria-hidden="true" />
                        <p>Memuat berita...</p>
                    </div>
                )}

                {status === 'gagal' && (
                    <p className="berita-error" role="alert">
                        {error || 'Gagal memuat berita.'}
                    </p>
                )}

                {status === 'Berhasil' && berita.length === 0 && (
                    <p className="berita-empty">Belum ada berita untuk ditampilkan.</p>
                )}

                {status === 'Berhasil' && berita.length > 0 && (
                    <div className="berita-list">
                        {berita.map((item) => (
                            <article className="berita-card" key={item._id}>
                                <div className="berita-card-top">
                                    <span className="berita-tag">Berita</span>
                                    <time className="berita-date" dateTime={item.tanggal}>
                                        {formatTanggal(item.tanggal)}
                                    </time>
                                </div>

                                <h3>{item.judul}</h3>
                                <p className="berita-body">{item.isi}</p>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
