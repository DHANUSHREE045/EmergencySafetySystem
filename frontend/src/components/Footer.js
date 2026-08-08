function Footer() {
  return (
    <footer
      style={{
        background: "var(--navbar)",
        color: "var(--text)",
        textAlign: "center",
        padding: "20px",
        marginTop: "50px",
        borderTop: "1px solid var(--border)",
        boxShadow: "0 -2px 10px rgba(0,0,0,0.08)",
        transition: "0.3s",
      }}
    >
      <p
        style={{
          fontSize: "16px",
          fontWeight: "bold",
          marginBottom: "8px",
        }}
      >
        © 2026 Emergency Safety System
      </p>

      <p
        style={{
          fontSize: "14px",
          color: "var(--text)",
        }}
      >
        Stay Safe. Stay Connected.
      </p>
    </footer>
  );
}

export default Footer;