import { PRODUCTS, formatPrice, type Product } from "@/data/products";

/**
 * Product feed for Meta Commerce and Google Merchant Center, generated from
 * the same product data the shop pages use (src/data/products.ts), so a new
 * piece or a price change reaches the catalogs on its own instead of waiting
 * for a manual entry in Commerce Manager.
 *
 * Feed URL: https://www.ladyvictoriadesigns.com/feeds/products
 * Format: tab-separated, one product per row, with the standard columns:
 * id, title, description, availability, condition, price, link, image_link,
 * additional_image_link, brand.
 *
 * Availability mapping: pieces in the studio now are "in stock". Pre-sale
 * pieces are "preorder" at the FULL price; the deposit model (deposit today,
 * balance on arrival) is spelled out in the description, since the feed has
 * no way to express a split payment.
 */

const SITE = "https://www.ladyvictoriadesigns.com";
const BRAND = "Lady Victoria Designs";

// The catalog is static product data; let the CDN hold it for an hour.
export const revalidate = 3600;

function cell(value: string) {
  return value.replace(/[\t\r\n]+/g, " ").trim();
}

function description(product: Product) {
  if (product.availability !== "pre-sale") return product.description;
  const deposit = product.deposit !== undefined ? formatPrice(product.deposit) : null;
  const note = deposit
    ? `Pre-sale: reserve yours with a ${deposit} deposit today; the balance is due when your piece arrives. The price shown is the full price.`
    : "Pre-sale: a deposit is due today and the balance when your piece arrives. The price shown is the full price.";
  return `${product.description} ${note}`;
}

function row(product: Product) {
  const link = `${SITE}/shop/${product.slug}`;
  const images = [product.image, ...(product.gallery || [])];
  return [
    product.slug,
    product.name,
    description(product),
    product.availability === "pre-sale" ? "preorder" : "in stock",
    "new",
    `${product.price.toFixed(2)} USD`,
    link,
    `${SITE}${product.image}`,
    images.slice(1).map((image) => `${SITE}${image}`).join(","),
    BRAND,
  ].map(cell).join("\t");
}

export function GET() {
  const header = ["id", "title", "description", "availability", "condition", "price", "link", "image_link", "additional_image_link", "brand"].join("\t");
  const body = [header, ...PRODUCTS.map(row)].join("\n") + "\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/tab-separated-values; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
