# GitHub 上传快速参考

## 30 秒速查表

```
注册 GitHub → 创建仓库 → 安装 Git → 上传文件
```

---

## 第一步：注册 GitHub（5分钟）

1. 访问 https://github.com
2. 点击 Sign up
3. 填写信息并验证邮箱

---

## 第二步：创建仓库（2分钟）

1. 登录后点击右上角 `+` → `New repository`
2. 仓库名：`key-learn-for-kid`
3. 选择 Public 或 Private
4. 点击 Create

---

## 第三步：安装 Git（5分钟）

### 检查是否已安装

打开命令提示符（Win+R → 输入 cmd）：
```bash
git --version
```

### 如需安装

访问 https://git-scm.com/download/win
下载并安装（全部点 Next 即可）

---

## 第四步：上传文件（5分钟）

### 打开命令提示符

1. 按 `Win + R`
2. 输入 `cmd`
3. 按 `Enter`

### 进入项目文件夹

```bash
cd "你的项目路径"
```

### 执行上传命令

```bash
# 1. 初始化
git init

# 2. 添加文件
git add .

# 3. 提交
git commit -m "Initial commit"

# 4. 连接 GitHub（替换成你的用户名）
git remote add origin https://github.com/[你的用户名]/key-learn-for-kid.git

# 5. 设置主分支
git branch -M main

# 6. 推送（会弹出登录窗口）
git push -u origin main
```

---

## 完成标志

✅ 命令提示符显示 "done"
✅ GitHub 页面能看到所有文件
✅ 可以分享链接给朋友

---

## 需要帮助？

查看详细指南：`GITHUB_UPLOAD_GUIDE.md`
