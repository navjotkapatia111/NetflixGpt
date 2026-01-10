type VideotitleProps = {
    title: string;
    overview: string;
  };
  
  const Videotitle = ({ title, overview }: VideotitleProps) => {
    return (
      <div className="w-screen aspect-video pt-16 sm:pt-24 md:pt-32 lg:pt-36 px-4 sm:px-6 md:px-12 lg:px-24 absolute text-white bg-gradient-to-r from-black">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 sm:mb-3 md:mb-4">{title}</h1>
        <p className="hidden sm:inline-block py-2 sm:py-4 md:py-6 text-xs sm:text-sm md:text-base lg:text-lg w-full sm:w-3/4 md:w-1/2 lg:w-2/5 xl:w-1/4 line-clamp-2 sm:line-clamp-3 md:line-clamp-none">{overview}</p>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-3 sm:mt-4 md:mt-6">
          <button className="bg-white text-black p-2 sm:p-3 md:p-4 px-4 sm:px-6 md:px-10 text-sm sm:text-base md:text-lg lg:text-xl rounded-lg hover:bg-gray-200 transition-colors font-semibold">
            ▶Play</button>
          <button className="bg-gray-500 text-white p-2 sm:p-3 md:p-4 px-4 sm:px-6 md:px-10 text-sm sm:text-base md:text-lg lg:text-xl bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-colors font-semibold">
            More Info</button>
        </div>
      </div>
    );
  };
  
  export default Videotitle;
