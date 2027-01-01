<?php
namespace App\Http\Controllers;
class PaginaController extends Controller
{
 public function inicio()
 {
 return view('inicio');
 }
 public function saludo(string $nombre)
 {
 $aficiones = ['Leer', 'Cine', 'Senderismo'];
 return view('saludo', compact('nombre', 'aficiones'));
 }
}
