import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    customerName: "",
    carModel: "",
    serviceType: "",
  });

  const [services, setServices] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/services", formData);
    

    alert("Service Booked Successfully");

    setFormData({
      customerName: "",
      carModel: "",
      serviceType: "",
    });

    fetchServices();
  };

  const fetchServices = async () => {
    const res = await axios.get(
  "http://localhost:5000/api/services/all"
);
     setServices(res.data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="container">
      <h1>Car Service Website</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
          required
        />
         <input
          type="text"
          name="carModel"
          placeholder="Car Model"
          value={formData.carModel}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="serviceType"
          placeholder="Service Type"
          value={formData.serviceType}
          onChange={handleChange}
          required
        />
         <button type="submit">Book Service</button>
      </form>

      <h2>Booked Services</h2>

      {services.map((service) => (
        <div className="card" key={service._id}>
          <p><strong>Name:</strong> {service.customerName}</p>
          <p><strong>Car:</strong> {service.carModel}</p>
          <p><strong>Service:</strong> {service.serviceType}</p>
        </div>
      ))}
    </div>
  );
}

export default App;