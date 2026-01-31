import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Web Development",
    description:
      "Building fast, responsive, and secure websites tailored to your business needs using the latest technologies like React and Vite.",
  },
  {
    id: 2,
    title: "SEO Optimization",
    description:
      "Boosting your website's visibility on search engines to drive organic traffic and increase conversions with proven SEO strategies.",
  },
  {
    id: 3,
    title: "Technical SEO & Audits",
    description:
      "Analyzing and fixing technical issues that hinder your site's performance, ensuring it meets all search engine requirements.",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What I do?</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I provide a complete digital solution, from building your presence online to
            ensuring it reaches the right audience through effective SEO.
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            My approach combined technical coding skills with marketing insights to
            deliver websites that not only look good but also perform exceptionally well.
          </p>
        </div>
        <a
          href="#!"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Say Hello!
        </a>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
