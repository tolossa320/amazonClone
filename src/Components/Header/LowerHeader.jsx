import React from "react";
import classes from "./header.module.css";
import { IoMenuSharp } from "react-icons/io5";
function LowerHeader() {
  return (
    <div className={classes.lower_container}>
      <ul>
        <li>
          <IoMenuSharp />
          <p>All</p>
        </li>
        <li>Today's Deals</li>
        <li>Gift Cards</li>
        <li>Sell</li>
        <li>Registry</li>
        <li>Prime Video</li>
        <li>Customer Service</li>
      </ul>
    </div>
  );
}

export default LowerHeader;
