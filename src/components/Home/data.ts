export type PostType = {
  id: number;
  imgUrl: string;
  category: string;
  title: string;
  description: string;
  url: string;
};

export const passionsData = [
  {
    name: "Entrepreneurship",
    description:
      "Building solutions that drive meaningful impacts in our communities.",
    src: "/images/entrepreneur.jpg",
    url: "/entrepreneurship",
  },
  {
    name: "Science",
    description:
      "Using research and technology to tackle real-world challenges and improve lives.",
    src: "/images/science.jpg",
    url: "/science",
  },
  {
    name: "Arts",
    description:
      "Expressing the human experience through music, storytelling, and visual art.",
    src: "/images/arts.jpg",
    url: "/arts",
  },
  {
    name: "Philosophy",
    description:
      "Exploring practical ideas that enhance our understanding of life and promote well-being.",
    src: "/images/philosophy.jpg",
    url: "/philosophy",
  },
];

export const FeaturedWorkData = [
  {
    id: 1,
    title: "aavaa",
    subTitle: "A New Way to Experience the World",
    description:
      "I founded AAVAA to address the hearing challenges faced by my grandparents, which ignited my passion for creating accessible technology. After seeing a close friend struggle with technology following a life-changing accident, I expanded our mission to include solutions for individuals with mobility impairments. AAVAA is dedicated to revolutionising human-computer interaction through innovative devices that empower users to navigate their environments with ease. Our flagship technology includes a patented wearable sensor system designed to monitor head movements, gaze direction, and intentional blinks. This innovative system revolutionises user interaction with devices. AAVAA has been acknowledged as a leading startup in the fields of neuroscience and human-computer interaction. We are dedicated to improving the quality of life for individuals with accessibility challenges.",
    link: "https://aavaa.com",
    imgUrl: "/images/aavaa.png",
  },
];

export const ResearchData = [
  {
    id: 1,
    title:
      "With the ability to track facial gestures, this headset gives the appearance of being able to read a user's mind",
    description:
      "AAVAA devices translate brain and bio signals into commands for devices. (AAVAA/aavaa.com)",
    url: "https://www.ctvnews.ca/sci-tech/with-the-ability-to-track-facial-gestures-this-headset-gives-the-appearance-of-being-able-to-read-a-user-s-mind-1.6571744",
  },
  {
    id: 2,
    title:
      "Brain-Computer Interface (BCI) Technology: Revolutionizing Healthcare with Brain-Controlled Technology",
    description:
      "From diagnostics to treatment methodologies, BCI technology can unravel new dimensions of understanding and intervention, fundamentally altering the landscape of patient care.",
    url: "https://medcitynews.com/2024/02/brain-computer-interface-bci-technology-revolutionizing-healthcare-with-brain-controlled-technology/",
  },
  {
    id: 3,
    title: "Why This Brain-Hacking Technology Will Turn Us All Into Cyborgs",
    description:
      "The future of smart technology is blurring the line between our devices and our minds—and could put our privacy and humanity at risk.",
    url: "https://www.thedailybeast.com/why-this-brain-hacking-technology-will-turn-us-all-into-cyborgs",
  },
  {
    id: 4,
    title:
      "The power of brain-computer interface assistive devices for motor impairments",
    description:
      "Naeem Komeilipoor, CTO of AAVAA, discusses how brain-computer interface assistive devices are working to overcome the limitations of current assistive products and how these devices enable users with motor impairments to operate devices without difficult physical or spoken commands.",
    url: "https://attoday.co.uk/exclusive-the-power-of-brain-computer-interface-assistive-devices-for-motor-impairments/",
  },
];

export const TopHighlightsData: PostType[] = [
  {
    id: 1,
    imgUrl: "/thumbnail/top1.jpg",
    category: "Talk",
    title: "e-Human: More Human or Less Human?",
    description: "Illuminate, TEDxMcGill, Montreal.",
    url: "/media",
  },
  {
    id: 2,
    imgUrl: "/thumbnail/1.jpg",
    category: "Music",
    title: "Naeem Komeilipoor - Long Live Life",
    description:
      "A vibrant, uplifting music video celebrating life and resilience.",
    url: "/arts/music",
  },
  {
    id: 3,
    imgUrl: "/thumbnail/top2.jpg",
    category: "Talk",
    title:
      "Cutting-Edge Convenience: Exploring Brava, eSight Go, and AAVA at CSUN",
    description:
      "Brava, eSight Go, and AAVA: cutting-edge assistive tech showcased at CSUN.",
    url: "/media",
  },
  {
    id: 4,
    imgUrl: "/thumbnail/top3.jpg",
    category: "Podcast",
    title:
      "How AAVAA’s Innovative Technology Platform Could Revolutionize Hearing and Wearable Tech. This Week in Hearing",
    description: "Podcast Interview",
    url: "/media",
  },

  {
    id: 5,
    imgUrl: "/images/story/huntingmoon.jpg",
    category: "Short Story",
    title: "Hunting the Moon",
    description: "A journey to catch the light beyond reach.",
    url: "/arts/story",
  },
];
