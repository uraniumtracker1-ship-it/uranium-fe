// import { Link } from "react-router-dom";

// const ScrollToTopLink = ({ to, children }) => {
//   const handleClick = () => {
//     window.scrollTo(0, 0);
//   };

//   return (
//     <Link to={to} onClick={handleClick}>
//       {children}
//     </Link>
//   );
// };

// export default ScrollToTopLink;

import { Link } from "react-router-dom";

const ScrollToTopLink = ({ to, children }) => {
  const handleClick = () => {
    // Use a timeout to ensure scrolling works reliably across browsers
    setTimeout(() => {
      if (window.scrollTo) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth", // Smooth scrolling for a better user experience
        });
      } else {
        // Fallback for older browsers
        window.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    }, 50); // Delay to allow DOM to settle before scrolling
  };

  return (
    <Link to={to} onClick={handleClick}>
      {children}
    </Link>
  );
};

export default ScrollToTopLink;
