import React from "react";
import "./MobileMenu.scss";
import Button from "components/common/Button/Button";

export default function MobileMenu() {
  const handleMenuButtonClick = () => {
    const wrapper = document.getElementById("wrapper");

    if (window.innerWidth < 1200) {
      if (wrapper) {
        wrapper.classList.toggle("toggled");
      }
    }
  };

  return (
    <div className="mobile-menu-container d-lg-none">
      <div className="mobile-menu">
        <div className="d-flex w-100">
          <div className="flex-grow-1">
            <Button label="hi" secondary onClick={handleMenuButtonClick} />
          </div>
          <Button label="hi" secondary onClick={handleMenuButtonClick} />
        </div>
      </div>
    </div>
  );
}
