<?php

namespace App\Http\Controllers\Rivora;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    private function page(string $name, string $title, array $props = [])
    {
        return Inertia::render('Rivora/Pages/' . $name, array_merge(['pageTitle' => $title], $props));
    }

    public function homeOne() { return $this->page('HomeOne', 'Rivora - Homepage 1', ['rooms' => Room::where('is_active', true)->orderBy('sort_order')->get()]); }
    public function home() { return $this->homeOne(); }
    public function homeTwo() { return $this->page('HomeTwo', 'Rivora - Homepage 2'); }
    public function homeFour() { return $this->page('HomeFour', 'Rivora - Homepage 4'); }
    public function homeFive() { return $this->page('HomeFive', 'Rivora - Homepage 5'); }
    public function about() { return $this->page('About', 'About Rivora'); }
    public function facilities() { return $this->page('Facilities', 'Hotel Facilities'); }
    public function rooms() { return $this->page('Rooms', 'Our Rooms', ['rooms' => Room::where('is_active', true)->orderBy('sort_order')->get()]); }
    public function roomsInteractive() { return $this->page('RoomsInteractive', 'Interactive Rooms'); }
    public function roomsList() { return $this->page('RoomsList', 'Rooms List'); }
    public function roomsSplit() { return $this->page('RoomsSplit', 'Rooms Split'); }
    public function roomsSlider() { return $this->page('RoomsSlider', 'Rooms Slider'); }
    public function roomSingle(?string $slug = null) {
        $room = $slug ? Room::where('slug', $slug)->where('is_active', true)->firstOrFail() : null;
        return $this->page('RoomSingle', $room?->name ?? 'Room Details', ['room' => $room]);
    }
    public function reservation(Request $request) {
        return $this->page('Reservation', 'Make a Reservation', [
            'rooms' => Room::where('is_active', true)->orderBy('sort_order')->get(['id', 'name', 'slug', 'price_per_night', 'currency']),
            'selectedRoomSlug' => $request->query('room'),
            'selectedCheckIn' => $request->query('check_in'),
            'selectedCheckOut' => $request->query('check_out'),
            'selectedAdults' => (int) $request->query('adults', 1),
            'selectedChildren' => (int) $request->query('children', 0),
            'selectedRoomsCount' => (int) $request->query('rooms_count', 1),
        ]);
    }
    public function gallery() { return $this->page('Gallery', 'Gallery'); }
    public function galleryCarousel() { return $this->page('GalleryCarousel', 'Gallery Carousel'); }
    public function testimonials() { return $this->page('Testimonials', 'Guest Testimonials'); }
    public function blog() { return $this->page('Blog', 'Blog & News'); }
    public function blogSingle(string $slug) { return $this->page('BlogSingle', 'Blog Article', ['slug' => $slug]); }
    public function offers() { return $this->page('Offers', 'Special Offers'); }
    public function offerSingle(string $slug) { return $this->page('OfferSingle', 'Special Offer', ['slug' => $slug]); }
    public function contact() { return $this->page('Contact', 'Contact Rivora'); }
}
