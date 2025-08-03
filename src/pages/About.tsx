const About = () => {
  return (
    <div>
      <section className="relative py-24">
        <div className="w-full px-4 mx-auto max-w-7xl md:px-5 lg:px-5">
          <div className="grid items-center justify-start w-full grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="inline-flex flex-col items-center justify-start w-full gap-10 lg:items-start">
              <div className="flex flex-col items-center justify-start w-full gap-4 lg:items-start">
                <h2 className="text-4xl font-bold leading-normal text-center text-gray-900 font-manrope lg:text-start">Building Stronger Communities through Collaboration and Empowerment</h2>
                <p className="text-base font-normal leading-relaxed text-center text-gray-500 lg:text-start">Through collaborationperse perspectives and strengths are leveraged to create inclusive environments where everyone has the opportunity to thrive. This approach not only fosters personal growth and achievement but also strengthens the fabric of society.</p>
              </div>
              <button className="sm:w-fit w-full px-3.5 py-2 bg-indigo-600 hover:bg-indigo-800 transition-all duration-700 ease-in-out rounded-lg shadow-[0px_1px_2px_0px_rgba(16,_24,_40,_0.05)] justify-center items-center flex">
                <span className="px-1.5 text-white text-sm font-medium leading-6">Get Started</span>
              </button>
            </div>
            <img className="object-cover h-full mx-auto lg:mx-0 rounded-3xl" src="https://pagedone.io/asset/uploads/1717751272.png" alt="about Us image" />
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
