import React from "react";
import youtube_icon from "../../assets/youtube_icon.png";
import twitter_icon from "../../assets/twitter_icon.png";
import instagram_icon from "../../assets/instagram_icon.png";
import facebook_icon from "../../assets/facebook_icon.png";
const Footer = () => {
  return (
    // <div>
    //  <div clsassName='flex justify-center space-x-6 bg-black py-6'>
    // <img src={youtube_icon} alt="YouTube" />
    // <img src={twitter_icon} alt="Twitter" />
    // <img src={instagram_icon} alt="Instagram" />
    // <img src={facebook_icon} alt="Facebook" />
    //   </div>
    //   <ul>
    //       <li>Audio Description</li>
    //       <li>Help Center  </li>
    //       <li>Gift Cards</li>
    //       <li>Media Center</li>
    //       <li>Investor Relations</li>
    //       <li>Jobs</li>
    //       <li>Terms of Use</li>
    //       <li>Privacy</li>
    //       <li>Legal Notices</li>
    //       <li>Cookie Preferences</li>
    //       <li>Corporate Information</li>
    //       <li>Contact Us</li>
    //   </ul>
    // </div>

    <div className="bg-black text-gray-400 px-6 py-8">
      {/* Social Icons */}
      <div className="flex justify-center space-x-6 mb-6">
        <img
          src={youtube_icon}
          alt="YouTube"
          className="w-6 h-6 cursor-pointer hover:opacity-80"
        />
        <img
          src={twitter_icon}
          alt="Twitter"
          className="w-6 h-6 cursor-pointer hover:opacity-80"
        />
        <img
          src={instagram_icon}
          alt="Instagram"
          className="w-6 h-6 cursor-pointer hover:opacity-80"
        />
        <img
          src={facebook_icon}
          alt="Facebook"
          className="w-6 h-6 cursor-pointer hover:opacity-80"
        />
      </div>

      {/* Footer Links */}
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-sm text-center sm:text-left">
        <li className="hover:text-white cursor-pointer">Audio Description</li>
        <li className="hover:text-white cursor-pointer">Help Center</li>
        <li className="hover:text-white cursor-pointer">Gift Cards</li>
        <li className="hover:text-white cursor-pointer">Media Center</li>
        <li className="hover:text-white cursor-pointer">Investor Relations</li>
        <li className="hover:text-white cursor-pointer">Jobs</li>
        <li className="hover:text-white cursor-pointer">Terms of Use</li>
        <li className="hover:text-white cursor-pointer">Privacy</li>
        <li className="hover:text-white cursor-pointer">Legal Notices</li>
        <li className="hover:text-white cursor-pointer">Cookie Preferences</li>
        <li className="hover:text-white cursor-pointer">
          Corporate Information
        </li>
        <li className="hover:text-white cursor-pointer">Contact Us</li>
      </ul>
      <p className="text-center mt-6 text-sm">
        © 2024 Netflix Clone. All rights reserved.
      </p>
    </div>
  );
};

export default Footer;
