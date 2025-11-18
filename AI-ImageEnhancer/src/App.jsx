import Home from "./components/Home";

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-50 to-gray-200  px-6">
      <div className="text-center mb-5">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-3 tracking-tight">
          AI Image Enhancer
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Upload your image and let AI enhance it in just seconds!
        </p>
      </div>
      <Home />
    </div>
  );
};

export default App;
