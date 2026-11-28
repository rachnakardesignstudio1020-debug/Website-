import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { optimizeImg, type Category, type Product } from "@/lib/catalogue";
import { productBuyUrl, siteUrl } from "@/lib/whatsapp";
import { categoryImage } from "@/lib/category-images";

gsap.registerPlugin(ScrollTrigger);

export function ProductCard({ category, product }: { category: Category; product: Product }) {
  const href = `/products/${category.slug}/${product.slug}`;
  const buy = productBuyUrl({
    productName: product.name,
    categoryName: category.name,
    productId: product.productId,
    url: siteUrl(href),
    isCustom: product.isCustom,
  });
  const imgWrapRef = useRef<HTMLAnchorElement>(null);
  const img = optimizeImg(product.image || categoryImage(category.slug), 800);

  useEffect(() => {
    const root = imgWrapRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const cover = root.querySelector<HTMLElement>("[data-pc-cover]");
    if (!cover) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cover,
        { yPercent: 0 },
        {
          yPercent: -101,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 90%", once: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <article className="group relative flex flex-col rounded-2xl border border-border/60 bg-card/70 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-copper)] hover:border-copper/60">
      <Link
        ref={imgWrapRef}
        to="/products/$category/$product"
        params={{ category: category.slug, product: product.slug }}
        className="block aspect-[4/3] overflow-hidden bg-walnut relative"
      >
        {img && (!product.isCustom || Boolean(product.image)) ? (
          <img
            src={img}
            alt={product.name}
            loading="lazy"
            decoding="async"
            width={800}
            height={600}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            style={{
              background: product.isCustom
                ? "linear-gradient(135deg, oklch(0.22 0.022 50), oklch(0.30 0.04 55))"
                : "linear-gradient(135deg, oklch(0.30 0.04 55), oklch(0.18 0.022 50))",
            }}
          >
            <div className="h-full w-full grid place-items-center text-copper-light/40 font-display text-7xl">
              {product.isCustom ? "✦" : product.name.slice(0, 1)}
            </div>
          </div>
        )}
        <span
          aria-hidden
          data-pc-cover
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.62 0.085 55) 0%, oklch(0.15 0.018 50) 100%)",
          }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-walnut-deep/40 via-transparent to-transparent"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg leading-snug text-cream">
            <Link
              to="/products/$category/$product"
              params={{ category: category.slug, product: product.slug }}
              className="hover:text-copper-light transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <span className="shrink-0 text-[0.6rem] uppercase tracking-[0.22em] text-copper-light/70 border border-border/70 rounded-full px-2 py-0.5">
            {product.difficulty}
          </span>
        </div>
        <p className="mt-2 text-sm text-cream/65 line-clamp-2">{product.description}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.formats.map((f) => (
            <span
              key={f}
              className="text-[0.65rem] uppercase tracking-wider text-cream/60 px-1.5 py-0.5 border border-border/60 rounded"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Link
            to="/products/$category/$product"
            params={{ category: category.slug, product: product.slug }}
            className="flex-1 text-center text-sm py-2.5 rounded-full border border-border/70 hover:border-copper-light hover:text-copper-light transition-colors"
          >
            Preview
          </Link>
          <a
            href={buy}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center text-sm py-2.5 rounded-full bg-copper text-walnut-deep font-medium hover:bg-copper-light transition-colors"
          >
            {product.isCustom ? "Send Your Design" : "Buy Now"}
          </a>
        </div>
      </div>
    </article>
  );
}
