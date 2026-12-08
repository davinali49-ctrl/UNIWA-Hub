
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './mahasiswaDashboard.css';


export default function MahasiswaDashboard() {
    const { user, loading, logout } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [mataKuliah, setMataKuliah] = useState([]);
    const [loadingMataKuliah, setLoadingMataKuliah] = useState(true);
    const [pertemuan, setPertemuan] = useState([]);
    const [selectedMataKuliah, setSelectedMataKuliah] = useState(null);
    const [loadingPertemuan, setLoadingPertemuan] = useState(false);
    const meetingsRef = useRef(null);

    async function fetchMataKuliah() {
    try {
        const response = await fetch(
            'http://localhost:5000/api/mahasiswa-dashboard/dashboard',
            {
                credentials: 'include'
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal mengambil mata kuliah');
        }

        setMataKuliah(result.data);

    } catch (err) {
        setError(err.message || 'Terjadi kesalahan');
    } finally {
        setLoadingMataKuliah(false);
    }
}

    async function fetchPertemuan(mataKuliahId) {
    try {
        setLoadingPertemuan(true);
        setError('');

        const response = await fetch(
            `http://localhost:5000/api/mahasiswa-dashboard/mata-kuliah/${mataKuliahId}/pertemuan`,
            {
                credentials: 'include'
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal mengambil data pertemuan');
        }

        setPertemuan(result.data);
        setSelectedMataKuliah(mataKuliahId);

    } catch (err) {
        setError(err.message || 'Terjadi kesalahan');
        setPertemuan([]);
    } finally {
        setLoadingPertemuan(false);
    }
}

    useEffect(() => {
        fetchMataKuliah();
    }, []);

    useEffect(() => {
        if (selectedMataKuliah) {
            meetingsRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }, [selectedMataKuliah]);

    async function handleLogout() {
        try {
            await logout();
            navigate('/login', { replace: true });
        } catch (err) {
            setError(err.message || 'Logout gagal');
        }
    }

    if (loading) {
        return (
            <main className="mahasiswa-page">
                <div className="dashboard-state">
                    <span className="spinner" aria-hidden="true" />
                    <p>Memuat data mahasiswa...</p>
                </div>
            </main>
        );
    }

    const mahasiswa = user?.mahasiswaId;

    const selectedCourse = mataKuliah.find(
        (item) => item.mataKuliahId?._id === selectedMataKuliah
    );

    const totalSKS = mataKuliah.reduce(
        (total, item) => total + (Number(item.mataKuliahId?.sks) || 0),
        0
    );

    return (
        <main className="mahasiswa-page">

            <header className="mahasiswa-welcome">
                <div>
                    <p className="mahasiswa-kicker">Dashboard Mahasiswa</p>
                    <h1>Selamat Datang, {mahasiswa?.nama || 'Mahasiswa'}!</h1>
                    <p className="mahasiswa-subtitle">
                        Portal akademik UNIWA Hub. Lihat profil, mata kuliah,
                        dan pertemuanmu dalam satu tempat.
                    </p>
                </div>

                <button
                    type="button"
                    className="mahasiswa-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </header>

            {error && (
                <p className="dashboard-alert" role="alert">{error}</p>
            )}

            <section
                className="dashboard-summary"
                aria-label="Ringkasan akademik"
            >
                <div className="summary-card">
                    <span>Mata Kuliah</span>
                    <h2>{mataKuliah.length}</h2>
                    <p>Mata kuliah yang diambil</p>
                </div>

                <div className="summary-card">
                    <span>Total SKS</span>
                    <h2>{totalSKS}</h2>
                    <p>Beban studi semester ini</p>
                </div>

                <div className="summary-card">
                    <span>Program Studi</span>
                    <h2 className="summary-text">
                        {mahasiswa?.prodi || '-'}
                    </h2>
                    <p>Program studi terdaftar</p>
                </div>
            </section>

            <section className="mahasiswa-profile">
                <div className="profile-heading">
                    <h2>Profil Mahasiswa</h2>
                    <span>Informasi akun dan identitas kamu.</span>
                </div>

                {mahasiswa ? (
                    <div className="profile-info">
                        <div className="profile-item">
                            <span>Nama Lengkap</span>
                            <h3>{mahasiswa.nama}</h3>
                        </div>

                        <div className="profile-item">
                            <span>NIM</span>
                            <h3>{mahasiswa.nim}</h3>
                        </div>

                        <div className="profile-item">
                            <span>Program Studi</span>
                            <h3>{mahasiswa.prodi}</h3>
                        </div>

                        <div className="profile-item">
                            <span>Email</span>
                            <h3>{user.email}</h3>
                        </div>
                    </div>
                ) : (
                    <p className="empty-state">
                        Data mahasiswa tidak ditemukan.
                    </p>
                )}
            </section>

            <section className="mahasiswa-courses">
                <div className="section-heading">
                    <div>
                        <h2>Mata Kuliah Saya</h2>
                        <span>Daftar mata kuliah yang kamu ikuti.</span>
                    </div>
                    <span className="count-pill">
                        {mataKuliah.length} mata kuliah
                    </span>
                </div>

                {loadingMataKuliah ? (
                    <div className="state-block">
                        <span className="spinner" aria-hidden="true" />
                        <p>Memuat mata kuliah...</p>
                    </div>
                ) : mataKuliah.length > 0 ? (
                    <div className="courses-list">
                        {mataKuliah.map((item) => {
                            const course = item.mataKuliahId;
                            const isActive =
                                selectedMataKuliah === course?._id;

                            return (
                                <article
                                    className={
                                        isActive
                                            ? 'course-item course-item-active'
                                            : 'course-item'
                                    }
                                    key={item._id}
                                >
                                    <div className="course-top">
                                        <span className="course-code">
                                            {course?.kodeMK || '-'}
                                        </span>
                                        <span className="course-credits">
                                            {course?.sks || 0} SKS
                                        </span>
                                    </div>

                                    <h3>{course?.namaMK || 'Mata kuliah'}</h3>

                                    <p className="course-meta">
                                        Semester {course?.semester || '-'}
                                    </p>

                                    {course?.deskripsi && (
                                        <p className="course-description">
                                            {course.deskripsi}
                                        </p>
                                    )}

                                    <button
                                        type="button"
                                        className={
                                            isActive
                                                ? 'course-button active'
                                                : 'course-button'
                                        }
                                        onClick={() => fetchPertemuan(course?._id)}
                                        aria-pressed={isActive}
                                    >
                                        {isActive
                                            ? 'Sedang Ditampilkan'
                                            : 'Lihat Pertemuan'}
                                    </button>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <p className="empty-state">
                        Belum ada mata kuliah yang didaftarkan.
                    </p>
                )}
            </section>

            <section className="mahasiswa-meetings" ref={meetingsRef}>
                <div className="section-heading">
                    <div>
                        <h2>Daftar Pertemuan</h2>
                        <span>
                            {selectedCourse
                                ? `${selectedCourse.mataKuliahId?.namaMK} · ${selectedCourse.mataKuliahId?.kodeMK}`
                                : 'Materi perkuliahan berdasarkan mata kuliah yang dipilih.'}
                        </span>
                    </div>
                    {selectedCourse && (
                        <span className="count-pill">
                            {pertemuan.length} pertemuan
                        </span>
                    )}
                </div>

                {loadingPertemuan ? (
                    <div className="state-block">
                        <span className="spinner" aria-hidden="true" />
                        <p>Memuat data pertemuan...</p>
                    </div>
                ) : selectedMataKuliah ? (
                    pertemuan.length > 0 ? (
                        <div className="meetings-list">
                            {pertemuan.map((item) => (
                                <article
                                    className="meeting-item"
                                    key={item._id}
                                >
                                    <div className="meeting-badge">
                                        <span>Pertemuan</span>
                                        <strong>{item.nomorPertemuan}</strong>
                                    </div>

                                    <div className="meeting-body">
                                        <div className="meeting-top">
                                            <h3>{item.topik}</h3>
                                            <time dateTime={item.tanggal}>
                                                {new Date(item.tanggal).toLocaleDateString(
                                                    'id-ID',
                                                    {
                                                        day: '2-digit',
                                                        month: 'long',
                                                        year: 'numeric'
                                                    }
                                                )}
                                            </time>
                                        </div>

                                        <p>
                                            {item.deskripsi ||
                                                'Tidak ada deskripsi.'}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="empty-state">
                            Belum ada pertemuan untuk mata kuliah ini.
                        </p>
                    )
                ) : (
                    <p className="empty-state">
                        Pilih salah satu mata kuliah di atas untuk melihat
                        daftar pertemuan.
                    </p>
                )}
            </section>

        </main>
    );
}
