
const express = require('express');
const mongoose = require('mongoose');

const Berita = require('../models/berita');
const { authenticateToken, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await Berita.find().sort({ tanggal: -1 });

        res.json({
            message: 'Berhasil mengambil data berita',
            data
        });

    } catch (error) {
        res.status(500).json({
            message: 'Gagal mengambil data berita',
            error: error.message
        });
    }
});

router.post('/', authenticateToken, authorize('admin'), async (req, res) => {
    try {
        const { judul, isi, tanggal } = req.body;

        if (!judul || !isi || !tanggal) {
            return res.status(400).json({
                message: 'Judul, isi, dan tanggal wajib diisi'
            });
        }

        const data = await Berita.create({
            judul,
            isi,
            tanggal
        });

        res.status(201).json({
            message: 'Berita berhasil ditambahkan',
            data
        });

    } catch (error) {
        res.status(400).json({
            message: 'Gagal menambahkan berita',
            error: error.message
        });
    }
});

router.put('/:id', authenticateToken, authorize('admin'), async (req, res) => {
    try {
        const { id } = req.params;
        const { judul, isi, tanggal } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'ID berita tidak valid'
            });
        }

        if (!judul || !isi || !tanggal) {
            return res.status(400).json({
                message: 'Judul, isi, dan tanggal wajib diisi'
            });
        }

        const data = await Berita.findByIdAndUpdate(
            id,
            { judul, isi, tanggal },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!data) {
            return res.status(404).json({
                message: 'Berita tidak ditemukan'
            });
        }

        res.json({
            message: 'Berita berhasil diperbarui',
            data
        });

    } catch (error) {
        res.status(400).json({
            message: 'Gagal memperbarui berita',
            error: error.message
        });
    }
});

router.delete('/:id', authenticateToken, authorize('admin'), async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'ID berita tidak valid'
            });
        }

        const data = await Berita.findByIdAndDelete(id);

        if (!data) {
            return res.status(404).json({
                message: 'Berita tidak ditemukan'
            });
        }

        res.json({
            message: 'Berita berhasil dihapus'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Gagal menghapus berita',
            error: error.message
        });
    }
});

module.exports = router;
