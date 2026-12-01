import Avatar from './avatar';
import { ArrowLeft, BadgeCheck, Cake } from "lucide-react";
import { toast } from 'react-hot-toast';
import { chatScript } from '../data/script';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { ConfettiBurst } from './confetti';

type ChatViewProps = {
    messagesShown: number;
    onReveal: () => void;
};

function ChatView({ messagesShown, onReveal }: ChatViewProps) {

    const chatThreadRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatThreadRef.current?.scrollTo({
            top: chatThreadRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }, [messagesShown]);

    const boyfriendName = 'Nicholas';

    function handleBackButtonClick() {
        toast("Naaaah di na pwede mo back out 😈")
    }

    return (
        <div className="flex flex-col h-full w-full max-w-2xl mx-auto bg-white lg:rounded-3xl lg:border lg:border-[#E6E6EA] lg:shadow-[0_14px_40px_-14px_rgba(26,26,26,0.1)] overflow-hidden">
            <ConfettiBurst active={messagesShown >= chatScript.length} />
            {/* Chat Header */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#EFEFF2] bg-white shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">

                    <button
                        type="button"
                        aria-label="Back to profile card"
                        onClick={() => {handleBackButtonClick()}}
                        className="min-h-11 min-w-11 -ml-1.5 rounded-full hover:bg-[#F5F5F7] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-bumble-ink"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>


                    <div className="w-10 h-10 rounded-full overflow-hidden border border-[#E6E6EA] shrink-0 bg-bumble-honey-soft">
                        <Avatar.Yee />
                    </div>

                    <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                            <h2 className="font-display font-bold text-base sm:text-lg truncate">
                                {boyfriendName}
                            </h2>
                            <BadgeCheck
                                className="w-4 h-4 text-bumble-yellow fill-bumble-ink shrink-0"
                                aria-label="Verified"
                            />
                        </div>
                        <p className="text-xs text-bumble-muted truncate">
                            Matched June 21, 2025
                        </p>
                    </div>
                </div>

            </div>

            {/* Scrollable Chat Thread */}
            <div
                ref={chatThreadRef}
                className={`flex-1 overflow-y-auto chat-scroll px-4 sm:px-6 py-5 space-y-3 bg-white `}
                data-testid="chat-thread"
                onClick={() => {
                    if (messagesShown < chatScript.length) onReveal();
                }}
            >
                {/* Bumble Match Banner */}
                <div className="flex flex-col items-center text-center pb-4 mb-2 border-b border-[#F3F3F6]">
                    <div className="flex items-center justify-center mb-2.5">
                        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm -mr-2 bg-bumble-honey-soft">
                            <Avatar.Kae />
                        </div>
                        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm -ml-2 bg-bumble-honey-soft">
                            <Avatar.Yee />
                        </div>
                    </div>
                    <p className="text-xs font-semibold text-bumble-ink">
                        You matched with {boyfriendName}
                    </p>
                    <p className="text-xs text-bumble-muted mt-0.5 max-w-xs">
                        Tap anywhere in the chat to reveal his birthday note.
                    </p>
                </div>

                {/* Chronological Message Bubbles */}
                <div className="space-y-2.5 pb-1" aria-live="polite">
                    { chatScript.slice(0, messagesShown).map((message, index) => {

                        const isFirstMessage = index === 0;
                        const isLastShown = index === messagesShown - 1;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                                className="flex items-end gap-2 justify-start"
                                data-testid="chat-bubble"
                            >
                                <div 
                                    className={`w-7 h-7 rounded-full overflow-hidden shrink-0 border border-[#E6E6EA] mb-0.5 bg-bumble-honey-soft ${
                                        isLastShown ? '' : 'invisible'
                                    }`}
                                    aria-hidden={!isLastShown}
                                >
                                    <Avatar.Yee />
                                </div>

                                <div 
                                    className={`select-none max-w-[80%] rounded-2xl bg-[#F3F3F6] px-4 py-2.5 text-sm 
                                        ${ isFirstMessage ? 'rounded-bl-sm' : ''}
                                        ${ isLastShown ? 'rounded-tl-sm relative' : ''}
                                    `}
                                >   
                                    {message.text && <p>{message.text}</p>}

                                    {message.image && (
                                    <img
                                        src={message.image}
                                        onLoad={() => {
                                            if (isLastShown) {
                                                const thread = chatThreadRef.current;
                                                thread?.scrollTo({
                                                    top: thread.scrollHeight,
                                                    behavior: 'smooth',
                                                });
                                            }
                                        }}
                                        className="mt-2 max-h-64 max-w-full rounded-xl object-contain"
                                    />
                                    )}

                                    {isLastShown && !isFirstMessage && (
                                        <div className="group absolute top-full right-1 mt-1  rounded-full">
                                            <div className="h-3.5 w-3.5 overflow-hidden rounded-full bg-bumble-honey-soft">
                                                <Avatar.Kae />
                                            </div>
                                            <span className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 whitespace-nowrap rounded px-2 py-1 text-[10px] text-bumble-muted opacity-0 transition-opacity group-hover:opacity-100">
                                                Last seen: {new Date().toLocaleTimeString([], {
                                                    hour: 'numeric',
                                                    minute: '2-digit',
                                                })}
                                            </span>
                                        </div>
                                    )}

                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>

            {/* Bottom Interactive Zone: Predefined Replies / Tap Button + Locked Composer */}
            <div className="border-t border-[#EFEFF2] bg-[#FAFAFB] px-4 sm:px-5 py-3.5 space-y-3 shrink-0">
                <div className="flex items-center gap-2.5 rounded-full bg-[#EFEFF3] border border-[#E2E2E7] px-4 py-2.5 text-bumble-muted">
                    <Cake className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <input
                        type="text"
                        disabled
                        readOnly
                        value=""
                        aria-label="Chat typing disabled"
                        placeholder="Happy Birthday!"
                        className="w-full bg-transparent text-xs sm:text-sm text-bumble-muted placeholder:text-bumble-muted focus:outline-none cursor-not-allowed"
                    />
                </div>
            </div>
           
        </div>
    );

}

export default ChatView;