import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import YearCalendar from "../components/YearCalendar";
import UraniumLiveSpotPrice from "../components/UraniumLiveSpotPrice";
import axios from "axios";
import { CALENDAR_EVENTS } from "../api/uraniumAPI";
import SEO from "../components/SEO";

const Calendar = () => {
  const [data, setData] = useState([]); // State for calendar data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [selectedYear, setSelectedYear] = useState(2025); // State for the selected year

  // API endpoint to fetch calendar data (replace with your actual endpoint)
  const API_URL = CALENDAR_EVENTS;

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_URL);
        setData(response.data); // Store the fetched data
      } catch (error) {
        setError(error); // Store error if the API call fails
      } finally {
        setLoading(false); // Set loading to false after fetching data
      }
    };

    fetchData();
  }, []); // Empty dependency array means it runs once when the component mounts

  if (loading) {
    return <Loader />; // Show loading spinner while data is being fetched
  }

  if (error) {
    return <div>Error: {error.message}</div>; // Show error message if the API call fails
  }

  // Filter events based on the selected year
  const filteredEvents = data.filter((event) =>
    event.date.includes(selectedYear)
  );

  return (
    <>
      <SEO
        title="Uranium Events Calendar | Stay Updated on Key Industry Events"
        description="Track upcoming uranium industry events, conferences, and key market dates. Stay informed with the latest nuclear and uranium-related events."
        keywords="Uranium events, Nuclear conferences, Industry calendar, Uranium market events, Webinars, Investor meetings, Nuclear energy summits"
        url="https://uranium-light.netlify.app/calendar"
      />

      <Navbar />
      <UraniumLiveSpotPrice />
      <div className="px-6 md:px-20 ">
        {/* Pass selectedYear and setSelectedYear to YearCalendar */}
        <YearCalendar
          calendarData={filteredEvents}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear} // Pass state change function
        />
      </div>
      <Footer />
    </>
  );
};

export default Calendar;
