<?php
namespace App\Util;
class Formato
{
    public static function euros(float $importe): string
    {
        return number_format($importe, 2, ',', '.') . ' €';
    }
}