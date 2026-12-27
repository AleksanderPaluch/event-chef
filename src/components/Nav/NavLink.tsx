import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import React from "react";
import { goToSection } from "../helpers";
import { langFromPath, pathFor } from "../../data/pages";

interface NavLinkProps {
  text: string;
  href: string;
  type: "page" | "section";
}

export const NavLink: React.FC<NavLinkProps> = ({ text, href, type }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const home = pathFor("home", langFromPath(pathname));

  const handleSectionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    goToSection(href, pathname, navigate);
  };

  const handlePageClick = (e: React.MouseEvent) => {
    if (href === home && pathname === home) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const inner = (
    <motion.div whileHover={{ y: -40 }}>
      <span className="flex items-center h-[40px] tracking-[0.1em] text-xs font-semibold uppercase">
        {text}
      </span>
      <span className="flex items-center h-[40px] tracking-[0.1em] text-amber-400 group-data-[solid=true]/nav:text-amber-700 dark:group-data-[solid=true]/nav:text-amber-400 font-semibold text-xs uppercase">
        {text}
      </span>
    </motion.div>
  );

  if (type === "section") {
    return (
      <a
        href={`${home}#${href}`}
        onClick={handleSectionClick}
        className="hidden xl:block whitespace-nowrap h-[40px] overflow-hidden font-semibold"
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      to={href}
      onClick={handlePageClick}
      className="hidden xl:block whitespace-nowrap h-[40px] overflow-hidden font-semibold"
    >
      {inner}
    </Link>
  );
};
