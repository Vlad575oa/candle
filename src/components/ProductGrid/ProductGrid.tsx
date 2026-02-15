"use client";

import Image from "next/image";
import styles from "./ProductGrid.module.css";
import { useState } from "react";

const products = [
    {
        id: 1,
        name: "Vanille & Cream",
        price: "$45.00",
        category: "signature",
        image: "/images/catalog/1.png",
        description: "Rich vanilla bean with soft cream notes in a minimalist ceramic vessel.",
    },
    {
        id: 2,
        name: "Nocturne Librarium",
        price: "$52.00",
        category: "darkAcademia",
        image: "/images/catalog/2.png",
        description: "Top notes of old paper and leather with a heart of dried rose.",
    },
    {
        id: 3,
        name: "Eucalyptus Clarity",
        price: "$48.00",
        category: "spaWellness",
        image: "/images/catalog/3.png",
        description: "Cleansing sage and eucalyptus for a revitalizing atmosphere.",
    },
    {
        id: 4,
        name: "Autumn Harvest",
        price: "$50.00",
        category: "seasonal",
        image: "/images/catalog/4.png",
        description: "Warm spices, pumpkin, and cinnamon in a rustic terracotta jar.",
    },
    {
        id: 5,
        name: "Citrus Basilico",
        price: "$42.00",
        category: "fresh",
        image: "/images/catalog/5.png",
        description: "Bright lemon zest and fresh basil leaves for a sunny disposition.",
    },
    {
        id: 6,
        name: "Sandalwood Noir",
        price: "$55.00",
        category: "signature",
        image: "/images/catalog/6.png",
        description: "Deep, masculine blend of smoked sandalwood and aged leather.",
    },
];

export default function ProductGrid({ dict }: { dict: any }) {
    const [activeCategory, setActiveCategory] = useState("all");

    const categories = [
        { key: "all", label: dict.catalog.filters.all },
        { key: "signature", label: dict.catalog.filters.signature },
        { key: "darkAcademia", label: dict.catalog.filters.darkAcademia },
        { key: "spaWellness", label: dict.catalog.filters.spaWellness },
        { key: "seasonal", label: dict.catalog.filters.seasonal },
        { key: "fresh", label: dict.catalog.filters.fresh },
    ];

    const filteredProducts = activeCategory === "all"
        ? products
        : products.filter(product => product.category === activeCategory);

    return (
        <>
            <div className={styles.filters}>
                {categories.map((cat) => (
                    <button
                        key={cat.key}
                        className={`${styles.filterButton} ${activeCategory === cat.key ? styles.active : ""}`}
                        onClick={() => setActiveCategory(cat.key)}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>
            <div className={styles.grid}>
                {filteredProducts.map((product) => (
                    <div key={product.id} className={styles.card}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                style={{ objectFit: "cover" }}
                            />
                        </div>
                        <div className={styles.info}>
                            <div>
                                <h3 className={styles.name}>{product.name}</h3>
                                <p className={styles.description}>{product.description}</p>
                            </div>
                            <span className={styles.price}>{product.price}</span>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
