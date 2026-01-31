// components/NewsCard.js
import { useRouter } from 'next/router';
import Image from 'next/image';

export default function NewsCard({ article, userId }) {
  const router = useRouter();

  const handleClick = () => {
    // 閲覧履歴を記録
    if (userId) {
      const viewed = JSON.parse(localStorage.getItem('viewed_articles') || '[]');
      if (!viewed.includes(article.id)) {
        viewed.push(article.id);
        localStorage.setItem('viewed_articles', JSON.stringify(viewed));
      }
    }

    // 記事詳細ページへ遷移
    router.push(`/article/${article.id}`);
  };

  const getCategoryBadgeClass = (category) => {
    const classes = {
      anime: 'badge-anime',
      game: 'badge-game',
      vtuber: 'badge-vtuber',
      manga: 'badge-manga',
    };
    return classes[category] || 'badge-anime';
  };

  const getCategoryName = (category) => {
    const names = {
      anime: 'アニメ',
      game: 'ゲーム',
      vtuber: 'Vtuber',
      manga: '漫画',
    };
    return names[category] || 'ニュース';
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffMs = now - published;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}分前`;
    if (diffHours < 24) return `${diffHours}時間前`;
    return `${diffDays}日前`;
  };

  const gradients = {
    anime: 'linear-gradient(135deg, #FFB3D9, #C77DFF)',
    game: 'linear-gradient(135deg, #4ECDC4, #6DD5ED)',
    vtuber: 'linear-gradient(135deg, #A8E6CF, #74D3AE)',
    manga: 'linear-gradient(135deg, #FFB347, #FFCC5C)',
  };

  return (
    <>
      <div className="news-card" onClick={handleClick}>
        <div className="news-thumbnail">
          {article.image_url ? (
            <Image
              src={article.image_url}
              alt={article.title}
              fill
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div
              className="placeholder-image"
              style={{ background: gradients[article.category] }}
            >
              {getCategoryIcon(article.category)}
            </div>
          )}
          <div className={`category-badge ${getCategoryBadgeClass(article.category)}`}>
            {getCategoryName(article.category)}
          </div>
          <div className="reaction-count">🔥 {article.reaction_count || 0}</div>
        </div>

        <div className="news-content">
          <h3 className="news-title">
            {article.is_fire && <span className="fire-badge">🔥 炎上中</span>}
            {article.title}
          </h3>

          <div className="news-meta">
            <span>⏰ {getTimeAgo(article.published_at)}</span>
            <span>💬 {article.comment_count || 0}件</span>
            <span>👁️ {article.view_count || 0}</span>
          </div>

          {article.excerpt && (
            <p className="news-excerpt">{article.excerpt}</p>
          )}

          <div className="news-reactions">
            <div className="reaction-btn">
              <span>👍</span>
              <span>いいね</span>
            </div>
            <div className="reaction-btn">
              <span>💬</span>
              <span>コメント</span>
            </div>
            <div className="reaction-btn">
              <span>🔖</span>
              <span>保存</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .news-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        }

        .news-card:active {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .news-thumbnail {
          width: 100%;
          height: 200px;
          position: relative;
          overflow: hidden;
        }

        .placeholder-image {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
        }

        .category-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 8px 16px;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: 800;
          backdrop-filter: blur(10px);
          color: white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .badge-anime {
          background: linear-gradient(135deg, #FF6B9D, #FF8FAB);
        }

        .badge-game {
          background: linear-gradient(135deg, #4ECDC4, #6DD5ED);
        }

        .badge-vtuber {
          background: linear-gradient(135deg, #A8E6CF, #74D3AE);
        }

        .badge-manga {
          background: linear-gradient(135deg, #FFB347, #FFCC5C);
        }

        .reaction-count {
          position: absolute;
          top: 12px;
          right: 12px;
          padding: 8px 14px;
          border-radius: 16px;
          font-size: 0.8rem;
          font-weight: 800;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          gap: 4px;
          color: #FF6B9D;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .news-content {
          padding: 20px;
        }

        .news-title {
          font-size: 1.05rem;
          font-weight: 800;
          line-height: 1.5;
          margin-bottom: 10px;
          color: #2D3748;
        }

        .fire-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 800;
          color: white;
          margin-right: 8px;
          box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
        }

        .news-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.8rem;
          color: #A0AEC0;
          margin-bottom: 12px;
        }

        .news-excerpt {
          font-size: 0.9rem;
          color: #718096;
          line-height: 1.7;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .news-reactions {
          display: flex;
          gap: 20px;
          padding-top: 16px;
          border-top: 1px solid #E2E8F0;
        }

        .reaction-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: #718096;
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 700;
        }

        .reaction-btn:active {
          transform: scale(0.95);
          color: #FF6B9D;
        }
      `}</style>
    </>
  );
}

function getCategoryIcon(category) {
  const icons = {
    anime: '🎬',
    game: '🎮',
    vtuber: '🎤',
    manga: '📚',
  };
  return icons[category] || '📰';
}
