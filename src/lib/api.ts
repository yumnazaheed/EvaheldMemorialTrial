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
      themeId: "clean-slate",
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
    "john-doe&jane-doe": {
      actionButtons: {
        sendCondolences: true,
        addTribute: true,
        share: true,
      },
      backgroundPhoto:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=60",
      profilePhoto: "https://i.pravatar.cc/200?img=12",
      memorialHeader: "Remembering",
      fullName: "John Doe",
      fullName2: "Jane Doe",
      dob: "1935-01-26",
      dod: "2010-09-03",
      dob2: "1938-03-15",
      dod2: "2012-11-20",
      quote:
        "Together in life, together in love, together forever in our hearts.",
      birthLocation: "Madeira, Portugal & London, England",
      birthLocation2: "Sydney, Australia",
      burialLocation: "Rookwood Cemetery\nSydney, Australia",
      burialLocation2: "Rookwood Cemetery\nSydney, Australia",
      deathLocation: "Sydney, Australia",
      deathLocation2: "Sydney, Australia",
      sections: [
        {
          type: "contentSliderSection",
          order: 1,
          title: "Glimpses of John & Jane",
          subheading: "A collection of memories of our beloved couple",
          content: [
            {
              type: "video",
              url: "https://www.w3schools.com/html/mov_bbb.mp4",
              caption: "John & Jane Doe",
            },
            {
              type: "photo",
              url: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=1400&q=60",
              caption: "John & Jane on their wedding day",
            },

            {
              type: "photo",
              url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1400&q=60",
              caption: "Golden anniversary celebration",
            },
          ],
        },
        {
          type: "tributesSection",
          order: 2,
          title: "A Love Story Remembered",
          subheading: "Stories Shared by Those Who Knew Them",
          tributes: [
            {
              date: "1990-01-01T00:00:00Z",
              name: "Sarah Wilson",
              relationship: "Daughter",
              category: "Family",
              preview: true,
              text: "Mom and Dad were the perfect example of true love. They showed us what it means to be devoted partners through thick and thin.",
              photo: "https://i.pravatar.cc/200?img=32",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Mark Smith",
              relationship: "Family Friend",
              category: "Friends",
              preview: false,
              text: "John and Jane's love was infectious. Watching them together for over 50 years taught us all what real partnership looks like. They complemented each other perfectly - John's humor balanced Jane's wisdom, and Jane's kindness softened John's stubbornness. They were truly soulmates.",
              photo: "https://i.pravatar.cc/200?img=15",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Emily Johnson",
              relationship: "Neighbor",
              category: "Community",
              preview: true,
              text: "Every morning I'd see them walking hand in hand around the neighborhood. Even after all those years, they still looked at each other like newlyweds.",
              photo: "https://i.pravatar.cc/200?img=47",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Michael Lee",
              relationship: "Son-in-law",
              category: "Family",
              preview: false,
              text: "John and Jane welcomed me into their family with open arms. They showed me what it means to love unconditionally and support each other through everything life throws at you.",
              photo: "https://i.pravatar.cc/200?img=12",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Sophia Martinez",
              relationship: "Church Friend",
              category: "Community",
              preview: false,
              text: "At church, they always sat together in the third pew. Jane would hold John's hand during prayers, and John would help Jane with her coat. Small gestures that showed their deep love.",
              photo: "https://i.pravatar.cc/200?img=56",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "David Kim",
              relationship: "Grandson",
              category: "Family",
              preview: true,
              text: "Grandpa and Grandma taught me that love isn't just about the big moments - it's about choosing each other every single day. They were my heroes.",
              photo: "https://i.pravatar.cc/200?img=23",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Linda Thompson",
              relationship: "Sister-in-law",
              category: "Family",
              preview: false,
              text: "Jane was like a sister to me, and John became the brother I never had. Together, they created a home filled with laughter, love, and endless hospitality.",
              photo: "https://i.pravatar.cc/200?img=39",
            },
            {
              date: "1990-01-01T00:00:00Z",
              name: "Carlos Rivera",
              relationship: "Travel Companion",
              category: "Adventures",
              preview: true,
              text: "From European cruises to camping trips, John and Jane turned every adventure into a celebration of their love. They showed us how to grow old together gracefully.",
              photo: "https://i.pravatar.cc/200?img=21",
            },
          ],
        },
        {
          type: "textSection",
          title: "Eulogy",
          subheading: "A Love That Transcends Time",
          order: 3,
          bodyText: `**Dear family and friends,**

Today we gather not just to mourn the loss of John and Jane, but to celebrate a love story that spanned over five decades. Their love was the foundation upon which our family was built, and their legacy lives on in each of us.

John and Jane met in 1960 at a local dance hall. John always said he knew from the moment he saw Jane that she was the one. Jane would laugh and say it took her a few more dances to be convinced. But once they found each other, they never let go.

Through raising children, building careers, facing challenges, and celebrating victories, they did it all hand in hand. They showed us that true love isn't just about the wedding day - it's about choosing each other every day for a lifetime.

Though they left us at different times, we know they are together again, probably dancing to their favorite song. Their love story continues, and their memory will forever be a blessing to all who knew them.

With love and gratitude,
The Doe Family
`,
        },
        {
          type: "albumSection",
          order: 4,
          title: "A Lifetime Together",
          subheading: "Cherished Moments Through the Years",
          photos: [
            {
              photo:
                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60",
              caption: "Wedding day, June 15, 1962",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=60",
              caption: "First home together, 1963",
            },
            {
              photo:
                "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_800/woman.jpg",
              caption: "With their children, Christmas 1975",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1200&q=60",
              caption: "25th anniversary celebration",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60",
              caption: "Golden anniversary with grandchildren",
            },
            {
              photo:
                "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=60",
              caption: "Last vacation together, 2009",
            },
          ],
        },
        {
          type: "timelineSection",
          order: 5,
          title: "Their Journey Together",
          subheading: "Milestones of a Shared Life",
          events: [
            {
              date: "1960-05-14",
              caption: "John and Jane meet at the Spring Dance",
              photo:
                "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "1962-06-15",
              caption: "Wedding day at St. Mary's Church",
              photo:
                "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "1965-03-20",
              caption: "Welcome their first child, Sarah",
              photo:
                "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "1987-06-15",
              caption: "Celebrate 25th wedding anniversary",
              photo:
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "2012-06-15",
              caption: "Golden anniversary - 50 years of love",
              photo:
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "2010-09-03",
              caption: "John passes away peacefully",
              photo:
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=60",
            },
            {
              date: "2012-11-20",
              caption: "Jane reunites with John",
              photo:
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=60",
            },
          ],
        },
        {
          type: "textSection",
          title: "Message from the Family",
          order: 6,
          bodyText: `
We want to thank everyone who has supported our family through the loss of both Mom and Dad. Your love and kindness have been a source of strength during this difficult time.

John and Jane lived a beautiful life together, filled with love, laughter, and devotion to family and friends. They taught us the true meaning of commitment, partnership, and unconditional love.

While we miss them dearly, we find comfort in knowing they are together again. Their love story will continue to inspire us and future generations of our family.

Thank you for being part of their journey and for keeping their memory alive in your hearts.

With love and gratitude,
The Doe Family`,
        },
        {
          type: "familyTreeSection",
          order: 7,
          title: "Family Tree",
          subheading: "The legacy of John & Jane's love",
          members: [
            {
              name: "Robert Doe",
              relationship: "John's father",
              dob: "1910-03-15",
              photo: "https://i.pravatar.cc/200?img=54",
            },
            {
              name: "Mary Doe",
              relationship: "John's mother",
              dob: "1912-07-22",
              photo: "https://i.pravatar.cc/200?img=47",
            },
            {
              name: "William Smith",
              relationship: "Jane's father",
              dob: "1908-11-10",
              photo: "https://i.pravatar.cc/200?img=22",
            },
            {
              name: "Elizabeth Smith",
              relationship: "Jane's mother",
              dob: "1915-04-18",
              photo: "https://i.pravatar.cc/200?img=36",
            },
            {
              name: "Sarah Wilson",
              relationship: "daughter",
              dob: "1965-03-20",
              photo: "https://i.pravatar.cc/200?img=5",
            },
            {
              name: "Michael Doe",
              relationship: "son",
              dob: "1968-08-14",
              photo: "https://i.pravatar.cc/200?img=9",
            },
            {
              name: "Jennifer Doe",
              relationship: "daughter",
              dob: "1972-12-05",
              photo: "https://i.pravatar.cc/200?img=31",
            },
            {
              name: "David Kim",
              relationship: "grandson",
              dob: "1995-06-12",
              photo: "https://i.pravatar.cc/200?img=13",
            },
            {
              name: "Emma Wilson",
              relationship: "granddaughter",
              dob: "1998-09-25",
              photo: "https://i.pravatar.cc/200?img=49",
            },
            {
              name: "James Doe",
              relationship: "grandson",
              dob: "2001-02-14",
              photo: "https://i.pravatar.cc/200?img=23",
            },
            {
              name: "Lily Doe",
              relationship: "granddaughter",
              dob: "2005-11-30",
              photo: "https://i.pravatar.cc/200?img=68",
            },
          ],
        },
      ],
    },
    "maria-santos": {
      actionButtons: {
        sendCondolences: true,
        addTribute: true,
        share: true,
      },
      themeId: "ocean-memories",
      backgroundPhoto:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=60",
      profilePhoto: "https://i.pravatar.cc/200?img=25",
      memorialHeader: "In Loving Memory",
      fullName: "Maria Santos",
      dob: "1942-03-15",
      dod: "2023-08-12",
      quote: "Like the ocean waves, her love was endless and eternal.",
      birthLocation: "Lisbon, Portugal",
      burialLocation: "Oceanview Cemetery\nSan Francisco, CA",
      deathLocation: "San Francisco, CA",
      sections: [
        {
          type: "textSection",
          order: 1,
          title: "A Life Well Lived",
          subheading: "Remembering Maria's incredible journey",
          bodyText:
            "Maria Santos was a beacon of light in our community. Her passion for marine biology and ocean conservation inspired countless students and colleagues throughout her 40-year career as a professor at UC San Francisco.\n\nShe dedicated her life to understanding and protecting our oceans, publishing over 50 research papers and mentoring hundreds of students who now carry on her legacy worldwide.",
        },
      ],
    },
    "david-chen": {
      actionButtons: {
        sendCondolences: true,
        addTribute: true,
        share: true,
      },
      themeId: "minimalist-white",
      backgroundPhoto:
        "https://images.unsplash.com/photo-1486312338219-ce68e2c6b7d3?auto=format&fit=crop&w=1600&q=60",
      profilePhoto: "https://i.pravatar.cc/200?img=33",
      memorialHeader: "Celebrating",
      fullName: "David Chen",
      dob: "1985-07-22",
      dod: "2024-01-05",
      quote: "Innovation is born from the courage to think differently.",
      birthLocation: "Taipei, Taiwan",
      burialLocation: "Mountain View Cemetery\nPalo Alto, CA",
      deathLocation: "Palo Alto, CA",
      sections: [
        {
          type: "textSection",
          order: 1,
          title: "Tech Visionary",
          subheading: "Pioneering the future of technology",
          bodyText:
            "David was a brilliant software engineer and entrepreneur who co-founded three successful startups in Silicon Valley. His innovative approach to artificial intelligence and machine learning has left an indelible mark on the tech industry.\n\nBeyond his professional achievements, David was known for his mentorship of young engineers and his commitment to making technology accessible to underserved communities.",
        },
      ],
    },
    "elena-rossi": {
      actionButtons: {
        sendCondolences: true,
        addTribute: true,
        share: true,
      },
      themeId: "watercolor-dreams",
      backgroundPhoto:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1600&q=60",
      profilePhoto: "https://i.pravatar.cc/200?img=44",
      memorialHeader: "Remembering",
      fullName: "Elena Rossi",
      dob: "1955-11-08",
      dod: "2023-12-20",
      quote:
        "Art is the language of the soul, speaking what words cannot express.",
      birthLocation: "Florence, Italy",
      burialLocation: "Père Lachaise Cemetery\nParis, France",
      deathLocation: "Paris, France",
      sections: [
        {
          type: "textSection",
          order: 1,
          title: "Master Artist",
          subheading: "A lifetime devoted to beauty and creativity",
          bodyText:
            "Elena Rossi was a renowned painter whose watercolor masterpieces graced galleries across Europe and North America. Her unique style, blending classical techniques with contemporary themes, earned her international acclaim.\n\nShe taught at the École des Beaux-Arts in Paris for over 20 years, inspiring a new generation of artists with her passion for color, light, and emotional expression through art.",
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
