import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";
import lightlogo from "../assets/ourfriend-light.png";

const Footer = () => {
  return (
    <footer className="bg-black text-white  mt-16">
      <div className="container mx-auto py-12 px-6 grid md:grid-cols-4 gap-8">
        <section>
          <img src={lightlogo} className="h-20 " alt="light logo" />
          <p className="text-sm leading-relaxed mb-5">
            Our Friend Hospital is a state of the art Medical Facility that
            believes in the power of diagnosis before treatment.{" "}
          </p>
          <div className="flex flex-wrap gap-3 text-white">
            {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
              <span
                key={i}
                className="border rounded-full p-3 hover:bg-blue-500  transition cursor-pointer"
              >
                <Icon size={14} />
              </span>
            ))}
          </div>
        </section>

        <section>
          <h4 className="text-lg font-semibold mb-4"> Our Location</h4>
          <p className="mb-2">
            10 Adepitan St, Ojodu, Lagos 101232, Lagos, Nigeria
          </p>
          <p className="mb-2">info@ourfriendhospital.com</p>
          <p className="mb-2">+234 8023 311 868</p>
        </section>

        <section>
          <h4 className="text-lg font-semibold mb-4">About</h4>
          <ul className="space-y-2">
            <li><a href="/about">About OFH</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/news">Blog</a></li>
            <li><a href="/hmo">HMO</a></li>
          </ul>
        </section>
        <section>
          <h4 className="text-lg font-semibold mb-4">Discover</h4>
          <ul className="space-y-2">
            <li><a href="/contact">Help Center</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="/faqs">FAQs</a></li>
            <li><a href="/sitemap">Sitemap</a></li>
            
          </ul>
        </section>
      </div>

      <div
        className="container mx-auto border-t py-5 px-6  flex justify-between items-center text-sm">
        <p>
          &copy; {new Date().getFullYear()} Our Friend Hospital. All rights
          reserved.
        </p>

        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className=" text-sm bg-blue-400 text-white p-3 rounded-full hover:bg-amber-600 transition hover:text-black">
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
