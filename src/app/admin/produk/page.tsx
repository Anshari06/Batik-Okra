import { getProducts } from "@/lib/products";
import ProdukClient from "./ProdukClient";

export const dynamic = "force-dynamic";

export default async function AdminProdukPage() {
  return <ProdukClient products={await getProducts()} />;
}
