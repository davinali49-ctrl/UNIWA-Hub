
import { useState, useEffect } from 'react';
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

    async function handleLogout() {
        try {
            await logout();
            navigate('/login', { replace: true });
        } catch (err) {
            setError(err.message || 'Logout gagal');
        }
    }

    if (loading) {
        return <p>Memuat data mahasiswa...</p>;
    }

    const mahasiswa = user?.mahasiswaId;

    return (
        <main className="mahasiswa-page">

            <section className="mahasiswa-welcome">
                <span>Dashboard Mahasiswa</span>

                <h1>
                    Selamat Datang, {mahasiswa?.nama || 'Mahasiswa'}!
                </h1>

                <p>Selamat datang di portal UNIWA Hub.</p>

                <button
                    className="mahasiswa-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </section>

            {error && (
                <p className="dashboard-error">{error}</p>
            )}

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
                    <p>Data mahasiswa tidak ditemukan.</p>
                )}

            </section>

            <section className="mahasiswa-courses">
    <div className="courses-heading">
        <h2>Mata Kuliah Saya</h2>
        <span>Daftar mata kuliah yang kamu ikuti.</span>
    </div>

    {loadingMataKuliah ? (
        <p>Memuat mata kuliah...</p>
    ) : mataKuliah.length > 0 ? (
        <div className="courses-list">
            {mataKuliah.map((item) => (
                <div className="course-item" key={item._id}>
                    <h3>{item.mataKuliahId.namaMK}</h3>
                    <p>Kode: {item.mataKuliahId.kodeMK}</p>
                    <p>SKS: {item.mataKuliahId.sks}</p>
                    <p>Semester: {item.mataKuliahId.semester}</p>
                    <button onClick={() => fetchPertemuan(item.mataKuliahId._id)}>
                        Lihat Pertemuan
                    </button>
                </div>
            ))}
        </div>
    ) : (
        <p>Belum ada mata kuliah yang didaftarkan.</p>
    )}
</section>

    <section className="mahasiswa-meetings">
    <div className="meetings-heading">
        <h2>Daftar Pertemuan</h2>
        <span>Materi perkuliahan berdasarkan mata kuliah yang dipilih.</span>
    </div>

    {loadingPertemuan ? (
        <p>Memuat data pertemuan...</p>
    ) : selectedMataKuliah ? (
        pertemuan.length > 0 ? (
            <div className="meetings-list">
                {pertemuan.map((item) => (
                    <div className="meeting-item" key={item._id}>
                        <h3>Pertemuan {item.nomorPertemuan}</h3>
                        <p>Topik: {item.topik}</p>
                        <p>
                            Tanggal: {
                                new Date(item.tanggal).toLocaleDateString('id-ID')
                            }
                        </p>
                        <p>{item.deskripsi || 'Tidak ada deskripsi.'}</p>
                    </div>
                ))}
            </div>
        ) : (
            <p>Belum ada pertemuan untuk mata kuliah ini.</p>
        )
    ) : (
        <p>Pilih mata kuliah untuk melihat daftar pertemuan.</p>
    )}
</section>

        </main>
    );
}
