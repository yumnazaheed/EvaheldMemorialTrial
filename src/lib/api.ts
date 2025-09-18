// Mock API functions for memorial data
import type { Memorial, MemorialsData } from "./types";

export const fetchMemorialBySlug = async (slug: string): Promise<Memorial> => {
  // Simulate network delay
  // await new Promise((resolve) => setTimeout(resolve, 3000));

  // Mock data - in a real app, this would be an API call
  const memorials: MemorialsData = {
    "john-doe": {
      actionButtons: {
        sendCondolences: true,
        share: true,
      },
      colorTheme: "#662D91",
      backgroundPhoto:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      profilePhoto: "https://picsum.photos/200/200?random=2",
      memorialHeader: "Remembering",
      fullName: "John Doe",
      dob: "1985-06-15",
      dod: "2025-01-12",
      birthLocation: "New York, USA",
      burialLocation: "New York, USA",
      deathLocation: "Los Angeles, USA",
      sections: [
        {
          type: "contentSliderSection", // one or more video or photo slides
          content: [
            {
              type: "photo",
              url: "https://picsum.photos/1000/600?random=3",
            },
            {
              type: "video",
              url: "https://www.w3schools.com/html/mov_bbb.mp4",
            },
            {
              type: "photo",
              url: "https://picsum.photos/1000/600?random=4",
            },
          ],
        },
        {
          type: "tributesPreviewSection",
          category: "Family & Friends",
          tributes: [
            {
              name: "Jane Doe",
              relationship: "Sister",
              text: "John was an amazing brother. He will be missed forever.",
              photo: "https://picsum.photos/200/200?random=5",
            },
            {
              name: "Mark Smith",
              relationship: "Friend",
              text: "John's energy and positivity will always stay with me.",
              photo: "https://picsum.photos/200/200?random=6",
            },
          ],
        },
        {
          type: "textSection",
          title: "Eulogy",
          subheading: "Through the Eyes of Loved Ones",
          bodyText:
            "John was a loving person who brought joy and laughter to everyone around him.",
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
    throw new Response("Memorial not found", { status: 404 });
  }

  return memorial;
};
