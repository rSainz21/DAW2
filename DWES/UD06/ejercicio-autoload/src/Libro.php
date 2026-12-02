<?php
namespace App\Models;
use App\Util\Formato;
class Libro
{
 public function __construct(public string $titulo, public float $precio) {}
 public function ficha(): string
 {
 return $this->titulo . ' - ' . Formato::euros($this->precio);
 }
}
