<?php
namespace Database\Factories;
use App\Models\Libro;
use Illuminate\Database\Eloquent\Factories\Factory;

/** 
 * @extends Factory<Libro>
*/
class LibroFactory extends Factory
{
/**
Define the model's default state.

@return array<string, mixed>
**/
public function definition(): array
{
return [
'titulo' => ucfirst(fake()->words(3, true)),
'autor' => fake()->name(),
'anio_publicacion' => fake()->numberBetween(1900, 2024),
];
}
}

