
const express = require('express');
const mongoose = require('mongoose');

const MataKuliah = require('../models/mataKuliah');
const Pertemuan = require('../models/pertemuan');
const KRS = require('../models/krs');

const { authenticateToken, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken, authorize('admin'));

router.get('/', async (req, res) => {
    try {
        const data = await MataKuliah.find().sort({ createdAt: -1 });

        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ID mata kuliah tidak valid'
            });
        }

        const data = await MataKuliah.findById(id);

        if (!data) {
            return res.status(404).json({
                message: 'Mata kuliah tidak ditemukan'
            });
        }

        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { kodeMK, namaMK, sks, semester, deskripsi } = req.body;

        if (!kodeMK || !namaMK || sks == null || semester == null) {
            return res.status(400).json({
                message: 'Kode, nama, SKS, dan semester wajib diisi'
            });
        }

        const data = await MataKuliah.create({
            kodeMK,
            namaMK,
            sks,
            semester,
            deskripsi
        });

        res.status(201).json({
            message: 'Mata kuliah berhasil ditambahkan',
            data
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Kode mata kuliah sudah digunakan'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ID mata kuliah tidak valid'
            });
        }

        const { kodeMK, namaMK, sks, semester, deskripsi } = req.body;

        if (!kodeMK || !namaMK || sks == null || semester == null) {
            return res.status(400).json({
                message: 'Kode, nama, SKS, dan semester wajib diisi'
            });
        }

        const data = await MataKuliah.findByIdAndUpdate(
            id,
            { kodeMK, namaMK, sks, semester, deskripsi },
            { returnDocument: 'after', runValidators: true }
        );

        if (!data) {
            return res.status(404).json({
                message: 'Mata kuliah tidak ditemukan'
            });
        }

        res.json({
            message: 'Mata kuliah berhasil diperbarui',
            data
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Kode mata kuliah sudah digunakan'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({ message: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ID mata kuliah tidak valid'
            });
        }

        const data = await MataKuliah.findById(id);

        if (!data) {
            return res.status(404).json({
                message: 'Mata kuliah tidak ditemukan'
            });
        }

        const jumlahPertemuan = await Pertemuan.countDocuments({
            mataKuliahId: id
        });

        const jumlahKRS = await KRS.countDocuments({
            mataKuliahId: id
        });

        if (jumlahPertemuan > 0 || jumlahKRS > 0) {
            return res.status(409).json({
                message: 'Mata kuliah masih memiliki pertemuan atau pendaftar. Hapus data terkait terlebih dahulu.'
            });
        }

        await MataKuliah.findByIdAndDelete(id);

        res.json({
            message: 'Mata kuliah berhasil dihapus'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
