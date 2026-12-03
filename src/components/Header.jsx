import { ShoppingCart, Sun, Moon } from "lucide-react";
import { useState, useRef , useEffect } from "react";

function Header({
  cart,
  handleDeleteProduct,
  handleCheckout,
  isDark,
  handleToggleTheme,
  language,
  handleToggleLang,
  t
  
}) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const total = cart.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  const cartRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if(cartRef.current && !cartRef.current.contains(e.target)) {
        setIsCartOpen(false);
      }
    };

    document.addEventListener("mousedown" , handleClickOutside);
  })

  return (
    <header className="flex items-center justify-between px-8 py-5 border-b border-main/20 sticky top-0 z-50 bg-cream">
      <a href="#home" className="text-2xl font-bold">
        forma.
      </a>

      <nav className="flex gap-6">
        <a href="#home" className="relative group">
          {t.header.home}
          <span className="absolute w-0 h-[2px] bg-main/90 -bottom-2 left-0 group-hover:w-full duration-100 transition-all"></span>
        </a>
        <a href="#products" className="relative group">
          {t.header.products}
          <span className="absolute w-0 h-[2px] bg-main/90 -bottom-2 left-0 group-hover:w-full duration-100 transition-all"></span>
        </a>
        <a href="#about" className="relative group">
          {t.header.about}
          <span className="absolute w-0 h-[2px] bg-main/90 -bottom-2 left-0 group-hover:w-full duration-100 transition-all"></span>
        </a>
      </nav>

      <div className="flex items-center gap-5">
        <div className="bg-cream w-6 h-6 flex items-center justify-center rounded-full">
          <button className="cursor-pointer hover:text-cream-100 transition duration-300"
          onClick={handleToggleLang}>
            {language == "ar" ? "EN" : "AR"}
          </button>
        </div>

        <button className="cursor-pointer"
        onClick={handleToggleTheme}>
          {isDark ? <Sun size={20} />: <Moon size={20} />} 
           
        </button>


        <div className="relative" ref={cartRef}>
          <button
            className="relative cursor-pointer"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {cart.length}
            </span>
          </button>

          {isCartOpen && (
            <div className="absolute top-full mt-3 bg-card w-[450px] max-h-[450px] overflow-y-auto right-0 p-4 z-50 shadow-lg rounded-xl">
              <h3 className="text-forest mt-3 font-semibold">{t.header.cart}</h3>

              {cart.length === 0 ? (
                <p className="text-gray-500 py-4 dark:text-gray-300">{t.header.emptyCart}</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 py-3 border-b border-forest/10 dark:border-white/10"
                  >
                    <div className="w-16 h-16 shrink-0 bg-cream rounded-lg p-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-forest font-medium text-sm line-clamp-2">
                        {item.title}
                      </p>

                      <p className="text-copper font-semibold text-sm mt-1">
                        ${item.price}
                      </p>
                    </div>

                    <button
                      className="text-[13px] text-red-500 font-semibold cursor-pointer hover:text-red-400 transition duration-200"
                      onClick={() => handleDeleteProduct(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
              <div className="my-3 flex items-center gap-3">
                <span className="font-semibold dark:text-cream">Total:</span>
                <span className="text-forest/80 dark:text-cream/80">${total.toFixed(2)}</span>
              </div>

              {cart.length > 0 && (
                <button
                  className="bg-checkout text-checkoutText w-full px-4 py-3 mt-4 font-semibold rounded-lg cursor-pointer transition-all hover:bg-checkout/90 duration-200"
                  onClick={handleCheckout}
                >
                  {t.header.checkout}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;




