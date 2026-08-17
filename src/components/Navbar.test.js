import React from "react";
import { render, screen } from "@testing-library/react";
import Navbar from "./Navbar";
import "@testing-library/jest-dom";

describe("Navbar Component", () => {
  test("renders the brand name correctly", () => {
    render(<Navbar />);
    const brandElement = screen.getByText(/KAON Professional/i);
    expect(brandElement).toBeInTheDocument();
    expect(brandElement).toHaveAttribute("href", "/");
  });

  test("renders navigation links with correct hrefs", () => {
    render(<Navbar />);
    const links = [
      { text: "HOME", href: "/" },
      { text: "ABOUT US", href: "#about" },
      { text: "SHOP", href: "#shop" },
      { text: "MEDIA", href: "#media" },
      { text: "CONTACT US", href: "#contact" },
    ];

    links.forEach(({ text, href }) => {
      const linkElement = screen.getByText(text);
      expect(linkElement).toBeInTheDocument();
      expect(linkElement).toHaveAttribute("href", href);
    });
  });

  test("renders navigation icons", () => {
    const { container } = render(<Navbar />);
    const searchIcon = container.querySelector(".fa-search");
    const userIcon = container.querySelector(".fa-user");
    const cartIcon = container.querySelector(".fa-shopping-cart");

    expect(searchIcon).toBeInTheDocument();
    expect(userIcon).toBeInTheDocument();
    expect(cartIcon).toBeInTheDocument();
  });

  test("renders the mobile toggle button", () => {
    const { container } = render(<Navbar />);
    const toggleButton = screen.getByLabelText("Toggle navigation");
    expect(toggleButton).toBeInTheDocument();
    expect(toggleButton).toHaveClass("navbar-toggler");

    const menuIcon = container.querySelector(".bx-menu");
    expect(menuIcon).toBeInTheDocument();
  });
});
