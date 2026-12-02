<?php
namespace App\Models;
use App\Database\Conexion;
use PDO;
class Libro
{
 public int $id;
 public string $titulo;
 public int $anio;
 public static function all(): array
 {
 $sql = 'SELECT id, titulo, anio FROM libros ORDER BY titulo';
 return Conexion::get()->query($sql)->fetchAll(PDO::FETCH_CLASS, self::class);
 }
}
