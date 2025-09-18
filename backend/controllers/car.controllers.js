const CarModle = require("../models/Book");
const mongoose = require("mongoose");

const createCar = async (req, res) => {
  const { modelNumber } = req.body;
  try {
    if (!modelNumber)
      return req.status(400).json({ message: "Enter model number" });

    //Find if modelNumber already exist
    const modelNumberExist = await CarModle.findOne({ modelNumber });
    if (modelNumberExist)
      return res.status(409).json({ message: "Model already exist." });

    const newCar = await CarModle.create(req.body);
    res.status(201).json({ message: "Car created successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getCars = async (req, res) => {
  try {
    const carData = await CarModle.find();
    if (!carData)
      return res.status(404).json({ message: "Data does not exist" });
    res
      .status(200)
      .json({
        message: "Data fecthed successfully",
        "Total Cars": carData.length,
        "Car Data": carData,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const carByModelNumber = async (req, res) => {
  const modelNumber = parseInt(req.params.modelnumber);
  try {
    if (!modelNumber) res.status(401).json({ message: "Enter valid car no" });

    const carData = await CarModle.findOne({ modelNumber });

    if (!carData) res.status(400).json({ message: "Car data does not exist" });

    res
      .status(200)
      .json({ message: "Data fetched successfully", carInformation: carData });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const carById = async (req, res) => {
  const { id } = req.params;
  console.log(id);
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Car ID format" });
    }

    const carData = await CarModle.findById(id);
    console.log(carData);

    if (!carData)
      return res.status(404).json({ message: "Car data does not exist" });

    res
      .status(200)
      .json({ message: "Data fetched successfully", carInformation: carData });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const carUpdate = async (req, res) => {
  const { id } = req.params;
  try {
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Enter valid Id" });

    const updatedCar = await CarModle.findByIdAndUpdate(
      id,
      { name: "Ghoomer" },
      { new: true }
    );

    res.status(200).json({ message: "Name updated successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const carDelete = async (req, res) => {
  const { id } = req.params;
  try {
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Enter valid Id" });

    const deletedCar = await CarModle.findByIdAndDelete(
      id,
      { name: "Ghoomer" },
      { new: true }
    );

    res.status(200).json({
      message: "Car deleted successfully",
      "Deleted Data": deletedCar,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

module.exports = {
  createCar,
  carByModelNumber,
  carById,
  carUpdate,
  carDelete,
  getCars,
};
