const Loading = () => {
  return (
    <div className="flex justify-center items-center h-80 w-full space-x-2 bg-gray-100">
      <div className="w-4 h-4 bg-blue-500 rounded-full animate-bounce"></div>
      <div className="w-4 h-4 bg-purple-500 rounded-full animate-bounce delay-150"></div>
      <div className="w-4 h-4 bg-pink-500 rounded-full animate-bounce delay-300"></div>
    </div>
  );
};
export default Loading;
