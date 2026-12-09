const Student = require('../models/Student.model');


const create = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({ 
            message: "Student created successfully",
            data: student
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        }); 
    }
};
    
const findAll = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
        data: students
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const findOne = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        
        res.status(200).json({
            data: student
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const update = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const remove = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );
    
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    create,
    findAll,
    findOne,
    update,
    remove
};
