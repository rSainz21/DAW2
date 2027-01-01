<?php
require __DIR__ . '/vendor/autoload.php';
use App\Models\Libro;
$libro = new Libro('1984', 9.5);
echo $libro->ficha() . "\n";