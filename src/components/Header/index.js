import "./index.css";
import { TiSocialFacebook } from "react-icons/ti";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const NavBar = () => {
  return (
    <nav className="flex flex-row p-[20px] w-100 justify-between">
      <div className="flex flex-col justify-center items-center">
        <img src="" alt="logo" />
      </div>
      <ul className="flex flex-row justify-center items-center navs-list gap-3">
        <li>
          <button className="flex flex-col justify-center items-center text-grey-600 hover:text-red-600 bg-transparent">
            Home
          </button>
        </li>
        <li>
          <button className="flex flex-col justify-center items-center text-grey-600 hover:text-red-600 bg-transparent">
            Recipes
          </button>
        </li>
        <li>
          <button className="flex flex-col justify-center items-center text-grey-600 hover:text-red-600 bg-transparent">
            Blog
          </button>
        </li>
        <li>
          <button className="flex flex-col justify-center items-center text-grey-600 hover:text-red-600 bg-transparent">
            Contact
          </button>
        </li>
        <li>
          <button className="flex flex-col justify-center items-center text-grey-600 hover:text-red-600 bg-transparent">
            About us
          </button>
        </li>
      </ul>
      <div className="flex flex-row justify-between items-center gap-3">
        <TiSocialFacebook />
        <FaTwitter />
        <FaInstagram />
      </div>
    </nav>
  );
};

export default NavBar;
