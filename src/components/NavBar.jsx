import quillLogo from "../assets/quill-logo.png";
import { NavLink as RRNavLink } from "react-router-dom";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  NavbarText,
} from "reactstrap";

export default function NavBar() {
  return (
    <Navbar color="dark" dark sticky="top" expand="lg">
      <NavbarBrand tag={RRNavLink} to="/">
        <img
          src={quillLogo}
          alt="Logo"
          width="30"
          height="30"
          className="me-2"
        />
        Tabloid
      </NavbarBrand>

      <Nav navbar className="me-auto">
        <NavItem>
          <NavLink tag={RRNavLink} to="/" end>
            Home
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={RRNavLink} to="/explore">
            Explore
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={RRNavLink} to="/subscribed-posts">
            Subscribed Posts
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={RRNavLink} to="/my-posts">
            My Posts
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={RRNavLink} to="/user-profiles">
            User Profiles
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={RRNavLink} to="/categories">
            Categories
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink tag={RRNavLink} to="/tags">
            Tags
          </NavLink>
        </NavItem>
      </Nav>
      <NavbarText className="navbar-welcome">Welcome, User</NavbarText>
    </Navbar>
  );
}
