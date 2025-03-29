import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import "../../styles/setup.css";

/**
 * @component
 * Component that let's user finish setting up their account if
 * They signed in for the first time
 * @returns {React.JSX.Element} - Rendered component of Setup
 */
export default function Setup() {
  const navigate = useNavigate();
  const { email, refreshSession } = useAuth();

  const [name, setName] = useState("");
  const [age, setInputAge] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("incomplete");

  useEffect(() => {
    /**
     * @async
     * Put api that changes the user's name, age and status
     */
    const update = async () => {
      if (status === "complete") {
        const res = await fetch("/api/user/update", {
          method: "PUT",
          body: JSON.stringify({ email, name, age, status }),
          headers: { "Content-Type": "application/json" },
        });
        if (res.ok) {
          const sessionRes = await fetch("/api/checkSession");
          if (sessionRes.ok) {
            await refreshSession();
          }
          navigate("/");
        } else {
          const errorText = await res.text();
          console.error("Registration failed:", errorText);
          alert("Failed to save user details: " + errorText);
        }
      }
    };

    update();
  }, [status]);

  /**
   * Handles submitting the form
   * @param {SubmitEvent} e - The form submit event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (age < 0) {
      setError("Age cannot be negative.");
      return;
    }

    if (age < 18) {
      setError("You must be 18 or older.");
      return;
    }

    setStatus("complete");
    setError("");
  };

  /**
   * Handles setting the input state
   * @param {Event} e - the input event 
   * @returns 
   */
  function handleAge(e) {
    const inputValue = e.target.value;

    if (inputValue === "") {
      setInputAge("");
      setError("");
      return;
    }

    const newAge = Number(inputValue);

    if (newAge < 0) {
      setError("Age cannot be negative.");
    } else if (newAge < 18) {
      setError("You must be 18 or older.");
    } else {
      setError("");
    }

    setInputAge(newAge);
  }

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
          onChange={handleAge}
          required
        />
        <button type="submit" disabled={error || !name || !age}>
          Submit
        </button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
