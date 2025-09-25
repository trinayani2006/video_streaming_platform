import React, { useState } from "react";
import "./Subscription.css";
import { useNavigate } from "react-router-dom";

const Subscription = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });
  const [upiId, setUpiId] = useState("");
  const [ethAddress, setEthAddress] = useState("");

  const handleCardChange = (e) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (paymentMethod === "card") {
      alert(`Card payment successful: ending ${cardDetails.number.slice(-4)}`);
    } else if (paymentMethod === "upi") {
      alert(`UPI payment successful: ${upiId}`);
    } else if (paymentMethod === "eth") {
      alert(`ETH payment successful: ${ethAddress}`);
    }
    navigate("/movies");
  };

  return (
    <div className="subscription-container">
      <h1>Subscribe to Watch Movies</h1>
      <p>Choose a payment method to unlock premium content.</p>

      <div className="payment-methods">
        <button
          className={paymentMethod === "card" ? "active" : ""}
          onClick={() => setPaymentMethod("card")}
        >
          Credit/Debit Card
        </button>
        <button
          className={paymentMethod === "upi" ? "active" : ""}
          onClick={() => setPaymentMethod("upi")}
        >
          Online Payment
        </button>
        <button
          className={paymentMethod === "eth" ? "active" : ""}
          onClick={() => setPaymentMethod("eth")}
        >
          Ethereum
        </button>
      </div>

      <form onSubmit={handlePayment} className="payment-form">
        {paymentMethod === "card" && (
          <>
            <input
              type="text"
              name="name"
              placeholder="Cardholder Name"
              value={cardDetails.name}
              onChange={handleCardChange}
              required
            />
            <input
              type="text"
              name="number"
              placeholder="Card Number"
              value={cardDetails.number}
              onChange={handleCardChange}
              required
            />
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              value={cardDetails.expiry}
              onChange={handleCardChange}
              required
            />
            <input
              type="text"
              name="cvv"
              placeholder="CVV"
              value={cardDetails.cvv}
              onChange={handleCardChange}
              required
            />
          </>
        )}

        {paymentMethod === "upi" && (
          <>
            <input
              type="text"
              placeholder="Enter your UPI ID (PhonePe / GooglePay / Paytm)"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              required
            />
          </>
        )}

        {paymentMethod === "eth" && (
          <input
            type="text"
            placeholder="Enter your Ethereum wallet address"
            value={ethAddress}
            onChange={(e) => setEthAddress(e.target.value)}
            required
          />
        )}

        <button type="submit" className="subscribe-button">
          Pay & Subscribe
        </button>
      </form>
    </div>
  );
};

export default Subscription;
