import Link from "next/link";
import { notFound } from "next/navigation";
import { Flower2 } from "lucide-react";
import { products, priceLabel } from "../../shop";
import Art from "../../Art";
import Checkout from "./Checkout";
export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return (
    <>
      <header>
        <Link className="logo" href="/">
          <Flower2 />
          Twistyy<i>.craft</i>
        </Link>
        <Link href="/#shop">← Shop</Link>
      </header>
      <main className="product">
        <figure>
          <Art kind={product.kind} />
          <em>Placeholder illustration</em>
        </figure>
        <section>
          <small>Handmade to order</small>
          <h1>{product.name}</h1>
          <p>{priceLabel(product)}</p>
          <Checkout key={slug} product={product} />
        </section>
      </main>
    </>
  );
}
