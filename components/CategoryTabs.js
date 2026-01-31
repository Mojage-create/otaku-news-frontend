// components/CategoryTabs.js
export default function CategoryTabs({ currentCategory, onCategoryChange }) {
  const categories = [
    { id: 'all', name: 'すべて', icon: '' },
    { id: 'anime', name: 'アニメ', icon: '🎬' },
    { id: 'game', name: 'ゲーム', icon: '🎮' },
    { id: 'vtuber', name: 'Vtuber', icon: '🎤' },
    { id: 'manga', name: '漫画', icon: '📚' },
  ];

  return (
    <>
      <div className="category-tabs">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`category-tab ${currentCategory === cat.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat.id)}
          >
            {cat.icon && <span>{cat.icon}</span>}
            <span>{cat.name}</span>
          </div>
        ))}
      </div>

      <style jsx>{`
        .category-tabs {
          position: sticky;
          top: 72px;
          z-index: 99;
          background: white;
          padding: 16px 20px 12px;
          display: flex;
          gap: 10px;
          overflow-x: auto;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          -webkit-overflow-scrolling: touch;
        }

        .category-tabs::-webkit-scrollbar {
          display: none;
        }

        .category-tab {
          padding: 12px 24px;
          border-radius: 24px;
          font-size: 0.9rem;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.3s ease;
          background: #F8F9FF;
          color: #718096;
          border: 2px solid transparent;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .category-tab.active {
          background: linear-gradient(135deg, #FF6B9D, #FFB3C6);
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 107, 157, 0.3);
        }

        .category-tab:active {
          transform: scale(0.95);
        }
      `}</style>
    </>
  );
}
