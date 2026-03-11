export interface ValidationResult {
  valid: boolean;
  errors?: string[];
  warnings?: string[];
}

export class ResultValidator {
  static validateTitle(title: string): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // 长度检查
    if (title.length > 30) {
      warnings.push("标题过长，建议不超过 30 字");
    }
    if (title.length < 5) {
      errors.push("标题过短");
    }

    // 敏感词检查（可扩展）
    const sensitiveWords = ["最", "第一", "顶级", "绝对"];
    for (const word of sensitiveWords) {
      if (title.includes(word)) {
        warnings.push(`包含可能违规词：${word}`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  static validateContent(content: string): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (content.length < 100) {
      warnings.push("内容过短");
    }

    if (content.length > 2000) {
      warnings.push("内容过长");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }
}
