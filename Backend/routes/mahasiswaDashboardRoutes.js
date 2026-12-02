
const express = require('express');
const mongoose = require('mongoose');

const User = require('../models/user');
const KRS = require('../models/krs');
const Pertemuan = require('../models/pertemuan');

const {
    authenticateToken,
    authorize
} = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken, authorize('mahasiswa'));

router.get('/dashboard', async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user || !user.mahasiswaId) {
            return res.status(404).json({
                message: 'Data mahasiswa tidak ditemukan'
            });
        }

        const data = await KRS.find({
            mahasiswaId: user.mahasiswaId
        })
        .populate('mataKuliahId', 'kodeMK namaMK sks semester')
        .sort({ createdAt: -1 });

        res.json({
            message: 'Data dashboard berhasil diambil',
            data
        });

    } catch (error) {
        console.error('Dashboard error:', error);

        res.status(500).json({
            message: 'Terjadi kesalahan pada server'
        });
    }
});


router.get('/mata-kuliah/:mataKuliahId/pertemuan', async (req, res) => {
    try {
        const { mataKuliahId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(mataKuliahId)) {
            return res.status(400).json({
                message: 'ID mata kuliah tidak valid'
            });
        }

        const user = await User.findById(req.user.id);

        if (!user || !user.mahasiswaId) {
            return res.status(404).json({
                message: 'Data mahasiswa tidak ditemukan'
            });
        }

        const pendaftaran = await KRS.findOne({
            mahasiswaId: user.mahasiswaId,
            mataKuliahId
        });

        if (!pendaftaran) {
            return res.status(403).json({
                message: 'Kamu tidak terdaftar pada mata kuliah ini'
            });
        }

        const data = await Pertemuan.find({
            mataKuliahId
        }).sort({ nomorPertemuan: 1 });

        res.json({
            message: 'Data pertemuan berhasil diambil',
            data
        });

    } catch (error) {
        console.error('Pertemuan mahasiswa error:', error);

        res.status(500).json({
            message: 'Terjadi kesalahan pada server'
        });
    }
});


module.exports = router;
