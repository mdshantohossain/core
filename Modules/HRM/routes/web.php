<?php

use Illuminate\Support\Facades\Route;
use Modules\HRM\Http\Controllers\HRMController;

Route::resource('hrms', HRMController::class)->only('index')->names('hrm');
