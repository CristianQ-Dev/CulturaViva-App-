-- Crear schema
CREATE SCHEMA IF NOT EXISTS culturaviva;


-- Enumeración para roles de usuario
CREATE TYPE culturaviva.Rol AS ENUM ('admin', 'organizador', 'usuario');

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS culturaviva.Usuario (
    usuario_id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    ciudad VARCHAR(100),
    fecha_nacimiento DATE,
    rol culturaviva.Rol DEFAULT 'usuario' NOT NULL
);

-- Tabla de categorías (tipo de evento)
CREATE TABLE IF NOT EXISTS culturaviva.Categoria (
    categoria_id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) UNIQUE NOT NULL,
    descripcion TEXT
);

-- Tabla de lugares (sitios donde se realizan eventos)
CREATE TABLE IF NOT EXISTS culturaviva.Lugar (
    lugar_id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    direccion VARCHAR(255),
    ciudad VARCHAR(100) NOT NULL,
    capacidad INT CHECK (capacidad > 0)
);

-- Tabla de eventos culturales
CREATE TABLE IF NOT EXISTS culturaviva.Evento (
    evento_id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    fecha DATE NOT NULL,
    hora TIME,
    descripcion TEXT,
    organizador_id INT NOT NULL,
    lugar_id INT NOT NULL,
    categoria_id INT NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (organizador_id) REFERENCES culturaviva.Usuario(usuario_id) ON DELETE CASCADE,
    FOREIGN KEY (lugar_id) REFERENCES culturaviva.Lugar(lugar_id) ON DELETE RESTRICT,
    FOREIGN KEY (categoria_id) REFERENCES culturaviva.Categoria(categoria_id) ON DELETE RESTRICT
);

-- Tabla de comentarios sobre eventos
CREATE TABLE IF NOT EXISTS culturaviva.Comentario (
    comentario_id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL,
    evento_id INT NOT NULL,
    texto TEXT NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES culturaviva.Usuario(usuario_id) ON DELETE CASCADE,
    FOREIGN KEY (evento_id) REFERENCES culturaviva.Evento(evento_id) ON DELETE CASCADE
);

-- Tabla de valoraciones (puntuaciones del 1 al 5)
CREATE TABLE IF NOT EXISTS culturaviva.Valoracion (
    valoracion_id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL,
    evento_id INT NOT NULL,
    puntuacion INT NOT NULL CHECK (puntuacion BETWEEN 1 AND 5),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (usuario_id, evento_id),
    FOREIGN KEY (usuario_id) REFERENCES culturaviva.Usuario(usuario_id) ON DELETE CASCADE,
    FOREIGN KEY (evento_id) REFERENCES culturaviva.Evento(evento_id) ON DELETE CASCADE
);

-- Tabla intermedia para usuarios inscritos a eventos
CREATE TABLE IF NOT EXISTS culturaviva.Asistencia (
    usuario_id INT NOT NULL,
    evento_id INT NOT NULL,
    fecha_inscripcion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (usuario_id, evento_id),
    FOREIGN KEY (usuario_id) REFERENCES culturaviva.Usuario(usuario_id) ON DELETE CASCADE,
    FOREIGN KEY (evento_id) REFERENCES culturaviva.Evento(evento_id) ON DELETE CASCADE
);



--  Categorías
INSERT INTO culturaviva.Categoria (nombre, descripcion) VALUES
('Concierto', 'Eventos musicales con artistas nacionales e internacionales.'),
('Teatro', 'Obras teatrales y presentaciones escénicas.'),
('Feria', 'Ferias culturales y de emprendimiento.'),
('Taller', 'Actividades formativas, educativas y culturales.'),
('Danza', 'Presentaciones de danza y baile tradicional.');

--  Lugares 
INSERT INTO culturaviva.Lugar (nombre, direccion, ciudad, capacidad) VALUES
('Teatro Jorge Isaacs', 'Calle 4 #12-28', 'Cali', 800),
('Centro de Eventos del Pacífico', 'Vía Cali - Jamundí km 11', 'Cali', 2500),
('Coliseo El Pueblo', 'Carrera 52 #2-00', 'Cali', 13000),
('Biblioteca Departamental', 'Calle 5 #24A-91', 'Cali', 500),
('Plaza de Caicedo', 'Centro Histórico', 'Cali', 10000);

-- ⚙️ En este punto, no insertamos usuarios, eventos ni relaciones todavía.
-- Esas tablas se llenarán dinámicamente desde el backend (Express) o el frontend (formulario).



INSERT INTO culturaviva.Categoria (nombre, descripcion) VALUES
('Cine Foro', 'Proyecciones de películas con debate y análisis cultural.'),
('Festival', 'Eventos culturales de gran formato con música, arte y danza.'),
('Exposición', 'Muestras de arte, diseño, fotografía o escultura.'),
('Literatura', 'Eventos literarios, presentaciones de libros y recitales poéticos.'),
('Gastronomía', 'Ferias y eventos culinarios con comida típica regional.');



INSERT INTO culturaviva.Lugar (nombre, direccion, ciudad, capacidad) VALUES
('Museo La Tertulia', 'Avenida Colombia #5-105', 'Cali', 300),
('Parque de las Banderas', 'Avenida Roosevelt con Carrera 36', 'Cali', 7000),
('Universidad del Valle - Campus Meléndez', 'Calle 13 #100-00', 'Cali', 4000),
('Centro Cultural de Cali', 'Carrera 5 #6-05', 'Cali', 1200),
('Boulevard del Río', 'Avenida Colombia entre calles 8 y 12', 'Cali', 5000),
('Teatro al Aire Libre Los Cristales', 'Calle 8 Oeste #34-20', 'Cali', 6000),
('Auditorio Comfandi', 'Calle 8 #6-23', 'Cali', 450),
('Instituto Popular de Cultura', 'Carrera 12 #2-51', 'Cali', 350),
('Casa de la Cultura Proartes', 'Calle 7 #6-45', 'Cali', 250),
('Plaza de Toros Cañaveralejo', 'Carrera 56 #3-76', 'Cali', 17000);


ALTER TABLE culturaviva.evento
ADD COLUMN organizador VARCHAR(255) NOT NULL DEFAULT 'Desconocido';



SELECT * FROM culturaviva.Usuario;
SELECT * FROM culturaviva.evento;


