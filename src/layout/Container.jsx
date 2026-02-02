export default function Container({ children }) {
  return (
    <div style={{ padding: "1.5rem", maxWidth: "1200px", margin: "auto" }}>
      {children}
    </div>
  );
}
