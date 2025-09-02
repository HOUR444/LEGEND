import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaTelegram } from "react-icons/fa";
import { SiGoogleplay, SiAppstore } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Section */}
        <div>
          <h3 className="font-bold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-400">
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Cinemas</li>
          </ul>
        </div>

        {/* More Section */}
        <div>
          <h3 className="font-bold mb-4">More</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Promotions</li>
            <li>News & Activity</li>
            <li>My Ticket</li>
            <li>Terms & Conditions</li>
            <li>Privacy & Policy</li>
          </ul>
        </div>

        {/* Download + Social */}
        <div>
          <h3 className="font-bold mb-4">Download Our App</h3>
          <div className="flex gap-2">
            <SiGoogleplay className="text-3xl" />
            <SiAppstore className="text-3xl" />

          </div>
          <h3 className="font-bold mt-6 mb-4">Follow Our Social Media</h3>
          <div className="flex gap-3">
            <FaFacebookF className="text-xl" />
            <FaInstagram className="text-xl" />
            <FaYoutube className="text-xl" />
            <FaTiktok className="text-xl" />
            <FaTelegram className="text-xl" />
          </div>
        </div>

        {/* Payment Section */}
        <div>
          <h3 className="font-bold mb-4">Payment</h3>
          <div className="flex flex-col gap-2 text-gray-400">
            <span>ABA PAYWAY</span>
            <span>VISA</span>
            <span>MasterCard</span>
          </div>
        </div>
      </div>

      {/* Footer bottom text */}
      <div className="text-center text-gray-500 mt-8">
        All rights reserved ® 2023
      </div>
    </footer>
  );
}
