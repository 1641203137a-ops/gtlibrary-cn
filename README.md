# 坎公资源库 · 汉化版（本地镜像）

原站：https://crystal203.github.io/gtlibrary/ （坎公资源库，Guardian Tales 资源站）
本目录是完整镜像 + 汉化补丁。原站是别人的 GitHub Pages，本目录是独立的本地副本，不改原站。

## 打开方式

用任意静态服务器在**本目录**启动，然后访问 `index.html`：

```bash
cd ~/workspace/gtlibrary-cn
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/
```

直接双击 `index.html` 打开也能看大部分功能，但个别功能（iframe 跨页、Worker）需要 http 服务。

也可以把整个目录上传到任何静态托管（GitHub Pages / Netlify / Vercel 等），根目录就是本目录。

## 汉化内容（新增文件 core/cn-names.js）

原站界面本身就是中文，英文的是 Spine 查看器（像素动画）里的下拉选项值。
本版只改**显示文字**，所有 option.value / 动画名 / 数据键保持英文原值，功能不受影响。

| 位置 | 例子：原名 → 显示 |
|---|---|
| 动作下拉 | `idle_front` → 正面待机，`sword_attack_front` → 正面剑攻击，`bow_idle_front` → 正面弓待机，`dance_voodoo_front` → 正面巫毒舞 |
| 表情下拉 | `blush` → 脸红，`sleep_deep` → 熟睡，`dealwithit` → 墨镜酷，`bow` → 鞠躬 |
| 子动画下拉 | `[sub]idle_front` → [子]正面待机 |
| 皮肤下拉 | `default` → 默认；角色皮肤优先用游戏中文名表，如 `adela_noble_3` → 阿黛拉·诺布尔·3星 |
| 挂点下拉 | `b.w1_axis · [base]weapon1_front` → 骨骼·武器1·轴 · [基础]武器1·正面 |
| 组件列表 | `hair` → 头发，`skirt` → 裙子，`bag` → 背包，`helm` → 头盔，`boob` → 胸部，`[base]weapon3_front` → [基础]武器3·正面 |
| 画布标注 | 选中的组件名同样显示中文 |

翻不出的词段保留英文原文（不断章取义），如人名 `adela_noble` 无中文名表命中时保持原样。

## 目录与资源说明

- 全部 10 个 view 都在：图集 atlas、像素动画 spine、特效 fx、地图 map、动画 video、舞蹈 mmd、在线玩 online、角色图鉴 wiki、音频 audio；圆形角斗场 colosseum 是外链到原站 gtcolo，保持原样。
- 游戏美术资源（图集 PNG、骨骼、音频文件等）**不在**本目录，运行时继续走原站的 jsDelivr CDN（`core/delivery-config.js` 里的地址未改）。
- 本地带的数据文件（原站同源加载、CDN 上没有或不全）：
  - `resources/search-index.json`（5.8MB，搜索索引）、`resources/registry.js`
  - `gtaudio/data/catalog.json`（30MB）、`handles.json`、`provenance.json`（23MB）——音频目录，CDN 上没有，必须本地
  - `gtwiki/data/`（43MB，173 位角色资料 + 觉醒资料）——CDN 上的 pin 版本不全，必须本地
  - `gtmap/assets/catalog.json` 等地图清单（地图二进制/包文件走 CDN）
  - `resources/previews/characters.json`、`portraits.json`、`characters.webp`
- `core/delivery-config.js` 改动一处：`cdnPrefixes` 增加 `gtmap/assets/`，地图的二进制/包文件走 jsDelivr CDN（与原站 pin 的提交一致，已核对大小），不然 2054 张地图要下载几百 MB。
- `core/delivery.js` 改动一处：`urls()` 在 CDN 候选后追加本地文件作为最后兜底。
- `apps/spine/app.js` 改动 8 处（只改显示文字，见上表），`apps/spine/index.html` 增加一行引用 `core/cn-names.js`。
- `index.html` / `apps/fx/index.html` 的 favicon 路径改成本地相对路径（原站的 `../favicon.ico` 在镜像根目录下会越界）。

## 仍是英文的地方（有意保留）

- 音频 view 的“资源组”下拉：值是资源包路径（如 `offline/AssetBundles/Android/audio/bgms/bgm_china_anniversary_01`），共几千个，无法逐条翻译，保持原样；种类下拉（BGM / 音效 / 语音）本身就是中文。
- 角色/物品的**内码**（小字灰色 code 行，如 `knight_demon_queen`）：原站设计就是中文名 + 内码对照显示，内码是检索用的，保留。
- 皮肤名在游戏中文名表里查不到的，保留英文原名。
- 特效 view 的角色选择器默认值 `hana_5` 是 JS 动态填充前的占位，加载后显示中文角色名。

## 文件统计

约 700 个文件，约 118MB（其中音频数据 52MB、图鉴数据 43MB 是大头，都是功能必需）。
