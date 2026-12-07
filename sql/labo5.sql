CREATE DATABASE IF NOT EXISTS gestionproduit 
  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci; 
USE gestionproduit; 

DROP TABLE IF EXISTS produits; 

CREATE TABLE produits ( 
    id INT UNSIGNED NOT NULL AUTO_INCREMENT, 
    description VARCHAR(50) NOT NULL, 
    image VARCHAR(30) NOT NULL, 
    prix DECIMAL(10,2) NOT NULL, 
    details VARCHAR(200) NULL, 
    PRIMARY KEY (id), 
    CONSTRAINT chk_prix_positifs CHECK (prix >= 0)
) ENGINE=InnoDB 
  DEFAULT CHARSET = utf8mb4 
  COLLATE = utf8mb4_general_ci; 


INSERT INTO produits (id, description, image, prix, details) VALUES
    (1, 'HP portatif 57', 'portable1.jpg', 350.95,'undefined'),
    (2, 'Portatif Macbook Pro MF839LA', 'portable2.jpg', 1549.95,
        'MSI 15.6 po GF65 9SEXR-436p, Intel Core i7-9750H, 16GB RAM, 512GB SSD, Win10, Noir'),
    (3, 'Portatif Macbook Air MJVE2C',  'portable3.jpg', 1990.95,
        'MSI 15.6 po GF65 9SEXR-436p, Intel Core i7-9750H, 16GB RAM, 512GB SSD, Win10, Noir'),
    (4, 'MSI Portatif de jeu Leopard',  'portable4.jpg', 1099.95,
        'MSI 15.6 po GF65 9SEXR-436p, Intel Core i7-9750H, 16GB RAM, 512GB SSD, Win10, Noir'); 


SELECT * FROM produits;
