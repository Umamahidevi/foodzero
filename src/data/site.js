// Central content for FoodZero — keeps pages declarative and reusable.

export const CONTACT = {
  phone: '+86 852 346 000',
  email: 'info@foodzero.com',
  addressLine1: '1959 Sepulveda Blvd.',
  addressLine2: 'Culver City, CA, 90230',
}

export const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'MENU', to: '/menu' },
  {
    label: 'BLOGS',
    to: '/blogs',
    children: [
      { label: '1 Column', to: '/blogs?layout=one' },
      { label: '2 Columns', to: '/blogs?layout=two' },
    ],
  },
  { label: 'ABOUT', to: '/about' },
  { label: 'PORTFOLIO', to: '/portfolio' },
  { label: 'CONTACT', to: '/contact' },
]

// Home — "Our Menu" two-column list
export const HOME_MENU = [
  { name: 'Deep Sea Snow White Cod Fillet', price: 20, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { name: 'Steak With Rosemary Butter', price: 22, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { name: 'Cucumber Salad', price: 18, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { name: 'Natural Wine Pairing', price: 90, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
]

// Home — feature trio
export const FEATURES = [
  { title: 'Premium Quality', icon: 'fish', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu' },
  { title: 'Seasonal Vegetables', icon: 'carrot', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu' },
  { title: 'Fresh Fruit', icon: 'citrus', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu' },
]

// Home — blog teasers
export const BLOG_TEASERS = [
  {
    img: '/images/blog-1.jpg',
    tag: 'Fashion',
    author: 'Julie Christie',
    avatar: '/images/avatar-john.jpg',
    date: 'October 17, 2021',
    time: '3:33 pm',
    comments: 2,
    title: 'Fruit and vegetables and protection against diseases',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    img: '/images/blog-2.jpg',
    tag: 'Fashion',
    author: 'Dianne Russell',
    avatar: '/images/avatar-john.jpg',
    date: 'October 17, 2021',
    time: '3:33 pm',
    comments: 2,
    title: "Asparagus Spring Salad with Rocket, Goat's Cheese",
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
]

// Home — calories category cards
export const CATEGORIES = [
  { name: 'Starters', img: '/images/cal-starters.jpg' },
  { name: 'Mains', img: '/images/cal-mains.jpg' },
  { name: 'Soups', img: '/images/cal-soups.jpg' },
]

// Home — testimonials
export const TESTIMONIALS = [
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus Lorem ipsum dolor sit amet.',
    name: 'John Doe',
    role: 'Bloger',
    avatar: '/images/avatar-john.jpg',
  },
  {
    quote:
      'Cras ultricies ligula sed magna dictum porta. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Nulla quis lorem ut libero malesuada feugiat.',
    name: 'Sara Lin',
    role: 'Food Critic',
    avatar: '/images/avatar-john.jpg',
  },
  {
    quote:
      'Curabitur aliquet quam id dui posuere blandit. Donec sollicitudin molestie malesuada. Proin eget tortor risus. Vestibulum ac diam sit amet quam vehicula.',
    name: 'Mike Ross',
    role: 'Regular',
    avatar: '/images/avatar-john.jpg',
  },
]

// Menu page — sections
export const MENU_SECTIONS = [
  {
    name: 'Starters',
    img: '/images/menu-plate.jpg',
    items: [
      { name: 'Grilled Okra and Tomatoes', price: 20, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { name: 'Cucumber Salad', price: 18, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { name: 'Basil Pancakes', price: 12, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    ],
  },
  {
    name: 'Mains',
    img: '/images/mains-steak.jpg',
    items: [
      { name: 'Deep Sea Snow White Cod Fillet', price: 20, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { name: 'Steak With Rosemary Butter', price: 22, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { name: 'Steaks with Grilled Kimchi', price: 20, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    ],
  },
  {
    name: 'Pastries & Drinks',
    img: '/images/drinks.jpg',
    items: [
      { name: 'Wine Pairing', price: 158, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { name: 'Natural Wine Pairing', price: 168, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      { name: 'Whisky Flyer', price: 90, desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    ],
  },
]

// About page — team
export const TEAM = [
  { role: 'Restuarant Manager', name: 'Carson Hugn', img: '/images/team-carson.png', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare nunc nisl.' },
  { role: 'Executive Chef', name: 'Jane Cooper', img: '/images/team-jane.png', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi.' },
]

// About page — process steps (Slice / Pickled / Bake to match the design)
export const PROCESS = [
  { no: '01', title: 'Slice', img: '/images/process-slice.png', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam.' },
  { no: '02', title: 'Pickled', img: '/images/salt-pepper.png', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.' },
  { no: '03', title: 'Bake', img: '/images/process-bake.png', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet.' },
]

// Blogs page — posts
export const BLOG_POSTS = [
  { img: '/images/blog-1.jpg', tag: 'Fashion', author: 'Julie Christie', date: 'October 17,2021', time: '3:33 pm', comments: 2, title: 'Fruit and vegetables and protection against diseases', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { img: '/images/blog-2.jpg', tag: 'Fashion', author: 'Dianne Russell', date: 'October 17,2021', time: '3:33 pm', comments: 2, title: "Asparagus Spring Salad with Rocket, Goat's Cheese", excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { img: '/images/blog-3.jpg', tag: 'Fashion', author: 'Jenifier Lopez', date: 'October 17,2021', time: '3:33 pm', comments: 2, title: 'The Best Style of Dough for Dumplings', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { img: '/images/blog-4.jpg', tag: 'Fashion', author: 'Theresa Webb', date: 'October 17,2021', time: '3:33 pm', comments: 2, title: '7 Reasons to Start Your Day With Lemon Water', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { img: '/images/blog-5.jpg', tag: 'Fashion', author: 'Cody Fisher', date: 'October 17,2021', time: '3:33 pm', comments: 2, title: 'Three Ideas for Cooking Goat Meat at Home', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { img: '/images/blog-6.jpg', tag: 'Fashion', author: 'Leslie Alexander', date: 'October 17,2021', time: '3:33 pm', comments: 2, title: "12 Sparkling Wines We're Loving This Summer", excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
]

// Portfolio - Grids page
export const PORTFOLIO_FILTERS = ['All', 'Starter', 'Launch', 'Dinner', 'Drinks', 'Sweets', 'Fruits']

export const PORTFOLIO = [
  {
    img: '/images/portfolio-cod.jpg',
    title: 'Premium Deep Sea Snow White Cod Fillet',
    tags: ['Launch', 'Dinner'], cats: ['launch', 'dinner'],
    span: 4, aspect: '1076 / 990', featured: true, composed: true,
  },
  {
    img: '/images/portfolio-wine.jpg',
    title: 'Option of natural wine available',
    tags: ['Drink', 'Fruits'], cats: ['drinks', 'fruits'],
    span: 2, aspect: '508 / 990',
  },
  {
    img: '/images/portfolio-soup.jpg',
    title: 'Best pumpkin for pumpkin soup',
    tags: ['Launch', 'Starters'], cats: ['launch', 'starter'],
    span: 2, aspect: '508 / 990',
  },
  {
    img: '/images/portfolio-steak.jpg',
    title: 'Strip Steak With Rosemary Butter',
    tags: ['Dinner', 'Launch'], cats: ['dinner', 'launch'],
    span: 4, aspect: '1076 / 990',
  },
  {
    img: '/images/menu-plate.jpg',
    title: 'Braised Sliced Abalone,Fish Maw with Premium Seafood',
    tags: ['Cold Dishes', 'Starters'], cats: ['starter'],
    span: 3, aspect: '792 / 990',
  },
  {
    img: '/images/portfolio-prawn.jpg',
    title: 'Pan Fried Live Prawn with Superior Soy Sauce',
    tags: ['Starter', 'Dinner'], cats: ['starter', 'dinner'],
    span: 3, aspect: '792 / 990',
  },
]
