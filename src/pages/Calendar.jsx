import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import YearCalendar from "../components/YearCalendar"; // Updated YearCalendar
import { CalendarContext } from "../context/CalendarContext";
import { useContext, useState } from "react";

const Calendar = () => {
  const { data, loading, error } = useContext(CalendarContext);
  const [selectedYear, setSelectedYear] = useState(2024); // State for the year

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  // Filter events based on the selected year
  const filteredEvents = data.filter((event) =>
    event.date.includes(selectedYear)
  );

  return (
    <>
      <Navbar />
      <div className="px-6 md:px-20 mt-6">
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
