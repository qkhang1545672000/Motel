import Tenant from "../models/Tenant.js";
import Room from "../models/Tenant.js";

export const createTenant = async (req, res) => {
  try {
    const { name, password, phone, cccd, address, room } = req.body;
    const tenant = new Tenant({ name, password, phone, cccd, address, room });
    const newTenant = await tenant.save();

    res.status(201).json(newTenant);
  } catch (error) {
    console.error("lỗi khi gọi createTenant", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const getTenant = async (req, res) => {
  try {
    const tenant = await Tenant.find();

    res.status(201).json(tenant);
  } catch (error) {
    console.error("lỗi khi gọi getTenant", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const deleteTenant = async (req, res) => {
  try {
    const { id } = req.params;
    const tenantDelete = await Tenant.findByIdAndDelete(id);
    if (!tenantDelete) {
      return res.status(404).json({ message: "Không tìm thấy phòng" });
    }
    res.status(201).json(tenantDelete);
  } catch (error) {
    console.error("lỗi khi gọi tenantDelete", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
export const UpdateTenant = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, password, phone, cccd, address, room } = req.body;

    const tenantUpdate = await Tenant.findByIdAndUpdate(
      id,
      { name, password, phone, cccd, address, room },
      { new: true },
    );
    if (!tenantUpdate) {
      return res.status(404).json({ message: "Không cập nhật được" });
    }
    res.status(201).json(roomUpdate);
  } catch (error) {
    console.error("lỗi khi gọi tenantUpdate", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
