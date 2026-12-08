
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './adminDashboard.css';

const API_URL = 'http://localhost:5000/api/mahasiswa';
const MATA_KULIAH_URL = 'http://localhost:5000/api/mata-kuliah';
const KRS_URL = 'http://localhost:5000/api/krs';
const PERTEMUAN_URL = 'http://localhost:5000/api/pertemuan';
const BERITA_URL = 'http://localhost:5000/api/berita';

const formMahasiswaKosong = {
    nim: '',
    nama: '',
    prodi: ''
};

const formMataKuliahKosong = {
    kodeMK: '',
    namaMK: '',
    sks: '',
    semester: '',
    deskripsi: ''
};

const formKRSKosong = {
    mahasiswaId: '',
    mataKuliahId: ''
};

const formPertemuanKosong = {
    mataKuliahId: '',
    nomorPertemuan: '',
    topik: '',
    tanggal: '',
    deskripsi: ''
};

const formBeritaKosong = {
    judul: '',
    isi: '',
    tanggal: ''
};

export default function AdminDashboard() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [mahasiswa, setMahasiswa] = useState([]);
    const [form, setForm] = useState(formMahasiswaKosong);
    const [editId, setEditId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    const [mataKuliah, setMataKuliah] = useState([]);
    const [formMataKuliah, setFormMataKuliah] = useState(
        formMataKuliahKosong
    );

    const [editMataKuliahId, setEditMataKuliahId] = useState(null);
    const [loadingMataKuliah, setLoadingMataKuliah] = useState(true);
    const [savingMataKuliah, setSavingMataKuliah] = useState(false);

    const [formKRS, setFormKRS] = useState(formKRSKosong);
    const [savingKRS, setSavingKRS] = useState(false);
    const [krs, setKrs] = useState([]);
    const [loadingKRS, setLoadingKRS] = useState(true);

    const [pertemuan, setPertemuan] = useState([]);
    const [formPertemuan, setFormPertemuan] = useState(
        formPertemuanKosong
    );

    const [editPertemuanId, setEditPertemuanId] = useState(null);
    const [loadingPertemuan, setLoadingPertemuan] = useState(true);
    const [savingPertemuan, setSavingPertemuan] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [berita, setBerita] = useState([]);
    const [formBerita, setFormBerita] = useState(formBeritaKosong);
    const [editBeritaId, setEditBeritaId] = useState(null);
    const [loadingBerita, setLoadingBerita] = useState(true);
    const [savingBerita, setSavingBerita] = useState(false);

    const loadMahasiswa = useCallback(async () => {
        setLoading(true);

        try {
            const response = await fetch(API_URL, {
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setMahasiswa(result.data);
        } catch (error) {
            setError(error.message || 'Gagal mengambil data mahasiswa');
        } finally {
            setLoading(false);
        }
    }, []);

    const loadMataKuliah = useCallback(async () => {
        setLoadingMataKuliah(true);

        try {
            const response = await fetch(MATA_KULIAH_URL, {
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setMataKuliah(result.data);
        } catch (error) {
            setError(error.message || 'Gagal mengambil mata kuliah');
        } finally {
            setLoadingMataKuliah(false);
        }
    }, []);

    const loadKRS = useCallback(async () => {
        setLoadingKRS(true);

        try {
            const response = await fetch(KRS_URL, {
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setKrs(result.data);
        } catch (error) {
            setError(error.message || 'Gagal mengambil data pendaftaran');
        } finally {
            setLoadingKRS(false);
        }
    }, []);

    const loadPertemuan = useCallback(async () => {
    setLoadingPertemuan(true);

    try {
        const response = await fetch(PERTEMUAN_URL, {
            credentials: 'include'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        setPertemuan(result.data);
    } catch (error) {
        setError(error.message || 'Gagal mengambil data pertemuan');
    } finally {
        setLoadingPertemuan(false);
    }
}, []);

    const loadBerita = useCallback(async () => {
        setLoadingBerita(true);

        try {
            const response = await fetch(BERITA_URL, {
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Gagal mengambil data berita');
            }

            setBerita(result.data || []);
        } catch (error) {
            setError(error.message || 'Gagal memuat berita');
        } finally {
            setLoadingBerita(false);
        }
    }, []);

    const handleBeritaChange = (event) => {
        const { name, value } = event.target;

        setFormBerita((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    async function handleSubmitBerita(event) {
        event.preventDefault();
        setError('');
        setSuccess('');
        setSavingBerita(true);

        try {
            const url = editBeritaId
                ? `${BERITA_URL}/${editBeritaId}`
                : BERITA_URL;

            const response = await fetch(url, {
                method: editBeritaId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(formBerita)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Gagal menyimpan berita');
            }

            setSuccess(result.message || 'Berita berhasil disimpan');
            setFormBerita(formBeritaKosong);
            setEditBeritaId(null);
            await loadBerita();
        } catch (error) {
            setError(error.message || 'Gagal menyimpan berita');
        } finally {
            setSavingBerita(false);
        }
    }

    function handleEditBerita(item) {
        setFormBerita({
            judul: item.judul || '',
            isi: item.isi || '',
            tanggal: item.tanggal
                ? new Date(item.tanggal).toISOString().slice(0, 10)
                : ''
        });

        setEditBeritaId(item._id);
        setError('');
        setSuccess('');
    }

    function handleCancelBerita() {
        setFormBerita(formBeritaKosong);
        setEditBeritaId(null);
        setError('');
        setSuccess('');
    }

    async function handleDeleteBerita(id) {
        const yakin = window.confirm('Yakin ingin menghapus berita ini?');
        if (!yakin) return;

        setError('');
        setSuccess('');

        try {
            const response = await fetch(`${BERITA_URL}/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Gagal menghapus berita');
            }

            setSuccess(result.message || 'Berita berhasil dihapus');

            if (editBeritaId === id) {
                setFormBerita(formBeritaKosong);
                setEditBeritaId(null);
            }

            await loadBerita();
        } catch (error) {
            setError(error.message || 'Gagal menghapus berita');
        }
    }

    useEffect(() => {
    loadMahasiswa();
    loadMataKuliah();
    loadPertemuan();
    loadKRS();
    loadBerita();
}, [loadMahasiswa, loadMataKuliah, loadPertemuan, loadKRS, loadBerita]);

    useEffect(() => {
        const formId = editId
            ? 'form-mahasiswa'
            : editMataKuliahId
                ? 'form-mata-kuliah'
                : editPertemuanId
                    ? 'form-pertemuan'
                    : editBeritaId
                        ? 'form-berita'
                        : null;

        if (formId) {
            document.getElementById(formId)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }, [editId, editMataKuliahId, editPertemuanId, editBeritaId]);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError('');
        setSuccess('');
        setSaving(true);

        try {
            const url = editId
                ? `${API_URL}/${editId}`
                : API_URL;

            const response = await fetch(url, {
                method: editId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(form)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setSuccess(result.message);
            setForm(formMahasiswaKosong);
            setEditId(null);

            await loadMahasiswa();
        } catch (error) {
            setError(error.message || 'Gagal menyimpan data mahasiswa');
        } finally {
            setSaving(false);
        }
    }

    function handleEdit(item) {
        setForm({
            nim: item.nim,
            nama: item.nama,
            prodi: item.prodi
        });

        setEditId(item._id);
        setError('');
        setSuccess('');
    }

    function handleCancel() {
        setForm(formMahasiswaKosong);
        setEditId(null);
        setError('');
        setSuccess('');
    }

    async function handleDelete(id) {
        const yakin = window.confirm(
            'Yakin ingin menghapus mahasiswa ini? Akun login yang terhubung juga akan dihapus.'
        );

        if (!yakin) return;

        setError('');
        setSuccess('');

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setSuccess(result.message);

            if (editId === id) {
                setForm(formMahasiswaKosong);
                setEditId(null);
            }

            await loadMahasiswa();
        } catch (error) {
            setError(error.message || 'Gagal menghapus mahasiswa');
        }
    }

    function handleMataKuliahChange(event) {
        const { name, value } = event.target;

        setFormMataKuliah((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmitMataKuliah(event) {
        event.preventDefault();

        setError('');
        setSuccess('');
        setSavingMataKuliah(true);

        try {
            const url = editMataKuliahId
                ? `${MATA_KULIAH_URL}/${editMataKuliahId}`
                : MATA_KULIAH_URL;

            const dataKirim = {
                ...formMataKuliah,
                sks: Number(formMataKuliah.sks),
                semester: Number(formMataKuliah.semester)
            };

            const response = await fetch(url, {
                method: editMataKuliahId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(dataKirim)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setSuccess(result.message);
            setFormMataKuliah(formMataKuliahKosong);
            setEditMataKuliahId(null);

            await loadMataKuliah();
        } catch (error) {
            setError(error.message || 'Gagal menyimpan mata kuliah');
        } finally {
            setSavingMataKuliah(false);
        }
    }

    function handleEditMataKuliah(item) {
        setFormMataKuliah({
            kodeMK: item.kodeMK,
            namaMK: item.namaMK,
            sks: String(item.sks),
            semester: String(item.semester),
            deskripsi: item.deskripsi || ''
        });

        setEditMataKuliahId(item._id);
        setError('');
        setSuccess('');
    }

    function handleCancelMataKuliah() {
        setFormMataKuliah(formMataKuliahKosong);
        setEditMataKuliahId(null);
        setError('');
        setSuccess('');
    }

    async function handleDeleteMataKuliah(id) {
        const yakin = window.confirm(
            'Yakin ingin menghapus mata kuliah ini?'
        );

        if (!yakin) return;

        setError('');
        setSuccess('');

        try {
            const response = await fetch(`${MATA_KULIAH_URL}/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setSuccess(result.message);

            if (editMataKuliahId === id) {
                setFormMataKuliah(formMataKuliahKosong);
                setEditMataKuliahId(null);
            }

            await loadMataKuliah();
        } catch (error) {
            setError(error.message || 'Gagal menghapus mata kuliah');
        }
    }

    function handleKRSChange(event) {
        const { name, value } = event.target;

        setFormKRS((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function handlePertemuanChange(event) {
    const { name, value } = event.target;

    setFormPertemuan((prev) => ({
        ...prev,
        [name]: value
    }));
}

async function handleSubmitPertemuan(event) {
    event.preventDefault();

    setError('');
    setSuccess('');
    setSavingPertemuan(true);

    try {
        const url = editPertemuanId
            ? `${PERTEMUAN_URL}/${editPertemuanId}`
            : PERTEMUAN_URL;

        const dataKirim = {
            ...formPertemuan,
            nomorPertemuan: Number(formPertemuan.nomorPertemuan)
        };

        const response = await fetch(url, {
            method: editPertemuanId ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(dataKirim)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        setSuccess(result.message);
        setFormPertemuan(formPertemuanKosong);
        setEditPertemuanId(null);

        await loadPertemuan();
    } catch (error) {
        setError(error.message || 'Gagal menyimpan pertemuan');
    } finally {
        setSavingPertemuan(false);
    }
}

function handleEditPertemuan(item) {
    setFormPertemuan({
        mataKuliahId: item.mataKuliahId?._id || item.mataKuliahId,
        nomorPertemuan: String(item.nomorPertemuan),
        topik: item.topik,
        tanggal: item.tanggal
            ? new Date(item.tanggal).toISOString().slice(0, 10)
            : '',
        deskripsi: item.deskripsi || ''
    });

    setEditPertemuanId(item._id);
    setError('');
    setSuccess('');
}

function handleCancelPertemuan() {
    setFormPertemuan(formPertemuanKosong);
    setEditPertemuanId(null);
    setError('');
    setSuccess('');
}

async function handleDeletePertemuan(id) {
    const yakin = window.confirm(
        'Yakin ingin menghapus pertemuan ini?'
    );

    if (!yakin) return;

    setError('');
    setSuccess('');

    try {
        const response = await fetch(`${PERTEMUAN_URL}/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        setSuccess(result.message);

        if (editPertemuanId === id) {
            setFormPertemuan(formPertemuanKosong);
            setEditPertemuanId(null);
        }

        await loadPertemuan();
    } catch (error) {
        setError(error.message || 'Gagal menghapus pertemuan');
    }
}

    async function handleSubmitKRS(event) {
        event.preventDefault();

        setError('');
        setSuccess('');
        setSavingKRS(true);

        try {
            const response = await fetch(KRS_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(formKRS)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setSuccess(result.message);
            setFormKRS(formKRSKosong);

            await loadKRS();
        } catch (error) {
            setError(error.message || 'Gagal mendaftarkan mahasiswa');
        } finally {
            setSavingKRS(false);
        }
    }

    async function handleDeleteKRS(id) {
        const yakin = window.confirm(
            'Yakin ingin membatalkan pendaftaran mata kuliah ini?'
        );

        if (!yakin) return;

        setError('');
        setSuccess('');

        try {
            const response = await fetch(`${KRS_URL}/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            setSuccess(result.message);

            await loadKRS();
        } catch (error) {
            setError(error.message || 'Gagal menghapus pendaftaran');
        }
    }

    async function handleLogout() {
        try {
            await logout();
            navigate('/login', { replace: true });
        } catch (error) {
            setError(error.message || 'Logout gagal');
        }
    }

    return (
        <main className="admin-page">

            <header className="admin-header">
                <div className="admin-heading">
                    <p className="admin-kicker">Panel Administrator</p>
                    <h1>Dashboard Admin</h1>
                    <p className="admin-subtitle">
                        Kelola data mahasiswa, mata kuliah, pertemuan, dan
                        pendaftaran KRS dalam satu tempat.
                    </p>
                </div>

                <button
                    type="button"
                    className="admin-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </header>


            <section
                className="admin-summary"
                aria-label="Ringkasan data"
            >
                <div className="summary-card">
                    <span>Total Mahasiswa</span>
                    <h2>{mahasiswa.length}</h2>
                    <p className="summary-note">Data mahasiswa terdaftar</p>
                </div>

                <div className="summary-card">
                    <span>Total Mata Kuliah</span>
                    <h2>{mataKuliah.length}</h2>
                    <p className="summary-note">Mata kuliah aktif</p>
                </div>

                <div className="summary-card">
                    <span>Total Pertemuan</span>
                    <h2>{pertemuan.length}</h2>
                    <p className="summary-note">Pertemuan tercatat</p>
                </div>

                <div className="summary-card">
                    <span>Pendaftaran KRS</span>
                    <h2>{krs.length}</h2>
                    <p className="summary-note">Mahasiswa terdaftar</p>
                </div>
            </section>


            {error && (
                <p className="admin-alert admin-error" role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className="admin-alert admin-success" role="status">
                    {success}
                </p>
            )}


            <section className="admin-section">
                <div className="section-title">
                    <div>
                        <h2>Data Mahasiswa</h2>
                        <p>Tambah, ubah, atau hapus data mahasiswa.</p>
                    </div>
                    <span className="count-pill">
                        {mahasiswa.length} mahasiswa
                    </span>
                </div>

                <div className="admin-content">

                <div className="admin-form-card" id="form-mahasiswa">
                    <div className="card-header">
                        <h3>
                            {editId ? 'Edit Mahasiswa' : 'Tambah Mahasiswa'}
                        </h3>
                        {editId && (
                            <span className="badge-edit">Mode edit</span>
                        )}
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="nim">NIM</label>
                            <input
                                type="text"
                                id="nim"
                                name="nim"
                                value={form.nim}
                                onChange={handleChange}
                                placeholder="Masukkan NIM"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="nama">Nama</label>
                            <input
                                type="text"
                                id="nama"
                                name="nama"
                                value={form.nama}
                                onChange={handleChange}
                                placeholder="Masukkan nama"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="prodi">Program Studi</label>
                            <input
                                type="text"
                                id="prodi"
                                name="prodi"
                                value={form.prodi}
                                onChange={handleChange}
                                placeholder="Masukkan program studi"
                                required
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" disabled={saving}>
                                {saving
                                    ? 'Memproses...'
                                    : editId
                                        ? 'Simpan Perubahan'
                                        : 'Tambah Mahasiswa'}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={handleCancel}
                                >
                                    Batal
                                </button>
                            )}
                        </div>

                    </form>
                </div>

                <div className="admin-table-card">
                    <div className="card-header card-header-row">
                        <h3>Daftar Mahasiswa</h3>
                        <span className="count-pill">
                            {mahasiswa.length} data
                        </span>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>NIM</th>
                                    <th>Nama</th>
                                    <th>Prodi</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="table-state">
                                            Memuat data mahasiswa...
                                        </td>
                                    </tr>
                                ) : mahasiswa.length > 0 ? (
                                    mahasiswa.map((item, index) => (
                                        <tr key={item._id}>
                                            <td>{index + 1}</td>
                                            <td>{item.nim}</td>
                                            <td className="td-strong">{item.nama}</td>
                                            <td>{item.prodi}</td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        type="button"
                                                        className="edit-button"
                                                        onClick={() => handleEdit(item)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="delete-button"
                                                        onClick={() => handleDelete(item._id)}
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="table-state">
                                            Belum ada data mahasiswa.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                </div>
            </section>


            <section className="admin-section">
                <div className="section-title">
                    <div>
                        <h2>Data Mata Kuliah</h2>
                        <p>Tambah, ubah, atau hapus mata kuliah.</p>
                    </div>
                    <span className="count-pill">
                        {mataKuliah.length} mata kuliah
                    </span>
                </div>

                <div className="admin-content">

                <div className="admin-form-card" id="form-mata-kuliah">
                    <div className="card-header">
                        <h3>
                            {editMataKuliahId
                                ? 'Edit Mata Kuliah'
                                : 'Tambah Mata Kuliah'}
                        </h3>
                        {editMataKuliahId && (
                            <span className="badge-edit">Mode edit</span>
                        )}
                    </div>

                    <form onSubmit={handleSubmitMataKuliah}>

                        <div className="form-group">
                            <label htmlFor="kodeMK">Kode Mata Kuliah</label>
                            <input
                                type="text"
                                id="kodeMK"
                                name="kodeMK"
                                value={formMataKuliah.kodeMK}
                                onChange={handleMataKuliahChange}
                                placeholder="Contoh: IF301"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="namaMK">Nama Mata Kuliah</label>
                            <input
                                type="text"
                                id="namaMK"
                                name="namaMK"
                                value={formMataKuliah.namaMK}
                                onChange={handleMataKuliahChange}
                                placeholder="Masukkan nama mata kuliah"
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="sks">Jumlah SKS</label>
                                <input
                                    type="number"
                                    id="sks"
                                    name="sks"
                                    value={formMataKuliah.sks}
                                    onChange={handleMataKuliahChange}
                                    min="1"
                                    max="6"
                                    placeholder="Contoh: 3"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="semester">Semester</label>
                                <input
                                    type="number"
                                    id="semester"
                                    name="semester"
                                    value={formMataKuliah.semester}
                                    onChange={handleMataKuliahChange}
                                    min="1"
                                    max="8"
                                    placeholder="Contoh: 3"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="deskripsi">Deskripsi</label>
                            <textarea
                                id="deskripsi"
                                name="deskripsi"
                                value={formMataKuliah.deskripsi}
                                onChange={handleMataKuliahChange}
                                placeholder="Deskripsi mata kuliah"
                            />
                        </div>

                        <div className="form-actions">
                            <button
                                type="submit"
                                disabled={savingMataKuliah}
                            >
                                {savingMataKuliah
                                    ? 'Memproses...'
                                    : editMataKuliahId
                                        ? 'Simpan Perubahan'
                                        : 'Tambah Mata Kuliah'}
                            </button>

                            {editMataKuliahId && (
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={handleCancelMataKuliah}
                                >
                                    Batal
                                </button>
                            )}
                        </div>

                    </form>
                </div>

                <div className="admin-table-card">
                    <div className="card-header card-header-row">
                        <h3>Daftar Mata Kuliah</h3>
                        <span className="count-pill">
                            {mataKuliah.length} data
                        </span>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Kode</th>
                                    <th>Nama Mata Kuliah</th>
                                    <th>SKS</th>
                                    <th>Semester</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loadingMataKuliah ? (
                                    <tr>
                                        <td colSpan="6" className="table-state">
                                            Memuat data mata kuliah...
                                        </td>
                                    </tr>
                                ) : mataKuliah.length > 0 ? (
                                    mataKuliah.map((item, index) => (
                                        <tr key={item._id}>
                                            <td>{index + 1}</td>
                                            <td className="td-strong">{item.kodeMK}</td>
                                            <td>{item.namaMK}</td>
                                            <td>{item.sks}</td>
                                            <td>{item.semester}</td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        type="button"
                                                        className="edit-button"
                                                        onClick={() => handleEditMataKuliah(item)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="delete-button"
                                                        onClick={() => handleDeleteMataKuliah(item._id)}
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="table-state">
                                            Belum ada data mata kuliah.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                </div>
            </section>


            <section className="admin-section">
                <div className="section-title">
                    <div>
                        <h2>Pendaftaran Mata Kuliah</h2>
                        <p>Daftarkan mahasiswa ke mata kuliah yang tersedia.</p>
                    </div>
                    <span className="count-pill">
                        {krs.length} pendaftaran
                    </span>
                </div>

                <div className="admin-content">

                <div className="admin-form-card">
                    <div className="card-header">
                        <h3>Form Pendaftaran</h3>
                    </div>

                    <form onSubmit={handleSubmitKRS}>

                        <div className="form-group">
                            <label htmlFor="mahasiswaId">
                                Pilih Mahasiswa
                            </label>

                            <select
                                id="mahasiswaId"
                                name="mahasiswaId"
                                value={formKRS.mahasiswaId}
                                onChange={handleKRSChange}
                                required
                            >
                                <option value="">Pilih mahasiswa</option>

                                {mahasiswa.map((item) => (
                                    <option key={item._id} value={item._id}>
                                        {item.nim} - {item.nama}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="mataKuliahId">
                                Pilih Mata Kuliah
                            </label>

                            <select
                                id="mataKuliahId"
                                name="mataKuliahId"
                                value={formKRS.mataKuliahId}
                                onChange={handleKRSChange}
                                required
                                disabled={loadingMataKuliah || mataKuliah.length === 0}
                            >
                                <option value="">
                                    {loadingMataKuliah
                                        ? 'Memuat mata kuliah...'
                                        : 'Pilih mata kuliah'}
                                </option>

                                {mataKuliah.map((item) => (
                                    <option key={item._id} value={item._id}>
                                        {item.kodeMK} - {item.namaMK}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-actions">
                            <button
                                type="submit"
                                disabled={
                                    savingKRS ||
                                    loadingMataKuliah ||
                                    mahasiswa.length === 0 ||
                                    mataKuliah.length === 0
                                }
                            >
                                {savingKRS
                                    ? 'Mendaftarkan...'
                                    : 'Daftarkan Mahasiswa'}
                            </button>
                        </div>

                        <p className="form-hint">
                            Pilih mahasiswa dan mata kuliah, lalu tekan tombol
                            daftar. Data akan langsung muncul pada tabel.
                        </p>

                    </form>
                </div>

                <div className="admin-table-card">
                    <div className="card-header card-header-row">
                        <h3>Data Pendaftaran</h3>
                        <span className="count-pill">
                            {krs.length} data
                        </span>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Mahasiswa</th>
                                    <th>NIM</th>
                                    <th>Mata Kuliah</th>
                                    <th>Tanggal Daftar</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loadingKRS ? (
                                    <tr>
                                        <td colSpan="6" className="table-state">
                                            Memuat data pendaftaran...
                                        </td>
                                    </tr>
                                ) : krs.length > 0 ? (
                                    krs.map((item, index) => (
                                        <tr key={item._id}>
                                            <td>{index + 1}</td>

                                            <td className="td-strong">
                                                {item.mahasiswaId?.nama || '-'}
                                            </td>

                                            <td>
                                                {item.mahasiswaId?.nim || '-'}
                                            </td>

                                            <td>
                                                {item.mataKuliahId
                                                    ? `${item.mataKuliahId.kodeMK} - ${item.mataKuliahId.namaMK}`
                                                    : '-'}
                                            </td>

                                            <td>
                                                {item.tanggalDaftar
                                                    ? new Date(item.tanggalDaftar).toLocaleDateString(
                                                        'id-ID',
                                                        {
                                                            day: '2-digit',
                                                            month: 'long',
                                                            year: 'numeric'
                                                        }
                                                    )
                                                    : '-'}
                                            </td>

                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        type="button"
                                                        className="delete-button"
                                                        onClick={() => handleDeleteKRS(item._id)}
                                                    >
                                                        Batalkan
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="table-state">
                                            Belum ada pendaftaran mata kuliah.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                </div>
            </section>

            <section className="admin-section">
                <div className="section-title">
                    <div>
                        <h2>Data Pertemuan</h2>
                        <p>Atur pertemuan untuk setiap mata kuliah.</p>
                    </div>
                    <span className="count-pill">
                        {pertemuan.length} pertemuan
                    </span>
                </div>

                <div className="admin-content">

                <div className="admin-form-card" id="form-pertemuan">
                    <div className="card-header">
                        <h3>
                            {editPertemuanId
                                ? 'Edit Pertemuan'
                                : 'Tambah Pertemuan'}
                        </h3>
                        {editPertemuanId && (
                            <span className="badge-edit">Mode edit</span>
                        )}
                    </div>

                    <form onSubmit={handleSubmitPertemuan}>

                        <div className="form-group">
                            <label htmlFor="mataKuliahIdPertemuan">
                                Pilih Mata Kuliah
                            </label>

                            <select
                                id="mataKuliahIdPertemuan"
                                name="mataKuliahId"
                                value={formPertemuan.mataKuliahId}
                                onChange={handlePertemuanChange}
                                required
                            >
                                <option value="">Pilih mata kuliah</option>

                                {mataKuliah.map((item) => (
                                    <option key={item._id} value={item._id}>
                                        {item.kodeMK} - {item.namaMK}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="nomorPertemuan">
                                    Nomor Pertemuan
                                </label>

                                <input
                                    type="number"
                                    id="nomorPertemuan"
                                    name="nomorPertemuan"
                                    value={formPertemuan.nomorPertemuan}
                                    onChange={handlePertemuanChange}
                                    min="1"
                                    placeholder="Contoh: 1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="tanggal">Tanggal</label>

                                <input
                                    type="date"
                                    id="tanggal"
                                    name="tanggal"
                                    value={formPertemuan.tanggal}
                                    onChange={handlePertemuanChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="topik">Topik Pertemuan</label>

                            <input
                                type="text"
                                id="topik"
                                name="topik"
                                value={formPertemuan.topik}
                                onChange={handlePertemuanChange}
                                placeholder="Contoh: Pengenalan HTML"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="deskripsiPertemuan">
                                Deskripsi
                            </label>

                            <textarea
                                id="deskripsiPertemuan"
                                name="deskripsi"
                                value={formPertemuan.deskripsi}
                                onChange={handlePertemuanChange}
                                placeholder="Deskripsi materi pertemuan"
                            />
                        </div>

                        <div className="form-actions">
                            <button
                                type="submit"
                                disabled={savingPertemuan}
                            >
                                {savingPertemuan
                                    ? 'Memproses...'
                                    : editPertemuanId
                                        ? 'Simpan Perubahan'
                                        : 'Tambah Pertemuan'}
                            </button>

                            {editPertemuanId && (
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={handleCancelPertemuan}
                                >
                                    Batal
                                </button>
                            )}
                        </div>

                    </form>
                </div>

                <div className="admin-table-card">
                    <div className="card-header card-header-row">
                        <h3>Daftar Pertemuan</h3>
                        <span className="count-pill">
                            {pertemuan.length} data
                        </span>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Mata Kuliah</th>
                                    <th>Pertemuan</th>
                                    <th>Topik</th>
                                    <th>Tanggal</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loadingPertemuan ? (
                                    <tr>
                                        <td colSpan="6" className="table-state">
                                            Memuat data pertemuan...
                                        </td>
                                    </tr>
                                ) : pertemuan.length > 0 ? (
                                    pertemuan.map((item, index) => (
                                        <tr key={item._id}>
                                            <td>{index + 1}</td>

                                            <td className="td-strong">
                                                {item.mataKuliahId?.kodeMK || '-'}
                                                {' - '}
                                                {item.mataKuliahId?.namaMK || ''}
                                            </td>

                                            <td>{item.nomorPertemuan}</td>

                                            <td>{item.topik}</td>

                                            <td>
                                                {new Date(item.tanggal).toLocaleDateString(
                                                    'id-ID',
                                                    {
                                                        day: '2-digit',
                                                        month: 'long',
                                                        year: 'numeric'
                                                    }
                                                )}
                                            </td>

                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        type="button"
                                                        className="edit-button"
                                                        onClick={() => handleEditPertemuan(item)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="delete-button"
                                                        onClick={() => handleDeletePertemuan(item._id)}
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="table-state">
                                            Belum ada data pertemuan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                </div>
            </section>

            <section className="admin-section">
                <div className="section-title">
                    <div>
                        <h2>Kelola Berita</h2>
                        <p>Tambah, ubah, atau hapus berita yang ditampilkan pada halaman publik.</p>
                    </div>
                    <span className="count-pill">{berita.length} berita</span>
                </div>

                <div className="admin-content">
                    <div className="admin-form-card" id="form-berita">
                        <div className="card-header">
                            <h3>{editBeritaId ? 'Edit Berita' : 'Tambah Berita'}</h3>
                            {editBeritaId && <span className="badge-edit">Mode edit</span>}
                        </div>

                        <form onSubmit={handleSubmitBerita}>
                            <div className="form-group">
                                <label htmlFor="judulBerita">Judul Berita</label>
                                <input
                                    type="text"
                                    id="judulBerita"
                                    name="judul"
                                    value={formBerita.judul}
                                    onChange={handleBeritaChange}
                                    placeholder="Masukkan judul berita"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="isiBerita">Isi Berita</label>
                                <textarea
                                    id="isiBerita"
                                    name="isi"
                                    value={formBerita.isi}
                                    onChange={handleBeritaChange}
                                    placeholder="Masukkan isi berita"
                                    rows={6}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="tanggalBerita">Tanggal</label>
                                <input
                                    type="date"
                                    id="tanggalBerita"
                                    name="tanggal"
                                    value={formBerita.tanggal}
                                    onChange={handleBeritaChange}
                                    required
                                />
                            </div>

                            <div className="form-actions">
                                <button type="submit" disabled={savingBerita}>
                                    {savingBerita
                                        ? 'Memproses...'
                                        : editBeritaId
                                            ? 'Simpan Perubahan'
                                            : 'Tambah Berita'}
                                </button>

                                {editBeritaId && (
                                    <button
                                        type="button"
                                        className="cancel-button"
                                        onClick={handleCancelBerita}
                                    >
                                        Batal
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    <div className="admin-table-card">
                        <div className="card-header card-header-row">
                            <h3>Daftar Berita</h3>
                            <span className="count-pill">{berita.length} data</span>
                        </div>

                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>No</th>
                                        <th>Judul</th>
                                        <th>Tanggal</th>
                                        <th>Isi Berita</th>
                                        <th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loadingBerita ? (
                                        <tr>
                                            <td colSpan="5" className="table-state">Memuat data berita...</td>
                                        </tr>
                                    ) : berita.length > 0 ? (
                                        berita.map((item, index) => (
                                            <tr key={item._id}>
                                                <td>{index + 1}</td>
                                                <td className="td-strong">{item.judul}</td>
                                                <td>
                                                    {item.tanggal
                                                        ? new Date(item.tanggal).toLocaleDateString('id-ID', {
                                                            day: '2-digit',
                                                            month: 'long',
                                                            year: 'numeric'
                                                        })
                                                        : '-'}
                                                </td>
                                                <td>{item.isi}</td>
                                                <td>
                                                    <div className="action-buttons">
                                                        <button
                                                            type="button"
                                                            className="edit-button"
                                                            onClick={() => handleEditBerita(item)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="delete-button"
                                                            onClick={() => handleDeleteBerita(item._id)}
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="table-state">Belum ada berita.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}
