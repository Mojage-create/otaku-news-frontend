// components/TrendingTags.js
import { useState, useEffect } from 'react';

export default function TrendingTags() {
  const [tags, setTags] = useState([
    { name: '炎上', icon: '🔥' },
    { name: '新アニメ', icon: '✨' },
    { name: '新作', icon: '🎮' },
    { name: '論争', icon: '💬' },
    { name: '神回', icon: '⭐' },
    { name: '発表', icon: '🎉' },
  ]);

  return (
    <>
      <section className="trending-section">
        <h2 className="section-title">🔥 今話題のタグ</h2>
        <div className="trending-tags">
          {tags.map((tag, index) => (
            <div key={index} className="trending-tag">
              <span>{tag.icon}</span>
              <span>{tag.name}</span>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .trending-section {
          background: linear-gradient(135deg, #FFF5F7, #F0F9FF);
          border-radius: 20px;
          padding: 20px;
          margin-bottom: 24px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
        }

        .section-title {
          font-family: 'M PLUS Rounded 1c', sans-serif;
          font-size: 1.1rem;
          font-weight: 900;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #2D3748;
        }

        .trending-tags {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 8px;
          -webkit-overflow-scrolling: touch;
        }

        .trending-tags::-webkit-scrollbar {
          display: none;
        }

        .trending-tag {
          padding: 10px 18px;
          background: white;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 700;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          color: #2D3748;
        }

        .trending-tag:active {
          transform: scale(0.95);
        }
      `}</style>
    </>
  );
}
