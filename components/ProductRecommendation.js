// components/ProductRecommendation.js
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function ProductRecommendation({ category }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // 開発環境ではダミーデータを使用
    const dummyProducts = {
      anime: [
        {
          name: '【Blu-ray】人気アニメ 完全版BOX',
          price: 12800,
          image: 'https://source.unsplash.com/400x300/?anime,bluray',
          url: '#',
        },
      ],
      game: [
        {
          name: '最新ゲームタイトル 通常版',
          price: 7980,
          image: 'https://source.unsplash.com/400x300/?game,playstation',
          url: '#',
        },
      ],
      vtuber: [
        {
          name: 'Vtuber グッズセット',
          price: 3500,
          image: 'https://source.unsplash.com/400x300/?figurine',
          url: '#',
        },
      ],
      manga: [
        {
          name: '人気漫画 最新巻',
          price: 680,
          image: 'https://source.unsplash.com/400x300/?manga,book',
          url: '#',
        },
      ],
    };

    setProducts(dummyProducts[category] || dummyProducts.anime);
  }, [category]);

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <>
      <div className="product-recommendation">
        <div className="product-header">
          <span className="product-icon">🎁</span>
          <span className="product-title">おすすめ商品</span>
        </div>

        <div className="product-list">
          {products.map((product, index) => (
            <a
              key={index}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="product-card"
            >
              <div className="product-image">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
                <div className="product-price">¥{product.price.toLocaleString()}</div>
                <div className="product-button">Amazonで見る</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <style jsx>{`
        .product-recommendation {
          background: linear-gradient(135deg, #FFF5E6, #FFE6F0);
          border-radius: 20px;
          padding: 20px;
          margin: 20px 0;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        }

        .product-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .product-icon {
          font-size: 1.5rem;
        }

        .product-title {
          font-size: 1.1rem;
          font-weight: 900;
          color: #2D3748;
        }

        .product-list {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          padding-bottom: 8px;
        }

        .product-list::-webkit-scrollbar {
          display: none;
        }

        .product-card {
          background: white;
          border-radius: 16px;
          min-width: 280px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          text-decoration: none;
          color: inherit;
        }

        .product-card:active {
          transform: scale(0.98);
        }

        .product-image {
          width: 100%;
          height: 180px;
          position: relative;
          background: #F8F9FF;
        }

        .product-info {
          padding: 16px;
        }

        .product-name {
          font-size: 0.95rem;
          font-weight: 700;
          line-height: 1.4;
          margin-bottom: 8px;
          color: #2D3748;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-price {
          font-size: 1.3rem;
          font-weight: 900;
          color: #FF6B9D;
          margin-bottom: 12px;
        }

        .product-button {
          background: linear-gradient(135deg, #FFB347, #FF6B9D);
          color: white;
          padding: 10px 16px;
          border-radius: 12px;
          text-align: center;
          font-weight: 700;
          font-size: 0.9rem;
        }
      `}</style>
    </>
  );
}
