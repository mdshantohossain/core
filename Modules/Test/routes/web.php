<?php

use Illuminate\Support\Facades\Route;
use Modules\Test\Http\Controllers\TestController;

Route::resource('tests', TestController::class)->only('index')->names('test');
