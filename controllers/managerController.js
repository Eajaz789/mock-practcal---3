const Manager = require('../models/Manager');

// 3. Insert Manager Information
exports.createManager = async (req, res) => {
    try {
        const { Name, email, phone, salary, designation, status } = req.body;
        const newManager = new Manager({
            Name,
            email,
            phone,
            salary,
            designation,
            status,
            created_date: new Date().toISOString(),
            updated_date: new Date().toISOString()
        });

        await newManager.save();
        res.status(201).json({ message: 'Manager inserted successfully', data: newManager });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 4. Get All User Data
exports.getAllManagers = async (req, res) => {
    try {
        const managers = await Manager.find();
        res.status(200).json({ data: managers });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 7. Searching API (by name or email or phone)
// Placing this before delete/update passing /:id, else 'search' will be treated as an id
exports.searchManagers = async (req, res) => {
    try {
        const { q } = req.query; // Search query term
        if (!q) {
            return res.status(400).json({ message: 'Search term "q" is required.' });
        }
        const managers = await Manager.find({
            $or: [
                { Name: { $regex: q, $options: 'i' } },
                { email: { $regex: q, $options: 'i' } },
                { phone: { $regex: q, $options: 'i' } }
            ]
        });
        res.status(200).json({ data: managers });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 8. Pagination API
exports.paginateManagers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const managers = await Manager.find().skip(skip).limit(limit);
        const total = await Manager.countDocuments();

        res.status(200).json({
            data: managers,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalRecords: total
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 9. Multiple Delete API
exports.deleteMultipleManagers = async (req, res) => {
    try {
        const { ids } = req.body; // Expect an array of MongoDB IDs in the request body
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ message: 'Please provide a non-empty array of ids to delete.' });
        }

        await Manager.deleteMany({ _id: { $in: ids } });
        res.status(200).json({ message: 'Multiple records deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 5. Delete API using Parameters
exports.deleteManager = async (req, res) => {
    try {
        const { id } = req.params;
        const manager = await Manager.findByIdAndDelete(id);
        if (!manager) {
            return res.status(404).json({ message: 'Manager not found' });
        }
        res.status(200).json({ message: 'Manager deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 6. Update API using PUT method
exports.updateManager = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body, updated_date: new Date().toISOString() };
        const manager = await Manager.findByIdAndUpdate(id, updateData, { new: true });

        if (!manager) {
            return res.status(404).json({ message: 'Manager not found' });
        }
        res.status(200).json({ message: 'Manager updated successfully', data: manager });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
