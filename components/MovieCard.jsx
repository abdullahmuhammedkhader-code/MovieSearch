import React from "react";

const MovieCard = ({ movie, onClick }) => {
  const { Title, Year, Poster } = movie;

  return (
    <div style={styles.card} onClick={onClick}>
      <img
        src={
          Poster && Poster !== "N/A"
            ? Poster
            : "https://via.placeholder.com/200x300?text=No+Image"
        }
        alt={Title}
        style={styles.poster}
      />
      <h3 style={styles.title}>{Title}</h3>
      <p style={styles.year}>{Year}</p>
    </div>
  );
};

const styles = {
  card: {
    cursor: "pointer",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    textAlign: "center",
    backgroundColor: "#fafafa",
  },
  poster: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "4px",
    marginBottom: "8px",
  },
  title: {
    fontSize: "16px",
    margin: "4px 0",
  },
  year: {
    fontSize: "14px",
    color: "#666",
  },
};

export default MovieCard;
