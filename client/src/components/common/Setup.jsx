import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export default function Setup() {
  const navigate = useNavigate();
  const { email, setAge, setUsername } = useAuth();
  
  const [name, setName] = useState("");
  const [age, setInputAge] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting:", {email, name, age});
    const res = await fetch("/api/user/update", {
      method: "PUT",
      body: JSON.stringify({ email, name, age }),
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) {
      const sessionRes = await fetch("/api/checkSession");
      if (sessionRes.ok) {
        const sessionData = await sessionRes.json();
        setUsername(sessionData.user.name);
        setAge(sessionData.user.age);
      }
      navigate("/");
    } else {
      const errorText = await res.text();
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
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setInputAge(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
