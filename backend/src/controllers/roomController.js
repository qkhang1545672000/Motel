import Room from "../models/Room.js";

export const createRoom = async (req, res) => {
  try {
    const { roomCode, floor, price, note, isActive } = req.body;
    const room = new Room({ roomCode, floor, price, note, isActive });
    const newRoom = await room.save();

    res.status(201).json(newRoom);
  } catch (error) {
    console.error("lỗi khi gọi createTask", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const getRoom = async (req, res) => {
  try {
    const room = await Room.find();

    res.status(201).json(room);
  } catch (error) {
    console.error("lỗi khi gọi createTask", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const roomDelete = await Room.findByIdAndDelete(id);
    if (!roomDelete) {
      return res.status(404).json({ message: "Không tìm thấy phòng" });
    }
    res.status(201).json(roomDelete);
  } catch (error) {
    console.error("lỗi khi gọi DeleteRoom", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
export const UpdateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const { roomCode, floor, price, status, note, isActive } = req.body;

    const roomUpdate = await Room.findByIdAndUpdate(
      id,
      { roomCode, floor, price, status, note, isActive },
      { new: true },
    );
    if (!roomUpdate) {
      return res.status(404).json({ message: "Không cập nhật được" });
    }
    res.status(201).json(roomUpdate);
  } catch (error) {
    console.error("lỗi khi gọi UpdateRoom", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
