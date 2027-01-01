<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('allergen_dish', function (Blueprint $table) {
            $table->unsignedBigInteger('dish_codigo');
            $table->unsignedBigInteger('allergen_id');

            $table->foreign('dish_codigo')->references('codigo')->on('dishes')->cascadeOnDelete();
            $table->foreign('allergen_id')->references('id')->on('alergenos')->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('allergen_dish');
    }
};
