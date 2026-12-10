# VietLearn CN — 越南语学习助手

面向中文零基础学习者的越南语学习 PWA 原型，学习目标为河内/北部越南语。

## 当前版本功能
- 20 个课程单元：基础问候、六声调、自我介绍、数字时间、点餐、购物、交通、日常聊天、家庭、工作、酒店、天气、日期、健康、紧急求助、电话网络、日常作息、兴趣休闲、基础语法（2 单元）
- 中文解释、越南语词汇和短句
- 浏览器/Android 系统越南语 TTS（`vi-VN`）朗读
- 浏览器支持时可扩展语音识别（当前版本以朗读为主）
- 每个课程配套小测验、学习积分、动态课程进度记录（localStorage）
- 生活情景短句扩展至 22 条；词汇表自动汇总全部课程词汇
- 新增句型提示，涵盖否定、请求、意愿、比较等基础结构
- PWA manifest + Service Worker，可添加到 Android 主屏幕并缓存课程
- 可选 Vercel Serverless AI 接口 `/api/chat`

## 重要说明
此交付是可部署的 PWA 项目源码，不是已签名的 APK。当前构建环境没有 Android SDK / Gradle，因此无法在这里编译和验证 APK。部署到 HTTPS 后，可用 Android Chrome 的“安装应用/添加到主屏幕”安装为独立窗口应用。若必须要 APK，需要再用 Android Studio/Capacitor 包装并构建签名 APK。

越南语语音使用设备提供的 `vi-VN` 语音。不同 Android 厂商的语音包可能采用不同口音；若设备提供河内/北部语音，请在系统文字转语音设置中选择。不能保证所有设备的系统 TTS 都是纯北部口音。

## 部署到 Vercel（推荐）
1. 将整个文件夹推送到自己的 GitHub 仓库。
2. 在 Vercel 导入该仓库，Framework Preset 选 Other，Root Directory 为项目根目录。
3. 在 Vercel Project Settings → Environment Variables 添加：
   - `OPENAI_API_KEY`：你自己的 OpenAI API key（只放在服务端环境变量，不要写进前端）
   - `OPENAI_MODEL`：可选，默认 `gpt-4.1-mini`
4. 部署完成后通过 HTTPS 域名访问。
5. Android Chrome 打开网站 → 右上角菜单 → “安装应用”或“添加到主屏幕”。

## 本地预览
需要 Node.js。可使用任意静态服务器预览前端；但 `/api/chat` 只有部署到 Vercel 等支持 Serverless Functions 的平台后才会工作。

## 后续生成 APK
可使用 Capacitor 将此 PWA 包装成 Android 工程，再用 Android Studio 安装 Android SDK、配置签名并构建 APK。需要 Android SDK、Gradle 和签名密钥；这些不包含在当前源码包内。

## 用 Capacitor 构建 Android APK（需要在电脑上完成）
1. 安装 Node.js LTS、Android Studio 和 Android SDK。
2. 在项目根目录执行 `npm install`。
3. 执行 `npx cap add android`（首次执行一次）。
4. 执行 `npx cap sync android`，再执行 `npx cap open android`。
5. 在 Android Studio 等待 Gradle Sync 完成，连接手机或使用模拟器测试。
6. 选择 Build → Generate Signed Bundle / APK → APK，创建签名密钥并构建 release APK。
7. 若要在 APK 内使用 AI，在 App 设置里填入已部署的 Vercel 服务 HTTPS 域名；API key 只保存在 Vercel 服务端环境变量。

注意：Capacitor Android 工程由 `npx cap add android` 生成；当前 ZIP 不包含 Android SDK、Gradle 缓存或签名密钥，也没有预编译 APK。


## 扩展版学习内容（v3）
- 新增主题词汇库：按生活场景分类，支持中越双语搜索、筛选和逐词语音播放。
- 新增生活句子库：覆盖问候社交、餐饮、购物、交通、住宿、工作、日常、医疗、电话、银行和紧急场景。
- 新增抽词复习：显示中文释义、自评认识/不熟悉，并可循环复习。
- 新增内容保存在 `content.js`；发音由设备 `vi-VN` 语音合成提供，口音取决于设备语音包。


## v4 内容扩充
- 在原有内容基础上新增 3,000 条越南语日常情景句。
- 句子按日常需求、求助、居家、购物、工作学习、出行旅游等场景分类。
- 每条句子提供中文释义，可使用应用内 vi-VN 语音朗读。
