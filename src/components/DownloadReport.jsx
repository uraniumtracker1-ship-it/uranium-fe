import React, { useState } from "react";
import Modal from "react-modal";

const DownloadReport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    accreditedInvestor: false,
  });

  // Open Modal
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle Submit and Trigger PDF Download
  const handleSubmit = (e) => {
    e.preventDefault();
    closeModal();

    // Trigger PDF Download
    const link = document.createElement("a");
    link.href = "/featured_pdfs/Nuclear Power Reactors in the World - IAEA.pdf";
    link.download = "2024-Gold-Outlook-Report.pdf";
    link.click();
  };

  return (
    <div className="flex flex-col items-center justify-center h-fit">
      {/* Download Button */}
      {/* <button
        onClick={openModal}
        className="bg-green hover:bg-green2 text-white px-6 py-3 rounded-lg text-lg font-semibold"
      >
        How To Invest in Uranium
      </button> */}
      <div
        onClick={openModal}
        className="relative w-full h-60 rounded-lg overflow-hidden cursor-pointer mx-auto shadow-lg group"
      >
        {/* Background Image with Blackish Overlay */}
        <img
          src="https://cdn.pixabay.com/photo/2012/10/26/02/21/uranium-63095_1280.jpg"
          alt="Invest in Uranium"
          className="w-full h-full object-cover brightness-50 transform transition-transform duration-500 group-hover:scale-105"
        />

        {/* Text Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <h3
            className="text-3xl font-semibold text-white mb-2 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] 
                 group-hover:text-green-300 transition-all duration-300"
          >
            How To Invest in Uranium
          </h3>
          <p
            className="text-sm font-medium text-gray-200 mb-4 px-4 md:px-6 leading-relaxed 
                 drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
          >
            Discover proven strategies to grow your portfolio in the energy
            sector.
          </p>
          <button
            className="bg-white/20 border border-white text-white px-6 py-2 rounded-lg font-medium shadow-lg 
                 backdrop-blur-sm hover:bg-white/30 hover:scale-105 transition-all duration-300"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isOpen}
        onRequestClose={closeModal}
        contentLabel="Download Report Form"
        ariaHideApp={false}
        className="relative bg-white rounded-lg max-w-3xl w-full max-h-[95vh] overflow-y-auto p-8 shadow-xl z-50 mx-4 sm:mx-6"
        overlayClassName="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-40"
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          &#10005;
        </button>

        {/* Modal Content */}
        <div className="flex flex-col md:flex-row">
          {/* Left Section: Image */}
          <div className="w-full md:w-1/2 hidden md:block">
            <img
              src="https://img.freepik.com/free-photo/person-working-nuclear-power-plant_23-2150957719.jpg?ga=GA1.1.1715057406.1723727821&semt=ais_hybrid"
              alt="Uranium Report"
              className="h-[450px] w-[450px] object-cover rounded-l-lg"
            />
          </div>

          {/* Right Section: Form */}
          <div className="w-full md:w-1/2 flex flex-col justify-center md:p-6">
            <h2 className="text-3xl font-bold mb-4 text-black1/90 text-center frank">
              How To Invest In Uranium
            </h2>
            <p className="text-lightgray mb-6 text-center">A Quick Guide</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full border-b-2 border-date/20 focus:outline-none focus:border-green py-2 placeholder:text-date/70"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border-b-2 border-date/20 focus:outline-none focus:border-green py-2 placeholder:text-date/70"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b-2 border-date/20 focus:outline-none focus:border-green py-2 placeholder:text-date/70"
                required
              />
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="accreditedInvestor"
                  checked={formData.accreditedInvestor}
                  onChange={handleChange}
                  className="h-4 w-4 text-green"
                />
                <label className="text-lightgray text-sm">
                  I am an
                  <a
                    href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline ml-1"
                  >
                    accredited investor
                  </a>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-green hover:bg-green2 text-white py-2 rounded-lg font-semibold"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DownloadReport;
