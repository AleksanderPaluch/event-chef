import { motion } from "framer-motion";
import { Photo } from "../Photo/Photo";
import { type RepresentType } from "./types";

const SLIDES: { type: RepresentType; hiddenX: string }[] = [
  { type: "individual", hiddenX: "100%" },
  { type: "company", hiddenX: "-100%" },
];

export const Images = ({ selected }: { selected: RepresentType }) => (
  <div className="relative overflow-hidden rounded-lg w-full min-h-[220px] h-full">
    {SLIDES.map(({ type, hiddenX }) => (
      <motion.div
        key={type}
        initial={false}
        animate={{ x: selected === type ? "0%" : hiddenX }}
        transition={{ ease: "anticipate", duration: 0.75 }}
        className="absolute inset-0"
      >
        <Photo name={`form-${type}`} alt="" sizes="(min-width: 1024px) 500px, 100vw" />
      </motion.div>
    ))}
  </div>
);
