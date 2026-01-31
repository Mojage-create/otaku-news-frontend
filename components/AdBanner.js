// components/AdBanner.js
import { useEffect } from 'react';

export default function AdBanner({ slot, format = 'auto' }) {
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, []);

  // 開発環境ではプレースホルダーを表示
  if (process.env.NODE_ENV === 'development') {
    return (
      <>
        <div className="ad-placeholder">
          <div className="ad-content">
            <span>📢</span>
            <span>広告表示エリア</span>
            <span className="ad-slot">Slot: {slot}</span>
          </div>
        </div>

        <style jsx>{`
          .ad-placeholder {
            background: linear-gradient(135deg, #FFE6F0, #E6F7FF);
            border-radius: 16px;
            padding: 30px 20px;
            margin: 20px 0;
            text-align: center;
            border: 2px dashed #E2E8F0;
          }

          .ad-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            color: #718096;
            font-weight: 700;
          }

          .ad-content span:first-child {
            font-size: 2rem;
          }

          .ad-slot {
            font-size: 0.75rem;
            color: #A0AEC0;
          }
        `}</style>
      </>
    );
  }

  // 本番環境では実際のAdSenseコードを表示
  return (
    <>
      <div className="ad-container">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        ></ins>
      </div>

      <style jsx>{`
        .ad-container {
          margin: 20px 0;
          min-height: 100px;
        }
      `}</style>
    </>
  );
}
