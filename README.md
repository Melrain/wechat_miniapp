# 微信小程序 - 企业产品展示

这是一个用于展示企业产品的微信小程序项目。

## 项目结构

```
wechat_miniapp/
├── app.js                 # 小程序逻辑入口
├── app.json              # 小程序全局配置
├── app.wxss              # 小程序全局样式
├── sitemap.json          # 站点地图配置
├── project.config.json   # 项目配置文件
├── pages/                # 页面目录
│   ├── index/            # 首页（产品列表）
│   ├── product-detail/   # 产品详情页
│   └── contact/          # 联系我们页面
└── utils/                # 工具函数
    └── util.js           # 通用工具函数
```

## 功能特性

- ✅ 企业介绍展示
- ✅ 产品列表展示
- ✅ 产品详情页面
- ✅ 联系我们页面（电话、邮箱、微信、地址、地图）
- ✅ 产品分享功能
- ✅ 下拉刷新
- ✅ 底部导航栏

## 开发步骤

### 1. 安装微信开发者工具

下载并安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)

### 2. 创建小程序项目

1. 打开微信开发者工具
2. 选择"小程序"项目
3. 选择"导入项目"
4. 选择本项目目录
5. 填写 AppID（如果没有，可以选择"测试号"）
6. 点击"导入"

### 3. 配置 AppID

在 `project.config.json` 文件中修改 `appid` 为你的小程序 AppID：

```json
"appid": "your-appid"
```

### 4. 修改企业信息

#### 修改企业名称和介绍

编辑 `app.js` 文件中的 `globalData.products` 数组，修改产品信息。

编辑 `pages/index/index.js` 文件中的 `companyInfo` 对象，修改企业信息。

#### 修改联系方式

编辑 `pages/contact/contact.js` 文件中的 `contactInfo` 对象：
- `companyName`: 企业名称
- `address`: 企业地址
- `phone`: 联系电话
- `email`: 企业邮箱
- `wechat`: 企业微信
- `workTime`: 工作时间

#### 修改地图位置

编辑 `pages/contact/contact.js` 文件中的 `mapLocation` 对象：
- `latitude`: 纬度
- `longitude`: 经度

### 5. 添加产品图片

在项目根目录创建 `images` 文件夹，并添加产品图片：
- `images/product1.jpg`
- `images/product2.jpg`
- `images/product3.jpg`
- `images/home.png` (首页图标)
- `images/home-active.png` (首页激活图标)
- `images/contact.png` (联系我们图标)
- `images/contact-active.png` (联系我们激活图标)

> 注意：tabBar 图标尺寸建议为 81px * 81px

### 6. 预览和调试

1. 点击微信开发者工具的"编译"按钮
2. 在模拟器中预览效果
3. 点击"预览"可以在手机上扫码查看

### 7. 上传代码

1. 点击"上传"按钮
2. 填写版本号和项目备注
3. 上传成功后，在微信公众平台提交审核

## 自定义配置

### 修改主题色

在 `app.wxss` 和各个页面的 `.wxss` 文件中，搜索 `#1890ff`（主题蓝色）并替换为你喜欢的颜色。

### 添加更多页面

1. 在 `pages` 目录下创建新页面文件夹
2. 在 `app.json` 的 `pages` 数组中添加页面路径
3. 如需添加到 tabBar，在 `app.json` 的 `tabBar.list` 中添加配置

### 添加更多产品

在 `app.js` 的 `globalData.products` 数组中添加更多产品对象。

## 注意事项

1. **图片资源**：需要添加实际的产品图片和 tabBar 图标
2. **AppID**：需要在 `project.config.json` 中配置正确的 AppID
3. **地图位置**：需要在 `pages/contact/contact.js` 中配置正确的地理坐标
4. **联系方式**：请确保联系方式信息准确无误

## 技术支持

如有问题，请参考：
- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [微信小程序 API 文档](https://developers.weixin.qq.com/miniprogram/dev/api/)

## 许可证

MIT License

# wechat_miniapp
