import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  console.log("Booking data received:", req.body);

  const { userId, userEmail, tourName, fullName, guestSize, phone, bookAt } = req.body;

  // Basic validation before creating
  if (!userId || !userEmail || !tourName || !fullName || !guestSize || !phone || !bookAt) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields.",
    });
  }

  try {
    const newBooking = new Booking({
      userId,
      userEmail,
      tourName,
      fullName,
      guestSize,
      phone,
      bookAt,
    });

    const savedBooking = await newBooking.save();
    res.status(201).json({
      success: true,
      message: "Your tour is booked!",
      data: savedBooking,
    });
  } catch (error) {
    console.error("Booking creation error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

export const getBooking = async (req, res) => {
  const id = req.params.id;

  try {
    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found!" });
    }
    res.status(200).json({ success: true, message: "Successful!", data: booking });
  } catch (error) {
    console.error("Get booking error:", error);
    res.status(500).json({ success: false, message: "Internal server error!" });
  }
};

export const getAllBooking = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json({ success: true, message: "Successful!", data: bookings });
  } catch (error) {
    console.error("Get all bookings error:", error);
    res.status(500).json({ success: false, message: "Internal server error!" });
  }
};
