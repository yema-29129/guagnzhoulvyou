# Guangzhou Travel Site

一个可直接部署的广州旅游静态网站，包含：

- 30 个广州景点
- 首页景点筛选与搜索
- 景点二级详情页
- 交通路线、票务、官网链接、游玩建议
- 首页与详情页轮播视觉
- GitHub Pages 自动部署

## Local Preview

在项目目录启动静态服务：

```bash
python3 -m http.server 8000
```

然后打开：

```text
http://127.0.0.1:8000/index.html
```

## Project Files

- `index.html`: 首页
- `detail.html`: 景点详情页
- `app.js`: 首页交互逻辑
- `detail.js`: 详情页交互逻辑
- `data.js`: 30 个景点数据
- `styles.css`: 全站样式
- `assets/`: 首页本地轮播图资源

## GitHub Pages

仓库已包含 GitHub Pages 工作流：

- `.github/workflows/pages.yml`

推送到 `main` 分支后，GitHub Actions 会自动部署静态站点。

预计访问地址：

```text
https://yema-29129.github.io/guagnzhoulvyou/
```

如果首次部署后链接暂时未生效，通常等待 1 到 5 分钟即可。

## Notes

- 首页轮播已改为本地 SVG 资源，更稳定，不依赖第三方图片源。
- 详情页当前仍使用在线图轮播策略；如果需要，也可以继续改为本地图片版本。
