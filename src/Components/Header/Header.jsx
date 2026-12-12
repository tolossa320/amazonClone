import React, { useContext } from "react";
import classes from "./header.module.css";
import { CiSearch } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { IoLocationSharp } from "react-icons/io5";
import LowerHeader from "./LowerHeader";
import { Link } from "react-router-dom";
import { DataContext } from "../dataProvider/DataProvider";
import { auth } from "../../utility/Firebase";
function Header() {
  const { state, dispatch } = useContext(DataContext);
  const { basket, user } = state;

  const totalItem = basket?.reduce(
    (amount, item) => amount + (item.amount || 0),
    0,
  );
  return (
    <section className={classes.fixed}>
      <section className={classes.header_container}>
        {/* Logo + Location */}
        <div className={classes.logo_container}>
          {/* logo Image */}
          <Link to="/">
            <img
              src="https://www.commercerev.com/storage/2020/05/Amazon_Logo_white.png"
              alt="Amazon logo"
            />
          </Link>

          <div className={classes.delivery}>
            <IoLocationSharp />
            <p>Deliver to</p>
            <span>Ethiopia</span>
          </div>
        </div>
        {/* Search */}
        <div className={classes.search}>
          <select>
            <option>All</option>
          </select>

          <input type="text" placeholder="Search Amazon" />

          <CiSearch size={47} />
        </div>

        {/* Right Side */}
        <div className={classes.order_container}>
          {/* Language */}
          <div>
            <Link to="" className={classes.language}>
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/013/991/646/small/realistic-united-states-national-flag-vector.jpg"
                alt="Language"
              />
              <select>
                <option>EN</option>
              </select>
            </Link>
          </div>

          {/* Account */}
          <Link to={!user && "/auth"}>
            <div>
              {user ? (
                <>
                  <p>Hello {user?.email?.split("@")[0]}</p>
                  <span onClick={() => auth.signOut()}>Sign out</span>
                </>
              ) : (
                <>
                  <p>Hello, Sign In</p>
                  <span>Account & Lists</span>
                </>
              )}
            </div>
          </Link>

          {/* Orders */}
          <Link to="/orders">
            <div>
              <p>Returns</p>
              <span>& Orders</span>
            </div>
          </Link>

          {/* Cart */}
          <Link to="/cart" className={classes.cart}>
            <IoCartOutline />
            <span>{totalItem}</span>
          </Link>
        </div>
      </section>
      <LowerHeader />
    </section>
  );
}

export default Header;
