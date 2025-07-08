import { FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa6";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "I uphold myself to the highest standards, never compromising on the UI/UX quality",
    description: "",
    className: "",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Team player across time zones",
    description: "",
    className: "",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Always evolving, always learning",
    className: "",
    img: "/grid.svg",
    spareImg: "",
  },
  {
    id: 4,
    title: "Front End Developer with a passion for Web Design",
    description: "",
    className: "",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "What i'm currently working on",
    description: "Designing and developing the UI/UX in Figma for a client.",
    className: "",
    img: "",
    spareImg: "/b5.svg",
  },
  {
    id: 6,
    title: "Want to start a project together?",
    description: "",
    className: "",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Lyra Logistics",
    des: "Boost your Cargo, Simplify your Shipping. Elevated logistics, a dependable network of carriers.",
    img: "/lyra.png",
    iconLists: ["/re.svg", "/tail.svg", "next.svg", "/fm.svg"],
    link: "https://lyralogistics.com/",
  },
  {
    id: 2,
    title: "Peoria Truck-Trailer & Towing",
    des: "Peoria Truck And Trailer Repair | Strong trucks, strong service, always on your side! ",
    img: "/peoria.png",
    iconLists: ["/re.svg", "/tail.svg", "next.svg", "/fm.svg"],
    link: "https://peoriatruck.com/",
  },
  {
    id: 3,
    title: "Wersirius Holding",
    des: "Wersirius Holding is an international company in the trucking industry, operating in the U.S. market for over five years with strong ambitions to expand into other countries.",
    img: "/wersirius.png",
    iconLists: ["/re.svg", "/tail.svg", "next.svg", "/fm.svg"],
    link: "https://wersirius.com/en",
  },
  {
    id: 4,
    title: "Bold Moves Marketing",
    des: "At Bold Moves Marketing, we specialize in what moves your brand—literally. As industry leaders in nationwide fleet graphics, we've built our reputation by transforming commercial vehicles into bold, high-impact marketing tools that drive attention and deliver results.",
    img: "/bold.png",
    iconLists: ["/squarespace.svg", "afd.svg", "afp.svg"],
    link: "https://www.theboldmoves.com/",
  },
];

export const testimonials = [
  {
    quote:
      "I had the pleasure of working with Vladan during his time as a Frontend Developer at Wersirius. He is a reliable and detail-oriented developer who consistently delivers efficient code and takes initiative when faced with complex tasks. Vladan also handled tight deadlines well and remained focused under pressure. A solid team player and someone you can always count on.",
    name: "Jovana Spasić",
    title: "Graphic Designer",
    avatar: "/jokaa.png",
    link: "https://www.linkedin.com/in/jovana-spasi%C4%87-6a0483296/",
  },
  {
    quote:
      "I had the pleasure of working with Vladan on several digital projects, and I can confidently say he is a highly skilled and dependable programmer. Vladan was always proactive, solution-oriented, and collaborative, as a digital marketing specialist, I truly appreciated his responsiveness and technical expertise, which allowed us to execute campaigns smoothly and effectively. I highly recommend Vladan for any development role he would be a great asset to any team.",
    name: "Andjela Janjić",
    title: "Digital Marketing Specialist",
    avatar: "/andja.jpg",
    link: "https://www.linkedin.com/in/andjela-janjic-9825b9313/",
  },
  {
    quote:
      "I am pleased to recommend Vladan, who worked as a Frontend Developer within our marketing department. During our cooperation, he demonstrated good technical skills and professionalism, successfully developing and maintaining multiple websites in a short timeframe. His ability to deliver high-quality results under pressure and collaborate effectively with the team made him a highly valued member of our department.",
    name: "Sanja Savić",
    title: "Marketing Manager",
    avatar: "/sanjaa.png",
    link: "https://www.linkedin.com/in/sanjasavi%C4%87/",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Frontend Developer",
    desc: "Successfully launched multiple web applications. Proven ability to manage projects and engage collaboratively. Skilled in domain management and Google Workspace, fostering seamless communication.",

    thumbnail: "/wers.png",
  },
  {
    id: 2,
    title: "Angular Intern",
    desc: "Learning Angular, RxJs, and TypeScript at Vega IT. Worked on tasks concerning Lambda Profiler Angular Front End Application.",
    // change to md:col-span-2
    thumbnail: "/vega.png",
  },
  {
    id: 3,
    title: "Software Engineer",
    desc: "I was onboarding for AEM (Adobe Experience Manager) technology.",
    // change to md:col-span-2
    thumbnail: "/createq.png",
  },
  {
    id: 4,
    title: "Full Stack Developer Intern",
    desc: "I was responsible for React Front End Development of Onboarding Web Application Project, using technologies like TailwindCSS and React to build the UI.",

    thumbnail: "/createq.png",
  },
];

export const socialMedia = [
  {
    id: 1,
    icon: FaInstagram,
    link: "https://www.instagram.com/ocean_eyes_97", // ✅ replace with your handle
  },
  {
    id: 2,
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/vladan-mladenov/", // ✅ replace with your LinkedIn
  },
  {
    id: 3,
    icon: FaEnvelope,
    link: "mailto:vladan.mladenov@gmail.com", // ✅ email icon = mailto
  },
];
