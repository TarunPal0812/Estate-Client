import { useEffect, useState } from "react";
import { assets, projectsData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import axios from "axios"

const Projects = () => {

    const [currentIndex, setCurrentIndex] = useState(0)
    const [cardsToShow, setCardsToShow] = useState(1)
    const [projectsData, setProjectsData] = useState([])

    const navigate = useNavigate();

   

    const nextProject = ()=>{
        setCurrentIndex((prevIndex)=>(prevIndex+1) % projectsData.length)
    }
    const previousProject = () => {
        setCurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1);
    };

    const getAllProjects = async() => {
      try {
        const { data } = await axios.get(
          "https://estate-server-hx7d.onrender.com/api/v1/property/getProperty"
        );
        if (data.success) {
          setProjectsData(data.data);
        }
  
        console.log(data);
      } catch (error) {
        console.log(error.message);
        
      }
      
    }

    useEffect(() => {
      getAllProjects()
    
    }, [])
    
     useEffect(() => {
       const updateCardsToshow = () => {
         if (window.innerWidth >= 1024) {
           setCardsToShow(projectsData.length);
         } else {
           setCardsToShow(1);
         }
       };
       updateCardsToshow();

       window.addEventListener("resize", updateCardsToshow);

       return () => window.removeEventListener("resize", updateCardsToshow);
     }, []);
        

  return (
    <div
      id="Projects"
      className="container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Projects{" "}
        <span className="underline underline-offset-4 decoration-1 under font-light">
          Completed
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-8 max-w-80 mx-auto">
        Crafting Spaces, Building Legacies-Explore Our Portfolio
      </p>

      {/* slider buttons */}
      <div className="flex justify-end items-center mb-8">
        <button
          onClick={previousProject}
          className="p-3 bg-gray-200 rounded mr-2"
          aria-level="Previous Projects"
        >
          <img src={assets.left_arrow} alt="" />
        </button>
        <button
          onClick={nextProject}
          className="p-3 bg-gray-200 rounded mr-2"
          aria-level="Next Projects"
        >
          <img src={assets.right_arrow} alt="" />
        </button>
      </div>

      {/* Projects Slider */}
      <div className="overflow-hidden">
        <div
          className="flex gap-8 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`,
          }}
        >
          {projectsData.map((items, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 w-full sm:w-1/4"
              onClick={() => navigate(`/project/${items._id}`)}
            >
              <img
                src={items.image[0]}
                alt=""
                className="w-full h-auto mb-14"
              />
              <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {items.title}
                  </h2>
                  <p className="text-gray-500 text-sm">{items.price}</p>{" "}
                  <span className="px-1">|</span> {items.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
