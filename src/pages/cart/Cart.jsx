import React, { useContext } from "react";
import Layout from "../../Components/layout/Layout";
import ProductCard from "../../Components/product/ProductCard";
import { DataContext } from "../../Components/dataProvider/DataProvider";
import CurrencyFormat from "../../Components/currencyFormat/CurrencyFormat";
import { Link } from "react-router-dom";
import Classes from "./cart.module.css";
import { Type } from "../../utility/ActionType";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
function Cart() {
  const { state, dispatch } = useContext(DataContext);
  const { basket, user } = state;

  const total = basket?.reduce((amount, item) => {
    return item.price * item.amount + amount;
  }, 0);

  const increment = (item) => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item,
    });
  };
  const decrement = (id) => {
    dispatch({
      type: Type.REMOVE_FROM_BASKET,
      id,
    });
  };

  return (
    <Layout>
      <section className={Classes.container}>
        <div className={Classes.cart_container}>
          <h2>Hello</h2>
          <h3>Your shopping basket</h3>
          <hr />

          {basket?.length === 0 ? (
            <p>Oops! No items in your cart</p>
          ) : (
            basket?.map((item, i) => {
              return (
                <section key={item.id || i} className={Classes.cart_product}>
                  <ProductCard
                    product={item}
                    renderDesc={true}
                    renderAdd={false}
                    flex={true}
                  />
                  <div className={Classes.btn_container}>
                    <button
                      onClick={() => increment(item)}
                      className={Classes.btn}
                    >
                      <IoIosArrowUp size={30}/>
                    </button>
                    <span>{item.amount}</span>
                    <button
                      onClick={() => decrement(item.id)}
                      className={Classes.btn}
                    >
                      <IoIosArrowDown size={30}/>
                    </button>
                  </div>
                </section>
              );
            })
          )}
        </div>

        {basket?.length !== 0 && (
          <div className={Classes.subtotal}>
            <div>
              <p>Subtotal:({basket?.length} item) </p>
              <CurrencyFormat amount={total} />
              <span>
                <input type="checkbox" />
                <span>This order contain a gift</span>
              </span>
              <Link to="/payment">continue to checkout</Link>
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
}

export default Cart;
