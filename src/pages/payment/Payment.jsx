import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../Components/layout/Layout";
import styles from "./styles.module.css";
import ProductCard from "../../Components/product/ProductCard";
import { DataContext } from "../../Components/dataProvider/DataProvider";
import { Type } from "../../utility/ActionType";
import { useElements, useStripe, CardElement } from "@stripe/react-stripe-js";
import { axiosInstance } from "../../Api/axios";
import { db } from "../../utility/Firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { ClipLoader } from "react-spinners";
function Payment() {
  // 1. Get basket and user from Context API
  const { state, dispatch } = useContext(DataContext);
  const { basket, user } = state;
  // 2. Initialize Stripe and navigation
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  // 3. Local component states
  const [cardError, setCardError] = useState("");
  const [processing, setProcessing] = useState(false);
  // 4. Calculate order total
  const total =
    basket?.reduce((sum, item) => {
      const quantity = Number(item.amount ?? item.quantity ?? 1);
      const price = Number(item.price ?? 0);

      return sum + price * quantity;
    }, 0) || 0;
  const totalItems =
    basket?.reduce((sum, item) => {
      return sum + Number(item.amount ?? item.quantity ?? 1);
    }, 0) || 0;
  // 5. Handle card input changes
  const handleChange = (event) => {
    setCardError(event.error?.message || "");
  };
  // 6. Handle payment submission
  const handlePayment = async (event) => {
    event.preventDefault();
    // Validate user
    if (!user?.uid) {
      setCardError("Please sign in before making a payment.");
      return;
    }
    // Validate basket
    if (!basket?.length || total <= 0) {
      setCardError("Your shopping basket is empty or invalid.");
      return;
    }
    // Validate Stripe
    if (!stripe || !elements) {
      setCardError("Payment system is still loading. Please try again.");
      return;
    }
    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setCardError("Please enter your card information.");
      return;
    }
    let paymentSucceeded = false;
    try {
      setProcessing(true);
      setCardError("");
      // STEP 1: Create Stripe PaymentIntent
      const response = await axiosInstance.post(
        `/payments/create?total=${Math.round(total * 100)}`,
      );
      const clientSecret = response.data?.client_secret;
      if (!clientSecret) {
        throw new Error("Unable to create payment intent.");
      }
      // STEP 2: Confirm card payment
      const { paymentIntent, error } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              email: user.email,
            },
          },
        },
      );
      if (error) {
        throw new Error(error.message);
      }
      // STEP 3: Verify payment status
      if (paymentIntent?.status !== "succeeded") {
        throw new Error("Your payment was not successful.");
      }
      paymentSucceeded = true;
      // STEP 4: Save order in Firestore
      await setDoc(doc(db, "users", user.uid, "orders", paymentIntent.id), {
        basket: basket,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        paymentId: paymentIntent.id,
        paymentStatus: "succeeded",
        created: serverTimestamp(),
      });
      // STEP 5: Empty basket only after order is saved
      dispatch({
        type: Type.EMPTY_BASKET,
      });
      // STEP 6: Navigate to order page
    } catch (error) {
      console.error("Payment error:", error);
      if (paymentSucceeded) {
        setCardError(
          "Your payment succeeded, but your order could not be saved. " +
            "Do not pay again. Please contact support with your payment ID.",
        );
      } else {
        setCardError(
          error.response?.data?.message ||
            error.message ||
            "Something went wrong. Please try again.",
        );
      }
    } finally {
      setProcessing(false);
    }
    navigate("/orders", {
      state: {
        msg: "Your order has been placed successfully!",
      },
    });
  };
  return (
    <Layout>
      <div className={styles.Payment_header}>Checkout ({totalItems}) items</div>
      <section className={styles.Payment}>
        {/* DELIVERY ADDRESS */}
        <div className={styles.flex}>
          <h3>Delivery Address</h3>
          <div>
            <div>{user?.email}</div>
            <div>123 React Lane</div>
            <div>Bole, Ethiopia</div>
          </div>
        </div>
        <hr />
        {/* REVIEW PRODUCTS */}
        <div>
          <h3>Review Items and Delivery</h3>
          <div>
            <div>
              {basket?.map((item, i) => (
                <ProductCard key={item.id || i} product={item} />
              ))}
            </div>
          </div>
        </div>
        <hr />
        {/* PAYMENT FORM */}
        <div className={styles.flex}>
          <h3>Payment Method</h3>
          <div className={styles.card_form}>
            <form onSubmit={handlePayment}>
              <label className={styles.card_label}>Credit or Debit Card</label>
              {cardError && (
                <small className={styles.card_error} role="alert">
                  {cardError}
                </small>
              )}
              <CardElement
                onChange={handleChange}
                options={{
                  hidePostalCode: true,
                }}
              />
              <div>
                <span className={styles.total}>
                  Order Total: ${total.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                className={styles.payment_btn}
                disabled={processing || !stripe || !elements}
              >
                {processing ? (
                  <div className={styles.processing}>
                    <ClipLoader color="#fff" size={20} />
                    <p>Please wait...</p>
                  </div>
                ) : (
                  "Pay Now"
                )}
              </button>
              <p className={styles.secure_message}>
                Your payment information is securely processed by Stripe.
              </p>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Payment;
