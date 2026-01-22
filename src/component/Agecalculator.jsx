import React, { useState } from "react";
import "./Agecalculator.css";

const AgeCalculator = () => {
  const [birthdate, setBirthdate] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!birthdate) {
      alert("Please select your date of birth");
      return;
    }

    const today = new Date();
    const birthDate = new Date(birthdate);

    let years = today.getFullYear() - birthDate.getFullYear();
    let monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      years--;
    }

    setAge(years);
  };

  const resetAge = () => {
    setBirthdate("");
    setAge(null);
  };

  return (
    <div className="Container">
      <h2 className="heading container_title">Age Calculator</h2>
      <p className="para container_title">
        The Age Calculator can determine your exact age
      </p>

      <div className="Container_middle">
        {/* Right Side */}
        <div className="right">
          <h4>Date of Birth</h4>

          <input
            className="date"
            type="date"
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
          />

          <div className="button_div">
            <button className="button-65" onClick={calculateAge}>
              Calculate Age
            </button>
            <button className="button-65 reset" onClick={resetAge}>
              Reset
            </button>
          </div>
        </div>

        {/* Left Side */}
        <div className="left">
          <div className="container_middle_para">
            <h1>Your Age is</h1>
          </div>

          <h1 className="age_heading">
            {age !== null ? `${age} Years` : "--"}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default AgeCalculator;
