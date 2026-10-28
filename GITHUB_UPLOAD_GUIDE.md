# GitHub 上传完整指南

> 从零开始，手把手教你把项目推送到 GitHub

---

## 📋 准备工作清单

在开始之前，请确保你准备好了：

- [ ] 一个 GitHub 账号（如果没有，参见下方注册指南）
- [ ] 本地项目文件（key-learn-for-kid 文件夹）
- [ ] 网络连接正常
- [ ] 大约 15-20 分钟时间

---

## 第一部分：注册 GitHub 账号

### 1.1 访问 GitHub

打开浏览器，访问 [https://github.com](https://github.com)

### 1.2 点击注册

```
┌─────────────────────────────────┐
│                                 │
│    [Sign up]  [Sign in] ←点这里 │
│                                 │
└─────────────────────────────────┘
```

### 1.3 填写注册信息

1. **用户名**（重要！）
   - 建议：使用英文名，如 `xiaoming-learning` 或 `abc123`
   - 只能包含：字母、数字、连字符 `-`
   - 不能有空格或特殊字符
   
2. **邮箱**
   - 建议使用常用邮箱（QQ、163、Gmail 等）
   
3. **密码**
   - 至少 8 个字符
   - 包含大小写字母和数字
   
4. **验证邮箱**
   - GitHub 会发送验证邮件
   - 点击邮件中的链接完成验证

### 1.4 登录 GitHub

注册完成后，使用邮箱和密码登录。

---

## 第二部分：创建新仓库

### 2.1 登录后的界面

登录后，你会看到这样的界面：

```
┌─────────────────────────────────────┐
│  GitHub                    [你的头像]  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │  New repository    ← 点这里   │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### 2.2 点击创建仓库

点击页面左上角的 **`+`** 号，然后选择 **`New repository`**

```
┌─────────────────────────────────────┐
│  GitHub                    [头像]  │
│                                     │
│  ┌──┬───────────────────────────┐  │
│  │+│ New repository             │  │
│  ─┴──────────────────────────────┘  │
│     New organization              │
└─────────────────────────────────────┘
```

### 2.3 填写仓库信息

你会看到创建仓库的表单，填写如下：

```
┌─────────────────────────────────────────┐
│  Create a new repository                │
├─────────────────────────────────────────┤
│                                          │
│  Repository name *                       │
│  ┌─────────────────────────────────┐   │
│  │ key-learn-for-kid               │   │ ← 输入仓库名
│  └─────────────────────────────────┘   │
│                                          │
│  Description (optional)                 │
│  ┌─────────────────────────────────┐   │
│  │ 儿童字母数字学习游戏             │   │ ← 输入描述
│  └─────────────────────────────────┘   │
│                                          │
│  ┌─────────────────────────────────┐   │
│  │ ○ Public    ● Private          │   │ ← 选择公开或私有
│  └─────────────────────────────────┘   │
│                                          │
│  ☐ Add a README file (this is recommended)  ← 不需要勾选（我们已准备好）
│                                          │
│  [Create repository] ← 点击创建         │
└─────────────────────────────────────────┘
```

**重要提示**：
- **仓库名**：`key-learn-for-kid`（你也可以改成其他名字）
- **可见性**：
  - `Public`（公开）- 任何人都能看到
  - `Private`（私有）- 只有你能看到
  - 建议选择 `Public`

### 2.4 完成创建

点击绿色按钮 **`Create repository`**

---

## 第三部分：上传项目文件

### 3.1 创建后的界面

创建仓库后，你会看到这样的页面：

```
┌─────────────────────────────────────────┐
│  Quick setup — if you're comfortable   │
│                                         │
│  …or create a new repository on the    │
│  command line                           │
│                                         │
│  …or push an existing repository from  │
│  the command line                       │
│  ← 我们使用这种方法                    │
└─────────────────────────────────────────┘
```

往下滚动，找到这个区域：

```
┌─────────────────────────────────────────┐
│  …or push an existing repository from  │
│  the command line                       │
│                                         │
│  git remote add origin                 │
│  https://github.com/[你的用户名]/      │
│  key-learn-for-kid.git                 │
│                                         │
│  git branch -M main                    │
│                                         │
│  git push -u origin main               │
│                                         │
└─────────────────────────────────────────┘
```

**把这些命令复制下来**，稍后会用到。

---

## 第四部分：安装 Git（如果没有）

### 4.1 检查是否已安装 Git

打开"命令提示符"：

1. 按 `Win + R`
2. 输入 `cmd`
3. 按 Enter

在命令提示符中输入：

```bash
git --version
```

**如果看到版本号**（如 `git version 2.xx.x`），说明已经安装，跳到第五部分。

**如果提示"不是内部或外部命令"**，需要安装 Git。

### 4.2 下载并安装 Git

#### 方式一：官方安装（推荐）

1. 访问 https://git-scm.com/download/win
2. 下载 Windows 安装包（.exe 文件）
3. 双击安装文件
4. 安装过程中一直点击"Next"即可
   - 所有选项保持默认
   - 点击 `Install` 开始安装
   - 点击 `Finish` 完成安装

#### 方式二：使用 GitHub Desktop（最简单）

1. 访问 https://desktop.github.com/
2. 下载 Windows 版本
3. 安装后可以直接图形化操作

**注意**：本指南使用命令行方式，更通用。如果使用 GitHub Desktop，可以跳过 Git 安装，直接使用图形界面。

---

## 第五部分：上传项目（命令行方式）

### 5.1 打开命令提示符

1. 按 `Win + R`
2. 输入 `cmd`
3. 按 Enter

### 5.2 进入项目文件夹

使用 `cd` 命令进入你的项目文件夹：

```bash
cd 你的项目路径
```

**举例**：
```bash
# 如果项目在桌面
cd Desktop\key-learn-for-kid

# 如果项目在文档文件夹
cd Documents\key-learn-for-kid

# 如果你知道完整路径，可以直接输入
cd C:\Users\你的用户名\Desktop\key-learn-for-kid
```

**不知道路径？可以这样找**：

1. 打开项目文件夹
2. 在地址栏复制路径
3. 在命令提示符输入：
   ```
   cd "复制的路径"
   ```
   （记得加引号）

### 5.3 初始化 Git 仓库

在命令提示符中，依次输入以下命令（每行输入后按 Enter）：

#### 命令 1：初始化

```bash
git init
```

**期望输出**：
```
Initialized empty Git repository in C:/.../key-learn-for-kid/.git/
```

#### 命令 2：添加所有文件

```bash
git add .
```

**没有输出是正常的**，表示成功了。

#### 命令 3：提交文件

```bash
git commit -m "Initial commit: 儿童字母数字学习游戏"
```

**期望输出**：
```
[master (root-commit) xxxxxxx] Initial commit: 儿童字母数字学习游戏
 xxxxx files changed, xxxxx insertions(+)
```

#### 命令 4：连接到 GitHub（重要！）

输入以下命令（替换成你的用户名）：

```bash
git remote add origin https://github.com/[你的用户名]/key-learn-for-kid.git
```

**示例**：如果你的 GitHub 用户名是 `xiaoming123`，则输入：
```bash
git remote add origin https://github.com/xiaoming123/key-learn-for-kid.git
```

#### 命令 5：设置主分支

```bash
git branch -M main
```

**没有输出是正常的**。

#### 命令 6：推送到 GitHub

这是最后一步，输入：

```bash
git push -u origin main
```

**如果出现登录提示**：
1. 会弹出一个浏览器窗口
2. 输入 GitHub 用户名和密码
3. 授权成功后关闭浏览器
4. 命令提示符继续上传

**期望输出**：
```
Enumerating objects: xx, done.
Counting objects: 100% (xx/xx), done.
...
To https://github.com/[你的用户名]/key-learn-for-kid.git
 * [new branch]      main -> main
```

### 🎉 恭喜！上传完成！

现在刷新你的 GitHub 仓库页面，应该能看到所有文件了！

---

## 第六部分：验证上传

### 6.1 刷新 GitHub 页面

1. 回到 GitHub 仓库页面
2. 按 `F5` 刷新
3. 你应该能看到：
   - README.md
   - index.html
   - game.js
   - styles.css
   - 其他文件

### 6.2 启用 GitHub Pages（可选）

如果你想让项目在线访问：

1. 在仓库页面点击 **Settings**
2. 左侧菜单找到 **Pages**
3. 在 "Source" 下拉菜单选择：
   - Branch: `main`
   - Folder: `/ (root)`
4. 点击 **Save**
5. 等待几分钟后，访问 `https://[你的用户名].github.io/key-learn-for-kid/`

---

## 附件：命令速查表

### Git 基础命令

| 命令 | 作用 |
|------|------|
| `git init` | 初始化仓库 |
| `git add .` | 添加所有更改 |
| `git commit -m "说明"` | 提交更改 |
| `git push` | 推送到 GitHub |
| `git pull` | 从 GitHub 拉取更新 |
| `git status` | 查看状态 |

### 日常更新流程

```bash
# 1. 进入项目文件夹
cd 你的项目路径

# 2. 查看有什么改动
git status

# 3. 添加所有改动
git add .

# 4. 提交改动
git commit -m "更新了某个功能"

# 5. 推送到 GitHub
git push
```

---

## 常见问题解答

<details>
<summary><b>Q: 提示"fatal: destination path already exists"</b></summary>

**解决方法**：
项目文件夹里已经有一个 `.git` 文件夹。
- 如果是全新的，删除 `.git` 文件夹重新开始
- 或者直接进行 `git remote add` 等后续步骤
</details>

<details>
<summary><b>Q: 提示"fatal: not a git repository"</b></summary>

**解决方法**：
忘记运行 `git init` 命令，请先运行：
```bash
git init
```
</details>

<details>
<summary><b>Q: 推送时提示"authentication failed"</b></summary>

**解决方法**：
GitHub 在 2021 年改变了认证方式：
1. 需要使用 **Personal Access Token** 而不是密码
2. 或者使用 **GitHub Desktop** 图形界面

**最简单的解决方法**：
- 下载安装 [GitHub Desktop](https://desktop.github.com/)
- 使用图形界面登录和上传
</details>

<details>
<summary><b>Q: 上传后发现文件有问题怎么办？</b></summary>

**解决方法**：
1. 在本地修改文件
2. 运行：
   ```bash
   git add .
   git commit -m "修复问题"
   git push
   ```
3. GitHub 会自动更新
</details>

<details>
<summary><b>Q: 如何删除 GitHub 上的仓库？</b></summary>

**解决方法**：
1. 打开仓库页面
2. 点击 **Settings**
3. 滚动到最底部
4. 点击红色的 **Delete this repository**
5. 输入仓库名确认删除
</details>

<details>
<summary><b>Q: 如何修改仓库名称？</b></summary>

**解决方法**：
1. 打开仓库页面
2. 点击 **Settings**
3. 在 "Repository Name" 输入新名称
4. 点击 **Rename**
</details>

---

## 📝 后续维护

### 如何更新项目

当你在本地修改了文件后：

```bash
# 1. 进入项目文件夹
cd C:\Users\你的用户名\Desktop\key-learn-for-kid

# 2. 查看修改内容
git status

# 3. 添加所有修改
git add .

# 4. 提交修改（记得写清楚做了什么）
git commit -m "添加了XX功能"

# 5. 推送到 GitHub
git push
```

### 如何从其他地方下载项目

```bash
# 克隆到本地
git clone https://github.com/[你的用户名]/key-learn-for-kid.git
```

---

## 🆘 需要帮助？

如果遇到问题：

1. **检查常见问题** - 上面的问答部分
2. **搜索错误信息** - 复制错误信息到 Google 搜索
3. **GitHub 支持** - https://support.github.com
4. **问我** - 我会尽力帮助！

---

## ✅ 完成检查表

上传完成后，确认以下内容：

- [ ] GitHub 页面能显示所有文件
- [ ] README.md 显示正常
- [ ] 项目描述和标签正确
- [ ] (可选) GitHub Pages 已启用

---

<div align="center">

**恭喜你完成了 GitHub 上传！** 🎉

现在你可以：
- 分享项目链接给朋友
- 在其他电脑上克隆使用
- 继续开发新功能

**记住**：每次修改后记得 `git add .` → `git commit` → `git push`

</div>
