CREATE DATABASE patterns_class;

-- Crear el esquema solo si no existe
CREATE SCHEMA IF NOT EXISTS users;

-- Crear la tabla solo si no existe
CREATE TABLE IF NOT EXISTS users.user (
  id_user       SERIAL PRIMARY KEY,
  name_user     VARCHAR(255) NOT NULL,
  email_user    VARCHAR(255) NOT NULL,
  password_user VARCHAR(255) NOT NULL,
  status_user   INTEGER NOT NULL
);

-- Crear el índice único solo si no existe
CREATE UNIQUE INDEX IF NOT EXISTS IDX_6a96700476ddd642b04e29c85f
  ON users.user (email_user);

-- Insertar datos solo si no existen (evita duplicados)
INSERT INTO users.user (id_user, name_user, email_user, password_user, status_user)
VALUES
  (1, 'Sergio Zuluaga', 'sergiodanielz0303@gmail.com', '123456', 1),
  (2, 'Daniel Arevalo', 'szuluagaare@uniminuto.edu.com', '123456', 1)
ON CONFLICT (id_user) DO NOTHING;

-- Ajustar la secuencia al último valor insertado
SELECT setval('users.user_id_user_seq', 3);

