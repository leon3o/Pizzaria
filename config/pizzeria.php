<?php

return [

    'brand' => [
        'name' => "Papa's Pizzeria",
        'tagline' => 'Deluxe',
        'since' => 'Est. 1999',
    ],

    /*
    |--------------------------------------------------------------------------
    | Pizza Dough
    |--------------------------------------------------------------------------
    | The crust styles are taken from the game's crust assets (traditional,
    | crispy, thick, stuffed). "crust" is the crust ring width in the pizza's
    | 200x200 SVG viewBox, so the drawn sauce/cheese area shrinks accordingly.
    */
    'doughs' => [
        [
            'id' => 'traditional',
            'name' => 'Traditional',
            'note' => 'Adonan klasik, pinggiran sedang',
            'crust' => 18,
            'base' => '#e9b06a',
            'rim' => '#c8832f',
        ],
        [
            'id' => 'crispy',
            'name' => 'Crispy',
            'note' => 'Tipis dan renyah',
            'crust' => 11,
            'base' => '#eebb7a',
            'rim' => '#cf9245',
        ],
        [
            'id' => 'thick',
            'name' => 'Thick',
            'note' => 'Tebal, empuk, dan mengenyangkan',
            'crust' => 26,
            'base' => '#e5a85e',
            'rim' => '#bd7827',
        ],
        [
            'id' => 'stuffed',
            'name' => 'Stuffed Crust',
            'note' => 'Pinggiran berisi lelehan keju',
            'crust' => 32,
            'base' => '#e8ad62',
            'rim' => '#b96f1f',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Sauce & Cheese
    |--------------------------------------------------------------------------
    | "texture" picks the specks drawn on the sauce layer (herb, pepper, chili).
    | "toast" is the browned spot colour used when the cheese melts.
    */
    'sauces' => [
        [
            'id' => 'tomato',
            'name' => 'Saus Tomat',
            'note' => 'Marinara klasik dengan basil',
            'color' => '#b3271c',
            'accent' => '#8a1a12',
            'texture' => 'herb',
        ],
        [
            'id' => 'ranch',
            'name' => 'Ranch',
            'note' => 'Creamy dengan rempah gurih',
            'color' => '#f4ecd8',
            'accent' => '#d9cba9',
            'texture' => 'pepper',
        ],
        [
            'id' => 'spicy',
            'name' => 'Saus Pedas',
            'note' => 'Cabai merah yang membara',
            'color' => '#d43a17',
            'accent' => '#9c2408',
            'texture' => 'chili',
        ],
    ],

    'cheeses' => [
        [
            'id' => 'mozzarella',
            'name' => 'Mozzarella',
            'note' => 'Meleleh sempurna',
            'color' => '#f6e7bd',
            'accent' => '#e2ca8b',
            'toast' => '#d9b978',
        ],
        [
            'id' => 'cheddar',
            'name' => 'Cheddar',
            'note' => 'Gurih dan tajam',
            'color' => '#f0ab48',
            'accent' => '#d78a24',
            'toast' => '#b8742a',
        ],
        [
            'id' => 'parmesan',
            'name' => 'Parmesan',
            'note' => 'Aroma kuat, sedikit asin',
            'color' => '#f3e3a0',
            'accent' => '#dcc36a',
            'toast' => '#cdb96a',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Toppings
    |--------------------------------------------------------------------------
    | The standard topping roster from the game's topping bins. Every entry
    | maps to an SVG symbol named "tope-{id}" in resources/views/order.blade.php.
    | "max" is the full-pizza limit; half portions cap at 4, quarters at 3.
    | "size" is the piece diameter inside the 200x200 pizza viewBox.
    */
    'toppings' => [
        ['id' => 'pepperoni', 'name' => 'Pepperoni', 'max' => 8, 'size' => 17],
        ['id' => 'sausage', 'name' => 'Sosis', 'max' => 8, 'size' => 15],
        ['id' => 'mushroom', 'name' => 'Jamur', 'max' => 8, 'size' => 17],
        ['id' => 'onion', 'name' => 'Bawang Bombay', 'max' => 8, 'size' => 18],
        ['id' => 'bacon', 'name' => 'Bacon', 'max' => 8, 'size' => 19],
        ['id' => 'ham', 'name' => 'Ham', 'max' => 8, 'size' => 17],
        ['id' => 'greenpepper', 'name' => 'Paprika Hijau', 'max' => 8, 'size' => 17],
        ['id' => 'olive', 'name' => 'Zaitun Hitam', 'max' => 8, 'size' => 15],
        ['id' => 'tomato', 'name' => 'Tomat', 'max' => 8, 'size' => 16],
        ['id' => 'pineapple', 'name' => 'Nanas', 'max' => 8, 'size' => 16],
        ['id' => 'chicken', 'name' => 'Ayam', 'max' => 8, 'size' => 16],
        ['id' => 'jalapeno', 'name' => 'Jalapeño', 'max' => 8, 'size' => 15],
        ['id' => 'bananapepper', 'name' => 'Paprika Banana', 'max' => 8, 'size' => 16],
        ['id' => 'redpepper', 'name' => 'Paprika Merah', 'max' => 8, 'size' => 17],
        ['id' => 'spinach', 'name' => 'Bayam', 'max' => 8, 'size' => 18],
        ['id' => 'prosciutto', 'name' => 'Prosciutto', 'max' => 8, 'size' => 20],
    ],

];
