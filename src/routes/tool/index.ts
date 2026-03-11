import Router from '@koa/router';
import * as api from './api';
import { handleError } from '../middleware';

const router = new Router();

// 敏感词检测
router.post('/api/sensitive', handleError, async (ctx) => {
  const { content } = ctx.request.body as { content: string };
  const result = await api.checkSensitive(content || '');
  ctx.body = { success: true, data: result };
});

// 私域卡片
router.post('/api/private-card', handleError, async (ctx) => {
  const { name, wechat, value } = ctx.request.body as {
    name?: string;
    wechat?: string;
    value?: string;
  };
  const result = await api.createPrivateCard(
    name || '',
    wechat || '',
    value || ''
  );
  ctx.body = { success: true, data: result };
});

// 截图克隆
router.post('/api/screenshot-clone', handleError, async (ctx) => {
  const { description, target } = ctx.request.body as {
    description?: string;
    target?: string;
  };
  const result = await api.cloneScreenshot(description || '', target || '');
  ctx.body = { success: true, data: result };
});

export default router;
