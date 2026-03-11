interface PromptTemplate {
  system: string
  user: string
  variables?: string[]
}

export class PromptManager {
  private templates: Map<string, PromptTemplate> = new Map()

  register(name: string, template: PromptTemplate) {
    this.templates.set(name, template)
  }

  get(name: string): PromptTemplate | undefined {
    return this.templates.get(name)
  }

  build(name: string, vars: Record<string, string>): { system: string; user: string } {
    const template = this.templates.get(name)
    if (!template) {
      throw new Error(`Template not found: ${name}`)
    }

    let user = template.user
    if (template.variables) {
      for (const key of template.variables) {
        user = user.replace(new RegExp(`{{${key}}}`, 'g'), vars[key] || '')
      }
    }

    return {
      system: template.system,
      user,
    }
  }

  has(name: string): boolean {
    return this.templates.has(name)
  }

  list(): string[] {
    return Array.from(this.templates.keys())
  }
}

// 全局单例
export const promptManager = new PromptManager()
