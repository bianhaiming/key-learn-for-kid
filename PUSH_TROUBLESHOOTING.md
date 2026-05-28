# 推送到 GitHub 常见问题

## 🔴 问题：推送超时或连接失败

如果你在执行 `git push` 时遇到以下错误：

```
fatal: unable to access 'https://github.com/xxx.git/': Failed to connect to github.com port 443
```

或者长时间没有反应然后超时，这是**网络连接问题**。

---

## ✅ 解决方案（按推荐顺序）

### 方案一：使用 SSH 而不是 HTTPS（推荐）

SSH 方式更稳定，不需要每次输入密码。

#### 1. 检查是否已有 SSH 密钥

```bash
ls ~/.ssh
```

如果看到 `id_rsa.pub` 或 `id_ed25519.pub`，说明已有密钥。

#### 2. 如果没有密钥，创建一个

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

按三次 Enter（使用默认设置）

#### 3. 添加到 GitHub

1. 复制公钥内容：

```bash
cat ~/.ssh/id_ed25519.pub | pbcopy
```

2. 访问：https://github.com/settings/keys
3. 点击 **New SSH key**
4. 粘贴内容，点击 **Add SSH key**

#### 4. 修改远程仓库地址

```bash
git remote set-url origin git@github.com:bianhaiming/key-learn-for-kid.git
```

#### 5. 测试连接

```bash
ssh -T git@github.com
```

如果看到 "Hi bianhaiming!" 说明成功。

#### 6. 推送

```bash
git push origin main
```

---

### 方案二：配置代理（如果有代理）

如果你使用代理（如 Clash、V2Ray 等）：

```bash
# 设置 HTTP 代理（替换端口）
git config --global http.proxy http://127.0.0.1:7890
git config --global https.proxy https://127.0.0.1:7890

# 推送
git push origin main

# 推送完成后取消代理（可选）
git config --global --unset http.proxy
git config --global --unset https.proxy
```

---

### 方案三：使用 GitHub Desktop（最简单）

如果命令行方式一直有问题：

1. 下载 [GitHub Desktop](https://desktop.github.com/)
2. 安装并登录
3. 选择 `File` → `Add Local Repository`
4. 选择项目文件夹
5. 点击 **Publish repository**
6. 选择 `bianhaiming/key-learn-for-kid`（已有仓库）
7. 点击 **Publish**

---

### 方案四：手动上传文件（最后的办法）

如果以上都不行：

1. 访问 https://github.com/bianhaiming/key-learn-for-kid
2. 点击 **Upload files**
3. 拖拽项目文件夹中的所有文件（除了 `.git` 文件夹）
4. 填写提交信息：`Initial commit`
5. 点击 **Commit changes**

---

## 🧪 诊断命令

### 检查 GitHub 连接

```bash
ping github.com
```

### 检查 HTTPS 连接

```bash
curl -I https://github.com
```

### 检查 SSH 连接

```bash
ssh -T -p 443 git@ssh.github.com
```

### 查看详细错误

```bash
GIT_CURL_VERBOSE=1 git push origin main
```

---

## 📝 当前项目状态

```bash
# 查看状态
git status

# 查看远程仓库
git remote -v

# 查看配置
git config --list | grep -E "(remote|proxy)"
```

---

## 🆘 还是不行？

1. **检查防火墙** - 确保允许访问 github.com
2. **更换网络** - 尝试使用手机热点
3. **联系我** - 提供完整的错误信息

---

## 💡 建议

**长期使用建议**：配置 SSH 密钥
- 一次配置，永久使用
- 更安全
- 更稳定
- 不需要每次输入密码

**临时使用建议**：使用 GitHub Desktop
- 图形界面，操作简单
- 不需要了解命令行