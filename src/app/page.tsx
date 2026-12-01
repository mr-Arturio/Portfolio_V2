"use client";

import { useState, useEffect } from "react";
import Navigation from "../components/Navigation";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import AboutMe from "@/components/AboutMe";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Publications from "@/components/Publications";
import MyIntroduction from "@/components/MyIntroduction";
import ParticlesCanvas from "@/components/ParticlesCanvas";

import { ColorScheme } from "@/types/theme";

function syncTheme(next: ColorScheme) {
  const dark = next === ColorScheme.Dark;
  const root = document.documentElement;
  if (dark) {
    root.setAttribute("theme", "dark");
    document.body.setAttribute("theme", "dark");
  } else {
    root.removeAttribute("theme");
    document.body.removeAttribute("theme");
  }
  const color = dark ? "#212121" : "#ffffff";
  document.querySelectorAll('meta[name="theme-color"]').forEach((node) => {
    node.setAttribute("content", color);
  });
}

export default function HomePage() {
  const [theme, setTheme] = useState<ColorScheme>(ColorScheme.Light);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const next =
      savedTheme === ColorScheme.Dark ? ColorScheme.Dark : ColorScheme.Light;
    setTheme(next);
    syncTheme(next);
  }, []);

  const toggleTheme = () => {
    const next =
      theme === ColorScheme.Dark ? ColorScheme.Light : ColorScheme.Dark;
    setTheme(next);
    localStorage.setItem("theme", next);
    syncTheme(next);
  };

  return (
    <>
        <Navigation toggleTheme={toggleTheme} theme={theme} />
      <main>
        <MyIntroduction theme={theme} />
        <AboutMe theme={theme} />
        <Stack theme={theme} />
        <Projects />
        <Publications />
        <Contact theme={theme} />
      </main>
      <Footer />
      {theme === ColorScheme.Dark && <ParticlesCanvas />}
    </>
  );
}
