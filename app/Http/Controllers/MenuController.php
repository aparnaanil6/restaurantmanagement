<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MenuController extends Controller
{
    public function index()
    {
        $categories = \App\Models\Category::with('menuItems')->get();

        return \Inertia\Inertia::render('DigitalMenu', [
            'categories' => $categories
        ]);
    }
}
