type HeroHeadlineProps = { value: string };

const approvedHeadline = "From idea to launch: websites, apps, AI, and IT services.";

export function HeroHeadline({ value }: HeroHeadlineProps) {
  const lines = value.includes("\n")
    ? value.split("\n").filter(Boolean)
    : value.trim().toLowerCase() === approvedHeadline.toLowerCase()
      ? ["From idea to", "launch: websites,", "apps, AI, and IT", "services."]
      : [value];

  return (
    <h1 className="hero-title">
      {lines.map((line, index) => (
        <span key={`${line}-${index}`}>
          {line.split(/(AI)/g).map((part, partIndex) => part === "AI" ? <em key={partIndex}>AI</em> : part)}
        </span>
      ))}
    </h1>
  );
}
