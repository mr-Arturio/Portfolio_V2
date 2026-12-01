import Image from "next/image";
import { ColorScheme } from "@/types/theme";
import { StackItem } from "@/types/stack";

interface AiToolsStackProps {
  theme: ColorScheme;
}

const aiToolItems: StackItem[] = [
  {
    src: "/assets/Stack/cursor-ai-code-icon.svg",
    alt: "Cursor",
    label: "Cursor",
  },
  {
    src: "/assets/Stack/openai.svg",
    srcDark: "/assets/Stack/icons8-chatgpt.svg",
    alt: "OpenAI",
    label: "OpenAI",
  },
  {
    src: "/assets/Stack/github-copilot-icon.svg",
    srcDark: "/assets/Stack/github-copilot-icon-dark.svg",
    alt: "GitHub Copilot",
    label: "GitHub Copilot",
  },
  {
    src: "/assets/Stack/mcp.svg",
    alt: "MCP",
    label: "MCP",
  },
  {
    src: "/assets/Stack/opencode.svg",
    srcDark: "/assets/Stack/opencode-dark.svg",
    alt: "OpenCode",
    label: "OpenCode",
  },
];

export default function AiToolsStack({ theme }: AiToolsStackProps) {
  return (
    <div className="details-container">
      <h2 className="experience-sub-title">AI &amp; Developer Tools</h2>
      <div className="stack-container">
        {aiToolItems.map((item) => {
          const imageSrc =
            theme === ColorScheme.Dark && item.srcDark
              ? item.srcDark
              : item.src;
          return (
            <article key={item.label}>
              <Image
                src={imageSrc}
                alt={item.alt}
                width={36}
                height={36}
                className="icon"
              />
              <div>
                <h4>{item.label}</h4>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
