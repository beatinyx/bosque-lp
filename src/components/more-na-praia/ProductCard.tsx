import type { CSSProperties } from "react";

import { IconPin } from "./icons";
import type { Product } from "./products";

export function ProductCard({ data }: { data: Product }) {
  const logoClass = ["logo-img", data.logo.variant && `logo-img--${data.logo.variant}`]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="product-card" id={data.id}>
      <div
        className="product-card__box"
        style={
          {
            "--card-bg": data.sectionBg,
            background: data.sectionBg,
            color: data.textColor,
          } as CSSProperties
        }
      >
        <div className="product-card__media">
          <span className="product-card__region">{data.region}</span>
          {/* Foto principal por baixo; a do hover aparece por cima ao passar o mouse. */}
          <img
            src={data.image.src}
            alt={data.image.alt}
            className="product-card__img"
            loading="lazy"
          />
          <img
            src={data.hoverImage.src}
            alt={data.hoverImage.alt}
            className="product-card__img product-card__img--hover"
            loading="lazy"
          />
        </div>

        <div className="product-card__body">
          <div className="product-card__logo">
            <img src={data.logo.src} alt={data.logo.alt} className={logoClass} loading="lazy" />
          </div>

          <p className="product-card__address">
            <IconPin width="16" height="16" />
            <span>{data.address}</span>
          </p>

          <div className="product-card__meta">
            <div className="product-card__metaItem">
              <span className="product-card__metaValue">{data.rooms.strong}</span>
              <span className="product-card__metaLabel">{data.rooms.text}</span>
            </div>
            <span className="product-card__metaDivider" aria-hidden="true" />
            <div className="product-card__metaItem">
              <span className="product-card__metaValue">{data.sinal}</span>
              <span className="product-card__metaLabel">Sinal a partir de</span>
            </div>
            <span className="product-card__metaDivider" aria-hidden="true" />
            <div className="product-card__metaItem">
              <span className="product-card__metaValue">{data.parcelas}</span>
              <span className="product-card__metaLabel">Mensais em até</span>
            </div>
          </div>

          <a className="product-card__cta" href={data.ctaHref} target="_blank" rel="noreferrer">
            {data.ctaLabel ?? `CONHECER O ${data.name.toUpperCase()}`}
          </a>
        </div>
      </div>
    </article>
  );
}
