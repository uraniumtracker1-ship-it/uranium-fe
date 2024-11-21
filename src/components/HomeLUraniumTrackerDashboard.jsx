import React from "react";
import { Link } from "react-router-dom";
import { FaCrown } from "react-icons/fa";
import { BsLightbulb } from "react-icons/bs";
import { AiOutlineSetting } from "react-icons/ai";
import { FaNewspaper } from "react-icons/fa6";
import { AiOutlineTransaction } from "react-icons/ai";
import { LuCrown } from "react-icons/lu";
import { IoNewspaperOutline } from "react-icons/io5";

const HomeLUraniumTrackerDashboard = () => {
  const features = [
    {
      title: "Uranium Stock Screener",
      icon: <LuCrown className="w-6 h-6 text-green-600" />,
      description: [
        "Use our Uranium Stock screener to find suitable Uranium stocks",
        "Search by Jurisdiction, stock exchange, marketcap",
      ],
      link: "/investments?tab=investment",
    },
    {
      title: "Uranium News",
      icon: <IoNewspaperOutline className="w-6 h-6 text-green-600" />,
      description: [
        "Stay ahead with up to date Uranium News",
        "Track most recent press releases on all Uranium stocks",
      ],
      link: "/news",
    },
    {
      title: "Track Insider Transactions",
      icon: <AiOutlineSetting className="w-6 h-6 text-green-600" />,
      description: [
        "See if insiders are buying or selling your uranium stocks",
        "See recent insider trades so you can stay ahead of the game",
      ],
      link: "/investments?tab=insiderTransactions",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-green/10 to-green/5 p-8">
      <div className="flex flex-col md:flex-row gap-8 min-h-[250px] frank">
        {/* Left Section - Subscription */}
        <div className="md:w-2/6 bg-green/25 p-8 rounded-lg flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-6">
              Stay ahead with real-time uranium news, price and analysis
            </h1>
            <p className="text-sm text-gray-700 mb-8">
              Sign up for Uranium Tracker's All Access to gain Access to Uranium
              Tracker's full suite of research tools
            </p>
          </div>
          <a href="/signup" className="bg-yellow-400 hover:bg-yellow-500 text-center  font-bold py-3 px-6 rounded w-full text-sm">
            SUBSCRIBE TODAY
          </a>
        </div>

        {/* Right Section - Feature Cards */}
        <div className="md:w-3/4 grid md:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="group hover:no-underline"
            >
              <div className="bg-white p-6 py-12 pb-16 rounded-lg  flex flex-col justify-between h-full transition-all duration-300  hover:-translate-y-1">
                <div>
                  <div className="flex justify-center mb-4 bg-green/25 rounded-full w-14 h-14 mx-auto items-center group-hover:bg-green-50 transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-4 text-center group-hover:text-green-600 transition-colors">
                    {feature.title}
                  </h3>
                  <ul className="space-y-3">
                    {feature.description.map((item, i) => (
                      <li key={i} className="text-gray-600 text-sm flex">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeLUraniumTrackerDashboard;
