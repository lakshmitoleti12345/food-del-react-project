import foodModel from "../models/foodModel.js";

export const addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const image = req.file;

    if (!name || !description || !price || !category || !image) {
      return res.status(400).json({ error: "All fields including image are required" });
    }

    const newFood = new foodModel({
      name,
      description,
      price,
      category,
      image: `/uploads/${image.filename}`
    });

    const savedFood = await newFood.save();

    res.status(201).json({
      message: "✅ Food item added successfully",
      data: savedFood
    });
  } catch (error) {
    console.error("❌ Error adding food:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};