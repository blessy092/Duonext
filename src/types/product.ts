export type Category = "dresses" | "jewellery";

export type ArtKind =
  | "a-line"
  | "wrap"
  | "maxi"
  | "slip"
  | "earrings"
  | "necklace"
  | "bracelet"
  | "ring"
  | "set"
  | "clip";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  subcategory: string;
  /** All money values are integer paise. */
  price: number;
  compareAtPrice?: number;
  colour: { name: string; hex: string };
  sizes: string[];
  stock: number;
  art: ArtKind;
  /** Photo address. Without one, the line drawing named by `art` is shown. */
  image?: string;
  description?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  isTrending?: boolean;
}
