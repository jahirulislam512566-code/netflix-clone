import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import info_icon from "../../assets/info_icon.png";
import play_icon from "../../assets/play_icon.png";
import { TitleCards } from "../../components/TitleCards/TitleCards";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <div>
      <Navbar />

      <div className="relative">
        {/* Hero Banner */}
        <img
          src={hero_banner}
          alt="Hero Banner"
          className="w-full h-[60vh] object-cover sm:h-[70vh] md:h-[80vh]"
        />

        {/* Overlay Content */}
        <div className="absolute bottom-8 left-4 sm:left-8 md:left-16 text-white space-y-4 sm:space-y-6 max-w-xs sm:max-w-md md:max-w-lg">
          <img
            src={hero_title}
            alt="Hero Title"
            className="w-2/3 sm:w-1/2 md:w-1/3"
          />

          <p className="text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed">
            Watch your favorite shows and movies anytime, anywhere. Stream
            thousands of titles on Netflix.
          </p>

          {/* Buttons */}
          <div className="flex space-x-3 sm:space-x-4">
            <button className="bg-white text-black px-4 py-2 rounded-md hover:bg-[#edede666] transition-colors flex items-center">
              <img
                src={play_icon}
                alt="Play"
                className="inline-block w-5 h-5 mr-2"
              />
              Play
            </button>
            <button className="bg-gray-300 text-black px-4 py-2 rounded-md hover:bg-[#edede666] transition-colors flex items-center">
              <img
                src={info_icon}
                alt="Info"
                className="inline-block w-5 h-5 mr-2"
              />
              Info
            </button>
          </div>
        </div>
      </div>

      {/* TitleCards should be outside the hero banner */}
      <div className="px-4 mt-6">
        <TitleCards />
      </div>
      <div className=" px-4 mt-6">
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
        <TitleCards title={"Only on Netflix"} category={"popular"} />
        <TitleCards title={"Upcoming"} category={"upcoming"} />
        <TitleCards title={"Top Pics for you"} category={"now_playing"} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
