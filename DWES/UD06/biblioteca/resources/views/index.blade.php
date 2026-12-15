<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Autores</title>
</head>

<body>
    <h1>Autores</h1>
    @if (session('message'))
        <p style="color: green">{{ session('message') }}</p>
    @endif
    <a href="{{ route('authors.create') }}">Nuevo autor</a>
    <table border="1" cellpadding="6">
        <tr>
            <th>Nombre</th>
            <th>País</th>
            <th>Acciones</th>
        </tr>
        @foreach ($authors as $author)
            <tr>
                <td>{{ $author->name }}</td>
                <td>{{ $author->country }}</td>
                <td>
                    <a href="{{ route('authors.show', $author) }}">Ver</a>
                    <a href="{{ route('authors.edit', $author) }}">Editar</a>
                    <form action="{{ route('authors.destroy', $author) }}" method="POST" style="display: inline">
                        @csrf
                        @method('DELETE')
                        <button type="submit">Borrar</button>
                    </form>
                </td>
            </tr>
        @endforeach
    </table>
</body>

</html>