@extends('layouts.app')

@section('content')
    <h1>Carta</h1>
    <a href='{{ route('dishes.create') }}'>Nuevo plato</a>

    @error('client_name')
        <p style='color: red'>{{ $message }}</p>
    @enderror

    <table>
        <tr>
            <th>Plato</th>
            <th>Alérgenos</th>
            <th>Precio</th>
            <th>Estado</th>
            <th>Pedir</th>
            <th>Acciones</th>
        </tr>
        @forelse ($dishes as $dish)
            <tr>
                <td>{{ $dish->name }}</td>
                <td>
                    @forelse ($dish->allergens as $allergen)
                        <span class='badge'>{{ $allergen->name }}</span>
                    @empty
                        -
                    @endforelse
                </td>
                <td>{{ number_format($dish->price, 2) }} €</td>
                <td>
                    @if ($dish->isPopular())
                        <span class='popular'>Popular</span>
                    @endif
                </td>
                <td>
                    <form action='{{ route('dishes.order', $dish) }}' method='POST'>
                        @csrf
                        <input name='client_name' placeholder='Nombre del cliente'>
                        <button type='submit'>Pedir plato</button>
                    </form>
                </td>
                <td>
                    <a href='{{ route('dishes.show', $dish) }}'>Ver</a>
                    <a href='{{ route('dishes.edit', $dish) }}'>Editar</a>
                    <form action='{{ route('dishes.destroy', $dish) }}' method='POST' style='display: inline'>
                        @csrf
                        @method('DELETE')
                        <button type='submit'>Borrar</button>
                    </form>
                </td>
            </tr>
        @empty
            <tr><td colspan='6'>No hay platos disponibles.</td></tr>
        @endforelse
    </table>
@endsection
