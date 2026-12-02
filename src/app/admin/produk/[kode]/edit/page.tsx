import { notFound } from "next/navigation";
import { getProductByKode } from "@/lib/products";
import ProdukForm from "../../ProdukForm";

export const dynamic = "force-dynamic";

export default async function EditProdukPage({ params }: { params: { kode: string } }) {
  const produk = await getProductByKode(params.kode);
  if (!produk) notFound();

  return <ProdukForm produk={produk} />;
}
