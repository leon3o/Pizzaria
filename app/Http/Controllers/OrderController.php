<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

class OrderController extends Controller
{
    /**
     * Show the pizza ordering experience (home, build, cut, oven, wait, serve).
     */
    public function index(): View
    {
        return view('order', [
            'brand' => config('pizzeria.brand'),
            'menu' => config('pizzeria'),
        ]);
    }
}
