import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "narrow" | "default" | "wide";
  as?: React.ElementType;
}

export default function Container({
  children,
  className = "",
  size = "default",
  as: Component = "div",
}: ContainerProps) {
  const sizeClasses = {
    narrow: "max-w-2xl",
    default: "max-w-3xl",
    wide: "max-w-5xl",
  };

  return (
    <Component
      className={`mx-auto w-full px-6 md:px-8 ${sizeClasses[size]} ${className}`}
    >
      {children}
    </Component>
  );
}
