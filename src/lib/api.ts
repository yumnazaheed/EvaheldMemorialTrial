// Mock API functions for memorial data
import type { Memorial, MemorialsData } from "./types";

export const fetchMemorialBySlug = async (slug: string): Promise<Memorial> => {
  const memorials: MemorialsData = {
    "jose-costa": {
      actionButtons: {
        sendCondolences: true,
        addTribute: true,
        share: true,
      },
      colorTheme: "#662D91",
      backgroundPhoto:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=60",
      profilePhoto: "https://i.pravatar.cc/200?img=12",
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
        {
          type: "contentSliderSection",
          order: 1,
          title: "Glimpses of Jose",
          subheading: "A collection of glimpses of Jose",
          content: [
            {
              type: "video",
              url: "https://www.w3schools.com/html/mov_bbb.mp4",
              caption: "Jose Costa",
            },
            {
              type: "photo",
              url: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=1400&q=60",
              caption: "Jose Costa",
            },

            {
              type: "photo",
              url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1400&q=60",
              caption: "Jose Costa",
            },
          ],
        },
        {
          type: "tributesSection",
          order: 2,
          title: "A Life Remembered",
          subheading: "Stories Shared by Those Who Knew Him",
          tributes: [
            {
              date: "1990-01-01T00:00:00Z",
              name: "Jane Doe",
              relationship: "Best Friend",
              category: "College Friends",
              preview: true,
              text: "John was an amazing brother. He will be missed forever.",
              photo: "https://i.pravatar.cc/200?img=32",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Mark Smith",
              relationship: "Friend",
              category: "High School Friends",
              preview: false,
              text: "John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. John's energy and positivity will always stay with me. ",
              photo: "https://i.pravatar.cc/200?img=15",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Emily Johnson",
              relationship: "Sister",
              category: "Family",
              preview: true,
              text: "Growing up with John was full of laughter and love. He was my role model.",
              photo: "https://i.pravatar.cc/200?img=47",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Michael Lee",
              relationship: "Colleague",
              category: "Work",
              preview: false,
              text: "John’s dedication inspired everyone in the office. He taught me patience and kindness.",
              photo: "https://i.pravatar.cc/200?img=12",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Sophia Martinez",
              relationship: "Neighbor",
              category: "Community",
              preview: false,
              text: "I’ll always remember our evening chats by the garden fence. John made everyone feel welcome.",
              photo: "https://i.pravatar.cc/200?img=56",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "David Kim",
              relationship: "Teammate",
              category: "Sports Club",
              preview: true,
              text: "He was not just a teammate but a motivator who pushed us to believe in ourselves.",
              photo: "https://i.pravatar.cc/200?img=23",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Aunt Linda",
              relationship: "Aunt",
              category: "Family",
              preview: false,
              text: "To me, John was like a son. His warmth will live on in our family’s memories.",
              photo: "https://i.pravatar.cc/200?img=39",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Carlos Rivera",
              relationship: "Travel Buddy",
              category: "Adventures",
              preview: true,
              text: "From road trips to late-night talks, John turned every journey into a story worth remembering.",
              photo: "https://i.pravatar.cc/200?img=21",
            },
          ],
        },
        {
          type: "textSection",
          title: "Eulogy",
          subheading: "Through the Eyes of Loved Ones",
          order: 3,
          bodyText: `**Dear loved ones,**

On behalf of my mother, Jackson, Charli and I, I’d like to say thank you to all of our family and friends for their overwhelming show of love and support during this difficult time, and to the doctors and nurses at Royal Prince Alfred Hospital and the staff at the Maronite Sisters Nursing Home for their ongoing care and compassion.
`,
        },
        {
          type: "albumSection",
          order: 4,
          title: "Memories",
          subheading: "Cherished Moments with Loved Ones",
          photos: [
            {
              photo:
                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60",
              caption: "Vacation with family in 2018 (landscape)",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=60",
              caption: "Family reunion picnic (landscape)",
            },
            {
              photo:
                "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_800/woman.jpg",
              caption: "Michelle and her father at the park (portrait)",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1200&q=60",
              caption: "Sunset at the beach with friends (landscape)",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60",
              caption: "Hiking trip in the mountains (landscape)",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=60",
              caption: "Road trip through the countryside (landscape)",
            },
          ],
        },
        {
          type: "timelineSection",
          order: 4,
          title: "Milestones",
          subheading: "Timeline of My Life",
          events: [
            {
              date: "1935-01-26",
              caption: "Born in Madeira, Portugal",
              photo:
                "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "1937-11-15",
              caption: "Settled in Sydney, Australia",
              photo:
                "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "2005-05-20",
              caption: "Granddaughter Michelle graduates college",
              photo:
                "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "2008-09-03",
              caption: "Passed away in Sydney",
              photo:
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=60",
            },
          ],
        },
        {
          type: "textSection",
          title: "Message from my loved ones",
          order: 5,
          bodyText: `
I want to thank everyone for supporting our family after my dad’s death, and through the many years my dad suffered from dementia. His last years were not the best, but we take solace in the fact that for the rest of his life he knew love and peace, and was admired by many.

Dad was a true gentleman and the best father and grandfather that anyone could have asked for.

Thank you again to everyone who brought Dad happiness during his life, and thank you again for all the support and kindness you’ve shown us.

Love,
Michelle`,
        },
        {
          type: "familyTreeSection",
          order: 6,
          title: "Family Tree",
          subheading: "Cherished connections across generations",
          members: [
            {
              name: "Maria Costa",
              relationship: "mother",
              dob: "1910-03-15",
              photo: "https://i.pravatar.cc/200?img=47",
            },
            {
              name: "Antonio Costa",
              relationship: "father",
              dob: "1908-07-22",
              photo: "https://i.pravatar.cc/200?img=54",
            },
            {
              name: "Michelle Costa",
              relationship: "daughter",
              dob: "1965-11-12",
              photo: "https://i.pravatar.cc/200?img=5",
            },
            {
              name: "Bruno Costa",
              relationship: "son",
              dob: "1970-04-08",
              photo: "https://i.pravatar.cc/200?img=9",
            },
            {
              name: "Betty Costa",
              relationship: "sister",
              dob: "1932-09-18",
              photo: "https://i.pravatar.cc/200?img=36",
            },
            {
              name: "Ramiro Costa",
              relationship: "brother",
              dob: "1930-12-05",
              photo: "https://i.pravatar.cc/200?img=22",
            },
            {
              name: "Jose Manuel Costa",
              relationship: "brother",
              dob: "1940-06-14",
              photo: "https://i.pravatar.cc/200?img=31",
            },
            {
              name: "Ana Silva",
              relationship: "goddaughter",
              dob: "1985-02-20",
              photo: "https://i.pravatar.cc/200?img=68",
            },
            {
              name: "Jackson Costa",
              relationship: "grandson",
              dob: "2005-08-17",
              photo: "https://i.pravatar.cc/200?img=13",
            },
            {
              name: "Charli Costa",
              relationship: "granddaughter",
              dob: "2010-05-03",
              photo: "https://i.pravatar.cc/200?img=49",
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
