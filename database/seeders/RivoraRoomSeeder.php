<?php

namespace Database\Seeders;

use App\Models\Room;
use Illuminate\Database\Seeder;

class RivoraRoomSeeder extends Seeder
{
    public function run(): void
    {
        $rooms = [
            ['Standard Room','standard-room',2,0,28,119,'images/rooms/1.webp','A thoughtfully designed room for solo travelers and couples, featuring modern comfort, calming interiors, and all essential amenities.'],
            ['Superior Room','superior-room',2,1,32,129,'images/rooms/2.webp','A spacious and refined room with elevated decor, flexible sleeping arrangements, and a comfortable work area for both leisure and business stays.'],
            ['Executive Room','executive-room',2,1,38,149,'images/rooms/3.webp','An elegant executive room offering extra space, premium furnishings, refined bathrooms, and a relaxing atmosphere with scenic hotel views.'],
            ['Premium Suite','premium-suite',4,2,50,179,'images/rooms/4.webp','A generous premium suite for families or guests seeking more space, with separate relaxation areas, flexible bedding, and thoughtful amenities.'],
            ['Family Suite','family-suite',4,2,55,229,'images/rooms/5.webp','A welcoming family suite with generous living space, multiple bedding options, comfortable seating, and convenient facilities for a relaxed group stay.'],
            ['Luxury Suite','luxury-suite',4,2,65,309,'images/rooms/6.webp','Our most refined suite, combining luxurious living space, premium bedding, elegant dining areas, and an exceptional guest experience.'],
        ];
        Room::whereNotIn('slug', array_column($rooms, 1))->update(['is_active' => false]);

        foreach ($rooms as $index => [$name,$slug,$adults,$children,$size,$price,$image,$description]) {
            Room::updateOrCreate(['slug' => $slug], [
                'name'=>$name, 'description'=>$description, 'max_adults'=>$adults, 'max_children'=>$children,
                'size_sqft'=>$size, 'price_per_night'=>$price, 'currency'=>'USD',
                'inventory'=>5, 'image'=>$image, 'is_active'=>true, 'sort_order'=>$index,
            ]);
        }
    }
}
