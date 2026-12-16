-- ============================================================
-- Examen UT06 - Restaurante
-- Script para importar en phpMyAdmin (pestaña "Importar").
-- Crea la base de datos "restaurante_examen" con dos tablas y sus datos.
-- Importar UNA SOLA VEZ, antes de ejecutar "php artisan migrate".
-- No modificar este script ni las tablas que crea.
-- ============================================================
CREATE TABLE
  alergenos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NULL DEFAULT NULL,
    updated_at TIMESTAMP NULL DEFAULT NULL
  );

CREATE TABLE
  dishes (
    codigo INTEGER PRIMARY KEY AUTOINCREMENT, -- la trampa sigue ahí: codigo, no id
    name VARCHAR(100) NOT NULL,
    price DECIMAL(8, 2) NOT NULL,
    created_at TIMESTAMP NULL DEFAULT NULL,
    updated_at TIMESTAMP NULL DEFAULT NULL
  );