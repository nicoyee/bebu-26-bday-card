export type ChatMessage = {
  text?: string;
  image?: string;
};
export const chatScript: ChatMessage[] = [
    { text: 'Hi bebu!' },
    { text: 'Happy Birthday!' },
    { text: "I wanted to make this special birthday greeting for a very special person in my life (that's you)." },
    { text: "It's been a year or so of us being together, and consequentially, a year or so of some of the happiest moments of my life." },
    { 
        text: "Happy moments such as our first date, which also happens to be the day I asked you to be my girlfriend (aweeee) 🥹", 
        image: '/firstDate.jpg'
    },
    { text: "Or the subsequent dates that allowed me to get to know you better 🥰" },
    {
        text: "Sumo Niku. Hapit ko naka kitag away sa ilang staff ani 😩",
        image: '/sumoNiku.jpg' 
    },
    { 
        text: 'Kimetsu no Yaiba!',
        image: '/kny.jpg' 
    },
    { 
        text: 'And',
        image: '/date1.jpg' 
    },
    { 
        text: 'so',
        image: '/date2.jpg' 
    },
    { 
        text: 'much',
        image: '/date3.jpg' 
    },
    { 
        text: 'more!!',
        image: '/date4.jpg' 
    },
    { text: "I hope you enjoyed them all as much as I did!" },
    { text: "You're such a fun person to be around, and being with you makes me feel all warm and fuzzy inside 🤗" },
    { text: "I know I say it a lot, but I really really really do love you so much!"},
] as const;