import { useState } from "react";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    date: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking Successful!");
  };

  return (
    <div className="container mt-4">
      <h2>Book Ticket</h2>

      <form onSubmit={handleSubmit} className="w-50">
        <div className="mb-3">
          <label>Name</label>
          <input 
            type="text"
            name="name"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Age</label>
          <input 
            type="number"
            name="age"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Date</label>
          <input 
            type="date"
            name="date"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Book Now
        </button>
      </form>
    </div>
  );
}

export default Register;