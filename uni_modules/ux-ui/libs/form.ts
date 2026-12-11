import type { FormRule } from './types'
import { isEmptyValue } from './util'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MOBILE_RE = /^1[3-9]\d{9}$/
const URL_RE = /^(https?:)?\/\/[^\s]+$/i

function triggerList(trigger: FormRule['trigger']): string[] {
  if (trigger == null) return []
  if (Array.isArray(trigger)) return trigger as string[]
  return [trigger]
}

function shouldRun(rule: FormRule, trigger?: string): boolean {
  if (trigger == null || trigger === 'submit') return true
  const list = triggerList(rule.trigger)
  if (list.length === 0) return true
  return list.indexOf(trigger) >= 0
}

function testPattern(pattern: any, value: string): boolean {
  if (pattern == null) return true
  if (typeof pattern === 'string') {
    try {
      return new RegExp(pattern).test(value)
    } catch (e) {
      return true
    }
  }
  if (pattern && typeof pattern.test === 'function') {
    return pattern.test(value)
  }
  return true
}

function defaultMessage(rule: FormRule): string {
  if (rule.message) return rule.message
  if (rule.required) return '该项为必填项'
  if (rule.type === 'email') return '请输入正确的邮箱'
  if (rule.type === 'mobile') return '请输入正确的手机号'
  if (rule.type === 'url') return '请输入正确的网址'
  if (rule.type === 'number') return '请输入数字'
  return '填写有误'
}

async function checkRule(value: any, rule: FormRule): Promise<string> {
  if (rule.validator != null) {
    const result = await Promise.resolve(rule.validator(rule, value))
    if (result === true || result === undefined || result === null) return ''
    if (result === false) return defaultMessage(rule)
    return String(result)
  }

  const empty = isEmptyValue(value)
  if (rule.required && empty) return defaultMessage(rule)
  if (empty) return ''

  const type = rule.type
  if (type === 'array') {
    if (!Array.isArray(value)) return defaultMessage(rule)
  } else if (type === 'number') {
    if (typeof value !== 'number' && isNaN(Number(value))) return defaultMessage(rule)
  } else if (type === 'boolean') {
    if (typeof value !== 'boolean') return defaultMessage(rule)
  } else if (type === 'email') {
    if (!EMAIL_RE.test(String(value))) return defaultMessage(rule)
  } else if (type === 'mobile') {
    if (!MOBILE_RE.test(String(value))) return defaultMessage(rule)
  } else if (type === 'url') {
    if (!URL_RE.test(String(value))) return defaultMessage(rule)
  }

  const numeric = typeof value === 'number' ? value : (Array.isArray(value) ? value.length : String(value).length)
  const compare = (type === 'number' && !Array.isArray(value))
    ? Number(value)
    : (Array.isArray(value) ? value.length : String(value).length)

  if (rule.len != null && numeric !== rule.len) return defaultMessage(rule)
  if (rule.min != null && compare < rule.min) return defaultMessage(rule)
  if (rule.max != null && compare > rule.max) return defaultMessage(rule)

  if (rule.pattern != null && !testPattern(rule.pattern, String(value))) {
    return defaultMessage(rule)
  }
  return ''
}

export function normalizeRules(rules: FormRule | FormRule[] | undefined): FormRule[] {
  if (rules == null) return []
  return Array.isArray(rules) ? rules : [rules]
}

export async function runRules(value: any, rules: FormRule[], trigger?: string): Promise<string> {
  for (let i = 0; i < rules.length; i++) {
    const rule = rules[i]
    if (!shouldRun(rule, trigger)) continue
    const message = await checkRule(value, rule)
    if (message) return message
  }
  return ''
}
