<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('tables', function (Blueprint $table) {
            $table->string('assistance_status')->default('none')->after('status');
            $table->timestamp('assistance_requested_at')->nullable()->after('assistance_status');
        });
    }

    public function down()
    {
        Schema::table('tables', function (Blueprint $table) {
            $table->dropColumn(['assistance_status', 'assistance_requested_at']);
        });
    }
};
