import Image from "next/image";
import { ThemeProps, ColorScheme } from "@/types/theme";

const MyIntroduction = ({ theme }: ThemeProps) => {
  const dark = theme === ColorScheme.Dark;

  return (
    <section id="profile">
      <div className="section__pic-container">
        <Image
          src={
            dark
              ? "/assets/MySchemaPhoto.png"
              : "/assets/IMG_20230114_232740_181.jpg"
          }
          width={420}
          height={420}
          className="profile_pic"
          alt="Artur T profile picture"
          priority
        />
      </div>
      <div className="section__text">
        <p className="section__text__p1">Hello, I&apos;m</p>
        <h1 className="title">Artur Tereshchenko</h1>
        <p className="section__text__p2">Full Stack Web Developer</p>
        <div className="btn-container">
          <a
            className="btn btn-color-2"
            href="/assets/Artur_Tereshchenko_Resume_2026.pdf"
            download="Artur_Tereshchenko_Resume_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </a>
          <a className="btn btn-color-2" href="#contact">
            Contact Info
          </a>
        </div>
        <div id="socials-container">
          <a
            className="icon-button"
            href="https://www.linkedin.com/in/artur-tereshchenko-968934199/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <Image
              src={dark ? "/assets/linkedin_dark.png" : "/assets/linkedin.png"}
              width={32}
              height={32}
              alt=""
              className="icon"
            />
          </a>
          <a
            className="icon-button"
            href="https://github.com/mr-Arturio"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <Image
              src={dark ? "/assets/github_dark.png" : "/assets/github.png"}
              width={32}
              height={32}
              alt=""
              className="icon"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default MyIntroduction;
