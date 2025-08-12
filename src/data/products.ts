// Import all t-shirt images
import whiteFront from "@/assets/tshirts/white-f1-front.jpg";
import whiteBack from "@/assets/tshirts/white-f1-back.jpg";
import whiteSide from "@/assets/tshirts/white-f1-side.jpg";

import brownFront from "@/assets/tshirts/brown-oversized-front.jpg";
import brownBack from "@/assets/tshirts/brown-oversized-back.jpg";
import brownSide from "@/assets/tshirts/brown-oversized-side.jpg";

import blueFront from "@/assets/tshirts/blue-captain-front.jpg";
import blueBack from "@/assets/tshirts/blue-captain-back.jpg";
import blueSide from "@/assets/tshirts/blue-captain-side.jpg";

import blackFront from "@/assets/tshirts/black-regular-front.jpg";
import blackBack from "@/assets/tshirts/black-regular-back.jpg";
import blackSide from "@/assets/tshirts/black-regular-side.jpg";

import pinkFront from "@/assets/tshirts/pink-regular-front.jpg";
import pinkBack from "@/assets/tshirts/pink-regular-back.jpg";
import pinkSide from "@/assets/tshirts/pink-regular-side.jpg";

import greyFront from "@/assets/tshirts/grey-regular-front.jpg";
import greyBack from "@/assets/tshirts/grey-regular-back.jpg";
import greySide from "@/assets/tshirts/grey-regular-side.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: {
    front: string;
    back: string;
    side: string;
  };
  fit: "Regular" | "Oversized";
  colors: string[];
  sizes: string[];
  fabric: string;
  gsm: number;
  category: string;
  isNew: boolean;
  isFeatured: boolean;
  inStock: boolean;
  theme?: string;
}

export const products: Product[] = [
  {
    id: "white-f1-tee",
    name: "Formula 1 Championship Tee",
    description: "Premium white t-shirt featuring exclusive F1 merchandise design with puff print technology. High-quality cotton blend for maximum comfort and durability.",
    price: 1299,
    originalPrice: 1599,
    images: {
      front: whiteFront,
      back: whiteBack,
      side: whiteSide,
    },
    fit: "Regular",
    colors: ["#FFFFFF"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    fabric: "100% Premium Cotton",
    gsm: 220,
    category: "Graphic Tees",
    isNew: true,
    isFeatured: true,
    inStock: true,
    theme: "Formula 1",
  },
  {
    id: "brown-oversized-tee",
    name: "Saddle Brown Oversized Essential",
    description: "Luxurious saddle brown oversized t-shirt crafted from premium cotton. The perfect blend of comfort and style with our signature relaxed fit.",
    price: 1499,
    images: {
      front: brownFront,
      back: brownBack,
      side: brownSide,
    },
    fit: "Oversized",
    colors: ["#964B00"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    fabric: "100% Premium Cotton",
    gsm: 240,
    category: "Essentials",
    isNew: true,
    isFeatured: true,
    inStock: true,
  },
  {
    id: "blue-captain-tee",
    name: "Captain America Hero Oversized Tee",
    description: "Bold navy blue oversized t-shirt featuring iconic Captain America inspired graphics. Perfect for fans who want to showcase their superhero style.",
    price: 1399,
    originalPrice: 1699,
    images: {
      front: blueFront,
      back: blueBack,
      side: blueSide,
    },
    fit: "Oversized",
    colors: ["#1E3A8A"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    fabric: "100% Premium Cotton",
    gsm: 240,
    category: "Graphic Tees",
    isNew: true,
    isFeatured: true,
    inStock: true,
    theme: "Captain America",
  },
  {
    id: "black-regular-tee",
    name: "Classic Black Essential Tee",
    description: "Timeless black t-shirt in our signature regular fit. A wardrobe staple that combines minimalist design with premium quality construction.",
    price: 1199,
    images: {
      front: blackFront,
      back: blackBack,
      side: blackSide,
    },
    fit: "Regular",
    colors: ["#000000"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    fabric: "100% Premium Cotton",
    gsm: 220,
    category: "Essentials",
    isNew: false,
    isFeatured: true,
    inStock: true,
  },
  {
    id: "pink-regular-tee",
    name: "Blush Pink Regular Fit Tee",
    description: "Soft blush pink t-shirt in our comfortable regular fit. Made from premium cotton for a luxurious feel and perfect drape.",
    price: 1149,
    images: {
      front: pinkFront,
      back: pinkBack,
      side: pinkSide,
    },
    fit: "Regular",
    colors: ["#FFB6C1"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    fabric: "100% Premium Cotton",
    gsm: 220,
    category: "Essentials",
    isNew: false,
    isFeatured: false,
    inStock: true,
  },
  {
    id: "grey-regular-tee",
    name: "Heather Grey Classic Tee",
    description: "Versatile heather grey t-shirt in regular fit. The perfect neutral piece that pairs effortlessly with any outfit while maintaining premium quality.",
    price: 1099,
    images: {
      front: greyFront,
      back: greyBack,
      side: greySide,
    },
    fit: "Regular",
    colors: ["#808080"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    fabric: "100% Premium Cotton",
    gsm: 220,
    category: "Essentials",
    isNew: false,
    isFeatured: false,
    inStock: true,
  },
];

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isFeatured);
};

export const getNewProducts = () => {
  return products.filter(product => product.isNew);
};