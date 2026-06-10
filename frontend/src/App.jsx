import { useState } from "react";
import "./App.css";

function App() {

  const [topic, setTopic] = useState("");
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  async function generateJoke() {

    if (!topic) return;

    setLoading(true);

    try {

      const response = await fetch("http://localhost:8000/joke", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          topic
        })
      });

      const data = await response.json();

      if (data.success) {
        setJoke(data.joke);
      }

    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  }

  async function fetchHistory() {

    try {

      const response = await fetch("http://localhost:8000/history");

      const data = await response.json();

      if (data.success) {
        setHistory(data.jokes);
      }

    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="container">

      <h1>AI Joke Generator</h1>

      <input
        type="text"
        placeholder="Enter a topic..."
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <div style={{ marginTop: "10px" }}>

        <button onClick={generateJoke}>
          Generate Joke
        </button>

        <button
          onClick={fetchHistory}
          style={{ marginLeft: "10px" }}
        >
          See History
        </button>

      </div>

      {loading && <p>Generating...</p>}

      {joke && (
        <div className="joke-box">
          <h3>Latest Joke</h3>
          <p>{joke}</p>
        </div>
      )}

      {history.length > 0 && (
        <div
          className="history-box"
          style={{
            marginTop: "20px",
            textAlign: "left"
          }}
        >
          <h2>Joke History</h2>

          {history.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px"
              }}
            >
              <p>
                <strong>Topic:</strong> {item.topic}
              </p>

              <p>
                <strong>Joke:</strong> {item.joke}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default App;