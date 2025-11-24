import { Star } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export const Logo = ({ size = "md", showText = true }: LogoProps) => {
  const sizes = {
    sm: { container: "h-8", text: "text-xl", star: 16 },
    md: { container: "h-10", text: "text-2xl", star: 20 },
    lg: { container: "h-14", text: "text-4xl", star: 28 },
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex items-center gap-1 ${currentSize.container}`}>
      <span className={`font-black ${currentSize.text} bg-gradient-primary bg-clip-text text-transparent`}>
        A
      </span>
      <Star
        className="text-primary animate-pulse-glow"
        size={currentSize.star}
        fill="currentColor"
      />
      <span className={`font-black ${currentSize.text} bg-gradient-primary bg-clip-text text-transparent`}>
        B
      </span>
      {showText && (
        <span className={`ml-2 font-semibold ${size === "lg" ? "text-lg" : "text-sm"} text-muted-foreground`}>
          Bank
        </span>
      )}
    </div>
  );
};
