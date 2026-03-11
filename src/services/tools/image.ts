import sharp from 'sharp'
import { mkdir, writeFile, unlink } from 'fs/promises'
import { join } from 'path'

const UPLOAD_DIR = join(process.cwd(), 'uploads')

// 确保上传目录存在
export async function ensureDir() {
  try {
    await mkdir(UPLOAD_DIR, { recursive: true })
  } catch {}
}

// 添加水印
export async function addWatermark(
  imagePath: string,
  watermarkText: string,
  options: {
    position?: 'center' | 'bottom-right' | 'bottom-left'
    opacity?: number
    fontSize?: number
  } = {}
): Promise<string> {
  await ensureDir()
  
  const {
    position = 'bottom-right',
    opacity = 0.5,
    fontSize = 24
  } = options

  // 创建水印图片
  const watermarkBuffer = await sharp({
    create: {
      width: 400,
      height: 100,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
  .composite([{
    input: Buffer.from(
      `<svg width="400" height="100">
        <style>
          .watermark { fill: white; font-size: ${fontSize}px; font-family: sans-serif; }
        </style>
        <text x="10" y="60" class="watermark" opacity="${opacity}">${watermarkText}</text>
      </svg>`
    ),
    top: 0,
    left: 0
  }])
  .png()
  .toBuffer()

  // 处理原图
  const outputPath = join(UPLOAD_DIR, `watermarked_${Date.now()}.jpg`)
  
  let image = sharp(imagePath)
  const metadata = await image.metadata()
  
  // 根据位置计算水印位置
  let watermarkPosition: { bottom?: number; right?: number; top?: number; left?: number } = { bottom: 10, right: 10 }
  if (position === 'center') {
    watermarkPosition = {
      top: Math.floor((metadata.height || 200) / 2) - 50,
      left: Math.floor((metadata.width || 200) / 2) - 200
    }
  } else if (position === 'bottom-left') {
    watermarkPosition = { bottom: 10, left: 10 }
  }

  await image
    .composite([{
      input: watermarkBuffer,
      ...watermarkPosition
    }])
    .jpeg({ quality: 90 })
    .toFile(outputPath)

  return outputPath
}

// 图片裁剪
export async function cropImage(
  imagePath: string,
  options: {
    left: number
    top: number
    width: number
    height: number
  }
): Promise<string> {
  await ensureDir()

  const { left, top, width, height } = options
  const outputPath = join(UPLOAD_DIR, `cropped_${Date.now()}.jpg`)

  await sharp(imagePath)
    .extract({ left: Math.floor(left), top: Math.floor(top), width: Math.floor(width), height: Math.floor(height) })
    .jpeg({ quality: 90 })
    .toFile(outputPath)

  return outputPath
}

// 缩放图片
export async function resizeImage(
  imagePath: string,
  options: {
    width?: number
    height?: number
    fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside'
  } = {}
): Promise<string> {
  await ensureDir()

  const { width, height, fit = 'inside' } = options
  const outputPath = join(UPLOAD_DIR, `resized_${Date.now()}.jpg`)

  await sharp(imagePath)
    .resize({ width, height, fit })
    .jpeg({ quality: 90 })
    .toFile(outputPath)

  return outputPath
}

// 添加文字水印（支持中文）
export async function addTextWatermark(
  imagePath: string,
  text: string,
  options: {
    position?: 'center' | 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
    fontSize?: number
    color?: string
    opacity?: number
  } = {}
): Promise<string> {
  await ensureDir()
  
  const {
    position = 'bottom-right',
    fontSize = 24,
    color = 'white',
    opacity = 0.6
  } = options

  const metadata = await sharp(imagePath).metadata()
  const imgWidth = metadata.width || 400
  const imgHeight = metadata.height || 400

  // 计算文字位置
  const textWidth = text.length * fontSize * 0.6
  const textHeight = fontSize * 1.5

  let positionMap: { gravity: string }
  switch (position) {
    case 'center':
      positionMap = { gravity: 'center' }
      break
    case 'top-left':
      positionMap = { gravity: 'northwest' }
      break
    case 'top-right':
      positionMap = { gravity: 'northeast' }
      break
    case 'bottom-left':
      positionMap = { gravity: 'southwest' }
      break
    case 'bottom-right':
    default:
      positionMap = { gravity: 'southeast' }
  }

  const outputPath = join(UPLOAD_DIR, `text_watermark_${Date.now()}.jpg`)

  await sharp(imagePath)
    .composite([{
      input: Buffer.from(`
        <svg width="${imgWidth}" height="${imgHeight}">
          <style>
            .text { fill: ${color}; font-size: ${fontSize}px; font-family: "Microsoft YaHei", sans-serif; }
          </style>
          <text x="20" y="${imgHeight - 20}" class="text" fill-opacity="${opacity}">${text}</text>
        </svg>
      `),
      ...positionMap
    }])
    .jpeg({ quality: 90 })
    .toFile(outputPath)

  return outputPath
}

export default {
  addWatermark,
  cropImage,
  resizeImage,
  addTextWatermark
}
