<?php

use Illuminate\Support\Facades\Route;
use Modules\Purchase\Http\Controllers\PurchaseController;

Route::resource('purchases', PurchaseController::class)->only('index')->names('purchase');
