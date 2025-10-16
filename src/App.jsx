import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "Rushmitha Tamma",
    id: "2400030600",
    course: "B.Tech Computer Science",
    email: "rushmithatamma953@gmail.com",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
        fontFamily: "Poppins, Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "flex-start" : "center",
          justifyContent: "space-between",
          border: "2px solid #e91e63",
          borderRadius: "12px",
          padding: "20px 30px",
          backgroundColor: "#fff",
          boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
          maxWidth: "700px",
          width: "90%",
          color: "#333",
        }}
      >
        <div style={{ marginBottom: isMobile ? "10px" : "0" }}>
          <strong>Name:</strong>
          <div>{student.name}</div> {/* 👈 Name now comes below */}
        </div>

        <div style={{ marginBottom: isMobile ? "10px" : "0" }}>
          <strong>ID:</strong> {student.id}
        </div>

        <div style={{ marginBottom: isMobile ? "10px" : "0" }}>
          <strong>Course:</strong> {student.course}
        </div>

        <div>
          <strong>Email:</strong> {student.email}
        </div>
      </div>
    </div>
  );
}
