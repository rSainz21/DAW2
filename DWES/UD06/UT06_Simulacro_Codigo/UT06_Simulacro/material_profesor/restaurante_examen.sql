-- ============================================================
-- Examen UT06 - Restaurante
-- Script para importar en phpMyAdmin (pestaña "Importar").
-- Crea la base de datos "restaurante_examen" con dos tablas y sus datos.
-- Importar UNA SOLA VEZ, antes de ejecutar "php artisan migrate".
-- No modificar este script ni las tablas que crea.
-- ============================================================

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS `restaurante_examen`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `restaurante_examen`;

-- Tabla de alergenos (etiquetas de advertencia)
CREATE TABLE `alergenos` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de platos de la carta
CREATE TABLE `dishes` (
  `codigo` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `price` DECIMAL(8,2) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`codigo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `alergenos` (`name`, `created_at`, `updated_at`) VALUES
  ('Gluten', NOW(), NOW()),
  ('Huevo', NOW(), NOW()),
  ('Nueces', NOW(), NOW());

INSERT INTO `dishes` (`name`, `price`, `created_at`, `updated_at`) VALUES
  ('Croquetas de jamón', 8.50, NOW(), NOW()),
  ('Ensalada de nueces', 7.00, NOW(), NOW()),
  ('Tarta de queso', 5.50, NOW(), NOW());
