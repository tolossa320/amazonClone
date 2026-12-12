import React, { useContext, useEffect, useState } from "react";

import classes from "./order.module.css";
import Layout from "../../Components/layout/Layout";
import { db } from "../../utility/Firebase";
import { DataContext } from "../../Components/dataProvider/DataProvider";

import { collection, onSnapshot } from "firebase/firestore";
import ProductCard from "../../Components/product/ProductCard";

function Order() {
  const { state } = useContext(DataContext);
  const user = state?.user;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.uid) {
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const ordersRef = collection(db, "users", user.uid, "orders");

    const unsubscribe = onSnapshot(
      ordersRef,

      (snapshot) => {
        const fetchedOrders = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setOrders(fetchedOrders);
        setLoading(false);

        console.log("Logged-in UID:", user.uid);
        console.log("Fetched Orders:", fetchedOrders);
      },

      (error) => {
        console.error("Firestore error:", error);

        setError(error.message);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [user?.uid]);

  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.order_container}>
          <h2>View Your Orders</h2>

          {!user ? (
            <p>Please sign in to view your orders.</p>
          ) : loading ? (
            <p>Loading your orders...</p>
          ) : error ? (
            <p>Unable to load orders: {error}</p>
          ) : orders.length === 0 ? (
            <p>You have no orders yet.</p>
          ) : (
            orders.map((order) => (
              <div key={order.id}>
                <h3>Order ID: {order.id}</h3>

                <p>Payment Status: {order.paymentStatus}</p>

                <h4>Ordered Products</h4>

                {order.basket?.map((item, index) => (
                  <ProductCard product={item} key={item.id || index} />
                ))}
              </div>
            ))
          )}
        </div>
      </section>
    </Layout>
  );
}

export default Order;
