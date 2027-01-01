<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('allergens', function (Blueprint $table) {
            $table->id();                     // id BIGINT autoincremental
            $table->string('name', 50);       // name VARCHAR(50), obligatorio
            $table->timestamps();             // created_at y updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('allergens');
    }
};
