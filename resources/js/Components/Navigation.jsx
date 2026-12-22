export default function Navigation() {
  return (
    <ul id={"mainmenu"}>
<li><a className={"menu-item"} href={"/"}>Home</a></li>
<li><a className={"menu-item"} href={"/rooms"}>Rooms</a>
<ul>
<li><a className={"menu-item"} href={"/rooms"}>Rooms Default</a></li>
<li><a className={"menu-item new"} href={"/rooms/interactive"}>Interactive</a></li>
<li><a className={"menu-item"} href={"/rooms/list"}>Rooms List</a></li>
<li><a className={"menu-item"} href={"/rooms/split"}>Rooms Split</a></li>
<li><a className={"menu-item"} href={"/rooms/slider"}>Rooms Slider</a></li>
<li><a className={"menu-item"} href={"/room/standard-room"}>Single Room</a></li>
</ul>
</li>
<li><a className={"menu-item"} href={"/reservation"}>Reservation</a></li>
<li><a className={"menu-item"} href={"#"}>Pages</a>
<ul>
<li><a className={"menu-item"} href={"/about"}>About Us</a></li>
<li><a className={"menu-item"} href={"/facilities"}>Facilities</a></li>
<li><a className={"menu-item"} href={"/offers"}>Offers</a></li>
<li><a className={"menu-item"} href={"/gallery"}>Gallery</a></li>
<li><a className={"menu-item"} href={"/gallery/carousel"}>Gallery Carousel</a></li>
<li><a className={"menu-item"} href={"/testimonials"}>Testimonials</a></li>
</ul>
</li>
<li><a className={"menu-item"} href={"/blog"}>Blog</a></li>
<li><a className={"menu-item"} href={"/contact"}>Contact</a></li>
</ul>
  );
}
