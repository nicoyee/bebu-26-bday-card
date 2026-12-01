import { motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { useState } from "react";
import { computeCardTransform, evaluateSwipe } from "../utils/swipe";
import toast from "react-hot-toast";
import { BadgeCheck, Briefcase, ChevronLeft, ChevronRight, MapPin, Heart } from "lucide-react";


interface ProfileCardProps {
  onSwipeRight: () => void;
}

export function ProfileCard({
  onSwipeRight,
}: ProfileCardProps) {

    const [photoIndex, setPhotoIndex] = useState(0);
    const [exitDirection, setExitDirection] = useState<'right' | null>(null);

    const profilePhotos = [
        `${import.meta.env.BASE_URL}date1.jpg`,
        `${import.meta.env.BASE_URL}date2.jpg`,
        `${import.meta.env.BASE_URL}date3.jpg`,
        `${import.meta.env.BASE_URL}date5.jpg`,
    ];

    const x = useMotionValue(0);
    const rotate = useTransform(x, [-160, 0, 160], [-10, 0, 10]);
    const likeOpacity = useTransform(x, [16, 110], [0, 1]);
    const passOpacity = useTransform(x, [-110, -16], [1, 0]);

    const currentPhoto = profilePhotos[photoIndex] ?? profilePhotos[0];

    const handleNextPhoto = () => {
        setPhotoIndex((prev) => (prev + 1) % profilePhotos.length);
    };

    const handlePrevPhoto = () => {
        setPhotoIndex((prev) => (prev - 1 + profilePhotos.length) % profilePhotos.length);
    };

    const triggerRightSwipe = () => {
        if (exitDirection === 'right') return;
            setExitDirection('right');
            window.setTimeout(() => {
            onSwipeRight();
        }, 240);
    };

    const triggerLeftNudge = () => {
        toast("Naaaah di na pwede mo back out 😈")
    };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const metrics = computeCardTransform(info.offset.x);
    void metrics;
    const outcome = evaluateSwipe(info.offset.x, info.velocity.x);
    if (outcome === 'right') {
      triggerRightSwipe();
    } else if (outcome === 'left') {
      triggerLeftNudge();
    }
  };

    return (
        <div
            className="flex flex-col items-center justify-start lg:justify-center w-full lg:h-full px-3 sm:px-6 pt-3 pb-6 sm:py-6"
            data-testid="profile-card-view"
        >
            <div className="w-full max-w-105 lg:max-w-195 flex flex-col items-center">
                <motion.div
                    style={{ x, rotate }}
                    drag={exitDirection ? false : 'x'}
                    dragConstraints={{ left: -120, right: 240 }}
                    dragElastic={0.45}
                    onDragEnd={handleDragEnd}
                    animate={
                        exitDirection === 'right'
                        ? { x: 460, opacity: 0, rotate: 14 }
                        : { x: 0, opacity: 1, rotate: 0 }
                    }
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="relative w-full bg-white rounded-3xl border border-[#E6E6EA] shadow-[0_14px_40px_-14px_rgba(26,26,26,0.14)] overflow-hidden select-none cursor-grab active:cursor-grabbing"
                    data-testid="swipeable-profile-card"
                >
                    {/* Dynamic LIKE / NOPE stamps during drag */}
                    <motion.div
                        style={{ opacity: likeOpacity }}
                        className="pointer-events-none absolute top-6 left-6 z-30 border-4 border-[#1B9E5A] bg-white/90 text-[#1B9E5A] font-display font-extrabold text-2xl tracking-wider px-3.5 py-1 rounded-xl -rotate-12 shadow-sm"
                    >
                        LIKE
                    </motion.div>

                    <motion.div
                        style={{ opacity: passOpacity }}
                        className="pointer-events-none absolute top-6 right-6 z-30 border-4 border-[#E53955] bg-white/90 text-[#E53955] font-display font-extrabold text-2xl tracking-wider px-3.5 py-1 rounded-xl rotate-12 shadow-sm"
                    >
                        NOPE
                    </motion.div>

                    <div className="flex min-h-0 max-h-[calc(100dvh-100px)] md:max-h-[calc(100dvh-110px)] flex-col items-stretch">
                        {/* Photo Carousel Column */}
                        <div className="relative h-65 bg-[#F4F4F6] overflow-hidden shrink-0">
                            <img
                                src={currentPhoto}
                                className="select-none h-full w-full object-cover"
                            />
                            {/* Top scrim + Segmented Bumble Photo Progress Bars */}
                            <div className="absolute top-0 inset-x-0 z-20 bg-linear-to-b from-black/45 via-black/15 to-transparent pt-3 pb-6 px-3 flex items-center gap-1.5">
                                {profilePhotos.map((photo, idx) => (
                                <button
                                    key={photo}
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setPhotoIndex(idx);
                                    }}
                                        className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                                        idx === photoIndex ? 'bg-white shadow-xs' : 'bg-white/50 hover:bg-white/80'
                                    }`}
                                />
                                ))}
                            </div>

                            {/* Left / Right photo navigation buttons */}
                            <button
                                type="button"
                                aria-label="Previous photo"
                                onClick={(e) => {
                                e.stopPropagation();
                                handlePrevPhoto();
                                }}
                                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>

                            <button
                                type="button"
                                aria-label="Next photo"
                                onClick={(e) => {
                                e.stopPropagation();
                                    handleNextPhoto();
                                }}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>

                            {/* Measured bottom contrast scrim for name overlay */}
                            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/40 to-transparent pt-14 pb-3.5 px-5 text-white">
                                <div className="flex items-center gap-2">
                                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                                        Kae and Nicholas
                                    </h2>
                                    <BadgeCheck
                                        className="w-5 h-5 text-bumble-yellow fill-bumble-ink shrink-0"
                                        aria-label="Verified boyfriend"
                                    />
                                </div>
                            </div>

                        </div>

                        {/* Bio */}
                        <div className="p-4 sm:p-6 flex flex-col justify-between gap-4 bg-white min-h-0 overflow-y-auto">
                            <div className="space-y-4 pr-1 lg:pr-0">
                                 <div>
                                    <p className="text-xs font-semibold text-bumble-muted mb-1">About us</p>
                                    <p className="text-sm sm:text-[15px] leading-relaxed text-bumble-ink">
                                        Doting girlfriend and very responsible boyfriend. Loves each other very much 🥰
                                    </p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#F0F0F3] text-xs text-[#45464B] pr-1 lg:pr-0">
                                <div className="flex flex-col gap-2">
                                    <span className="sm:text-xs">Her</span>
                                    <div className="space-y-2 sm:text-sm">
                                        <div className="flex items-center gap-2.5">
                                            <Briefcase className="w-4 h-4 text-bumble-muted shrink-0" aria-hidden="true" />
                                            <span>Teacher</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <MapPin className="w-4 h-4 text-bumble-muted shrink-0" aria-hidden="true" />
                                            <span>Consolacion</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Heart className="w-4 h-4 text-bumble-muted shrink-0" aria-hidden="true" />
                                            <span>Kitkat</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex flex-col gap-2">
                                    <span className="sm:text-xs">Him</span>
                                    <div className="space-y-2 sm:text-sm">
                                        <div className="flex items-center gap-2.5">
                                            <Briefcase className="w-4 h-4 text-bumble-muted shrink-0" aria-hidden="true" />
                                            <span>Software Engineer</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <MapPin className="w-4 h-4 text-bumble-muted shrink-0" aria-hidden="true" />
                                            <span>Liloan</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Heart className="w-4 h-4 text-bumble-muted shrink-0" aria-hidden="true" />
                                            <span>Toblerone</span>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            {/* Bumble Prompts */}
                            <div className="space-y-2.5 pt-2">
                                <div
                                    className="rounded-2xl bg-[#FFFDF5] border border-[#F3E6B8] p-3.5"
                                >
                                    <p className="text-xs font-semibold text-[#7A6213] mb-1">
                                       Call sign
                                    </p>
                                    <p className="text-xs sm:text-sm text-bumble-ink leading-relaxed font-medium">
                                        Bebu
                                    </p>
                                </div>
                                <div
                                    className="rounded-2xl bg-[#FFFDF5] border border-[#F3E6B8] p-3.5"
                                >
                                    <p className="text-xs font-semibold text-[#7A6213] mb-1">
                                       Favorite hobbies
                                    </p>
                                    <p className="text-xs sm:text-sm text-bumble-ink leading-relaxed font-medium">
                                        Eating, staying at home 🙂‍↕️
                                    </p>
                                </div>
                                
                            </div>

                        </div>

                    </div>


                </motion.div>


            </div>


        </div>
    );
}