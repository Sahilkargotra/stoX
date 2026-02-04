import Link from "next/link";
import React from "react";
import NavItems from "./NavItems";
import UserDropdown from "./UserDropdown";

const Header = ({ user }: { user: User }) => {
  console.log("Header user:", user);
  return (
    <header className="sticky top-0 header">
      <div className="container header-wrapper">
        <Link href="/">
          <h1 className="logo">Stox</h1>
        </Link>
        <nav className="hidden sm:block">
          {/* <Link href="/about" className="nav-link">*/}
          <NavItems />
        </nav>
        <UserDropdown user={user} />
      </div>
    </header>
  );
};

export default Header;
