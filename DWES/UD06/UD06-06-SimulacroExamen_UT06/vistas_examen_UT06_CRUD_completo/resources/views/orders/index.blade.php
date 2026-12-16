@extends('layouts.app')

@section('content')
    <h1>Pedidos</h1>

    <ul>
        @forelse ($orders as $order)
            <li>
                El cliente {{ $order->client_name }} pidió {{ $order->dish->name }}
                el {{ $order->ordered_at }}
            </li>
        @empty
            <li>Todavía no hay pedidos.</li>
        @endforelse
    </ul>
@endsection
