const SectionDivider = ({ variant = "wave", flip = false }: { variant?: "wave" | "angle" | "curve"; flip?: boolean }) => {
  const transforms = flip ? "rotate(180deg)" : "";

  if (variant === "wave") {
    return (
      <div className="relative -mt-1 -mb-1 overflow-hidden" style={{ transform: transforms }}>
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8 sm:h-10 md:h-14" preserveAspectRatio="none">
          <path
            d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0V30Z"
            className="fill-background"
          />
        </svg>
      </div>
    );
  }

  if (variant === "angle") {
    return (
      <div className="relative -mt-1 -mb-1 overflow-hidden" style={{ transform: transforms }}>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-6 sm:h-8 md:h-10" preserveAspectRatio="none">
          <path d="M0 40L720 0L1440 40H0Z" className="fill-background" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative -mt-1 -mb-1 overflow-hidden" style={{ transform: transforms }}>
      <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8 sm:h-10 md:h-14" preserveAspectRatio="none">
        <path d="M0 60C360 0 1080 0 1440 60H0Z" className="fill-background" />
      </svg>
    </div>
  );
};

export default SectionDivider;
