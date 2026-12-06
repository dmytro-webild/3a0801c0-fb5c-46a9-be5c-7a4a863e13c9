import { motion, useReducedMotion } from "motion/react";
import { cls } from "@/lib/utils";

type AuroraBackgroundProps = {
  position?: "fixed" | "absolute";
  className?: string;
  blobClassName?: string;
  animated?: boolean;
  soft?: boolean;
};

const AuroraBackground = ({
  position = "absolute",
  className = "",
  blobClassName: blobIn,
  animated = true,
  soft = true,
}: AuroraBackgroundProps) => {
  const reduce = useReducedMotion();
  const moving = animated && !reduce;
  const blobClassName = soft
    ? cls(blobIn, "[mask-image:radial-gradient(closest-side,black,transparent)]")
    : blobIn;

  return (
    <div
      className={cls(
        position,
        "inset-0 -z-10 w-full h-full overflow-hidden bg-background pointer-events-none",
        className
      )}
    >
      <motion.div
        animate={
          moving
            ? {
                x: ["0%", "6%", "-5%", "0%"],
                y: ["0%", "-6%", "4%", "0%"],
                rotate: [0, 6, -5, 0],
                scale: [1, 1.1, 1.05, 1],
              }
            : undefined
        }
        transition={
          moving
            ? {
                duration: 22,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
              }
            : undefined
        }
        className={cls("absolute inset-0", animated && !soft && "blur-3xl", animated && "will-change-transform")}
      >
        <div
          className={cls(
            "absolute top-0 left-1/2 -translate-y-1/2 -translate-x-[120%] w-[15vw] h-[110vh] bg-accent/20 rotate-[-52.5deg] rounded-[100%]",
            blobClassName
          )}
        />
        <div
          className={cls(
            "absolute top-[-20vh] right-[2.5vw] w-[18vw] h-screen bg-accent/20 -rotate-60 rounded-[100%]",
            blobClassName
          )}
        />
        <div
          className={cls(
            "absolute top-[-20vh] left-[2vw] w-[20vw] h-[150vh] bg-accent/25 -rotate-45 rounded-[100%]",
            blobClassName
          )}
        />
        <div
          className={cls(
            "absolute top-[-30vh] left-0 w-[14vw] h-[70vh] bg-accent/20 -rotate-45 rounded-[100%]",
            blobClassName
          )}
        />
        <div
          className={cls(
            "absolute bottom-[-40vh] left-0 w-[120vw] h-[50vh] bg-accent/15 -rotate-20 rounded-[100%]",
            blobClassName
          )}
        />
      </motion.div>
      <div className="absolute inset-0 backdrop-blur-3xl pointer-events-none" />
    </div>
  );
};

export default AuroraBackground;
