// Photos on /gallery. `slider` photos also appear in the homepage slider.
type GalleryPhoto = { title: string; caption: string; src: string; alt: string; width: number; height: number; slider?: boolean };

const photo = (name: string, title: string, caption: string, alt: string, size: [number, number] = [1280, 720], slider = false): GalleryPhoto => ({
  title, caption, alt, slider, src: `/images/${name}.webp`, width: size[0], height: size[1],
});
const hd: [number, number] = [1280, 720];

export const galleryPhotos: GalleryPhoto[] = [
  photo("arekere-lake-view-jiana-suites", "Arekere Lake", "The lake across the road from the hotel", "Arekere Lake with trees along its edge and JP Nagar buildings behind", [1100, 495], true),
  photo("jiana-suites-building-exterior", "The building", "Jiana Suites from the street", "Jiana Suites building with its white patterned front, seen between trees", hd, true),
  photo("jiana-suites-entrance-sign-jp-nagar", "The entrance", "Our name board in Kannada and English", "Entrance of Jiana Suites with its name board and glass doors", hd, true),
  photo("coffee-lake-view-window-jiana-suites", "Coffee by the window", "A room table with the lake behind it", "Two Jiana Suites mugs and a plant on a table by a window over the lake", hd, true),
  photo("room-bed-towel-swans-jiana-suites", "Ready for your arrival", "Fresh linen and towel swans", "Bed with teal cushions and two towel swans", hd, true),
  photo("executive-room-work-desk-jiana-suites", "Desk and wardrobe", "Space to work and unpack", "Room with a work desk, mirror, wardrobe and a table by the window", hd, true),
  photo("jiana-suites-grand-opening-entrance", "Opening day", "Balloons at the door when we opened", "Balloon arch at the entrance of Jiana Suites on opening day", [1000, 750], true),
  photo("jiana-suites-lobby-wall-lights", "The lobby", "The marble name wall and hanging lights", "Lobby wall with the Jiana Suites logo on marble and three hanging lights", [1280, 754]),
  photo("premium-king-lake-view-room-jp-nagar", "Premium King Lake View Room", "King bed and lake window", "King bed facing a window over Arekere Lake in the Premium King Lake View Room", [1280, 708]),
  photo("premium-king-partial-lake-view-room", "Premium King Partial Lake View Room", "King bed", "King bed with towel swans in the Premium King Partial Lake View Room"),
  photo("premium-twin-lake-view-room", "Premium Twin Lake View Room", "Two single beds by the window", "Two single beds and a wall-mounted TV in the Premium Twin Lake View Room"),
  photo("deluxe-twin-partial-lake-view-room", "Deluxe Twin Partial Lake View Room", "Two single beds", "Two single beds under a painting in the Deluxe Twin Partial Lake View Room"),
  photo("deluxe-queen-room-jp-nagar", "Deluxe Queen Room", "Queen bed", "Queen bed under a red and orange painting in the Deluxe Queen Room"),
  photo("deluxe-queen-lake-view-room", "Deluxe Queen Lake View Room", "Queen bed", "Queen bed with a towel swan in the Deluxe Queen Lake View Room"),
  photo("king-room-lake-window-jiana-suites", "Table for two", "A king room with windows on two sides", "King room with a round table, two blue chairs and the lake outside"),
  photo("king-room-with-window-jiana-suites", "King bed by the window", "Daylight in a king room", "King bed beside a bright window with grey curtains"),
  photo("twin-room-desk-and-seating-jiana-suites", "Twin room layout", "Beds, desk and seating corner", "Twin room seen from above with two beds, a desk and two chairs", [1280, 960]),
  photo("room-bed-and-seating-area-jiana-suites", "Seating area", "Bed, table and wardrobe", "Room with a bed in front and a seating area with two blue chairs behind"),
  photo("room-seating-corner-jiana-suites", "Seating corner", "Two chairs by the window", "Seating corner with two blue chairs, a mirror and a kettle on the desk"),
  photo("room-table-and-chairs-jiana-suites", "Round table", "Somewhere to eat or work", "Round table with two mugs and a plant between two blue chairs"),
  photo("tea-coffee-kettle-tray-jiana-suites", "Tea and coffee", "Kettle, sachets and toiletries", "Kettle on a tray with tea, coffee sachets and small toiletry bottles"),
  photo("room-wardrobe-and-kettle-shelf-jiana-suites", "Wardrobe and shelves", "Storage beside the desk", "Wooden wardrobe beside a lit shelf with a kettle and mugs"),
];
