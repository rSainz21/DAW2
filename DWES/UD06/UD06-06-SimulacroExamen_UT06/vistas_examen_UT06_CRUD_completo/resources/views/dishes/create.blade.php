@extends('layouts.app')

@section('content')
    <h1>Nuevo plato</h1>

    <form method='POST' action='{{ route('dishes.store') }}'>
        @csrf
        <div>
            <label for='name'>Nombre</label><br>
            <input id='name' name='name' value='{{ old('name') }}'>
            @error('name') <div>{{ $message }}</div> @enderror
        </div>
        <div>
            <label for='price'>Precio</label><br>
            <input type='number' step='0.01' id='price' name='price' value='{{ old('price') }}'>
            @error('price') <div>{{ $message }}</div> @enderror
        </div>
        <div>
            <p>Alérgenos</p>
            @foreach ($allergens as $allergen)
                <label>
                    <input type='checkbox' name='allergens[]' value='{{ $allergen->id }}'
                        @checked(in_array($allergen->id, old('allergens', [])))>
                    {{ $allergen->name }}
                </label>
            @endforeach
            @error('allergens') <div>{{ $message }}</div> @enderror
        </div>
        <button type='submit'>Guardar</button>
        <a href='{{ route('dishes.index') }}'>Cancelar</a>
    </form>
@endsection
