import { useEffect } from "react";

const PageTitle = ({ title }) => {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Sublime Perfumes Fracionados`;
    } else {
      document.title = "Sublime | Perfumes Fracionados";
    }
  }, [title]);

  return null; // não renderiza nada no DOM
};

export default PageTitle;
