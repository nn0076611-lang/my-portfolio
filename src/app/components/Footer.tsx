import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white p-4 text-center mt-10">
      <div className="flex justify-center gap-6 text-xl mb-2">

        <a
          href="https://facebook.com/your-username"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook />
        </a>

        <a
          href="https://github.com/nn0076611-lang"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/your-username"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>

      </div>
      <p>© 2026 My Portfolio</p>
    </footer>
  );
};

export default Footer;