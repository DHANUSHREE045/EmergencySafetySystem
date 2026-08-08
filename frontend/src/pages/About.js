function About() {
  return (
    <div
      style={{
        padding: "40px",
        background: "var(--background)",
        color: "var(--text)",
        minHeight: "100vh",
        transition: "0.3s",
      }}
    >
      <h1
        style={{
          color: "var(--heading)",
          marginBottom: "20px",
        }}
      >
        About
      </h1>

      <p style={{ fontSize: "18px" }}>
        Emergency Safety System Project.
      </p>
    </div>
  );
}

export default About;