export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export const products: Product[] = [
  { id: 1, name: "Canon EOS R5 Mirrorless", price: 3899, category: "Cameras", image: "/images/canoneos.jpg", stock: 12 },
  { id: 2, name: "Sony 70-200mm f/2.8 Lens", price: 1299, category: "Lenses", image: "/images/sonylens.jpg", stock: 8 },
  { id: 3, name: "Manfrotto Carbon Tripod", price: 449, category: "Tripods", image: "/images/tripod.jpg", stock: 20 },
  { id: 4, name: "Nikon Z50 Compact Camera", price: 859, category: "Cameras", image: "/images/nikkonz50.jpg", stock: 15 },
  { id: 5, name: "Sigma 35mm f/1.4 Art Lens", price: 799, category: "Lenses", image: "/images/sigma35mm.jpg", stock: 3 },
  { id: 6, name: "Godox AD600Pro Strobe", price: 589, category: "Accessories", image: "/images/godox.jpg", stock: 7 },
  { id: 7, name: "Fujifilm X-T5 Camera", price: 1699, category: "Cameras", image: "/images/Fujifilm.jpg", stock: 2 },
  { id: 8, name: "Peak Design Camera Bag", price: 319, category: "Accessories", image: "/images/bag.jpg", stock: 18 },
];
