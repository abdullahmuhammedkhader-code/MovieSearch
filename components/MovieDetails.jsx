import React from "react";

const MovieDetails = ({ movie }) => {
  const { Title, Year, imdbRating, Plot, Poster } = movie;

  return (
    <div style={styles.details}>
      <img
        src={
          Poster && Poster !== "N/A"
            ? Poster
            : "https://via.placeholder.com/200x300?text=No+Image"
        }
        alt={Title}
        style={styles.detailsPoster}
      />
      <div>
        <h2>{Title}</h2>
        <p>
          <strong>Year:</strong> {Year}
        </p>
        <p>
          <strong>Rating:</strong> {imdbRating}
        </p>
        <p>
          <strong>Plot:</strong> {Plot}
        </p>
      </div>
    </div>
  );
};

const styles = {
  details: {
    marginTop: "30px",
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
  },
  detailsPoster: {
    width: "200px",
    borderRadius: "4px",
  },
};

export default MovieDetails;