
const express = require('express');
const mongoose = require('mongoose');

const KRS = require('../models/krs');
const Mahasiswa = require('../models/mahasiswa');
const MataKuliah = require('../models/mataKuliah');

const { authenticateToken, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken, authorize('admin'));

router.get('/', async (req, res) => {
    try {
        const data = await KRS.find()
            .populate('mahasiswaId', 'nim nama prodi')
            .populate('mataKuliahId', 'kodeMK namaMK sks')
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/mahasiswa/:mahasiswaId', async (req, res) => {
    try {
        const { mahasiswaId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(mahasiswaId)) {
            return res.status(400).json({
                message: 'ID mahasiswa tidak valid'
            });
        }

        const data = await KRS.find({ mahasiswaId })
            .populate('mataKuliahId', 'kodeMK namaMK sks semester')
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { mahasiswaId, mataKuliahId } = req.body;

        if (!mahasiswaId || !mataKuliahId) {
            return res.status(400).json({
                message: 'Mahasiswa dan mata kuliah wajib dipilih'
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(mahasiswaId) ||
            !mongoose.Types.ObjectId.isValid(mataKuliahId)
        ) {
            return res.status(400).json({
                message: 'ID mahasiswa atau mata kuliah tidak valid'
            });
        }

        const mahasiswa = await Mahasiswa.findById(mahasiswaId);
        if (!mahasiswa) {
            return res.status(404).json({
                message: 'Mahasiswa tidak ditemukan'
            });
        }

        const mataKuliah = await MataKuliah.findById(mataKuliahId);
        if (!mataKuliah) {
            return res.status(404).json({
                message: 'Mata kuliah tidak ditemukan'
            });
        }

        const data = await KRS.create({
            mahasiswaId,
            mataKuliahId
        });

        res.status(201).json({
            message: 'Mahasiswa berhasil didaftarkan ke mata kuliah',
            data
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Mahasiswa sudah terdaftar pada mata kuliah ini'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }

        res.status(500).json({ message: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ID KRS tidak valid'
            });
        }

        const data = await KRS.findByIdAndDelete(id);

        if (!data) {
            return res.status(404).json({
                message: 'Data KRS tidak ditemukan'
            });
        }

        res.json({
            message: 'Pendaftaran mata kuliah berhasil dihapus'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
