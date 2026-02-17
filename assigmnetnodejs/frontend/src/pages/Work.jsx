import { useState } from "react";
import axios from "axios";

function Work() {
  const [message, setMessage] = useState("");

  const callAPI = async (endpoint) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/${endpoint}`);
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Error connecting to server");
    }
  };

  return (
    <div style={styles.container}>
      <h1>Work with Node.js</h1>

      <div style={styles.buttons}>
        <button style={styles.btn} onClick={() => callAPI("total-memory")}>
          Total Memory
        </button>

        <button style={styles.btn} onClick={() => callAPI("free-memory")}>
          Free Memory
        </button>

        <button style={styles.btn} onClick={() => callAPI("user-info")}>
          User Info
        </button>

        <button style={styles.btn} onClick={() => callAPI("cpu-arch")}>
          CPU Architecture
        </button>
      </div>

      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "60px",
  },
  buttons: {
    marginTop: "30px",
  },
  btn: {
    margin: "10px",
    padding: "12px 25px",
    fontSize: "16px",
    cursor: "pointer",
  },
  message: {
    marginTop: "30px",
    fontSize: "18px",
    color: "green",
  },
};

export default Work;
