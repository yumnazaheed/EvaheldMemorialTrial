// Mock API functions for memorial data
import type { Memorial, MemorialsData } from "./types";

export const fetchMemorialBySlug = async (slug: string): Promise<Memorial> => {
  // Simulate network delay
  // await new Promise((resolve) => setTimeout(resolve, 3000));

  // Mock data - in a real app, this would be an API call
  const memorials: MemorialsData = {
    "jose-costa": {
      actionButtons: {
        sendCondolences: true,
        share: true,
      },
      colorTheme: "#662D91",
      backgroundPhoto:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      profilePhoto: "https://picsum.photos/200/200?random=2",
      memorialHeader: "Remembering",
      fullName: "Jose Costa",
      dob: "1935-01-26",
      dod: "2010-09-03",
      quote:
        "The best and most beautiful things in the world cannot be seen or even touched — they must be felt with the heart.",
      birthLocation: "Madeira, Portugal",
      burialLocation: "Rookwood Cemetery\nSydney, Australia",
      deathLocation: "Sydney, Australia",
      sections: [
        // {
        //   type: "contentSliderSection", // one or more video or photo slides
        //   content: [
        //     {
        //       type: "photo",
        //       url: "https://picsum.photos/1000/600?random=3",
        //     },
        //     {
        //       type: "video",
        //       url: "https://www.w3schools.com/html/mov_bbb.mp4",
        //     },
        //     {
        //       type: "photo",
        //       url: "https://picsum.photos/1000/600?random=4",
        //     },
        //   ],
        // },
        // {
        //   type: "tributesPreviewSection",
        //   category: "Family & Friends",
        //   tributes: [
        //     {
        //       name: "Jane Doe",
        //       relationship: "Sister",
        //       text: "John was an amazing brother. He will be missed forever.",
        //       photo: "https://picsum.photos/200/200?random=5",
        //     },
        //     {
        //       name: "Mark Smith",
        //       relationship: "Friend",
        //       text: "John's energy and positivity will always stay with me.",
        //       photo: "https://picsum.photos/200/200?random=6",
        //     },
        //   ],
        // },
        {
          type: "textSection",
          title: "Eulogy",
          subheading: "Through the Eyes of Loved Ones",
          bodyText: `**Dear loved ones,** 
          
On behalf of my mother, Jackson, Charli and I, I’d like to say thank you to all of our family and friends for their overwhelming show of love and support during this difficult time, and to the doctors and nurses at royal prince Alfred hospital and the staff at the Maronite sisters nursing home for their ongoing care and compassion.

Writing this eulogy was an incredibly difficult exercise for me. How do you express the feeling of love using something as simple as words. What words could ever completely represent what my father meant to me and how much I loved him. What words could ever give justice to the man he was. I think the answer is none. No words will ever be powerful enough.

For those of you who don’t know, my fathers real name was Jose. His name was Jose Nestor Costa. Not many people know that because not many people knew him as Jose, everybody just called him Costa. Apparently even his parents called him Costa. I recently found out that there’s a few people in this room that always thought his name was Costa Costa. It wasn’t, It was just Costa.

Today I want to tell you all a little bit about Costa, about what kind of father, uncle, brother, godfather, grandfather, friend and man he was.

My father was a passive man who loved a lot, had very high morals, impeccable manners and was very respectful. He rarely spoke ill of people. He had a lot of compassion and empathy and a hell of a lot of patience. He was a really good person with a massive heart.

When I was little my father was like a God. He would always walk me to the corner shop and buy me ice cream because he knew how much I loved it. He’d pick me up from school and ask me if I wanted a hamburger, order and pay for my burger and then leave me there to eat it so he could go mail a letter at the post office. Which was code for having a quick schooner at the Gladstone Hotel. He was a very affectionate father. Always hugging me and telling me how much he loved me and that I was his world. Pai was also very shy and quiet around people and didn’t talk a lot but he would always talk to me and tell me how he felt about things, about the world and about people. He would spend hours telling me about his childhood and describing his parents to me who I never got the chance to meet. He’d always tear up when he spoke of his mother and tell me how much he still missed her. He’d talk to me about his brother who he lost at a very early age and about he much he looked up to him and admired him. He talked about Tio Ramiro and would tell me how he was the smart one of the family and the brave one and how proud he was of him. He talked about Tio Jose Manuel and how he was like a little brother to him and their long voyage together to Australia.

He’d always spend time with me and Betty and sing to us and teach us silly childhood songs that always made us giggle when we sang along and it made him so happy. There was a time where he would go and see Betty every day just to have a coffee with her because he adored her. He’d make Bruno, who was like the son he never had, wash his beloved Torana then chuck him the keys and tell him “there’s only way to dry the car and that’s to drive it” which Bruno would excitedly accept even though he was only 13 at the time. He adored Ana, his goddaughter and had a very special place in his heart just for her. Vanessa would always put a smile on my fathers face, he loved her lust for life and he would always tell me that he thought Tim was a very special kid. Jackson was his little menino that he refused to hold till he was about 8 months old because he was terrified of hurting him. He’d follow Jackson around the house, smiling and giggling with him which was no easy feat because Jax was super hyperactive. He loved us all so much and recognised and loved our differences. He never really got to know Charli which is very sad because I strongly believe he would’ve absolutely adored her as he did me.

He loved all his friends and had the upmost respect for them all. He was at his happiest when he was with his friends, always observing their conversations but rarely participating. Watching them play cards, going away with them, never saying much, but always with a smile on his face and a fullness in his heart.

He used to tell me about when he first met my mother and how beautiful he thought she was and how they fell in love but he felt that he was too old for her. They didn’t always have the easiest ride but when he got sick all he wanted was my mother and the only person he trusted was my mother. My mum has done an incredible job looking after him and I thank her from the bottom of my heart for dedicating herself completely to Pai for the last 13 years and trying to make this horrible journey as comfortable as possible for him.

I wish I had the time right now to speak about you all individually and about what you meant to Pai. Maybe not now but over time I will.

When Pai got sick everything changed. He became scared and increasingly anxious. He lost his spark and his love turned to paranoia and fear. He lost his independence and became completely dependent which he hated. In the end he suffered an insuperable amount which wasn’t deserving nor befitting the man he was. Thankfully he is no longer suffering.

Pai, you have left a deep imprint on all of our hearts which we will hold and cherish all the rest of our days. If the world was full of humans like you, it would surely be a paradise. You will forever be loved and missed. May you finally be able to Rest In Peace.

I love you Pai, until we meet again.

Eulogy written and delivered by Jose’s daughter Michelle Costa.`,
        },
        {
          type: "timelineSection",
          title: "Timeline of My Life",
          events: [
            {
              date: "1985-06-15",
              event: "Born in New York, USA",
              photo: "https://picsum.photos/800/600?random=7",
            },
            {
              date: "2005-05-20",
              event: "Graduated College",
              photo: "https://picsum.photos/800/600?random=8",
            },
            {
              date: "2025-01-12",
              event: "Passed Away in Los Angeles",
              photo: "https://picsum.photos/800/600?random=9",
            },
          ],
        },
        {
          type: "albumSection",
          title: "Cherished Moments with Loved Ones",
          photos: [
            {
              photo: "https://picsum.photos/800/600?random=10",
              caption: "Vacation with family in 2018",
            },
            {
              photo: "https://picsum.photos/800/600?random=11",
              caption: "John at his 30th birthday celebration",
            },
          ],
        },
        {
          type: "familyTreeSection",
          title: "Family Tree",
          members: [
            {
              name: "Jane Doe",
              relationship: "Sister",
              dob: "1990-02-10",
              photo: "https://picsum.photos/200/200?random=12",
            },
            {
              name: "Mark Smith",
              relationship: "Friend",
              dob: "1987-08-30",
              photo: "https://picsum.photos/200/200?random=13",
            },
          ],
        },
      ],
    },
  };

  const memorial = memorials[slug as keyof typeof memorials];

  if (!memorial) {
    throw new Response("Memorial not found", {
      status: 404,
      statusText: "The memorial you're looking for doesn't exist.",
    });
  }

  return memorial;
};
