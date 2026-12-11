
import { useState } from "react";
import Sample from "./Sample";
import "./TwowayBind.css";

function TwowayBind() {
  const [name, setName] = useState({
    CompanyName: "",
    CompanySolagan: "",
    username: "",
    Position: "",
    Mobile: "",
    Email: "",
    Website: "",
    Address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setName((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setName({
      CompanyName: "",
      CompanySolagan: "",
      username: "",
      Position: "",
      Mobile: "",
      Email: "",
      Website: "",
      Address: "",
    });
  };

  return (
    <div className="page-container">
      

      <div className="main-container">
        <form className="company-form">
          <div className="form-row">
            <label htmlFor="CompanyName">Company Name</label>
            <input type="text" id="CompanyName" name="CompanyName" value={name.CompanyName} onChange={handleChange} />
          </div>

          <div className="form-row">
            <label htmlFor="CompanySolagan">Company Slogan</label>
            <input type="text" id="CompanySolagan" name="CompanySolagan" value={name.CompanySolagan} onChange={handleChange} />
          </div>

          <div className="form-row">
            <label htmlFor="username">Name</label>
            <input type="text" id="username" name="username" value={name.username} onChange={handleChange} />
          </div>

          <div className="form-row">
            <label htmlFor="Position">Position</label>
            <input type="text" id="Position" name="Position" value={name.Position} onChange={handleChange}/>
          </div>

          <div className="form-row">
            <label htmlFor="Mobile">Mobile</label>
            <input type="text" id="Mobile" name="Mobile" value={name.Mobile} onChange={handleChange}/>
          </div>

          <div className="form-row">
            <label htmlFor="Email">Email</label>
            <input type="text" id="Email" name="Email" value={name.Email} onChange={handleChange} />
          </div>
          
          <div className="form-row">
            <label htmlFor="Address">Address</label>
            <input type="text" id="Address" name="Address" value={name.Address} onChange={handleChange} />
          </div>

          <footer>
          <div>
            <label htmlFor="Website">Website</label>
            <input type="text" id="Website" name="Website" value={name.Website} onChange={handleChange} />
          </div>
          </footer>

          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </form>

        <Sample data={name} />
      </div>
    </div>
  )
}

export default TwowayBind;
