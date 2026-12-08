import { NavLink } from "react-router";
function Header() {
  return (
    <div className="flex justify-between items-center py-2">
      <h1 className="text-white font-bold text-xl">
        {" "}
        <NavLink to="/" end>
          Wish Dice{" "}
        </NavLink>
      </h1>
      <p className="text-gold text-base">
        {" "}
        <NavLink to="/wishes" end>
          My wish{" "}
        </NavLink>{" "}
      </p>
    </div>
  );
}

export default Header;
