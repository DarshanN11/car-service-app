import express from "express";

const router = express.Router();

let services = [];

router.post("/", (req, res) => {
  services.push(req.body);
  res.status(201).json({
    message: "Service booked successfully",
  });
});

router.get("/all", (req, res) => {
  res.json(services);
});

export default router;