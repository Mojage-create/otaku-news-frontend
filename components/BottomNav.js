// components/BottomNav.js
import { useRouter } from 'next/router';
import { useState } from 'react';

export default function BottomNav() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', icon: '🏠', label: 'ホーム', path: '/' },
    { id: 'trending', icon: '🔥', label: 'トレンド', path: '/trending' },
    { id: 'saved', icon: '💾', label: '保存', path: '/saved' },
    { id: 'profile', icon: '😊', label: 'マイページ', path: '/profile' },
  ];

  const handleNavClick = (item) => {
    setActiveTab(item.id);
    router.push(item.path);
  };

  return (
    <>
      <nav className="bottom-nav">
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => handleNavClick(item)}
          >
            <div className="nav-icon">{item.icon}</div>
            <div className="nav-label">{item.label}</div>
          </div>
        ))}
      </nav>

      <style jsx>{`
        .bottom-nav {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          max-width: 430px;
          width: 100%;
          background: white;
          display: flex;
          justify-content: space-around;
          padding: 12px 0 20px;
          z-index: 100;
          box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.08);
          border-top-left-radius: 24px;
          border-top-right-radius: 24px;
        }

        .nav-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #A0AEC0;
        }

        .nav-item.active {
          color: #FF6B9D;
        }

        .nav-item:active {
          transform: scale(0.9);
        }

        .nav-icon {
          font-size: 1.5rem;
          transition: transform 0.3s ease;
        }

        .nav-item.active .nav-icon {
          transform: scale(1.2);
        }

        .nav-label {
          font-size: 0.7rem;
          font-weight: 700;
        }
      `}</style>
    </>
  );
}
