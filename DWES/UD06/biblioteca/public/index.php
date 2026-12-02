<?php
require __DIR__ . '/../vendor/autoload.php';
use App\Models\Libro;
use Dotenv\Dotenv;

Dotenv::createImmutable(__DIR__ . '/..')->load();
foreach (Libro::all() as $libro) {
 echo '<p>' . htmlspecialchars($libro->titulo) . ' (' . $libro->anio . ')</p>';
}