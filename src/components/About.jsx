import { assets } from "../assets/assets";
import StatCard from "./StatCard";

const About = () => {
  return (
    <div
      id="About"
      className="flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        About{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Our Brand
        </span>
      </h1>
      <p className="text-gray-500 max-w-80 text-center mb-8">
        Passionate About Properties, Dedicated to Your Vision
      </p>
      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20">
        <img
          src={assets.brand_img}
          alt="Brand representation"
          className="w-full sm:w-1/2 max-w-lg object-cover"
        />
        <div className="flex flex-col items-center md:items-start mt-10 text-gray-600">
          <div className="grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28">
            <StatCard end={10} suffix="+" label="Years of Excellence" />
            <StatCard end={14} suffix="+" label="Projects Completed" />
            <StatCard end={20} suffix="+" label="Mn. Sq. Ft. Delivered" />
            <StatCard end={25} suffix="+" label="Ongoing Projects" />
          </div>
          <p className="my-10 max-w-lg text-center md:text-left">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur
            quas ipsum praesentium corporis id natus tempore eum, temporibus vel
            perferendis neque esse. Eaque, illo quasi!
          </p>
          <button className="bg-blue-600 text-white px-8 py-2 rounded">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;



