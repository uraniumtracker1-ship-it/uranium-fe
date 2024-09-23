import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
  const navigate = useNavigate();

  function goBack() {
    navigate(-1);
  }

  return (
    <section className="flex bg-gray-800 flex-col items-center justify-center h-[100vh]">
      <h1 className="text-2xl font-bold">Unauthorized</h1>
      <p className="text-sm text-gray-500">
        You are not authorized to access this page.
      </p>
      <button
        onClick={goBack}
        className="bg-green-700 text-white px-4 py-2 rounded-md mt-4"
      >
        Go Back
      </button>
    </section>
  );
};

export default Unauthorized;
