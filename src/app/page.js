export default function TodoListApp() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>Todo List App</h1>
      <div style={{ margin: "20px auto" }}>
        <input
          type="text"
          placeholder="Enter a new task.."
          style={{
            padding: "5px",
            width: "200px",
            border: "1px solid #555",
            borderRadius: "3px",
          }}
        />
        <button
          style={{
            marginLeft: "5px",
            padding: "5px 10px",
            border: "1px solid #555",
            borderRadius: "3px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", textAlign: "left", display: "inline-block" }}>
        <li style={{ marginBottom: "5px" }}>
          <input type="checkbox" /> Sleep
        </li>
        <li style={{ marginBottom: "5px" }}>
          <input type="checkbox" checked readOnly />{" "}
          <span style={{ textDecoration: "line-through" }}>Join React class</span>
        </li>
        <li>
          <input type="checkbox" /> Do react homework
        </li>
      </ul>
    </div>
  );
}
