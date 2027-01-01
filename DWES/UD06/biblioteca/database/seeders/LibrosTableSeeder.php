<?php
namespace Database\Seeders;
use App\Models\Libro;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
class LibrosTableSeeder extends Seeder
{
/**
* Run the database seeds.
*/
public function run(): void
{
// 1) Cinco libros fijos
DB::table('libros')->insert([
[
'titulo' => 'Don Quijote de la Mancha',
'autor' => 'Miguel de Cervantes',
'anio_publicacion' => 1605,
],
[
'titulo' => 'Cien años de soledad',
'autor' => 'Gabriel García Márquez',
'anio_publicacion' => 1967,
],
[
'titulo' => '1984',
'autor' => 'George Orwell',
'anio_publicacion' => 1949,
],
[
'titulo' => 'Poema del Mio Cid',
'autor' => 'Anónimo',
'anio_publicacion' => null,
],
[
'titulo' => 'Rayuela',
'autor' => 'Julio Cortázar',
'anio_publicacion' => 1963,
],
]);
// 2) Diez libros inventados con la factory
Libro::factory(10)->create();
}
}
