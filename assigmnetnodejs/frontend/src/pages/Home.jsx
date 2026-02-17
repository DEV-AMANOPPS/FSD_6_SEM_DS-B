function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <img
          src="https://via.placeholder.com/400"
          alt="ABES"
          style={styles.image}
        />
      </div>

      <div style={styles.right}>
        <h1>ABES Engineering College</h1>
        <p>
          ABES Engineering College is known for quality technical education,
          strong placements, and a modern learning environment.
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "80vh",
    padding: "40px",
  },
  left: { flex: 1 },
  right: { flex: 1, padding: "20px" },
  image: {
    width: "100%",
    maxWidth: "400px",
    borderRadius: "10px",
  },
};

export default Home;
