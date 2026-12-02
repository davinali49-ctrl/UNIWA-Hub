
const mongoose = require('mongoose');

const krsSchema = new mongoose.Schema({
    mahasiswaId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Mahasiswa',
        required: true
    },
    mataKuliahId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MataKuliah',
        required: true
    },
    tanggalDaftar: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

krsSchema.index(
    { mahasiswaId: 1, mataKuliahId: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    'KRS',
    krsSchema,
    'krs'
);
