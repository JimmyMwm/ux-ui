# Form 表单

表单容器与表单项。规则写在 rules 里，调用 ref.validate() 校验。u-field 只是轻量输入行，不能替代本组件。

## 基本用法

```
<u-form ref="formRef" :model="formModel" :rules="formRules" label-width="170">
  <u-form-item label="姓名" prop="name">
    <u-input v-model="formModel.name" placeholder="请填写姓名" :border="false"></u-input>
  </u-form-item>
  <u-form-item label="性别" prop="gender">
    <u-select v-model="formModel.gender" placeholder="请选择性别" :options="['男', '女']" :border="false" align="right"></u-select>
  </u-form-item>
  <u-form-item label="简介" prop="intro">
    <u-textarea v-model="formModel.intro" placeholder="不低于3个字" :count="true" :maxlength="140"></u-textarea>
  </u-form-item>
  <u-button text="提交" type="primary" :block="true" shape="circle" @click="submit"></u-button>
  <u-button text="重置" type="error" :block="true" shape="circle" @click="reset"></u-button>
</u-form>

<script setup lang="ts">
const formRef = ref<any>(null)
const formModel = reactive({ name: '楼兰', gender: '', intro: '' })
const formRules = {
  intro: [{ min: 3, message: '简介不少于3个字', trigger: ['blur', 'change'] }]
}
const submit = () => {
  formRef.value.validate().then(() => {}).catch(() => {})
}
const reset = () => formRef.value.resetFields()
</script>
```

## 说明

默认是左侧标签、右侧填写的单元格列表，不必再传 label-position。输入框请加 :border="false"，不要再套一层大圆角盒子；文本域可保留浅边框。校验失败时会在标签一侧显示错误文案，u-input / u-textarea / u-field / u-select 也会出现危险色边框。errorType 目前仅支持 message。完整的「基础使用」以及登录、注册、资料、校验、地址、反馈等表单实战示例都在本页右侧预览中，可直接操作。商品列表、购物车、确认下单、商品评价已单独放在文档顶栏「实战」里，不再和 Form 组件混在一起。完整登录页见 /pages/login/login，完整注册页见 /pages/register/register。

## 实战示例

以下登录、注册、资料、校验、地址、反馈示例仍在本页预览中，跟在「基础使用」后面。商品列表、购物车、确认下单、商品评价请到文档顶栏「实战」查看。
## 实战：登录 / 验证码

完整的手机号登录页：页面头、验证码/密码切换、登录按钮，以及可点击的《用户协议》《隐私政策》。验证码按钮用 u-code，页面放 u-feedback 即可弹出提示。拷到页面后补上自己的发码和登录接口即可。

```
<template>
  <view class="page">
    <text class="title">欢迎回来</text>
    <text class="sub">使用手机号登录</text>
    <u-input v-model="phone" type="number" placeholder="请输入手机号" :maxlength="11" :clearable="true"></u-input>
    <view class="code-row">
      <u-input v-model="code" type="number" placeholder="请输入验证码" :maxlength="6"></u-input>
      <u-code ref="codeRef" :seconds="60" :auto-start="false" @click="onSendCode"></u-code>
    </view>
    <u-input v-model="password" placeholder="请输入密码" :password="true" :clearable="true"></u-input>
    <u-button text="登录" type="primary" :block="true" @click="onLogin"></u-button>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const codeRef = ref<any>(null)
const phone = ref('')
const code = ref('')
const password = ref('')
const onSendCode = () => {
  if (phone.value.length !== 11) {
    showToast({ title: '请先填写手机号', type: 'error' })
    return
  }
  if (codeRef.value != null) codeRef.value.start()
  showToast({ title: '验证码已发送', type: 'success' })
}
const onLogin = () => {
  if (phone.value === '' || code.value === '') {
    showToast({ title: '请填写手机号和验证码', type: 'error' })
    return
  }
  showToast({ title: '登录成功', type: 'success' })
}
</script>
```

登录发码前建议设 autoStart 为 false，校验通过（并发码成功）后再调用 start()；失败时调用 reset()。密码为可选项，也可以改成仅验证码登录。

完整页面见 /pages/login/login

## 实战：注册账号

姓名、性别、手机号和协议勾选的注册表单，调用 ref.validate() 校验后再提交。拷到页面后补上自己的注册接口即可。

