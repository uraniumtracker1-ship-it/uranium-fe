/**
 * PageHeading Component
 * Renders the main H1 heading for each page
 * Ensures semantic HTML structure and accessibility
 */
const PageHeading = ({ 
  text, 
  className = "", 
  id = "",
  visuallyHidden = false,
  children 
}) => {
  const baseClasses = "text-4xl font-bold text-black1 mb-6";
  const hiddenClasses = visuallyHidden ? "sr-only" : "";
  const finalClasses = `${baseClasses} ${hiddenClasses} ${className}`.trim();

  return (
    <h1 
      className={finalClasses}
      id={id}
      aria-label={text}
    >
      {children || text}
    </h1>
  );
};

export default PageHeading;