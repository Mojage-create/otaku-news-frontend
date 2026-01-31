// lib/api.js
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// 記事一覧取得
export async function fetchArticles(category = 'all', limit = 20, offset = 0) {
  try {
    const params = new URLSearchParams({
      category,
      limit: limit.toString(),
      offset: offset.toString(),
    });

    const response = await fetch(`${API_URL}/api/articles?${params}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch articles');
    }

    return data.data;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
}

// トレンド記事取得
export async function fetchTrendingArticles(limit = 10) {
  try {
    const response = await fetch(`${API_URL}/api/articles/trending?limit=${limit}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch trending articles');
    }

    return data.data;
  } catch (error) {
    console.error('Error fetching trending articles:', error);
    return [];
  }
}

// 記事詳細取得
export async function fetchArticle(id) {
  try {
    const response = await fetch(`${API_URL}/api/articles/${id}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch article');
    }

    return data.data;
  } catch (error) {
    console.error('Error fetching article:', error);
    return null;
  }
}

// コメント投稿
export async function postComment(articleId, text, userName = '匿名', userAvatar = '😊') {
  try {
    const response = await fetch(`${API_URL}/api/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        article_id: articleId,
        user_name: userName,
        user_avatar: userAvatar,
        text,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to post comment');
    }

    return data.data;
  } catch (error) {
    console.error('Error posting comment:', error);
    throw error;
  }
}

// トレンドタグ取得
export async function fetchTrendingTags(limit = 10) {
  try {
    const response = await fetch(`${API_URL}/api/tags/trending?limit=${limit}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch trending tags');
    }

    return data.data;
  } catch (error) {
    console.error('Error fetching trending tags:', error);
    return [];
  }
}

// ユーザー属性取得
export async function fetchUserPreferences(userId) {
  try {
    const response = await fetch(`${API_URL}/api/user-preferences/${userId}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch user preferences');
    }

    return data.data;
  } catch (error) {
    console.error('Error fetching user preferences:', error);
    return null;
  }
}

// ユーザー属性更新
export async function updateUserPreferences(userId, preferences) {
  try {
    const response = await fetch(`${API_URL}/api/user-preferences`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user_id: userId,
        ...preferences,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to update user preferences');
    }

    return data.data;
  } catch (error) {
    console.error('Error updating user preferences:', error);
    throw error;
  }
}

// 記事推薦取得
export async function fetchRecommendedArticles(userId, categories, viewedArticles = []) {
  try {
    const response = await fetch(`${API_URL}/api/recommendations/articles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user_id: userId,
        categories,
        viewed_articles: viewedArticles,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch recommendations');
    }

    return data.data;
  } catch (error) {
    console.error('Error fetching recommended articles:', error);
    return [];
  }
}

// 商品推薦取得
export async function fetchRecommendedProducts(categories) {
  try {
    const response = await fetch(`${API_URL}/api/recommendations/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        categories,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch product recommendations');
    }

    return data.data;
  } catch (error) {
    console.error('Error fetching recommended products:', error);
    return [];
  }
}
