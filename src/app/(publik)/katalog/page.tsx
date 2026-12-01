import KatalogClient from "./KatalogClient";
import { getProducts } from "@/lib/products";

// Data stok berubah dari admin, jadi jangan di-prerender saat build
export const dynamic = "force-dynamic";

export default async function KatalogPage() {
  return <KatalogClient products={await getProducts()} />;
}
