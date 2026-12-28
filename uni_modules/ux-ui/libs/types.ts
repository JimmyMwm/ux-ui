export type UxType = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default'

export type FormTrigger = 'blur' | 'change' | 'submit'

export type FormRule = {
  required?: boolean
  type?: string
  pattern?: any
  min?: number
  max?: number
  len?: number
  message?: string
  trigger?: FormTrigger | FormTrigger[]
  validator?: (rule: FormRule, value: any) => boolean | string | Promise<boolean | string>
}

export type FormRules = Record<string, FormRule | FormRule[]>

export type FormValidateError = {
  prop: string
  message: string
}

export type FormValidateResult = {
  valid: boolean
  errors: FormValidateError[]
  firstError: FormValidateError | null
}

export type FormValidateOptions = {
  silentToast?: boolean
}

export type FormItemContext = {
  prop: string
  validate: (trigger?: string, options?: FormValidateOptions) => Promise<boolean>
  getErrorMessage?: () => string
  scrollIntoView?: (offsetTop?: number) => void
  clearValidate: () => void
  resetField: () => void
}

export type FormContext = {
  model: any
  rules: FormRules
  register: (item: FormItemContext) => void
  unregister: (item: FormItemContext) => void
  getValue: (prop: string) => any
}

export type FormItemHook = {
  onBlur: () => void
  onChange: () => void
  errorMessage?: { value: string }
}

export type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading'

export type ToastOptions = {
  title?: string
  message?: string
  type?: ToastType
  duration?: number
  overlay?: boolean
  position?: 'center' | 'top' | 'bottom'
  loading?: boolean
}

export type ToastInstance = {
  show: (options: ToastOptions) => void
  hide: () => void
}
