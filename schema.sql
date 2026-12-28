-- TravelLingo optional MySQL schema
CREATE DATABASE IF NOT EXISTS travellingo;
USE travellingo;
CREATE TABLE destinations (
  destination_id INT AUTO_INCREMENT PRIMARY KEY,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  language_name VARCHAR(100) NOT NULL,
  description VARCHAR(255),
  image_url VARCHAR(500)
);
CREATE TABLE phrases (
  phrase_id INT AUTO_INCREMENT PRIMARY KEY,
  destination_id INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  local_phrase VARCHAR(150) NOT NULL,
  english_meaning VARCHAR(150) NOT NULL,
  pronunciation VARCHAR(150),
  FOREIGN KEY (destination_id) REFERENCES destinations(destination_id)
);
CREATE TABLE saved_phrases (
  saved_id INT AUTO_INCREMENT PRIMARY KEY,
  phrase_id INT NOT NULL,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (phrase_id) REFERENCES phrases(phrase_id)
);
