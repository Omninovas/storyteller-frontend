import { useState, useEffect } from "react";

const ProductDisplay = () => (
  <section>
    <div className="product">
      <div className="description">
        I want to buy this
      </div>
    </div>
    <form action="/create-checkout-session" method="POST">
      <button type="submit">
        Checkout
      </button>
    </form>
  </section>
);

const Message = ({ message }) => (
  <section>
    <p>{message}</p>
  </section>
);

export default function Payment() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Check to see if this is a redirect back from Checkout
    const query = new URLSearchParams(window.location.search);

    if (query.get("success")) {
      setMessage("Thank you for subscribing!");
    }

    if (query.get("canceled")) {
      setMessage(
        "Order canceled -- continue to eexplore our services and subscribe when you're ready."
      );
    }
  }, []);

  return message ? (
    <Message message={message} />
  ) : (
    <ProductDisplay />
  );
}