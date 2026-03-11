import Router from '@koa/router';
import { generateTitles, generateContent, fallbackHandler } from '../../services';
import * as api from './api';
import { handleError } from '../middleware';

const router = new Router();

// 生成爆款标题
router.post('/api/title', handleError, async (ctx) => {
  const { keyword } = ctx.request.body as { keyword?: string };
  if (!keyword) {
    ctx.status = 400;
    ctx.body = { error: '请输入关键词' };
    return;
  }

  const titles = await fallbackHandler.execute(
    () => generateTitles({ keyword }),
    `title:${keyword}`
  );

  ctx.body = { success: true, data: titles };
});

// 生成爆款文案
router.post('/api/content', handleError, async (ctx) => {
  const { keyword, platform, style } = ctx.request.body as {
    keyword?: string;
    platform?: string;
    style?: string;
  };
  if (!keyword) {
    ctx.status = 400;
    ctx.body = { error: '请输入关键词' };
    return;
  }

  const contents = await fallbackHandler.execute(
    () =>
      generateContent({
        keyword,
        platform: platform as any,
        style: style as any,
      }),
    `content:${keyword}`
  );

  ctx.body = { success: true, data: contents };
});

// 爆款改写
router.post('/api/rewrite', handleError, async (ctx) => {
  const { content, platform } = ctx.request.body as {
    content?: string;
    platform?: string;
  };
  const result = await api.rewriteContent(content || '', platform || 'xiaohongshu');
  ctx.body = { success: true, data: result };
});

// 爆款写作（5段式结构）
router.post('/api/viral-writing', handleError, async (ctx) => {
  const { topic, category } = ctx.request.body as {
    topic?: string;
    category?: string;
  };
  if (!topic) {
    ctx.status = 400;
    ctx.body = { error: '请输入主题' };
    return;
  }
  const result = await api.viralWriting(topic, category || '职场');
  ctx.body = { success: true, data: result };
});

export default router;
