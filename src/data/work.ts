// Projects shown on the "production" and "extra" pages,
// in the order they appear. (Their gallery pages live at /work/<slug>.)
// Each project has a cover image (shown on the work page) and the
// rest of its photos (shown in its gallery when the cover is clicked).
// Photos live in public/work/<slug>/.

export interface Credit {
  /** Shown before the colon. Leave empty for a name on its own line. */
  role: string;
  /** Leave empty for a heading line such as "Featuring:". */
  name: string;
}

export interface Project {
  slug: string;
  title: string;
  cover: string;
  /** Gallery photos in order. A .mp4 file plays as a short silent loop. */
  images: string[];
  /** A short note shown under the title, above the credits. */
  description?: string;
  /** Credit lines, in groups. A small gap is shown between groups. */
  credits: Credit[][];
  /** True when the gallery photos are wide spreads rather than portraits. */
  wide?: boolean;
  /** True to show the cover in its own shape instead of cropping it to 4:5. */
  landscapeCover?: boolean;
  /**
   * For a video item: the video file. It loops silently as the cover on
   * the work page, and plays with sound and controls on its own page.
   * The cover image is used as its still preview while it loads.
   */
  video?: string;
  /**
   * A short clip to loop as the cover on the work/extra page. For a video
   * item it's a small version of the video; it can also be used on its own
   * to give a photo gallery a moving cover.
   */
  coverVideo?: string;
  /** The video's width and height, if it isn't a standard 16:9 or 9:16 shape. */
  videoSize?: [number, number];
  /** Which menu page lists this item. Leave out for "production". */
  section?: "extra";
}

// The AW26 shoots share one credit list.
const aw26Credits: Credit[] = [
  { role: "Art Director", name: "Joanie del Santo" },
  { role: "Photo", name: "Kodai" },
  { role: "Stylist", name: "Yuto Inagaki" },
  { role: "Hair", name: "Mikio Aizawa" },
  { role: "Makeup", name: "Takenaka" },
  { role: "Models", name: "Dotayin, Kenya, Shiori, Seydi" },
  { role: "Casting", name: "Kosuke Kuroyanagi" },
  { role: "Executive Producer", name: "Mandy Chen" },
];

