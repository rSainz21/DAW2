<!doctype html>
<html lang='es'>
<head>
    <meta charset='utf-8'>
    <title>@yield('title', 'Restaurante')</title>
    <style>
        body { font-family: sans-serif; margin: 0; }
        nav { background: #333; padding: 10px 20px; }
        nav a { color: #fff; margin-right: 16px; text-decoration: none; }
        main { padding: 20px; }
        table { border-collapse: collapse; }
        th, td { border: 1px solid #ccc; padding: 6px 10px; text-align: left; }
        .badge { background: #eee; border-radius: 8px; padding: 2px 8px; margin-right: 4px; font-size: 0.85em; }
        .popular { color: #b45309; font-weight: bold; }
    </style>
</head>
<body>
    <nav>
        <a href='{{ route('dishes.index') }}'>Platos</a>
        <a href='{{ route('orders.index') }}'>Pedidos</a>
    </nav>
    <main>
        @if (session('message'))
            <p style='color: green'>{{ session('message') }}</p>
        @endif
        @if (session('error'))
            <p style='color: red'>{{ session('error') }}</p>
        @endif
        @yield('content')
    </main>
</body>
</html>
