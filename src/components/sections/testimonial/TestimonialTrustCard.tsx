import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { cls } from "@/lib/utils";

type Avatar = {
  name: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const TestimonialTrustCard = ({
  quote,
  rating,
  author,
  avatars,
}: {
  quote: string;
  rating: number;
  author: string;
  avatars: Avatar[];
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}) => {
  const visibleAvatars = avatars.slice(0, 6);
  const remainingCount = avatars.length - visibleAvatars.length;
  const sarahAvatar = avatars[0]?.imageSrc;

  return (
    <section aria-label="Testimonials section" className="py-20 overflow-hidden">
      <div className="flex flex-col items-center w-content-width mx-auto">
        <ScrollReveal variant="slide-up" className="w-full flex flex-col items-center relative">
          {/* Top hanging wire and ring pivot indicator */}
          <div className="w-0.5 h-10 bg-gradient-to-b from-transparent via-accent/40 to-accent mb-[-1px]" />
          <div className="size-4 rounded-full border-2 border-accent bg-background z-10 flex items-center justify-center shadow-sm">
            <div className="size-1.5 rounded-full bg-accent" />
          </div>

          {/* Swinging Quote Card */}
          <motion.div
            initial={{ rotate: -2 }}
            animate={{ rotate: [-2.5, 2.5, -2.5] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.015, rotate: 0, transition: { duration: 0.3 } }}
            style={{ transformOrigin: "top center" }}
            className="card p-8 md:p-12 rounded max-w-3xl w-full relative overflow-hidden backdrop-blur-md mt-[-1px] text-center flex flex-col items-center gap-6"
          >
            {/* Soft background accents */}
            <div className="absolute -right-20 -top-20 size-60 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-20 -bottom-20 size-60 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between w-full">
              <Quote className="size-8 text-accent/50 rotate-180" strokeWidth={1.5} />
              <div className="flex gap-1.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={cls("size-5 text-accent", index < rating ? "fill-accent" : "fill-transparent")}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <Quote className="size-8 text-accent/50" strokeWidth={1.5} />
            </div>

            <p className="text-xl md:text-3xl font-semibold leading-relaxed text-foreground text-balance">
              "{quote}"
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-border/50 w-full justify-between">
              <div className="flex items-center gap-3.5">
                {sarahAvatar && (
                  <div className="size-12 rounded-full overflow-hidden border-2 border-accent shrink-0 shadow-md">
                    <ImageOrVideo imageSrc={sarahAvatar} className="size-full object-cover" />
                  </div>
                )}
                <div className="text-left">
                  <h3 className="font-semibold text-foreground text-base md:text-lg">{author.split(",")[0]}</h3>
                  {author.includes(",") && (
                    <p className="text-sm text-foreground/70">{author.split(",").slice(1).join(",").trim()}</p>
                  )}
                </div>
              </div>

              {/* Avatar Group */}
              <div className="flex items-center">
                {visibleAvatars.map((avatar, index) => (
                  <div
                    key={avatar.name}
                    className={cls(
                      "relative size-9 overflow-hidden rounded-full border-2 border-background shadow-sm",
                      index > 0 && "-ml-3"
                    )}
                    style={{ zIndex: visibleAvatars.length - index }}
                  >
                    <ImageOrVideo imageSrc={avatar.imageSrc} videoSrc={avatar.videoSrc} />
                  </div>
                ))}
                {remainingCount > 0 && (
                  <div
                    className="flex items-center justify-center size-9 -ml-3 rounded-full border-2 border-background card text-xs font-semibold"
                    style={{ zIndex: 0 }}
                  >
                    +{remainingCount}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TestimonialTrustCard;
