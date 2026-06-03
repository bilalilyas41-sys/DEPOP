/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  sellerName: string;
  sellerAvatar: string;
  likes: number;
  category: string;
  aesthetic: 'Y2K Vintage' | 'Gorpcore' | 'Grunge' | 'Minimalist Block';
  image: string;
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'One Size';
  condition: 'Brand New' | 'Like New' | 'Excellent' | 'Good' | 'Fair';
  isUserUploaded?: boolean;
}

export interface CartItem {
  item: ShopItem;
  quantity: number;
  selectedSize: string;
}

export interface BlogPost {
  week: string;
  title: string;
  subtitle: string;
  date: string;
  readingTime: string;
  content: string[]; // split into paragraphs
  keyLearnings: string[];
}
