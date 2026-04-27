<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MenuController extends Controller
{
    public function index(Request $request, $tableNumber)
    {
        $tableNumber = strtoupper($tableNumber);
        $table = \App\Models\Table::where('table_number', $tableNumber)->first();

        if (!$table) {
            return redirect('/?invalid_table=' . urlencode($tableNumber));
        }

        $tableStatus = $table->status;

        $categories = \App\Models\Category::with(['menuItems' => function($query) use ($request) {
            $query->where('availability', true);
            if ($request->has('search')) {
                $searchTerm = $request->search;
                $query->where(function($q) use ($searchTerm) {
                    $q->where('name', 'like', '%' . $searchTerm . '%')
                      ->orWhere('description', 'like', '%' . $searchTerm . '%');
                });
            }
        }])->get();

        // Optional: Filter out empty categories if searching
        if ($request->has('search')) {
            $categories = $categories->filter(function($category) {
                return $category->menuItems->count() > 0;
            })->values();
        }

        return \Inertia\Inertia::render('DigitalMenu', [
            'categories' => $categories,
            'table_number' => $tableNumber,
            'table_status' => $tableStatus,
            'assistance_status' => $table->assistance_status,
            'assistance_requested_at' => optional($table->assistance_requested_at)->toISOString(),
            'filters' => $request->only(['search'])
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'category_id' => 'nullable|exists:categories,id',
            'availability' => 'boolean',
            'estimated_time' => 'nullable|integer|min:1',
            'image' => 'nullable|image|max:2048' // Validate image file
        ]);

        $validated['availability'] = $request->has('availability') ? $request->boolean('availability') : true;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('menu_images', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        \App\Models\MenuItem::create($validated);

        return redirect()->back()->with('success', 'Menu item created successfully.');
    }

    public function update(Request $request, \App\Models\MenuItem $item)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'category_id' => 'nullable|exists:categories,id',
            'availability' => 'boolean',
            'estimated_time' => 'nullable|integer|min:1',
            'image' => 'nullable|image|max:2048'
        ]);

        $validated['availability'] = $request->has('availability') ? $request->boolean('availability') : true;

        if ($request->hasFile('image')) {
            // Delete old image if it exists and is stored locally (optional, but good practice)
            if ($item->image_path && str_starts_with($item->image_path, '/storage/')) {
                $oldPath = str_replace('/storage/', '', $item->image_path);
                \Illuminate\Support\Facades\Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('image')->store('menu_images', 'public');
            $validated['image_path'] = '/storage/' . $path;
        }

        $item->update($validated);

        return redirect()->back()->with('success', 'Menu item updated successfully.');
    }
}
