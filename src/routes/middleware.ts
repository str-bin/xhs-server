import { Context, Next } from 'koa';

// 错误处理中间件
export const handleError = async (ctx: Context, next: Next) => {
  try {
    await next();
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: String(error) };
  }
};
