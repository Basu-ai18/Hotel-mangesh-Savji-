
import { MenuCategory, GalleryImage } from './types';

export const RESTAURANT_NAME = "Hotel Mangesh (Savji)";
export const TAGLINE = "Authentic Savji Taste of Solapur";
export const PHONE = "09822281144";
export const ADDRESS = "343, C/1, Kanna Chowk, Bhavani Peth, Solapur, Maharashtra 413002";
export const PLUS_CODE = "MWH8+R7 Solapur, Maharashtra";
export const WHATSAPP_LINK = `https://wa.me/919822281144`;

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/hotelmangeshsavji?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  facebook: "https://www.facebook.com/people/Hotel-Mangesh-Savji/100064036104845/",
  twitter: "https://twitter.com",
  youtube: "https://youtube.com"
};

export const COLORS = {
  deepRed: "#8B0000",
  earthyBrown: "#4B3621",
  charcoal: "#121212",
  gold: "#D4AF37",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'chicken',
    title: 'Savji Chicken Specialties',
    items: [
      { 
        id: 'c1', 
        name: 'Savji Special Chicken Handi', 
        description: 'Tender chicken slow-cooked in traditional spicy Savji masala gravy with black pepper and clove notes.', 
        price: '₹340', 
        image: 'https://images.unsplash.com/photo-1603894584134-f1c9115d8624?q=80&w=1000&auto=format&fit=crop' 
      },
      { 
        id: 'c2', 
        name: 'Chicken Sukka', 
        description: 'Dry roasted chicken tossed with fresh coconut and our signature hand-pounded spices.', 
        price: '₹280', 
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=1000&auto=format&fit=crop' 
      },
      { 
        id: 'c3', 
        name: 'Chicken Rassa', 
        description: 'Authentic thin spicy gravy prepared using age-old Solapuri techniques. Best served with Bhakri.', 
        price: '₹260', 
        image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=1000&auto=format&fit=crop' 
      },
    ]
  },
  {
    id: 'mutton',
    title: 'Traditional Mutton Delights',
    items: [
      { 
        id: 'm1', 
        name: 'Mutton Savji Special', 
        description: 'Prime mutton pieces slow-braised in a rich, dark, aromatic gravy using the legendary Savji spice blend.', 
        price: '₹420', 
        image: 'https://images.unsplash.com/photo-1542367592-8849f5355146?q=80&w=1000&auto=format&fit=crop' 
      },
      { 
        id: 'm2', 
        name: 'Mutton Kharda', 
        description: 'A fiery Maharashtrian specialty—mutton cooked with crushed green chillies, garlic, and coriander.', 
        price: '₹380', 
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=1000&auto=format&fit=crop' 
      },
      { 
        id: 'm3', 
        name: 'Savji Mutton Thali', 
        description: 'The ultimate meal: Mutton Rassa, Mutton Sukka, Kheema Ball, Jowar Bhakri, and Pulao Rice.', 
        price: '₹450', 
        image: 'https://images.unsplash.com/photo-1626777554581-470a4ea15873?q=80&w=1000&auto=format&fit=crop' 
      },
    ]
  },
  {
    id: 'tandoor',
    title: 'Tandoor & Starters',
    items: [
      { 
        id: 's1', 
        name: 'Chicken Tandoori (Full)', 
        description: 'Whole chicken marinated in spiced yogurt and grilled to smoky perfection in our clay oven.', 
        price: '₹480', 
        image: 'https://images.unsplash.com/photo-1599481238640-4c1288750d7a?q=80&w=1000&auto=format&fit=crop' 
      },
      { 
        id: 's2', 
        name: 'Chicken Seekh Kebab', 
        description: 'Juicy minced chicken kebabs seasoned with cumin, coriander, and fresh green herbs.', 
        price: '₹280', 
        image: 'https://images.unsplash.com/photo-1599481238505-b8b0537a3f77?q=80&w=1000&auto=format&fit=crop' 
      },
      { 
        id: 's3', 
        name: 'Paneer Tikka', 
        description: 'Cubes of fresh paneer marinated with Kashmiri red chili and roasted till golden charred.', 
        price: '₹240', 
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=1000&auto=format&fit=crop' 
      },
    ]
  }
];

export const GALLERY: GalleryImage[] = [
  { 
    url: 'https://images.unsplash.com/photo-1601050638917-3f0480749364?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Savji Thali', 
    caption: 'Our Signature Savji Thali' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Kitchen Ambiance', 
    caption: 'Traditional Wood-Fire Cooking' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1632778149975-400e45199983?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Mutton Curry', 
    caption: 'Rich Spicy Mutton Gravies' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1603894584134-f1c9115d8624?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Butter Chicken', 
    caption: 'Creamy Butter Chicken' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Chicken Biryani', 
    caption: 'Aromatic Chicken Biryani' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Chicken 65', 
    caption: 'Fiery Chicken 65' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Restaurant Interior', 
    caption: 'Premium Dining Experience' 
  },
  { 
    url: 'https://images.unsplash.com/photo-1596797038558-9da39b15814d?q=80&w=1000&auto=format&fit=crop', 
    alt: 'Spices', 
    caption: 'Secret 32-Spice Savji Blend' 
  },
];
