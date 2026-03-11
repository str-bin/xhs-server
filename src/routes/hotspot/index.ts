import Router from '@koa/router';
import * as api from './api';
import { handleError } from '../middleware';

const router = new Router();

// 热门搜索分析
router.post('/api/hot-search', handleError, async (ctx) => {
  const { keywords } = ctx.request.body as { keywords: string[] };
  const result = await api.hotSearch(keywords || []);
  ctx.body = { success: true, data: result };
});

// 话题推荐
router.post('/api/topic', handleError, async (ctx) => {
  const { topic } = ctx.request.body as { topic: string };
  const result = await api.recommendTopic(topic || '');
  ctx.body = { success: true, data: result };
});

// 抖音热榜
router.post('/api/douyin-hot', handleError, async (ctx) => {
  const { data } = ctx.request.body as { data: string };
  const result = await api.douyinHot(data || '');
  ctx.body = { success: true, data: result };
});

// 分析同行
router.post('/api/analyze-account', handleError, async (ctx) => {
  const { data } = ctx.request.body as { data: string };
  const result = await api.analyzeAccount(data || '');
  ctx.body = { success: true, data: result };
});

// 笔记诊断
router.post('/api/diagnose', handleError, async (ctx) => {
  const { title, content, tags } = ctx.request.body as {
    title?: string;
    content?: string;
    tags?: string[];
  };
  const result = await api.diagnoseNote(
    title || '',
    content || '',
    tags || []
  );
  ctx.body = { success: true, data: result };
});

export default router;
