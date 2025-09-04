import cinemaModel from "../models/cinemaModel.js";

export const getCinemas = async (req, res) => {
    try {
        const data = await cinemaModel.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getCinemaById = async (req, res) => {
    try {
        const data = await cinemaModel.findOne({ _id: req.params.id });
        if (!data) return res.status(404).json({ message: 'Movie not found' });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const addCinema = async (req, res) => {
    try {
        const data = await new cinemaModel(req.body).save();
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const updateCinema = async (req, res) => {
    const { id } = req.params;
    const logoUrl = req.file ? `/public/upload/${req.file.filename}` : req.body.logoUrl;

    try {
        const updatedCinema = await cinemaModel.findByIdAndUpdate(
            id,
            { ...req.body, logoUrl },
            { new: true }
        );
        res.json(updatedCinema);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

