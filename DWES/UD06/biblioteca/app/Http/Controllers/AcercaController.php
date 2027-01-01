<?php
namespace App\Http\Controllers;

class AcercaController extends Controller
{

    public function __invoke()
    {
        $modulo = 'Desarrollo Web en Entorno Servidor'; // pon aquí el nombre de tu módulo
        $fecha = now()->format('d/m/Y'); // reto: fecha de hoy
        return view('acerca', compact('modulo', 'fecha'));
    }
}