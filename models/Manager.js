const mongoose = require('mongoose');

const managerSchema = new mongoose.Schema({
    Name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    confirm_password: { type: String, required: true },
    phone: { type: String }, // For searching
    salary: { type: String },
    designation: { type: String },
    status: { type: String, default: "active" },
    created_date: { type: Date, default: Date.now },
    updated_date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Manager', managerSchema);
