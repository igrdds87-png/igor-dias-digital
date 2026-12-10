"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Check, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

type Category = "Todas" | "Vestidos" | "Alfaiataria" | "Conjuntos";
type Size = "PP" | "P" | "M" | "G";

interface DemoProduct {
  id: string;
  name: string;
  category: Exclude<Category, "Todas">;
  price: number;
  fabric: string;
  description: string;
  image: string;
  sizes: Size[];
}

interface BagItem {
  key: string;
  product: DemoProduct;
  size: Size;
  quantity: number;
}

const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: "lidi-01",
    name: "Vestido Midi Seda Champagne (Exemplo)",
    category: "Vestidos",
    price: 389,
    fabric: "Tecido fluido acetinado — peça demonstrativa",
    description:
      "Modelagem reta com caimento leve e acabamento minimalista. Item ilustrativo para demonstração de vitrine.",
    image: "/images/lidi-vestido.jpg",
    sizes: ["PP", "P", "M", "G"],
  },
  {
    id: "lidi-02",
    name: "Blazer Linho Areia Estruturado (Exemplo)",
    category: "Alfaiataria",
    price: 449,
    fabric: "Linho misto estruturado — peça demonstrativa",
    description:
      "Corte de alfaiataria contemporânea com lapela limpa e botão único. Item ilustrativo para demonstração.",
    image: "/images/lidi-blazer.jpg",
    sizes: ["P", "M", "G"],
  },
  {
    id: "lidi-03",
    name: "Conjunto Linho Grafite (Exemplo)",
    category: "Conjuntos",
    price: 498,
    fabric: "Linho de gramatura média — peça demonstrativa",
    description:
      "Blusa estruturada sem mangas e calça pantalona de cintura alta. Item ilustrativo para demonstração.",
    image: "/images/lidi-conjunto.jpg",
    sizes: ["PP", "P", "M", "G"],
  },
];

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function LidimodaDemo() {
  const [category, setCategory] = useState<Category>("Todas");
  const [selectedId, setSelectedId] = useState<string>(DEMO_PRODUCTS[0].id);
  const [selectedSize, setSelectedSize] = useState<Size>("M");
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagPop, setBagPop] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const visibleProducts = useMemo(() => {
    if (category === "Todas") return DEMO_PRODUCTS;
    return DEMO_PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const activeProduct =
    visibleProducts.find((p) => p.id === selectedId) ?? visibleProducts[0];

  const effectiveSize = activeProduct.sizes.includes(selectedSize)
    ? selectedSize
    : activeProduct.sizes[0];

  const totalItems = bag.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = bag.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleAddToBag = () => {
    const key = `${activeProduct.id}-${effectiveSize}`;
    setBag((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        { key, product: activeProduct, size: effectiveSize, quantity: 1 },
      ];
    });

    setBagPop(true);
    setJustAdded(`${activeProduct.name} (${effectiveSize})`);
    setTimeout(() => setBagPop(false), 450);
    setTimeout(() => setJustAdded(null), 2000);
  };

  const updateQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  };

  return (
    <div className="border border-[#DFDBD2] bg-[#FFFFFF] text-[#17191C]">
      {/* Honest Disclaimer & Bag Counter Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDBD2] bg-[#F4F2ED] px-5 py-3">
        <p className="text-xs text-[#17191C]">
          <strong>Vitrine demonstrativa:</strong> produtos, preços e
          disponibilidade são fictícios para fins de demonstração.
        </p>

        <div
          className={`inline-flex items-center gap-2 border border-[#17191C] bg-[#17191C] px-3 py-1.5 text-xs text-[#F4F2ED] ${
            bagPop ? "animate-bag-pop" : ""
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5 text-[#A58D68]" />
          <span>Sacola ({totalItems})</span>
          <span className="text-[#A58D68] font-medium">
            {formatBRL(subtotal)}
          </span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#DFDBD2] px-5 py-3">
        {(["Todas", "Vestidos", "Alfaiataria", "Conjuntos"] as const).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-[#17191C] text-[#F4F2ED]"
                  : "text-[#777873] hover:text-[#17191C]"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Product Selector + Detail */}
        <div className="lg:col-span-8 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#DFDBD2] space-y-6">
          {/* Thumbnails */}
          <div className="grid grid-cols-3 gap-3">
            {visibleProducts.map((product) => {
              const isSelected = product.id === activeProduct.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedId(product.id)}
                  className={`group text-left border transition-colors ${
                    isSelected
                      ? "border-[#17191C] bg-[#FAF9F6]"
                      : "border-[#DFDBD2] hover:border-[#A58D68]"
                  }`}
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#F4F2ED]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 33vw, 200px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="text-[11px] font-medium text-[#17191C] line-clamp-1">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#777873]">
                      {formatBRL(product.price)}{" "}
                      <span className="text-[10px]">(fictício)</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Product Detail Panel */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 border-t border-[#DFDBD2] pt-5 items-center">
            <div className="sm:col-span-5 relative aspect-square bg-[#F4F2ED] border border-[#DFDBD2] overflow-hidden">
              <Image
                src={activeProduct.image}
                alt={activeProduct.name}
                fill
                sizes="(max-width: 640px) 100vw, 280px"
                className="object-cover"
              />
            </div>

            <div className="sm:col-span-7 space-y-4">
              <div>
                <p className="eyebrow-label text-[#A58D68]">
                  {activeProduct.category} · Item demonstrativo
                </p>
                <h4 className="mt-1 font-display text-lg font-medium text-[#17191C]">
                  {activeProduct.name}
                </h4>
                <p className="mt-1 text-base font-semibold text-[#17191C]">
                  {formatBRL(activeProduct.price)}{" "}
                  <span className="text-xs font-normal text-[#777873]">
                    (valor ilustrativo)
                  </span>
                </p>
              </div>

              <p className="text-xs leading-relaxed text-[#777873]">
                {activeProduct.description}
              </p>

              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#777873] mb-2">
                  Selecione o tamanho
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-9 w-11 border text-xs font-medium transition-colors ${
                        effectiveSize === size
                          ? "border-[#17191C] bg-[#17191C] text-[#F4F2ED]"
                          : "border-[#DFDBD2] bg-[#FFFFFF] text-[#17191C] hover:border-[#A58D68]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="btn-editorial-primary !py-2.5 !px-5 !text-xs"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Adicionar à sacola</span>
                </button>
                {justAdded && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#A58D68] animate-fade-up">
                    <Check className="h-3.5 w-3.5" />
                    <span>Adicionado</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Live Shopping Bag */}
        <div className="lg:col-span-4 bg-[#FAF9F6] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#DFDBD2] pb-3">
              <p className="eyebrow-label text-[#17191C]">Sacola de compras</p>
              <span className="text-xs text-[#777873]">
                {totalItems} {totalItems === 1 ? "peça" : "peças"}
              </span>
            </div>

            {bag.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <ShoppingBag className="h-6 w-6 mx-auto text-[#CCC6BA]" />
                <p className="text-xs text-[#777873]">
                  Sua sacola demonstrativa está vazia. Escolha uma peça e um
                  tamanho para testar o fluxo.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 max-h-64 overflow-y-auto demo-scroll pr-1">
                {bag.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-start justify-between gap-3 border border-[#DFDBD2] bg-[#FFFFFF] p-3 animate-fade-up"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#17191C] truncate">
                        {item.product.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#777873]">
                        Tamanho {item.size} · {formatBRL(item.product.price)}
                      </p>
                      <div className="mt-2 inline-flex items-center border border-[#DFDBD2]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          aria-label="Diminuir quantidade"
                          className="px-2 py-1 text-[#777873] hover:text-[#17191C]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          aria-label="Aumentar quantidade"
                          className="px-2 py-1 text-[#777873] hover:text-[#17191C]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remover ${item.product.name}`}
                      className="text-[#777873] hover:text-[#17191C] p-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[#DFDBD2] space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.12em] text-[#777873]">
                Subtotal ilustrativo
              </span>
              <span className="font-display text-lg font-semibold text-[#17191C]">
                {formatBRL(subtotal)}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#777873]">
              Simulação de sacola dinâmica. Para conhecer a loja publicada,
              utilize o link oficial abaixo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
