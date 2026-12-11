import CountUp from "react-countup";
import { motion } from "framer-motion";
import "../styles/Stats.css";

const data = [
  {
    number: 10000,
    suffix: "+",
    title: "Farmers Helped",
  },
  {
    number: 24,
    suffix: "/7",
    title: "AI Support",
  },
  {
    number: 95,
    suffix: "%",
    title: "Accuracy",
  },
  {
    number: 8,
    suffix: "+",
    title: "Languages",
  },
];

function Stats() {
  return (
    <section className="stats-section">

      {data.map((item, index) => (

        <motion.div
          key={index}
          className="stats-card"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          viewport={{ once: true }}
        >

          <h2>

            <CountUp
              end={item.number}
              duration={3}
            />

            {item.suffix}

          </h2>

          <p>{item.title}</p>

        </motion.div>

      ))}

    </section>
  );
}

export default Stats;