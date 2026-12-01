export type ChatMessage = {
  text?: string;
  image?: string;
};
const publicImage = (filename: string) => `${import.meta.env.BASE_URL}${filename}`;

export const chatScript: ChatMessage[] = [
    { text: 'Hi bebu!' },
    { text: 'Happy Birthday!' },
    { text: "I wanted to make this special birthday greeting for a very special person in my life (that's you)" },
    { text: "It's been a year or so of us being together, and consequentially, a year or so of some of the happiest moments of my life." },
    { 
        text: "Happy moments such as our first date, which also happens to be the day I asked you to be my girlfriend (aweeee) 🥹", 
        image: publicImage('firstDate.jpg')
    },
    { 
        text: "Or just about everytime I see you smile whenever I give you gifts",
        image: publicImage('happy1.jpg')
    },
    { 
        image: publicImage('happy2.jpg')
    },
    { 
        image: publicImage('happy3.jpg')
    },
    { 
        image: publicImage('happy4.jpg')
    },
    { 
        image: publicImage('happy5.jpg')
    },
    { text: "There's something about seeing you happy that makes me feel all warm and fuzzy inside 🤗" },
    { text: 'Mao bitaw I tend to ask you "bebu happy?" at the end of our dates' },
    { 
        text: "Same goes whenever I spend time with you",
        image: publicImage('date4.jpg')
    },
    { text: "Mao guro ma ragebait tika unintentionally since I feel so comfortable being myself around you hehe" },
    { 
        text: "Dependable daughter, nurturing (and scary?) teacher, thoughtful girlfriend (future wife? 👀). All of these make up the wonderful person that is you and I wouldn't have it any other way",
        image: publicImage('bebu1.jpg')
     },
    { 
        text: "And I'm not sure if you notice this, but you brighten up any room you're in with your whimsical and witty personality", 
        image: publicImage('bebu2.jpg')
    },
    { text: "I (and I'm sure a lot of people) love that so much about you!" },
    { text: "I'd love nothing more than to spend the rest of my life with such a wonderful person. Be my future wife okayy? " },
    { text: "I know I say it a lot, but I really really really do love you so much ❤️"},
    { text: "Happy 25th Birthday bebu! I hope you'll have a very wonderful year ahead of you! 🎂🎂🎂" },
] as const;