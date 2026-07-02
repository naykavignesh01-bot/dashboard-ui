export default function Error({ message }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "250px",
        color: "red",
        fontSize: "18px",
        fontWeight: "600",
      }}
    >
      {message}
    </div>
  );
}