export const projects: Project[] = [
  {
    slug: "aw26-portraits",
    title: "AW26 Portraits",
    cover: "outro-gunmetal-shiori-crop.jpg",
    images: [
      "intro-gunmetal-kenya-crop.jpg",
      "tourlife-silver-black-kenya.jpg",
      "baby-tort-shiori.jpg",
      "twostep-silvergreen-dotain.jpg",
      "dog-black-seydi.jpg",
      "baby-redtort-dotain.jpg",
      "jewel-silvertort-kenya.jpg",
      "sudoku-redtort-seydi.jpg",
      "empty-black-silver-kenya.jpg",
      "empty-purp-ken-detail-crop.jpg",
      "empty-tort-seydi-extra.jpg",
      "empty-purple-shi-crop.jpg",
      "tourlife-purple-dotain2.jpg",
    ],
    credits: [aw26Credits],
  },
  {
    slug: "seeing-is-believing",
    title: "Seeing is Believing",
    cover: "page.jpg",
    wide: true,
    images: [
      "page2.jpg",
      "page4.jpg",
      "page5.jpg",
      "page7.jpg",
      "page8.jpg",
      "page10.jpg",
    ],
    credits: [
      [
        { role: "Art Director", name: "Joanie Del Santo" },
        { role: "Photographer", name: "Ryley Paskal" },
      ],
      [
        { role: "EP", name: "Mandy Chen" },
        { role: "Producer", name: "Sydny Furuichi" },
        { role: "Producer", name: "Brent Assayag" },
        { role: "Production Company", name: "ANNO" },
      ],
      [
        { role: "1st Photo Assistant", name: "Brett William Childs" },
        { role: "2nd Photo Assistant", name: "Chase Harding" },
      ],
      [
        { role: "Stylist", name: "David Friend" },
        { role: "Stylist Assistant", name: "Alyssa Zaragoza" },
        { role: "Makeup Artist", name: "Zaheer Sukhnandan" },
        { role: "Hair Stylist", name: "Virginie Pineda" },
      ],
      [
        { role: "Angel", name: "Yuina Sugawara" },
        { role: "Suburban Woman", name: "Corina Pandelica" },
        { role: "Dog", name: "Bodhi" },
        { role: "Piano Teacher", name: "George Murray" },
        { role: "Kid 1", name: "Maxwell Zhang" },
        { role: "Kid 2", name: "Kina Chen" },
        { role: "Teenager 1", name: "Jaden Stubbe" },
        { role: "Teenager 2", name: "Eilish Constance" },
        { role: "Teenager 3", name: "Ida Kweskin" },
      ],
      [
        { role: "Key PA", name: "Tanja Meyer" },
        { role: "Truck PA", name: "Dallys Dorsey" },
        { role: "Set PA", name: "David Lopez" },
      ],
      [{ role: "Retoucher", name: "Bryn Lanyon" }],
      [{ role: "Bonnie Clyde", name: "Jon Yuan, Mandy Chen" }],
      [{ role: "Special Thanks to", name: "Brandon Kit Ly and Tiff Hsieh" }],
    ],
  },
  {
    slug: "aw26-kodai",
    title: "AW26 KODAI",
    cover: "20261003_bonnieclyde450101.jpg",
    images: [
      "20261003_bonnieclyde450365.jpg",
      "20261003_bonnieclyde450596.jpg",
    ],
    credits: [aw26Credits],
  },
  {
    slug: "therapist",
    title: "Therapist",
    cover: "duo1-0498.jpg",
    landscapeCover: true,
    wide: true,
    images: [
      "duo2-1109.jpg",
      "duo2-1204.jpg",
      "solo2-1483.jpg",
      "solo4-1820.jpg",
      "img-4191.jpg",
      "img-4212.jpg",
    ],
    credits: [
      [
        { role: "Photographer", name: "Amy Lee" },
        { role: "Digi + lighting", name: "David Jung" },
        { role: "Stylist", name: "Annie Lavie" },
        { role: "HMUA", name: "Adriana González, Aracely" },
        { role: "Talent", name: "Leo Reilly, Cierra O'Day, Elianah Sukoenig" },
        { role: "Production", name: "Mandy Chen" },
      ],
    ],
  },
  {
    slug: "librarian",
    title: "Librarian",
    cover: "scan-8.jpg",
    wide: true,
    images: [
      "scan-2.jpg",
      "scan-6.jpg",
      "scan-9.jpg",
      "scan-10.jpg",
      "scan-11.jpg",
      "scan-12.jpg",
    ],
    credits: [
      [
        { role: "CD", name: "Jon Yuan, Justin Ma" },
        { role: "Photographer", name: "Amy Lee" },
        { role: "Digitech/ Gaffer", name: "David Jung" },
        { role: "Models", name: "Priscilla Robinson, Nigel" },
        { role: "HMUA", name: "Adriana González" },
        { role: "Stylist", name: "Julian Mccandles" },
        { role: "Production", name: "Mandy Chen" },
      ],
    ],
  },
  {
    slug: "say-you-dont-love-me",
    title: "Say You Don't Love Me",
    cover: "holdfade-poster.jpg",
    landscapeCover: true,
    wide: true,
    video: "holdfade.mp4",
    coverVideo: "holdfade-cover.mp4",
    images: [],
    credits: [
      [
        { role: "Director", name: "Pennacky" },
        { role: "AC/Gimbal Op", name: "Jake Sanjongco" },
        { role: "Swing", name: "Sadira Wong" },
        { role: "Talent", name: "Winona Romy, Casey Kelly" },
        { role: "Casting", name: "Sara Lee" },
        { role: "Lighting", name: "Jacob Dugger" },
        { role: "Sound", name: "Joel Jasper" },
        { role: "HMU", name: "Aracely, Kyle Meek" },
        { role: "Styling", name: "Annie Lavie" },
        { role: "Production", name: "@mandechen" },
      ],
    ],
  },
  {
    slug: "i-exploding-heart-new-york",
    section: "extra",
    title: "I EXPLODING HEART NEW YORK",
    cover: "ny-store-poster.jpg",
    landscapeCover: true,
    wide: true,
    video: "ny-store.mp4",
    coverVideo: "ny-store-cover.mp4",
    videoSize: [1280, 960],
    images: [],
    credits: [
      [
        { role: "Director", name: "Sophie Hall-Mochkatel" },
        { role: "Producers", name: "Roya Alidjani & Tiana Cantu" },
        { role: "Production Company", name: "Lady Trap Productions" },
        { role: "DP", name: "Violet Smith" },
        { role: "AD", name: "Rekebah Strauss" },
        { role: "1st AC", name: "Gianfranco Bello" },
        { role: "2nd AC/Loader", name: "Veronica Lupo" },
        { role: "Gaffer", name: "Eli Kravetz" },
        { role: "KG", name: "Neha Fernandes" },
        { role: "BE/Dolly", name: "Christopher Mitchell" },
        { role: "BG", name: "Benjamin Wanko" },
        { role: "Sound Mixer", name: "Rhea Li" },
        { role: "Stylist", name: "Haley Tju" },
        { role: "PA", name: "Meredith Ford" },
        { role: "Truck PA", name: "Stephen Lane Taylor" },
        { role: "Featuring", name: "" },
        { role: "", name: "Mandy Chen" },
        { role: "", name: "Darrick Peartree" },
        { role: "", name: "Makayla Vicente" },
        { role: "", name: "Hong Chen" },
        { role: "", name: "Robert Earl" },
        { role: "", name: "Robert Fetik" },
        { role: "", name: "Laura del Mar" },
      ],
      [
        { role: "Editor", name: "Théo Le Sourd" },
        { role: "Color", name: "Kaitlyn Battistelli" },
        { role: "Color House", name: "Ethos Studio" },
        { role: "Color Producer", name: "Jake Grom" },
        {
          role: "Sound Mix",
          name: "Dominic Walther Battista & Apollo Post House",
        },
        { role: "Music", name: "Auz & Duhvinci" },
      ],
    ],
  },
  {
    slug: "new-york-bts",
    section: "extra",
    title: "NEW YORK BTS",
    description:
      "Opened New York store 3 years after Los Angeles store's grand opening",
    cover: "img-3228.jpg",
    landscapeCover: true,
    wide: true,
    images: [
      "img-3228.jpg",
      "img-3544.jpg",
      "img-3626.jpg",
      "img-3700.jpg",
      "img-3836.jpg",
    ],
    credits: [],
  },
  {
    slug: "meet-me-in-new-york-popup",
    section: "extra",
    title: "MEET ME IN NEW YORK POPUP",
    description:
      "Led the second NYC pop-up. Hiring, marketing, gifting, event.",
    cover: "img-5915-poster.jpg",
    coverVideo: "img-5915.mp4",
    videoSize: [1080, 1080],
    wide: true,
    // .mp4 files play as short silent loops inside the gallery.
    images: [
      "img-3078.jpg",
      "img-5776.mp4",
      "img-5795.jpg",
      "img-5797.jpg",
      "img-5803.jpg",
      "img-5913.jpg",
    ],
    credits: [],
  },
  {
    slug: "sabukaru-gata-bonnie-clyde-tokyo-party",
    section: "extra",
    title: "SABUKARU X GATA X BONNIE CLYDE TOKYO PARTY",
    description: "Led event pre and post production & gifting.",
    cover: "flyer.jpg",
    // Show the whole flyer rather than trimming it.
    landscapeCover: true,
    wide: true,
    images: ["crowd.jpg", "clip-1.mp4", "singer.jpg", "clip-2.mp4"],
    credits: [],
  },
];

export const imagePath = (project: Project, file: string) =>
  `/work/${project.slug}/${file}`;

/** The menu page an item is listed on, which its × goes back to. */
export const sectionHref = (project: Project) =>
  `/${project.section ?? "production"}`;

/** The items listed on one menu page. */
export const projectsIn = (section: "production" | "extra") =>
  projects.filter((project) => (project.section ?? "production") === section);

/** A video item's width and height. */
export const videoSize = (project: Project): [number, number] =>
  project.videoSize ?? (project.landscapeCover ? [1280, 720] : [720, 1280]);
