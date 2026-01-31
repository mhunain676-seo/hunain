import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/card-1.png";
import card2 from "../../assets/images/portfolio-images/card-2.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";
import card5 from "../../assets/images/portfolio-images/card-5.png";
import card6 from "../../assets/images/portfolio-images/card-6.png";

const projectData = [
  {
    id: 1,
    image: card1,
    category: "WEB DEVELOPMENT",
    title: "E-Commerce Platform",
    description:
      "A fully functional online store with secure payment gateway integration and user-friendly product management.",
    link: "#!",
  },
  {
    id: 2,
    image: card2,
    category: "SEO OPTIMIZATION",
    title: "Organic Traffic Growth",
    description:
      "Implemented advanced SEO strategies for a client, resulting in a 150% increase in organic traffic within 3 months.",
    link: "#!",
  },
  {
    id: 3,
    image: card3,
    category: "WEB DESIGN",
    title: "Corporate Portfolio",
    description:
      "Designed and developed a professional portfolio website for a corporate firm, enhancing their brand identity.",
    link: "#!",
  },
  {
    id: 4,
    image: card4,
    category: "TECHNICAL SEO",
    title: "Site Logic Audit",
    description:
      "Conducted a comprehensive technical audit to fix crawl errors, improve site speed, and mobile usability.",
    link: "#!",
  },
  {
    id: 5,
    image: card5,
    category: "WEB APPLICATION",
    title: "Real Estate Portal",
    description:
      "Built a dynamic real estate listing platform with advanced search filters and map integration.",
    link: "#!",
  },
  {
    id: 6,
    image: card6,
    category: "CONTENT STRATEGY",
    title: "Blog Optimization",
    description:
      "Revamped blog content structure and keyword strategy to rank for high-value search terms.",
    link: "#!",
  },
];

const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title ">Portfolio</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here's a selection of my recent work, showcasing my skills in
            creating user-centric and visually appealing interfaces.
          </p>
        </div>
      </div>
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <a
          href="#!"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          More Project
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
