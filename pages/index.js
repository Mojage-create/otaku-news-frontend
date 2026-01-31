// pages/index.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import NewsCard from '../components/NewsCard';
import CategoryTabs from '../components/CategoryTabs';
import TrendingTags from '../components/TrendingTags';
import BottomNav from '../components/BottomNav';
import AdBanner from '../components/AdBanner';
import ProductRecommendation from '../components/ProductRecommendation';
import { fetchArticles } from '../lib/api';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [userId, setUserId] = useState(null);

  // ユーザーID生成 (簡易的にブラウザのlocalStorageを使用)
  useEffect(() => {
    let uid = localStorage.getItem('user_id');
    if (!uid) {
      uid = 'user_' + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('user_id', uid);
    }
    setUserId(uid);
  }, []);

  // 記事取得
  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true);
      try {
        const data = await fetchArticles(currentCategory);
        setArticles(data);
      } catch (error) {
        console.error('記事の取得に失敗:', error);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, [currentCategory]);

  return (
    <>
      <Head>
        <title>オタクニュース - 今話題のネタをチェック!</title>
        <meta name="description" content="アニメ、ゲーム、Vtuber、漫画の最新ニュースとネット反応をまとめてお届け!" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="mobile-frame">
        {/* ヘッダー */}
        <header className="header">
          <div className="logo">
            <span>✨</span>
            <span>オタクニュース</span>
          </div>
          <div className="header-icons">
            <div className="icon-btn">🔔</div>
            <div className="icon-btn">😊</div>
          </div>
        </header>

        {/* カテゴリータブ */}
        <CategoryTabs
          currentCategory={currentCategory}
          onCategoryChange={setCurrentCategory}
        />

        {/* メインコンテンツ */}
        <main className="main-content">
          {/* トレンドタグ */}
          <TrendingTags />

          {/* 広告バナー */}
          <AdBanner slot="top-banner" />

          {/* ニュースフィード */}
          <div className="news-feed">
            {loading ? (
              <div className="loading">読み込み中...</div>
            ) : articles.length === 0 ? (
              <div className="no-articles">
                <p>😢 記事が見つかりませんでした</p>
              </div>
            ) : (
              articles.map((article, index) => (
                <div key={article.id}>
                  <NewsCard article={article} userId={userId} />
                  
                  {/* 3記事ごとに商品推薦を挟む */}
                  {(index + 1) % 3 === 0 && (
                    <ProductRecommendation category={article.category} />
                  )}
                  
                  {/* 5記事ごとに広告を挟む */}
                  {(index + 1) % 5 === 0 && (
                    <AdBanner slot={`feed-${index}`} />
                  )}
                </div>
              ))
            )}
          </div>
        </main>

        {/* ボトムナビ */}
        <BottomNav />
      </div>

      <style jsx>{`
        .mobile-frame {
          max-width: 430px;
          margin: 0 auto;
          background: #F8F9FF;
          min-height: 100vh;
          position: relative;
          padding-bottom: 80px;
        }

        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: white;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
        }

        .logo {
          font-family: 'M PLUS Rounded 1c', sans-serif;
          font-size: 1.5rem;
          font-weight: 900;
          background: linear-gradient(135deg, #FF6B9D, #4ECDC4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .header-icons {
          display: flex;
          gap: 12px;
        }

        .icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FFE6F0, #E6F7FF);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.3rem;
          box-shadow: 0 2px 8px rgba(255, 107, 157, 0.2);
        }

        .icon-btn:active {
          transform: scale(0.9);
        }

        .main-content {
          padding: 20px;
        }

        .news-feed {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .loading {
          text-align: center;
          padding: 60px 20px;
          color: #718096;
          font-size: 1.1rem;
        }

        .no-articles {
          text-align: center;
          padding: 60px 20px;
        }

        .no-articles p {
          font-size: 1.1rem;
          color: #718096;
        }
      `}</style>
    </>
  );
}
