import { featuredProducts, type Product } from '../models/Product';

export interface ProductFilters {
  category?: string;
  featuredOnly?: boolean;
  search?: string;
}

export function calculateInventoryValue(products: Product[]): number {
  return products.reduce((total, product) => total + product.price * product.stock, 0);
}

export async function listProducts(filters: ProductFilters = {}): Promise<Product[]> {
  // TODO: normalize category filters to avoid case-sensitive mismatches in the catalog.
  return featuredProducts.filter((product) => {
    const matchesCategory = filters.category ? product.category === filters.category : true;
    const matchesFeatured = filters.featuredOnly ? product.featured : true;
    const matchesSearch = filters.search
      ? `${product.name} ${product.description}`.toLowerCase().includes(filters.search.toLowerCase())
      : true;

    return matchesCategory && matchesFeatured && matchesSearch;
  });
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return featuredProducts.find((product) => product.slug === slug);
}

export async function getFeaturedProductNames(): Promise<string[]> {
  return (await listProducts({ featuredOnly: true })).map((product) => product.name);
}

// Made with Bob
