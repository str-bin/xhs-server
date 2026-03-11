export { PromptManager, promptManager } from './manager'

// 初始化
import { TITLE_SYSTEM_PROMPT, buildTitlePrompt } from './templates/content/title'
import { ARTICLE_SYSTEM_PROMPT, buildArticlePrompt } from './templates/content/article'
import { REWRITE_SYSTEM_PROMPT, buildRewritePrompt } from './templates/content/rewrite'
import { VIDEO_TO_IMAGE_SYSTEM_PROMPT, buildVideoToImagePrompt } from './templates/content/video_to_image'
import { COVER_SYSTEM_PROMPT, buildCoverPrompt } from './templates/content/cover'
import { VIDEO_SCRIPT_SYSTEM_PROMPT, buildVideoScriptPrompt } from './templates/content/video_script'

import { HOT_SEARCH_SYSTEM_PROMPT, buildHotSearchPrompt } from './templates/hotspot/hot_search'
import { DOUYIN_HOT_SYSTEM_PROMPT, buildDouyinHotPrompt } from './templates/hotspot/douyin_hot'
import { TOPIC_SYSTEM_PROMPT, buildTopicPrompt } from './templates/hotspot/topic'
import { ANALYZE_ACCOUNT_SYSTEM_PROMPT, buildAnalyzeAccountPrompt } from './templates/hotspot/analyze_account'
import { DIAGNOSE_NOTE_SYSTEM_PROMPT, buildDiagnoseNotePrompt } from './templates/hotspot/diagnose'

import { SENSITIVE_SYSTEM_PROMPT, buildSensitivePrompt } from './templates/tool/sensitive'
import { PRIVATE_CARD_SYSTEM_PROMPT, buildPrivateCardPrompt } from './templates/tool/private_card'
import { SCREENSHOT_CLONE_SYSTEM_PROMPT, buildScreenshotClonePrompt } from './templates/tool/screenshot_clone'

import { VIDEO_EXTRACT_SYSTEM_PROMPT, buildVideoExtractPrompt } from './templates/material/video_extract'
import { IMAGE_PARSE_SYSTEM_PROMPT, buildImageParsePrompt } from './templates/material/image_parse'

import { CHAT_SYSTEM_PROMPT, buildChatPrompt } from './templates/ai/chat'
import { ART_PROMPT_SYSTEM_PROMPT, buildArtPromptPrompt } from './templates/ai/art_prompt'
import { SOP_SYSTEM_PROMPT, buildSopPrompt } from './templates/ai/sop'

export function initPrompts() {
  console.log('✅ Prompts initialized:', {
    content: ['title', 'article', 'rewrite', 'video_to_image', 'cover', 'video_script'],
    hotspot: ['hot_search', 'douyin_hot', 'topic', 'analyze_account', 'diagnose'],
    tool: ['sensitive', 'private_card', 'screenshot_clone'],
    material: ['video_extract', 'image_parse'],
    ai: ['chat', 'art_prompt', 'sop']
  })
}

// 导出所有 build 函数
export {
  // 内容创作
  buildTitlePrompt,
  TITLE_SYSTEM_PROMPT,
  buildArticlePrompt,
  buildRewritePrompt,
  buildVideoToImagePrompt,
  buildCoverPrompt,
  buildVideoScriptPrompt,
  // 热点分析
  buildHotSearchPrompt,
  buildDouyinHotPrompt,
  buildTopicPrompt,
  buildAnalyzeAccountPrompt,
  buildDiagnoseNotePrompt,
  // 效率工具
  buildSensitivePrompt,
  buildPrivateCardPrompt,
  buildScreenshotClonePrompt,
  // 素材处理
  buildVideoExtractPrompt,
  buildImageParsePrompt,
  // AI 能力
  buildChatPrompt,
  buildArtPromptPrompt,
  buildSopPrompt
}

// 别名导出（兼容旧代码）
export { ARTICLE_SYSTEM_PROMPT as CONTENT_SYSTEM_PROMPT } from './templates/content/article'
export { buildArticlePrompt as buildContentPrompt } from './templates/content/article'
