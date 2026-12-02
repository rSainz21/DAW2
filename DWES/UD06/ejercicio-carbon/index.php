<?php
require __DIR__ . '/vendor/autoload.php';
use Carbon\Carbon;
$hoy = Carbon::now()->locale('es');
echo "Hoy es " . $hoy->isoFormat('dddd, D [de] MMMM [de] YYYY') . "\n";