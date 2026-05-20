import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
  },
  carModel: {
    type: String,
    required: true,
  },
  serviceType: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});
const Service = mongoose.model("Service", serviceSchema);

export default Service;