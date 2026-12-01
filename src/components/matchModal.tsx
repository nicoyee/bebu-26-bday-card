import { Heart, Send, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import Avatar from './avatar';

type MatchModalProps = {
  onClose: () => void;
};

function MatchModal({ onClose }: MatchModalProps) {

    const [message, setMessage] = useState('Send a message...');
    const [sent, setSent] = useState(false);

    function handleClick() {
        if (sent) return;

        setMessage('Hi bebu, I really really really really love you! <3');
        setSent(true);
        window.setTimeout(onClose, 1000);
    }

    return (
        <motion.div
            key="match-modal"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full max-w-md rounded-3xl bg-bumble-yellow text-bumble-ink p-7 sm:p-8 shadow-2xl border border-[#EAB216] relative overflow-hidden"
        >
            <div className="relative flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-1.5 text-sm font-bold tracking-wide mb-3">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Someone likes you</span>
                </div>

                <h1
                    className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-bumble-ink text-balance"
                >
                    We've got a perfect match!
                </h1>

                <div className="my-7 flex items-center justify-center relative">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-white shadow-lg -mr-4 -rotate-6 bg-bumble-honey-soft">
                        <Avatar.Kae />
                    </div>
                
                    <div
                        className="z-10 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md border-2 border-bumble-yellow"
                        aria-hidden="true"
                    >
                        <Heart className="w-5 h-5 text-[#E53955] fill-[#E53955]" />
                    </div>

                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-white shadow-lg -ml-4 rotate-6 bg-bumble-honey-soft">
                        <Avatar.Yee />
                    </div>
                </div>

                <p className="mb-8 mt-2.5 text-sm sm:text-base font-bold text-bumble-ink/85 max-w-xs">
                    Your bebu wants to greet you a happy birthday. Find out what he has to say!
                </p>

                <button
                    type="button"
                    className="w-full flex items-center justify-between gap-2.5 rounded-full bg-[#EFEFF3] border border-[#E2E2E7] px-5 py-2.5"
                    onClick={handleClick}
                >
                    <span className={`block max-w-[24ch] truncate text-left ${sent ? 'text-black' : 'text-bumble-muted' }`}>{message}</span>
                    <Send className='hover:cursor-pointer text-bumble-muted hover:text-bumble-ink -translate-x-1 rotate-45' size={20} aria-hidden="true" />
                </button>

            </div>
        </motion.div>
    );

}

export default MatchModal;