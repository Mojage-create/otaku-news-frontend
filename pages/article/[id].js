// pages/article/[id].js
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import { fetchArticle, postComment } from '../../lib/api';
import AdBanner from '../../components/AdBanner';
import ProductRecommendation from '../../components/ProductRecommendation';

export default function ArticleDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    const loadArticle = async () => {
      setLoading(true);
      try {
        const data = await fetchArticle(id);
        setArticle(data);
      } catch (error) {
        console.error('記事の取得に失敗:', error);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  const handleCommentSubmit = async () => {
    if (!commentText.trim()) return;

    setSubmitting(true);
    try {
      const newComment = await postComment(id, commentText);
      
      // コメントリストに追加
      setArticle({
        ...article,
        comments: [newComment, ...(article.comments || [])],
        comment_count: (article.comment_count || 0) + 1,
      });
      
      setCommentText('');
      alert('コメントを投稿しました!✨');
    } catch (error) {
      console.error('コメント投稿に失敗:', error);
      alert('コメントの投稿に失敗しました');
    } finally {
      setSubmitting(false);
    }
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffMs = now - published;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);

    if (diffMins < 60) return `${diffMins}分前`;
    if (diffHours < 24) return `${diffHours}時間前`;
    return `${Math.floor(diffHours / 24)}日前`;
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner">読み込み中...</div>
        <style jsx>{`
          .loading-screen {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #F8F9FF;
          }
          .loading-spinner {
            font-size: 1.2rem;
            color: #718096;
          }
        `}</style>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="error-screen">
        <div className="error-message">
          <span>😢</span>
          <p>記事が見つかりませんでした</p>
          <button onClick={() => router.push('/')}>ホームに戻る</button>
        </div>
        <style jsx>{`
          .error-screen {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #F8F9FF;
            padding: 20px;
          }
          .error-message {
            text-align: center;
          }
          .error-message span {
            font-size: 4rem;
            display: block;
            margin-bottom: 16px;
          }
          .error-message p {
            font-size: 1.1rem;
            color: #718096;
            margin-bottom: 24px;
          }
          button {
            background: linear-gradient(135deg, #FF6B9D, #FFB3C6);
            color: white;
            padding: 12px 24px;
            border-radius: 16px;
            font-weight: 700;
            cursor: pointer;
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{article.title} - オタクニュース</title>
        <meta name="description" content={article.excerpt} />
      </Head>

      <div className="article-page">
        {/* ヘッダー */}
        <header className="article-header">
          <button className="back-btn" onClick={() => router.back()}>
            ←
          </button>
          <span className="header-title">記事詳細</span>
          <div className="header-spacer"></div>
        </header>

        {/* メインコンテンツ */}
        <main className="article-content">
          {/* サムネイル画像 */}
          {article.image_url && (
            <div className="article-image">
              <Image
                src={article.image_url}
                alt={article.title}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          )}

          {/* タイトル・メタ情報 */}
          <div className="article-main">
            <h1 className="article-title">
              {article.is_fire && <span className="fire-badge">🔥 炎上中</span>}
              {article.title}
            </h1>

            <div className="article-meta">
              <span>⏰ {getTimeAgo(article.published_at)}</span>
              <span>👁️ {article.view_count?.toLocaleString() || 0}人が閲覧</span>
              <span>💬 {article.comment_count || 0}件</span>
            </div>

            {/* 本文 */}
            <div className="article-body">
              <p>{article.content}</p>
            </div>

            {/* 元記事リンク */}
            {article.source_url && (
              <a
                href={article.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="source-link"
              >
                📰 元記事を見る
              </a>
            )}
          </div>

          {/* 広告 */}
          <AdBanner slot="article-top" />

          {/* ネット反応セクション */}
          {article.reactions && article.reactions.length > 0 && (
            <section className="reactions-section">
              <h2 className="section-title">💬 ネットの反応</h2>
              <div className="reactions-list">
                {article.reactions.map((reaction) => (
                  <div key={reaction.id} className="reaction-item">
                    <div className="reaction-source">📍 {reaction.source}</div>
                    <div className="reaction-text">{reaction.text}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 商品推薦 */}
          <ProductRecommendation category={article.category} />

          {/* コメントセクション */}
          <section className="comments-section">
            <h2 className="section-title">
              💭 コメント ({article.comment_count || 0}件)
            </h2>

            {/* コメント入力 */}
            <div className="comment-input-area">
              <textarea
                className="comment-input"
                placeholder="コメントを入力してね✨"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                disabled={submitting}
              />
              <button
                className="comment-submit"
                onClick={handleCommentSubmit}
                disabled={submitting || !commentText.trim()}
              >
                {submitting ? '投稿中...' : '💌 投稿する'}
              </button>
            </div>

            {/* コメントリスト */}
            <div className="comments-list">
              {article.comments && article.comments.length > 0 ? (
                article.comments.map((comment) => (
                  <div key={comment.id} className="comment-item">
                    <div className="comment-header">
                      <div className="comment-avatar">{comment.user_avatar}</div>
                      <div className="comment-author">{comment.user_name}</div>
                      <div className="comment-time">
                        {getTimeAgo(comment.created_at)}
                      </div>
                    </div>
                    <div className="comment-text">{comment.text}</div>
                  </div>
                ))
              ) : (
                <div className="no-comments">
                  <span>💭</span>
                  <p>まだコメントがありません</p>
                  <p className="sub">最初のコメントを投稿してみよう!</p>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>

      <style jsx>{`
        .article-page {
          max-width: 430px;
          margin: 0 auto;
          background: #F8F9FF;
          min-height: 100vh;
        }

        .article-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: white;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
        }

        .back-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #F8F9FF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .back-btn:active {
          transform: scale(0.9);
        }

        .header-title {
          font-weight: 800;
          flex: 1;
        }

        .header-spacer {
          width: 36px;
        }

        .article-content {
          padding: 24px 20px;
        }

        .article-image {
          width: 100%;
          height: 250px;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 24px;
          position: relative;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }

        .article-main {
          background: white;
          border-radius: 20px;
          padding: 24px;
          margin-bottom: 24px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        }

        .article-title {
          font-family: 'M PLUS Rounded 1c', sans-serif;
          font-size: 1.5rem;
          font-weight: 900;
          line-height: 1.4;
          margin-bottom: 16px;
          color: #2D3748;
        }

        .fire-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 800;
          color: white;
          margin-right: 8px;
          box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
        }

        .article-meta {
          display: flex;
          gap: 12px;
          font-size: 0.85rem;
          color: #A0AEC0;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .article-body {
          font-size: 1rem;
          line-height: 1.9;
          color: #718096;
          margin-bottom: 24px;
        }

        .article-body p {
          margin-bottom: 16px;
        }

        .source-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background: linear-gradient(135deg, #4ECDC4, #6DD5ED);
          color: white;
          border-radius: 16px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .source-link:active {
          transform: scale(0.98);
        }

        .reactions-section,
        .comments-section {
          background: white;
          border-radius: 20px;
          padding: 24px;
          margin-bottom: 24px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        }

        .section-title {
          font-family: 'M PLUS Rounded 1c', sans-serif;
          font-size: 1.2rem;
          font-weight: 900;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #2D3748;
        }

        .reactions-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .reaction-item {
          background: linear-gradient(135deg, #FFF5F7, #F0F9FF);
          border-radius: 16px;
          padding: 16px;
          border-left: 4px solid #FF6B9D;
        }

        .reaction-source {
          font-size: 0.8rem;
          color: #FF6B9D;
          margin-bottom: 8px;
          font-weight: 700;
        }

        .reaction-text {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #2D3748;
        }

        .comment-input-area {
          margin-bottom: 24px;
        }

        .comment-input {
          width: 100%;
          background: #F8F9FF;
          border: 2px solid #E2E8F0;
          border-radius: 16px;
          padding: 16px;
          color: #2D3748;
          font-size: 0.95rem;
          resize: vertical;
          min-height: 100px;
          font-family: inherit;
          transition: all 0.3s ease;
        }

        .comment-input:focus {
          outline: none;
          border-color: #FF6B9D;
          background: white;
        }

        .comment-submit {
          margin-top: 12px;
          width: 100%;
          background: linear-gradient(135deg, #FF6B9D, #FFB3C6);
          color: white;
          padding: 16px;
          border-radius: 16px;
          font-weight: 800;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(255, 107, 157, 0.3);
        }

        .comment-submit:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .comment-submit:not(:disabled):active {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(255, 107, 157, 0.4);
        }

        .comments-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .comment-item {
          background: #F8F9FF;
          border-radius: 16px;
          padding: 16px;
        }

        .comment-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .comment-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF6B9D, #4ECDC4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .comment-author {
          font-weight: 800;
          font-size: 0.95rem;
          color: #2D3748;
        }

        .comment-time {
          font-size: 0.75rem;
          color: #A0AEC0;
          margin-left: auto;
        }

        .comment-text {
          font-size: 0.95rem;
          line-height: 1.7;
          color: #718096;
        }

        .no-comments {
          text-align: center;
          padding: 40px 20px;
        }

        .no-comments span {
          font-size: 3rem;
          display: block;
          margin-bottom: 12px;
        }

        .no-comments p {
          font-size: 1rem;
          color: #718096;
          margin-bottom: 4px;
        }

        .no-comments .sub {
          font-size: 0.85rem;
          color: #A0AEC0;
        }
      `}</style>
    </>
  );
}
