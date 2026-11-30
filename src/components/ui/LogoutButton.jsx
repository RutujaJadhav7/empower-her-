
import React from "react";
import { useNavigate } from "react-router-dom";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isRegistered");
    navigate("/login", { replace: true });
  };

  return (
    <button onClick={handleLogout} style={styles.button}>
      🚪 Logout
    </button>
  );
}

const styles = {
  button: {
    padding: "12px 22px",
    background: "#c8145a",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer"
  }
};

export default LogoutButton;
