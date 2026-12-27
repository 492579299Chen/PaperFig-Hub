# 从 PaperFig Hub 改编

检索和生成副本都在本地完成。命令从技能目录运行，输出目录放在用户项目的工作区，避开图库与技能目录。脚本按图型、关键词、机制、构图和配色检索中英文文本。收到图片时，先看图，描述其中的流程再检索。

```sh
python -B scripts/paperfig.py search "多个评审独立评分，最后汇总" --limit 3
python -B scripts/paperfig.py search --type 技术路线图
python -B scripts/paperfig.py show uqlm
```

`show` 列出模板中的可改标签 `labels`、需单独编辑的 `manual_labels`、重绘角色色 `roles`、原图高频色 `source_palette` 和文件位置。先把用户的方法逐项对应到原生对象，标出保留、替换、新增、删除及需要重连的部分。不要继承无关的示例问答、分数、方法名或实验结论。

## 在副本中同步改字和配色

下例将 UQLM 的三项评审结果改为 Accept、Reject、Accept，并用紫色强调最终分数。将下面的内容保存为 UTF-8 的 `edits.json`。这些结果对应 `show` 列出的 `verdict1`、`verdict2` 和 `verdictK`。如需修改多行评审名称，请在两份副本中手工编辑 `manual_labels` 列出的 `judge1`、`judge2` 和 `judgeK`。

```json
{
  "labels": {
    "verdict1": "Accept",
    "verdict2": "Reject",
    "verdictK": "Accept"
  },
  "colors": {"#278754": "#67439B"}
}
```

```sh
python -B scripts/paperfig.py adapt uqlm --edits /work/edits.json --out /work/my-diagram
python -B scripts/inspect_pair.py /work/my-diagram/uqlm-adapted.pptx /work/my-diagram/uqlm-adapted.drawio
```

将 `/work` 换成实际可写工作路径。省略 `--edits` 可取得未改动的双格式副本。目标目录必须是新目录。脚本保留署名，回读两端文字和连接信息。`source.json` 保留原论文、原图注、模板配色与改编记录。后续手工改动和验收结果另行补记。

- 配色替换作用于两份图中使用该角色色的对象，署名除外。只改其中一个模块时，直接在两个编辑器里选对应对象。不要把原图中某个高频像素误当作可替换角色色。
- 文本框不会自动调整大小。混合样式、公式、局部换色和结构变化按[双格式重绘](redraw.md)处理。增删节点后同步调整两端的分组、对齐、箭头方向与连接点，检查有没有残留的空分支。
- 按[精修与验收](refine.md)重新导出两张预览并核对用户的方法。图库预览仅供对照。结构检查通过不代表已经完成视觉验收。
