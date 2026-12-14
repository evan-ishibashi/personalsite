// Every word on the site lives in this file.
//
// Edit the text between the quotes and save; nothing else needs to change.
// A value of null shows a visible "TODO" marker on the page, so anything
// still missing is easy to spot. An empty link ("") leaves its text unlinked.

window.SITE = {
  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  // The first screen: the name, with an animated picture-link on each side.
  // Each scene names a <template> in index.html and says where a click goes.
  hero: {
    name: "Evan Ishibashi",
    scenes: [
      { template: "scene-violin", label: "Violin", href: "https://www.youtube.com/watch?v=cfFHnaCzdK8" },
      { template: "scene-basketball", label: "Who Got Next?", href: "#whogotnext" },
      { template: "scene-photobooth", label: "Recollection Studio", href: "#recollection" },
    ],
  },

  work: {
    heading: "Work",
    projects: [
      {
        id: "recollection",
        feature: true,
        title: "Recollection Studio",
        lede: "A photo booth that turns you into a trading card, and then it moves.",
        paragraphs: [
          "It's for the people standing in line at a wedding or a birthday. They walk away holding a card with their own face on it, about a minute after the photo was taken.",
          "It has run at one real event so far: my own 32nd birthday. The first card it printed was me with my parents.",
        ],
        // TODO (Evan): one sentence on why you built it, in the voice of the Alvin line.
        why: null,
        steps: [
          { title: "In line", text: "Scan the sign and type your name on your own phone. You get a QR code. There's no app." },
          { title: "At the booth", text: "Scan in and see yourself live inside your card while a real camera takes the shot." },
          { title: "A minute later", text: "The card prints, front and back." },
          { title: "Afterwards", text: "Scan the back and the photo comes to life on your phone. Share it, or leave the hosts a note." },
        ],
        // TODO (Evan): stack line, in the same format as the other projects.
        stack: null,
        link: { label: "recollection.studio", href: "https://recollection.studio" },
        media: [
          {
            type: "video",
            src: "images/recollection/kiosk.mp4",
            poster: "images/recollection/kiosk.jpg",
            label: "A screen recording of the booth: a guest scans a QR code, sees themselves live inside a trading card, takes the photo and sends it to print.",
          },
          {
            type: "video",
            src: "images/recollection/moment-003.mp4",
            poster: "images/recollection/moment-003.jpg",
            label: "The photo on a printed card coming to life as a short moving clip.",
            caption: "…and then it moves.",
          },
          {
            type: "image",
            src: "images/recollection/card-001.jpg",
            alt: "A trading card titled Evan's 32nd, showing Evan between his mom and dad, all three laughing. It is numbered No. 001.",
            caption: "No. 001",
          },
        ],
      },
      {
        id: "whogotnext",
        title: "Who Got Next?",
        lede: "My friend Alvin was tracking the order of more than thirty players with pen and paper.",
        paragraphs: [
          "So I built him an app that keeps track of who has next at pickup basketball, and keeps score while the game is on.",
        ],
        stack: "TypeScript | React",
        link: { label: "Open the app", href: "https://whogotnext.netlify.app/" },
        media: [
          { type: "image", src: "images/whogotnext.png", alt: "The Who Got Next app: two team rosters, a game clock at 20:00 and a numbered queue of players waiting." },
        ],
      },
      {
        id: "ask-pastor-kim",
        title: "Ask Pastor Kim",
        lede: "My church's website holds more than a decade of resources.",
        paragraphs: [
          "This chatbot lets church members search all of it by asking a question about the church's events, ministries and resources.",
          "It runs semantic search with OpenAI embeddings and Pinecone, and the index is rebuilt every week through GitHub Actions.",
        ],
        stack: "Python | FastAPI | Pinecone | OpenAI API | GitHub Actions",
        link: { label: "Ask it something", href: "https://ask-pastor-kim.netlify.app/" },
        media: [
          { type: "image", src: "images/ask-pastor-kim.png", alt: "The Ask Pastor Kim chatbot answering a question about the church." },
        ],
      },
      {
        id: "shot-tracker",
        title: "Shot Tracker",
        lede: "I wanted to know my shooting percentage without counting every shot myself.",
        paragraphs: [
          "It watches video of me shooting and calls the makes and the misses, using YOLO and OpenCV on a model I trained with footage I labeled by hand.",
        ],
        stack: "Python | OpenCV | YOLO",
        link: null,
        media: [
          { type: "youtube", src: "https://www.youtube.com/embed/-kA7JVYl2MA?si=F3rxHI6gav-0WY-L", label: "Computer vision basketball shot tracker demo" },
        ],
      },
    ],
  },

  about: {
    heading: "About",
    photo: { src: "images/IMG_9477.JPG", alt: "Evan Ishibashi" },
    paragraphs: [
      // To restore it, add after the first sentence:
      // "I was also a biblical counselor at my church in LA."
      "I spent my early career recruiting at Google and selling adtech software, then switched into engineering through a remote bootcamp. I'm a relationships person in a technical field, and that has often left me feeling a bit out of place in both worlds. So I build for rooms of people: a church's archive, my friend's list at the basketball court, a line at a party.",
    ],
    // The linked words get a link only once linkHref is filled in.
    personal: {
      before: "Basketball, surfing, snowboarding, and ",
      linkText: "violin, occasionally at weddings",
      linkHref: "https://www.youtube.com/watch?v=cfFHnaCzdK8",
      after: ".",
    },
  },

  contact: {
    heading: "Contact",
    links: [
      { label: "GitHub", href: "https://github.com/evan-ishibashi", icon: "fa-github" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/evanishibashi/", icon: "fa-linkedin" },
    ],
  },
};
