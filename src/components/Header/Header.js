import "./Header.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

import mealsImg from "../../components/assets/meals.jpg";
const Header = () => {
  return (
    <>
      <header className="header-title">
        <div className="logo">
          <h1>React Meals</h1>
        </div>
        <div className="cart">
          <p>
            <FontAwesomeIcon icon={faCartShopping} /> Your Cart
          </p>
        </div>
      </header>

      <div className="main-image">
        <img src ={mealsImg} alt="A table full of delicious meals"/>
      </div>
    </>
  );
};

export default Header;
