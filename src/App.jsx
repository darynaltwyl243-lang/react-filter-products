import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Products from "./components/Products.jsx";
import { toast, ToastContainer } from "react-toastify";
import en from "./locales/en.js";
import ar from "./locales/ar.js";

const App = () => {

  /**
   *  CART DETAILS
   */
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const total = cart.reduce((sum,item) => sum + item.price,0);
  const isCartFull = total >= 1000;

  const handleAddToCart = (product) => {
    if(isCartFull){
      toast.warning(t.toast.full);
      return;
    }

    if (cart.some((item) => item.id === product.id)) {
      toast.warning(t.toast.exists);
      return;
    }

    setCart((cart) => [...cart, product]);
    toast.success(t.toast.added);
  };

  const handleDeleteProduct = (id) => {
    setCart((cart) => cart.filter((item) => item.id !== id));
    toast.success(t.toast.deleted);
  };

  const handleCheckout = () => {
    toast.success(t.toast.checkout);
    setCart([]);
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
  if (isCartFull) {
    toast.warning(t.toast.full);
  }
}, [isCartFull]);



  /**
   * DARK MODE , LIGHT MODE
   */

  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "true";
  });

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(isDark));
  }, [isDark]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);


  /**
   * LANGUAGE
   */

  const [language , setLanguage] = useState(() => {
    return JSON.parse(localStorage.getItem("lang")) || "en";
  })

  const handleToggleLang = () => {
    setLanguage((prev) => prev == "en" ? "ar" : "en")
  };

  useEffect(() => {
    localStorage.setItem("lang" , JSON.stringify(language));
    document.documentElement.lang = language;
    document.documentElement.dir = language == "ar" ? "rtl" : "ltr" ;

  }, [language])

  const translation = {en , ar} ;
  const t = translation[language];


  return (
    <div>
      <ToastContainer />

      <Header
        cart={cart}
        handleDeleteProduct={handleDeleteProduct}
        handleCheckout={handleCheckout}
        isDark={isDark}
        handleToggleTheme={handleToggleTheme}
        language ={language}
        handleToggleLang={handleToggleLang}
        t={t}
      />

      <Hero t={t} />

      <Products handleAddToCart={handleAddToCart}   t={t} isCartFull={isCartFull}/>

      <Footer t={t}/>
    </div>
  );
};

export default App;
