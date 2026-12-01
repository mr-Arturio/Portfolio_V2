import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Portfolio of Artur T",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#ffffff",
};

const themeBoot = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark";var de=document.documentElement;if(d){de.setAttribute("theme","dark")}else{de.removeAttribute("theme")}var color=d?"#212121":"#ffffff";var apply=function(){var b=document.body;if(b){if(d){b.setAttribute("theme","dark")}else{b.removeAttribute("theme")}}var metas=document.querySelectorAll('meta[name="theme-color"]');if(!metas.length){var m=document.createElement("meta");m.setAttribute("name","theme-color");m.setAttribute("content",color);document.head.appendChild(m)}else{metas.forEach(function(node){node.removeAttribute("media");node.setAttribute("content",color)})}};if(document.body){apply()}else{document.addEventListener("DOMContentLoaded",apply)}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}
