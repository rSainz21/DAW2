-- Base de datos "de la empresa": biblioteca_empresa
-- Ya existe antes de crear el proyecto Laravel. Datos de ejemplo.
PRAGMA foreign_keys = ON;

CREATE TABLE autores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    pais TEXT
);

CREATE TABLE libros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    isbn TEXT,
    autor_id INTEGER NOT NULL REFERENCES autores(id)
);

CREATE TABLE bibliotecas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL
);

CREATE TABLE biblioteca_libro (
    libro_id INTEGER NOT NULL REFERENCES libros(id),
    biblioteca_id INTEGER NOT NULL REFERENCES bibliotecas(id),
    PRIMARY KEY (libro_id, biblioteca_id)
);

CREATE TABLE socios (
    codigo_socio INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    email TEXT
);

CREATE TABLE prestamos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    libro_id INTEGER NOT NULL REFERENCES libros(id),
    socio_codigo INTEGER NOT NULL REFERENCES socios(codigo_socio),
    fecha_prestamo TEXT NOT NULL,
    fecha_devolucion TEXT
);

INSERT INTO autores (nombre, pais) VALUES
    ('George Orwell', 'Reino Unido'),
    ('Julio Verne', 'Francia'),
    ('Isabel Allende', 'Chile');

INSERT INTO libros (titulo, isbn, autor_id) VALUES
    ('1984', '978-0-452-28423-4', 1),
    ('Rebelión en la granja', '978-0-451-52634-2', 1),
    ('Viaje al centro de la Tierra', '978-84-000-0003-1', 2);

INSERT INTO bibliotecas (nombre) VALUES
    ('Biblioteca Central'),
    ('Biblioteca Norte');

INSERT INTO biblioteca_libro (libro_id, biblioteca_id) VALUES
    (1, 1), (1, 2), (2, 1), (3, 2);

INSERT INTO socios (codigo_socio, nombre, email) VALUES
    (101, 'Ana López', 'ana@example.com'),
    (102, 'Luis Pérez', 'luis@example.com');

INSERT INTO prestamos (libro_id, socio_codigo, fecha_prestamo, fecha_devolucion) VALUES
    (1, 101, '2026-11-02', '2026-11-10'),
    (3, 102, '2026-11-20', NULL),
    (2, 101, '2026-11-25', NULL);