```
<template>
  <view class="page">
    <text class="title">创建账号</text>
    <text class="sub">填写姓名、性别和手机号，即可开始使用</text>
    <u-form ref="formRef" :model="formModel" :rules="formRules" label-width="160">
      <u-form-item label="姓名" prop="name" :required="true">
        <u-input v-model="formModel.name" placeholder="请输入真实姓名" :maxlength="20" :border="false" :clearable="true"></u-input>
      </u-form-item>
      <u-form-item label="性别" prop="gender" :required="true">
        <view class="cell-pick" @click="genderShow = true">
          <text>{{ formModel.gender !== '' ? formModel.gender : '请选择性别' }}</text>
        </view>
      </u-form-item>
      <u-form-item label="手机号" prop="phone" :required="true">
        <u-input v-model="formModel.phone" type="number" placeholder="请输入11位手机号" :maxlength="11" :border="false" :clearable="true"></u-input>
      </u-form-item>
      <u-form-item prop="agree" :border-bottom="false">
        <u-checkbox-group v-model="formModel.agree">
          <u-checkbox name="ok"></u-checkbox>
        </u-checkbox-group>
        <text>我已阅读并同意《用户协议》和《隐私政策》</text>
      </u-form-item>
    </u-form>
    <u-button text="注册" type="primary" :block="true" shape="circle" @click="onRegister"></u-button>
    <u-action-sheet v-model:show="genderShow" title="请选择性别" :actions="[{ name: '男' }, { name: '女' }]" cancel-text="取消" @select="onGenderSelect"></u-action-sheet>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const formRef = ref<any>(null)
const genderShow = ref(false)
const formModel = reactive({ name: '', gender: '', phone: '', agree: [] as string[] })
const formRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: ['blur', 'submit'] },
    { min: 2, message: '姓名不少于 2 个字', trigger: ['blur', 'submit'] }
  ],
  gender: [{ required: true, message: '请选择性别', trigger: ['change', 'submit'] }],
  phone: [
    { required: true, message: '请输入手机号', trigger: ['blur', 'submit'] },
    { type: 'mobile', message: '请输入正确的11位手机号', trigger: ['blur', 'submit'] }
  ],
  agree: [{ type: 'array', min: 1, message: '请阅读并同意协议', trigger: ['change', 'submit'] }]
}
const onGenderSelect = (e: any) => {
  formModel.gender = e != null ? String(e.name) : ''
}
const onRegister = () => {
  formRef.value.validate().then(() => {
    showToast({ title: '注册成功', type: 'success' })
  }).catch(() => {
    showToast({ title: '请完善注册信息', type: 'error' })
  })
}
</script>
```

这是完整注册页的表单主体。预览里可以直接操作；提交成功后不会跳转，也不会写入服务器。

完整页面见 /pages/register/register

## 实战：个人资料

编辑资料页：页面头、头像入口、昵称、性别选项和简介，底部保存。适合「我的 - 编辑资料」这类页面。

```
<template>
  <view class="page">
    <view class="avatar-wrap">
      <u-avatar text="王" size="large" bg-color="#4B54D9"></u-avatar>
      <text class="hint">点击更换头像</text>
    </view>
    <u-field v-model="nickname" label="昵称" placeholder="请输入昵称" :required="true"></u-field>
    <view class="gender">
      <text class="gender-label">性别</text>
      <u-radio-group v-model="gender">
        <u-radio name="male" label="男"></u-radio>
        <u-radio name="female" label="女"></u-radio>
      </u-radio-group>
    </view>
    <u-textarea v-model="bio" placeholder="介绍一下自己" :count="true" :maxlength="60"></u-textarea>
    <u-button text="保存" type="primary" :block="true" @click="onSave"></u-button>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const nickname = ref('王小明')
const gender = ref('male')
const bio = ref('')
const onSave = () => {
  if (nickname.value === '') {
    showToast({ title: '请填写昵称', type: 'error' })
    return
  }
  showToast({ title: '已保存', type: 'success' })
}
</script>
```

头像可再叠 u-upload 或选择图片后再把 src 赋给 u-avatar。

## 实战：表单校验

注册表单页：页面头、用户名、手机号、密码，以及可点击的协议链接。调用 ref.validate() 校验后再提交，失败项会显示红字和红色边框。

