-- ============================================================
-- Store Rating App - Complete MySQL Database
-- Import: mysql -u root -p < store_rating_db.sql
-- ============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP DATABASE IF EXISTS store_rating_db;
CREATE DATABASE store_rating_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE store_rating_db;

-- ------------------------------------------------------------
-- Table: users
-- ------------------------------------------------------------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  address VARCHAR(400),
  role ENUM('admin','user','store_owner') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ------------------------------------------------------------
-- Table: stores
-- ------------------------------------------------------------
CREATE TABLE stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  address VARCHAR(400),
  owner_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ------------------------------------------------------------
-- Table: ratings
-- ------------------------------------------------------------
CREATE TABLE ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  store_id INT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_store (user_id, store_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ------------------------------------------------------------
-- Data: users
-- All passwords are:  Password@1
-- Hashed with bcrypt (10 rounds)
-- ------------------------------------------------------------
INSERT INTO users (id, name, email, password, address, role) VALUES
(1,  'System Administrator User',        'admin@storerating.com',        '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '101 Admin Boulevard, Central City, State 110001',        'admin'),
(2,  'Alice Johnson Store Manager',       'alice.owner@storerating.com',  '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '22 Maple Street, Springfield, State 220002',             'store_owner'),
(3,  'Robert William Green Owner',        'robert.owner@storerating.com', '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '47 Oak Lane, Riverside, State 330003',                   'store_owner'),
(4,  'Sophia Martinez Retail Owner',      'sophia.owner@storerating.com', '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '88 Pine Avenue, Lakewood, State 440004',                  'store_owner'),
(5,  'James Edward Thompson Owner',       'james.owner@storerating.com',  '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '15 Cedar Road, Hillside, State 550005',                   'store_owner'),
(6,  'Emily Claire Watson Regular',       'emily.user@storerating.com',   '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '9 Birch Close, Greenfield, State 660006',                 'user'),
(7,  'Michael Andrew Brown Normal',       'michael.user@storerating.com', '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '34 Willow Way, Sunnydale, State 770007',                  'user'),
(8,  'Sarah Louise Parker Regular',       'sarah.user@storerating.com',   '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '56 Elm Street, Westview, State 880008',                   'user'),
(9,  'David Christopher Evans Normal',    'david.user@storerating.com',   '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '72 Ash Grove, Eastport, State 990009',                    'user'),
(10, 'Olivia Rose Bennett Regular',       'olivia.user@storerating.com',  '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '3 Chestnut Drive, Northgate, State 100010',               'user'),
(11, 'Daniel Patrick Murphy Normal',      'daniel.user@storerating.com',  '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '19 Poplar Lane, Southville, State 110011',                'user'),
(12, 'Second System Admin Account',       'admin2@storerating.com',       '$2a$10$Nzn4UTPSmmBpFoJgkAjwG.gHZWuXqEuXkBTM8OWBIqISqWrWUzSgC', '200 Admin Plaza, Central City, State 120012',             'admin');

-- ------------------------------------------------------------
-- Data: stores
-- ------------------------------------------------------------
INSERT INTO stores (id, name, email, address, owner_id) VALUES
(1, 'Alice Gourmet Kitchen and Deli',       'alice.store@gmail.com',    '22 Maple Street, Springfield, State 220002',   2),
(2, 'Roberts Fresh Organic Grocery',        'robert.store@gmail.com',   '47 Oak Lane, Riverside, State 330003',         3),
(3, 'Sophia Electronics and Gadgets Hub',   'sophia.store@gmail.com',   '88 Pine Avenue, Lakewood, State 440004',       4),
(4, 'James Thompson Sports and Outdoors',   'james.store@gmail.com',    '15 Cedar Road, Hillside, State 550005',        5),
(5, 'Downtown Fashion and Clothing Store',  'downtown@gmail.com',       '101 High Street, Central City, State 110001',  NULL),
(6, 'Sunrise Books and Stationery Shop',    'sunrise@gmail.com',        '77 Library Road, Greenfield, State 660006',    NULL);

-- ------------------------------------------------------------
-- Data: ratings
-- ------------------------------------------------------------
INSERT INTO ratings (user_id, store_id, rating) VALUES
(6,  1, 5),
(7,  1, 4),
(8,  1, 5),
(9,  1, 3),
(10, 1, 4),
(6,  2, 4),
(7,  2, 5),
(8,  2, 4),
(9,  2, 4),
(11, 2, 3),
(6,  3, 3),
(7,  3, 4),
(8,  3, 2),
(10, 3, 5),
(11, 3, 4),
(6,  4, 4),
(9,  4, 5),
(10, 4, 3),
(11, 4, 4),
(7,  5, 2),
(8,  5, 3),
(9,  5, 4),
(10, 5, 3),
(6,  6, 5),
(7,  6, 4),
(11, 6, 5);

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- Login credentials for all accounts  (password: Password@1)
-- ============================================================
-- ADMIN
--   admin@storerating.com        Password@1
--   admin2@storerating.com       Password@1
--
-- STORE OWNERS
--   alice.owner@storerating.com  Password@1  -> Alice Gourmet Kitchen and Deli
--   robert.owner@storerating.com Password@1  -> Roberts Fresh Organic Grocery
--   sophia.owner@storerating.com Password@1  -> Sophia Electronics and Gadgets Hub
--   james.owner@storerating.com  Password@1  -> James Thompson Sports and Outdoors
--
-- NORMAL USERS
--   emily.user@storerating.com   Password@1
--   michael.user@storerating.com Password@1
--   sarah.user@storerating.com   Password@1
--   david.user@storerating.com   Password@1
--   olivia.user@storerating.com  Password@1
--   daniel.user@storerating.com  Password@1
-- ============================================================
