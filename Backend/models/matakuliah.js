const mongoose = require('mongoose');

const MatakuliahSchema = new mongoose.Schema({
    kodeMK: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    namaMK: {
        type: String,
        required: true,
        trim: true
    },
    sks: {
        type: Number,
        required: true,
        min: 1,
        max: 6
    },
    semester: {
        type: Number,
        required: true,
        min: 1,
        max: 8
    },
    deskripsi: {
        type: String,
        trim: true,
        default: ''
    }
}, {
    timestamps: true
});

module.exports = mongoose.model(
    'MataKuliah',
    MatakuliahSchema,
    'matakuliah'
);