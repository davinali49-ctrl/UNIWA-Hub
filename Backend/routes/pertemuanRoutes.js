
const express = require('express');
const mongoose = require('mongoose');

const Pertemuan = require('../models/pertemuan');
const MataKuliah = require('../models/mataKuliah');

const { authenticateToken, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken, authorize('admin'));

router.get('/', async (req, res) => {
    try {
        const data = await Pertemuan.find()
            .populate('mataKuliahId', 'kodeMK namaMK')
            .sort({ mataKuliahId: 1, nomorPertemuan: 1 });

        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/mata-kuliah/:mataKuliahId', async (req, res) => {
    try {
        const { mataKuliahId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(mataKuliahId)) {
            return res.status(400).json({
                message: 'ID mata kuliah tidak valid'
            });
        }

        const data = await Pertemuan.find({ mataKuliahId })
            .sort({ nomorPertemuan: 1 });

        res.json({ data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const {
            mataKuliahId,
            nomorPertemuan,
            topik,
            tanggal,
            deskripsi
        } = req.body;

        if (!mataKuliahId || nomorPertemuan == null || !topik || !tanggal) {
            return res.status(400).json({
                message: 'Mata kuliah, nomor pertemuan, topik, dan tanggal wajib diisi'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(mataKuliahId)) {
            return res.status(400).json({
                message: 'ID mata kuliah tidak valid'
            });
        }

        const mataKuliah = await MataKuliah.findById(mataKuliahId);

        if (!mataKuliah) {
            return res.status(404).json({
                message: 'Mata kuliah tidak ditemukan'
            });
        }

        const data = await Pertemuan.create({
            mataKuliahId,
            nomorPertemuan,
            topik,
            tanggal,
            deskripsi
        });

        res.status(201).json({
            message: 'Pertemuan berhasil ditambahkan',
            data
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Nomor pertemuan tersebut sudah digunakan pada mata kuliah ini'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }

        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ID pertemuan tidak valid'
            });
        }

        const {
            mataKuliahId,
            nomorPertemuan,
            topik,
            tanggal,
            deskripsi
        } = req.body;

        if (!mataKuliahId || nomorPertemuan == null || !topik || !tanggal) {
            return res.status(400).json({
                message: 'Mata kuliah, nomor pertemuan, topik, dan tanggal wajib diisi'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(mataKuliahId)) {
            return res.status(400).json({
                message: 'ID mata kuliah tidak valid'
            });
        }

        const mataKuliah = await MataKuliah.findById(mataKuliahId);

        if (!mataKuliah) {
            return res.status(404).json({
                message: 'Mata kuliah tidak ditemukan'
            });
        }

        const data = await Pertemuan.findByIdAndUpdate(
            id,
            {
                mataKuliahId,
                nomorPertemuan,
                topik,
                tanggal,
                deskripsi
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!data) {
            return res.status(404).json({
                message: 'Pertemuan tidak ditemukan'
            });
        }

        res.json({
            message: 'Pertemuan berhasil diperbarui',
            data
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Nomor pertemuan tersebut sudah digunakan pada mata kuliah ini'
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
                message: 'ID pertemuan tidak valid'
            });
        }

        const data = await Pertemuan.findByIdAndDelete(id);

        if (!data) {
            return res.status(404).json({
                message: 'Pertemuan tidak ditemukan'
            });
        }

        res.json({
            message: 'Pertemuan berhasil dihapus'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
