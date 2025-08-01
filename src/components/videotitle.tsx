type VideotitleProps = {
    title: string;
    overview: string;
  };
  
  const Videotitle = ({ title, overview }: VideotitleProps) => {
    return (
      <div className="w-screen aspect-video pt-36 px-6 md:px-24 absolute text-white bg-gradient-to-r from-black">
        <h1 className="text-6xl font-bold">{title}</h1>
        <p className="hidden md:inline-block py-6 text-lg w-1/4">{overview}</p>
        <div>
          <button className="bg-white text-black p-4 px-10 text-xl rounded-lg hover:bg-gray-200">
            ▶Play</button>
          <button className="hidden md:inline-block mx-3 bg-gray-500 text-white p-4 px-10 text-xl bg-opacity-50 rounded-lg">
            More Info</button>
        </div>
      </div>
    );
  };
  
  export default Videotitle;
