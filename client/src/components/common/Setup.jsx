import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Setup() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";
  
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting:", {email, username, age});
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ email, username, age }),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      navigate("/");
    } else {
      const errorText = await res.text(); // Log server error
      console.error("Registration failed:", errorText);
      alert("Failed to save user details: " + errorText);
    }
  };

  return (
    <div>
      <h2>Complete Your Profile</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
