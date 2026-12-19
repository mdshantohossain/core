<?php

use Illuminate\Support\Facades\Route;
use Modules\Audit\Http\Controllers\AuditController;

Route::resource('audits', AuditController::class)->only('index')->names('audit');
