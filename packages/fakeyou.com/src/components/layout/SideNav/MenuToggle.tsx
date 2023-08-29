import React from "react";
import useMenuToggleWithEffect from "hooks/useMenuToggle/useMenuToggle";

const MenuToggle: React.FC = () => {
  const { isToggled } = useMenuToggleWithEffect();

  return (
    <div>
      <button id="menu-toggle">Toggle Menu</button>
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        {/* Your content here */}
      </div>
    </div>
  );
};

export default MenuToggle;
