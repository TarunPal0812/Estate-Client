import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const StatCard = ({ end, suffix = "+", label }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <div ref={ref} className="flex flex-col items-center">
      <p className="text-4xl font-medium text-gray-800">
        {inView ? (
          <CountUp end={end} duration={2} suffix={suffix} />
        ) : (
          `0${suffix}`
        )}
      </p>
      <p className="mt-1 text-center">{label}</p>
    </div>
  );
};

export default StatCard;
