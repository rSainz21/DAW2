@extends('layouts.app')

@section('content')
    <h1>Editar plato</h1>

    <form method='POST' action='{{ route('dishes.update', $dish) }}'>
        @csrf
        @method('PUT')
        <div>
            <label for='name'>Nombre</label><br>
            <input id='name' name='name' value='{{ old('name', $dish->name) }}'>
            @error('name') <div>{{ $message }}</div> @enderror
        </div>
        <div>
            <label for='price'>Precio</label><br>
            <input type='number' step='0.01' id='price' name='price' value='{{ old('price', $dish->price) }}'>
            @error('price') <div>{{ $message }}</div> @enderror
        </div>
        <div>
            <p>Alérgenos</p>
            @foreach ($allergens as $allergen)
                <label>
                    <input type='checkbox' name='allergens[]' value='{{ $allergen->id }}'
                        @checked(in_array($allergen->id, old('allergens', $dish->allergens->pluck('id')->all())))>
                    {{ $allergen->name }}
                </label>
            @endforeach
            @error('allergens') <div>{{ $message }}</div> @enderror
        </div>
        <button type='submit'>Actualizar</button>
        <a href='{{ route('dishes.index') }}'>Cancelar</a>
    </form>
@endsection
