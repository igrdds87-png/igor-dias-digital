"use client";

import { useState } from "react";
import Image from "next/image";
import { LIDI_IMAGES } from "@/data/projects";

interface ShopProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "casual",
    name: "Conjunto casual",
    category: "Conjuntos",
    price: 219,
    image: LIDI_IMAGES.casual,
    description: "Conjunto demonstrativo inspirado na vitrine original.",
  },
  {
    id: "knit",
    name: "Casaco de tricô",
    category: "Blusas & casacos",
    price: 189,
    image: LIDI_IMAGES.knit,
    description: "Peça demonstrativa com imagem do acervo público da loja.",
  },
  {
    id: "dress",
    name: "Vestido babados",
    category: "Vestidos",
    price: 249,
    image: LIDI_IMAGES.dress,
    description: "Peça demonstrativa inspirada na coleção publicada.",
  },
];

const formatMoney = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

interface LidimodaDemoProps {
  onNotify?: (message: string) => void;
}

export function LidimodaDemo({ onNotify }: LidimodaDemoProps) {
  const [cart, setCart] = useState<ShopProduct[]>([]);
  const [localNotice, setLocalNotice] = useState<string | null>(null);

  const notify = (msg: string) => {
    if (onNotify) {
      onNotify(msg);
    } else {
      setLocalNotice(msg);
      window.setTimeout(() => setLocalNotice(null), 2400);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleAdd = (product: ShopProduct) => {
    setCart((prev) => [...prev, product]);
    notify(`${product.name} adicionada à sacola demonstrativa.`);
  };

  const handleInspectCart = () => {
    notify(
      `${cart.length} peça(s) · ${formatMoney(total)} — ambiente fictício.`
    );
  };

  const handleSimulateOrder = () => {
    if (cart.length === 0) {
      notify("Adicione uma peça para simular o pedido.");
      return;
    }
    notify("Simulação concluída. Nenhum pedido foi enviado.");
    setCart([]);
  };

  return (
    <div className="demo-container">
      <p className="demo-note">
        LIDIMODA / PRÉVIA LOCAL COM IMAGENS ORIGINAIS DA LOJA · PRODUTOS E
        PREÇOS FICTÍCIOS · PAGAMENTO DESATIVADO
      </p>

      <div className="shop-demo">
        <header className="shop-demo-header">
          <span className="shop-demo-brand">LIDIMODA</span>
          <button type="button" onClick={handleInspectCart}>
            SACOLA ({cart.length})
          </button>
        </header>

        <div className="shop-demo-hero">
          <div>
            <small>COLEÇÃO / DEMONSTRAÇÃO</small>
            <h3>Uma vitrine digital pensada para a compra fluir.</h3>
            <p>
              Descubra as peças, escolha o tamanho e experimente a sacola. Este
              ambiente não envia pedidos nem realiza cobranças.
            </p>
          </div>
          <div className="shop-demo-hero-img">
            <Image
              src={LIDI_IMAGES.casual}
              alt="Conjunto da vitrine LidiModa"
              fill
              sizes="(max-width: 680px) 100vw, 480px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="shop-demo-grid">
          {SHOP_PRODUCTS.map((product) => (
            <article key={product.id} className="shop-item">
              <div className="shop-item-img">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 680px) 33vw, 280px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <b>{product.name}</b>
              <small>{product.category} · valor ilustrativo</small>
              <button type="button" onClick={() => handleAdd(product)}>
                ADICIONAR · {formatMoney(product.price)}
              </button>
            </article>
          ))}
        </div>

        <div className="shop-demo-cart">
          <span>
            {cart.length > 0
              ? `${cart.length} peça(s) na sacola demonstrativa.`
              : "Sua sacola demonstrativa está vazia."}
          </span>
          <strong>{formatMoney(total)}</strong>
          <button type="button" onClick={handleSimulateOrder}>
            SIMULAR PEDIDO
          </button>
        </div>

        {localNotice && (
          <p
            role="status"
            style={{
              marginTop: 10,
              fontSize: 11,
              color: "#5d4f40",
              fontWeight: 600,
            }}
          >
            {localNotice}
          </p>
        )}
      </div>
    </div>
  );
}
