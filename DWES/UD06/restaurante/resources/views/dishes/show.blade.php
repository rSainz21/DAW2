@extends('layouts.app')

@section('content')
    <h1>{{ $dish->name }}</h1>

    <p>Precio: {{ number_format($dish->price, 2) }} €</p>
    <p>
        Alérgenos:
        @forelse ($dish->allergens as $allergen)
            <span class='badge'>{{ $allergen->name }}</span>
        @empty
            ninguno
        @endforelse
    </p>
    <p>
        Estado:
        @if ($dish->isPopular())
            <span class='popular'>Popular</span>
        @else
            Normal
        @endif
    </p>

    <h2>Pedidos de este plato</h2>
    <ul>
        @forelse ($dish->orders as $order)
            <li>{{ $order->client_name }} - {{ $order->ordered_at }}</li>
        @empty
            <li>Todavía no hay pedidos.</li>
        @endforelse
    </ul>

    <a href='{{ route('dishes.index') }}'>Volver a la carta</a>
@endsection
