import { useEffect } from "react";
import { create } from "zustand";

type MenuToggleState = {
  isToggled: boolean;
  toggle: () => void;
};

const useMenuToggle = create<MenuToggleState>((set) => ({
  isToggled: false,
  toggle: () => set((state: any) => ({ isToggled: !state.isToggled })),
}));

const useMenuToggleWithEffect = () => {
  const { isToggled, toggle } = useMenuToggle();

  useEffect(() => {
    const menuToggle = document.getElementById("menu-toggle");
    const wrapper = document.getElementById("wrapper");

    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      if (wrapper) {
        wrapper.classList.toggle("toggled");
      }
    };

    if (menuToggle) {
      menuToggle.addEventListener("click", handleClick);
    }

    return () => {
      if (menuToggle) {
        menuToggle.removeEventListener("click", handleClick);
      }
    };
  }, []);

  return { isToggled, toggle };
};

export default useMenuToggleWithEffect;
