import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaTiktok,
} from "react-icons/fa";

function Footer({t}) {
  return (
    <footer className="bg-forest text-cream mt-20">
      <div className="max-w-7xl mx-auto px-8 pt-14 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
 
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold tracking-wider">
              forma<span className="text-copper">.</span>
            </h2>

            <p className="text-cream/60 text-sm leading-7 mt-5 max-w-sm">
              {t.footer.description}
            </p>

            <div className="flex gap-3 mt-6">
              <a href="#" aria-label="Instagram" className="border border-cream/20 p-3 rounded-full hover:bg-copper hover:border-copper transition">
                <FaInstagram size={18} />
              </a>

              <a href="#" aria-label="Facebook" className="border border-cream/20 p-3 rounded-full hover:bg-copper hover:border-copper transition">
                <FaFacebookF size={18} />
              </a>

              <a href="#" aria-label="Pinterest" className="border border-cream/20 p-3 rounded-full hover:bg-copper hover:border-copper transition">
                <FaPinterestP size={18} />
              </a>

              <a href="#" aria-label="TikTok" className="border border-cream/20 p-3 rounded-full hover:bg-copper hover:border-copper transition">
                <FaTiktok size={18} />
              </a>
            </div>
          </div>

 
          <div>
            <h3 className="font-semibold text-lg mb-6">
              {t.footer.explore}
            </h3>

            <ul className="space-y-4 text-sm text-cream/60">
              <li>
                <a href="#home" className="hover:text-copper transition">
                  {t.footer.home}
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-copper transition">
                  {t.footer.shop}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-copper transition">
                  {t.footer.about}
                </a>
              </li>
            </ul>
          </div>

     
          <div>
            <h3 className="font-semibold text-lg mb-6">
              {t.footer.support}
            </h3>

            <ul className="space-y-4 text-sm text-cream/60">
              <li>
                <a href="#contact" className="hover:text-copper transition">
                  {t.footer.contact}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-copper transition">
                  {t.footer.faq}
                </a>
              </li>
              <li>
                <a href="#shipping" className="hover:text-copper transition">
                  {t.footer.shipping}
                </a>
              </li>
            </ul>
          </div>

        </div>
 
        <div className="border-t border-cream/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-xs text-cream/50 text-center">
            © {new Date().getFullYear()} forma. {t.footer.rights}
          </p>

          <p className="text-xs text-cream/50">
            {t.footer.tagline}
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;


