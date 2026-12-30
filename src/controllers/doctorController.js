import Doctor from "../models/Doctor.js";
import fileService from "../services/fileService.js";

class DoctorController {
  async CreateDoctor(req, res) {
    try {
      const { name, clinic, experience, price, description, categoryId } = req.body;

      const images = [];

      if (req.files) {
        const filePath = await fileService.saveFile(req.files.images);
        images.push(filePath);
      }

      const doctor = await Doctor.create({
        name, clinic, experience, price, images, description, categoryId,
        userId: req.user._id,
      });

      res.status(201).json(doctor);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при добавлении врача: " + err });
    }
  }

  async GetAll(req, res) {
    try {
      const doctors = await Doctor.find(req.query).populate("categoryId");
      res.status(200).json(doctors);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении врачей: " + err });
    }
  }

  async GetOne(req, res) {
    try {
      const doctor = await Doctor.findById(req.params.id).populate("categoryId");

      if (!doctor) {
        return res.status(404).json({ message: "Врач не найден" });
      }

      res.status(200).json(doctor);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении врача: " + err });
    }
  }

  async UpdateDoctor(req, res) {
    try {
      if (req.files) {
        const filePath = await fileService.saveFile(req.files.images);
        if (!req.body) req.body = {};
        req.body.images = [filePath];
      }

      const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });

      if (!doctor) {
        return res.status(404).json({ message: "Врач не найден" });
      }

      res.status(200).json(doctor);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при изменении врача: " + err });
    }
  }

  async DeleteDoctor(req, res) {
    try {
      const doctor = await Doctor.findByIdAndDelete(req.params.id);

      if (!doctor) {
        return res.status(404).json({ message: "Врач не найден" });
      }

      res.status(200).json({ message: "Врач удалён" });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении врача: " + err });
    }
  }
}

export default new DoctorController();