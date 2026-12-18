// Vercel 서버리스 함수: GET /api/youtube?id=<11자리 영상 ID>
// YouTube Data API v3로 공개 영상의 조회수·좋아요·댓글·공개일을 가져온다.
// API 키는 Vercel 환경 변수 YOUTUBE_API_KEY에만 둔다. 응답에는 키를 절대 넣지 않는다.

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED' });
  }

  const id = String((req.query && req.query.id) || '');
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {
    return res.status(400).json({ error: 'BAD_ID' });
  }

  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    return res.status(503).json({ error: 'NO_KEY' });
  }

  const url =
    'https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics' +
    '&id=' + encodeURIComponent(id) +
    '&key=' + encodeURIComponent(key);

  try {
    const r = await fetch(url);
    const data = await r.json().catch(() => ({}));

    if (!r.ok) {
      const reason = data && data.error && data.error.errors && data.error.errors[0]
        ? data.error.errors[0].reason
        : null;
      return res.status(502).json({ error: 'YOUTUBE_ERROR', reason });
    }

    const item = data.items && data.items[0];
    if (!item) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }

    const s = item.statistics || {};
    const num = (v) => (v === undefined || v === null ? null : Number(v));

    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=3600');
    return res.status(200).json({
      id,
      title: (item.snippet && item.snippet.title) || '',
      publishedAt: (item.snippet && item.snippet.publishedAt) || null,
      views: num(s.viewCount),
      likes: num(s.likeCount), // 채널이 좋아요 수를 숨기면 null
      comments: num(s.commentCount), // 댓글을 막아 두면 null
    });
  } catch (e) {
    return res.status(502).json({ error: 'FETCH_FAILED' });
  }
}
