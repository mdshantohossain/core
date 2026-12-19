<?php

use Illuminate\Support\Facades\Route;
use Modules\Sales\Http\Controllers\SalesController;

Route::resource('sales', SalesController::class)->only('index')->names('sales');