```
<template>
  <view class="page">
    <u-form ref="formRef" :model="model" :rules="rules">
      <u-form-item label="用户名" prop="name" :required="true">
        <u-input v-model="model.name" placeholder="请填写用户名" :clearable="true"></u-input>
      </u-form-item>
      <u-form-item label="手机号" prop="phone" :required="true">
        <u-input v-model="model.phone" type="number" placeholder="请填写手机号" :maxlength="11"></u-input>
      </u-form-item>
      <u-form-item label="密码" prop="password" :required="true">
        <u-input v-model="model.password" placeholder="至少 6 位" :password="true" :clearable="true"></u-input>
      </u-form-item>
      <u-form-item label="协议" prop="agree">
        <u-checkbox-group v-model="model.agree">
          <u-checkbox name="ok" label="已阅读并同意用户协议"></u-checkbox>
        </u-checkbox-group>
      </u-form-item>
    </u-form>
    <u-button text="提交" type="primary" :block="true" @click="onSubmit"></u-button>
    <u-button text="重置" type="default" :block="true" @click="onReset"></u-button>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const formRef = ref<any>(null)
const model = reactive({
  name: '',
  phone: '',
  password: '',
  agree: [] as string[]
})
const rules = {
  name: [{ required: true, message: '请填写用户名', trigger: ['blur', 'change'] }],
  phone: [
    { required: true, message: '请填写手机号', trigger: ['blur', 'change'] },
    { type: 'mobile', message: '手机号格式不正确', trigger: ['blur', 'change'] }
  ],
  password: [
    { required: true, message: '请填写密码', trigger: ['blur', 'change'] },
    { min: 6, message: '密码至少 6 位', trigger: ['blur', 'change'] }
  ],
  agree: [{ type: 'array', min: 1, message: '请勾选协议', trigger: ['change'] }]
}
const onSubmit = () => {
  formRef.value.validate().then(() => {
    showToast({ title: '提交成功', type: 'success' })
  }).catch(() => {
    showToast({ title: '请检查表单', type: 'error' })
  })
}
const onReset = () => {
  formRef.value.resetFields()
}
</script>
```

pattern 按当前端对正则字面量的支持来写。resetFields 会恢复进入页面时的初始值并清掉错误提示。

## 实战：收货地址

新增收货地址页：页面头、收货人、手机、省市区和详细地址，可设为默认地址。

```
<template>
  <view class="page">
    <u-field v-model="name" label="收货人" placeholder="请填写姓名" :required="true"></u-field>
    <u-field v-model="phone" label="手机号" placeholder="请填写手机号" type="number" :required="true"></u-field>
    <u-cell title="所在地区" :value="regionText" :is-link="true" @click="regionShow = true"></u-cell>
    <u-textarea v-model="detail" placeholder="详细地址，如街道、门牌号" :count="true" :maxlength="80"></u-textarea>
    <u-cell title="设为默认地址">
      <template #right>
        <u-switch v-model="isDefault"></u-switch>
      </template>
    </u-cell>
    <u-button text="保存地址" type="primary" :block="true" @click="onSave"></u-button>
    <u-region-picker v-model:show="regionShow" v-model="regionCodes" :level="3" title="选择省市区" @confirm="onRegion"></u-region-picker>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const name = ref('')
const phone = ref('')
const detail = ref('')
const isDefault = ref(true)
const regionShow = ref(false)
const regionCodes = ref<string[]>([])
const regionText = ref('请选择')
const onRegion = (e: any) => {
  regionText.value = (e.names || []).join(' ')
}
const onSave = () => {
  if (name.value === '' || phone.value === '' || regionText.value === '请选择' || detail.value === '') {
    showToast({ title: '请填写完整地址', type: 'error' })
    return
  }
  showToast({ title: '地址已保存', type: 'success' })
}
</script>
```

省市区数据来自组件内置区划。confirm 事件里一般能取到 names 和 codes，请按当前版本文档核对。

## 实战：意见反馈

意见反馈页：页面头、满意度评分、问题描述和选填图片，适合设置里的「意见反馈」或订单评价。

```
<template>
  <view class="page">
    <text class="label">满意度</text>
    <u-rate v-model="score"></u-rate>
    <u-textarea v-model="content" placeholder="请描述你的问题或建议" :count="true" :maxlength="200"></u-textarea>
    <u-upload v-model:file-list="fileList" :max-count="3"></u-upload>
    <u-button text="提交反馈" type="primary" :block="true" @click="onSubmit"></u-button>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const score = ref(5)
const content = ref('')
const fileList = ref<string[]>([])
const onSubmit = () => {
  if (content.value === '') {
    showToast({ title: '请填写反馈内容', type: 'error' })
    return
  }
  showToast({ title: '感谢反馈', type: 'success' })
}
</script>
```

图片请在实际上传成功后再写入 fileList。评分默认可改，只展示时加 :readonly="true"。

## 商品列表 / 购物车 / 确认下单 / 商品评价

这四个界面已从 Form 文档拆出，请打开文档顶栏「实战」，在左侧「示例界面」中进入。列表、购物车、下单共用同一批商品数据。
