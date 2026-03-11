import 'dotenv/config';
import Koa from 'koa';
import Router from '@koa/router';
import bodyParser from 'koa-bodyparser';
import cors from '@koa/cors';
import fs from 'fs';
import path from 'path';
import {
  contentRouter,
  hotspotRouter,
  toolRouter,
} from './routes';

const app = new Koa();
const router = new Router();

// 健康检查
router.get('/health', (ctx) => {
  ctx.body = { status: 'ok', message: '服务运行中' };
});

// 测试页面
router.get('/test', (ctx) => {
  const html = fs.readFileSync(path.join(__dirname, '../test.html'), 'utf-8');
  ctx.type = 'html';
  ctx.body = html;
});

// 注册子路由
router.use(contentRouter.routes());
router.use(hotspotRouter.routes());
router.use(toolRouter.routes());

// 中间件
app.use(cors());
app.use(
  bodyParser({
    enableTypes: ['json', 'form'],
    jsonLimit: '10mb',
  })
);

app.use(router.routes());
app.use(router.allowedMethods());

const PORT = process.env.PORT || 3456;
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📄 测试页面: http://localhost:${PORT}/test`);
});
