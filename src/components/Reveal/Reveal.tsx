import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  /** Opóźnienie w sekundach, do pojawiania się elementów po kolei */
  delay?: number;
  as?: "div" | "li";
  className?: string;
}

/** Delikatne pojawienie się elementu przy przewijaniu. Tylko raz, bez powtórek. */
export const Reveal = ({ children, delay = 0, as = "div", className }: RevealProps) => {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  );
};
