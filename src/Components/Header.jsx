import {
  Dropdown,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { Link, useLocation } from "react-router-dom";

import logo from "../assets/ourfriend-logo.png";

function Header() {

  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    
    <>
      <header className="bg-blue-500 text-white text-sm">
        <div className="container mx-auto px-4 py-2 flex flex-col sm:flex-row  justify-between items-center">
          <span>10 Adepitan St, Ojodu, Lagos 101232, Lagos, Nigeria</span>
          <span> +234 8023 311 868</span>
        </div>
      </header>
      <Navbar fluid rounded className="shadow-2xl shadow-black/60">
        <NavbarBrand as={Link} to="/">
          <img src={logo} className="mr-3 h-8 sm:h-9" alt="Our Friend" />
        </NavbarBrand>
        <NavbarToggle />
        <NavbarCollapse>
          <NavbarLink as={Link} to="/" active={isActive("/")}>
            Home
          </NavbarLink>
          <Dropdown inline label="About" >
            <DropdownItem as={Link} to="/about" active={isActive("/about")}>
              About Us
            </DropdownItem>
            <DropdownItem as={Link} to="/about">
              Founder
            </DropdownItem>
            <DropdownItem as={Link} to="/about">
              Medical Team
            </DropdownItem>
          </Dropdown>

          <NavbarLink as={Link} to="/services" active={isActive("/services")}>Services</NavbarLink>
          <NavbarLink as={Link} to="/news" active={isActive("/news")}>News</NavbarLink>
          <NavbarLink as={Link} to="/contact" active={isActive("/contact")}>Contact</NavbarLink>
          <NavbarLink to="/appointment" className="inline-block bg-amber-600 hover:bg-blue-500 rounded px-6 py-4">Book an Appointment</NavbarLink>
        </NavbarCollapse>
      </Navbar>
    </>
  );
}
export default Header;
