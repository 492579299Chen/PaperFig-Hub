window.FIGURES = [
  {
    "id": "nha",
    "name": "NHA Architectural Duality.",
    "title": "Native Hybrid Attention for Efficient Sequence Modeling",
    "year": 2026,
    "authors": "Jusen Du, Jiaxi Hu, Tao Zhang, Weigao Sun, Yu Cheng",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.176/",
    "pdf": "https://aclanthology.org/2026.acl-long.176.pdf",
    "page": 5,
    "section": "§3.3 · Inter-Layer Hybrid via Window Size Adjustment",
    "figure": "4",
    "type": "模型结构图",
    "layout": "左侧母模型，右侧并排变体",
    "function": "说明同一组模型参数如何通过逐层调整窗口大小，形成不同的注意力配置。",
    "transfer": "展示架构变体时，固定层的位置和尺寸，只改变有差异的层色。",
    "keywords": [
      "NHA",
      "Transformer",
      "注意力",
      "层间混合",
      "架构专门化",
      "灰紫",
      "暖色",
      "模型变体"
    ],
    "changes": "重绘模型层、渐变、连接线与配置边框，统一了层间距。两种软件的渐变起止位置略有差异。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 29,
      "texts": 19,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/nha/thumb.png",
      "reference": "figures/nha/reference.png",
      "ppt": "figures/nha/ppt.png",
      "drawing": "figures/nha/drawio.png",
      "pptx": "figures/nha/nha.pptx",
      "drawio": "figures/nha/nha.drawio"
    },
    "palette": {
      "name": "陶土与灰紫",
      "roles": [
        {
          "hex": "#AE867E",
          "role": "偏线性注意力的层"
        },
        {
          "hex": "#6C6874",
          "role": "偏全注意力的层"
        },
        {
          "hex": "#4A486E",
          "role": "配置转换箭头"
        },
        {
          "hex": "#000000",
          "role": "层间传递与边界"
        },
        {
          "hex": "#FFFFFF",
          "role": "层名与背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.945
        },
        {
          "hex": "#AE867E",
          "pct": 14.452
        },
        {
          "hex": "#6C6874",
          "pct": 10.7
        },
        {
          "hex": "#000000",
          "pct": 0.854
        },
        {
          "hex": "#4A486E",
          "pct": 0.427
        },
        {
          "hex": "#A3817C",
          "pct": 0.102
        },
        {
          "hex": "#7B6F76",
          "pct": 0.099
        },
        {
          "hex": "#706A75",
          "pct": 0.091
        },
        {
          "hex": "#716A75",
          "pct": 0.091
        },
        {
          "hex": "#A7837D",
          "pct": 0.09
        }
      ],
      "measurement": "原图裁区按 5 倍渲染，以含白底的全部像素为分母，列出频数前十的精确 RGB 值。角色色取自重绘对象。"
    },
    "caption_title": "NHA Architectural Duality.",
    "page_link": "index.html#nha",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "lizard",
    "name": "An overview of the Lizard Attention architecture.",
    "title": "Lizard: An Efficient Linearization Framework for Large Language Models",
    "year": 2026,
    "authors": "Chien Van Nguyen, Huy Huu Nguyen, Ruiyi Zhang, Hanieh Deilamsalehy, Puneet Mathur, Viet Dac Lai, Haoliang Wang, Jayakumar Subramanian, Ryan A. Rossi, Trung Bui, Nikos Vlassis, Franck Dernoncourt, Thien Huu Nguyen",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1613/",
    "pdf": "https://aclanthology.org/2026.acl-long.1613.pdf",
    "page": 2,
    "section": "图见 §1，方法见 §3.1 · Lizard Framework",
    "figure": "1",
    "type": "模型结构图",
    "layout": "先沿左侧主干自下而上读，再看中间上下两条分支，最后看右侧注意力模式",
    "function": "Lizard 用门控线性注意力压缩全局上下文，用锚点窗口注意力保留局部信息。右侧矩阵说明两种注意力模式如何组合。",
    "transfer": "用放大虚线连接主干与两条并行分支，分别画出每条分支的作用范围。",
    "keywords": [
      "Lizard",
      "注意力",
      "线性注意力",
      "锚点窗口",
      "注意力矩阵",
      "门控",
      "混合注意力"
    ],
    "changes": "按原图分段重接主干和残差线，将公式下标做成同组文字。3 张矩阵各含 256 个可编辑格子，按原图取色，仅表示原图的注意力模式。51 条线段含分叉、引线和边界端点，只有 4 条直接连接两个模块。另加署名。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 844,
      "texts": 32,
      "drawio_edges": 51,
      "ppt_attached": 51,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/lizard/thumb.png",
      "reference": "figures/lizard/reference.png",
      "ppt": "figures/lizard/ppt.png",
      "drawing": "figures/lizard/drawio.png",
      "pptx": "figures/lizard/lizard.pptx",
      "drawio": "figures/lizard/lizard.drawio"
    },
    "palette": {
      "name": "青蓝、浅黄、灰绿与橙棕",
      "roles": [
        {
          "hex": "#B0E3E6",
          "role": "主干"
        },
        {
          "hex": "#FFE6CC",
          "role": "混合注意力层"
        },
        {
          "hex": "#FFF1CC",
          "role": "全局分支"
        },
        {
          "hex": "#D5E7D4",
          "role": "局部分支"
        },
        {
          "hex": "#F7CDCC",
          "role": "可学习模块底色"
        },
        {
          "hex": "#7F2704",
          "role": "注意力矩阵深色格"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 65.652
        },
        {
          "hex": "#B0E3E6",
          "pct": 5.969
        },
        {
          "hex": "#D5E7D4",
          "pct": 5.396
        },
        {
          "hex": "#FFF1CC",
          "pct": 5.205
        },
        {
          "hex": "#7F2704",
          "pct": 2.76
        },
        {
          "hex": "#FFE6CC",
          "pct": 1.718
        },
        {
          "hex": "#F7CDCC",
          "pct": 0.746
        },
        {
          "hex": "#000000",
          "pct": 0.597
        },
        {
          "hex": "#DC4C03",
          "pct": 0.318
        },
        {
          "hex": "#E95D0D",
          "pct": 0.29
        },
        {
          "hex": "#F3701C",
          "pct": 0.262
        },
        {
          "hex": "#F98331",
          "pct": 0.233
        }
      ],
      "measurement": "按整张原图统计像素占比，含白底。角色色逐项核对 PPT 和 draw.io。"
    },
    "caption_title": "An overview of the Lizard Attention architecture.",
    "page_link": "index.html#lizard",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "rifl",
    "name": "Framework of RIFL.",
    "title": "AdvancedIF: Rubric-Based Benchmarking and Reinforcement Learning for Advancing LLM Instruction Following",
    "year": 2026,
    "authors": "Yun He, Wenzhe Li, Hejia Zhang, Songlin Li, Karishma Mandyam, Sopan Khosla, Yuanhao Xiong, Nanshu Wang, Xiaoliang Peng, Beibin Li, Shengjie Bi, Shishir G Patil, Qi Qi, Shengyu Feng, Julian Katz-Samuels, Richard Yuanzhe Pang, Sujan Kumar Gonugondla, Hunter Lang, Yue Yu, Yundi Qian, Maryam Fazel-Zarandi, Licheng Yu, Amine Benhalloum, Hany Hassan Awadalla, Manaal Faruqui",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.820/",
    "pdf": "https://aclanthology.org/2026.acl-long.820.pdf",
    "page": 2,
    "section": "图见 §1，方法见 §4.1–4.4 · RIFL",
    "figure": "1",
    "type": "训练流程图",
    "layout": "从左侧提示词分两路读，先看上方评分标准，再沿下方回答、验证和奖励读回策略",
    "function": "同一条提示词用来生成评分标准和模型回答。验证器逐项检查回答，评分结果用于构造奖励并更新策略。",
    "transfer": "用上下两条支路区分离线准备和训练过程，把两路信息汇入同一验证器。",
    "keywords": [
      "AdvancedIF",
      "RIFL",
      "强化学习",
      "评分标准",
      "指令遵循",
      "验证器",
      "奖励塑形"
    ],
    "changes": "原图内的六条标准转为可编辑文本。只保留原图可见的奖励示例，调整卡片堆叠和间隔。底部无箭头曲线表示更新关系，两个编辑器的曲率略有差异。另加署名。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 17,
      "texts": 11,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/rifl/thumb.png",
      "reference": "figures/rifl/reference.png",
      "ppt": "figures/rifl/ppt.png",
      "drawing": "figures/rifl/drawio.png",
      "pptx": "figures/rifl/rifl.pptx",
      "drawio": "figures/rifl/rifl.drawio"
    },
    "palette": {
      "name": "浅黄、杏色与灰色",
      "roles": [
        {
          "hex": "#FFF2CC",
          "role": "提示词和回答"
        },
        {
          "hex": "#FCE5CD",
          "role": "策略"
        },
        {
          "hex": "#EEEEEE",
          "role": "生成器、验证器和奖励卡片"
        },
        {
          "hex": "#595959",
          "role": "流程线和说明"
        },
        {
          "hex": "#9C241E",
          "role": "评分标准文字，取近似深红色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.416
        },
        {
          "hex": "#EEEEEE",
          "pct": 9.771
        },
        {
          "hex": "#FFF2CC",
          "pct": 5.721
        },
        {
          "hex": "#FCE5CD",
          "pct": 1.561
        },
        {
          "hex": "#595959",
          "pct": 0.915
        },
        {
          "hex": "#000000",
          "pct": 0.789
        },
        {
          "hex": "#FFFEFF",
          "pct": 0.339
        },
        {
          "hex": "#FEFFFF",
          "pct": 0.225
        },
        {
          "hex": "#FFFDFF",
          "pct": 0.207
        },
        {
          "hex": "#FCFFFF",
          "pct": 0.151
        },
        {
          "hex": "#FFFCFF",
          "pct": 0.143
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.139
        }
      ],
      "measurement": "按整张原图统计像素占比，含白底。角色色逐项核对 PPT 和 draw.io。"
    },
    "caption_title": "Framework of RIFL.",
    "page_link": "index.html#rifl",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "uqlm",
    "name": "Illustration of LLM-as-a-Judge Workflow",
    "title": "UQLM: A Python Package for Uncertainty Quantification in Large Language Models",
    "year": 2026,
    "authors": "Dylan Bouchard, Mohit Singh Chauhan, David Skarbrevik, Ho-Kyeong Ra, Viren Bajaj, Zeya Ahmad",
    "edition": "JMLR 27(13), 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/25-1557.html",
    "pdf": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf",
    "page": 4,
    "section": "§2.3 · LLM-as-a-Judge",
    "figure": "3",
    "type": "技术路线图",
    "layout": "从左到右，分支后汇合",
    "function": "说明原始问题与回答如何组合，分发给多个评审模型，再把判断转换成数值并汇总。",
    "transfer": "有多个并行分支时，把判断和数值分列对齐，让读者沿任意一路看到最终输出。",
    "keywords": [
      "LLM-as-a-Judge",
      "多智能体",
      "置信度",
      "并行",
      "汇总",
      "评分",
      "推理流程",
      "不确定性",
      "蓝色",
      "绿色"
    ],
    "changes": "调整问答回路和分支间距，保留 0.67 的置信度并加深绿色。模型与四角星分组。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf#page=1",
    "objects": {
      "nodes": 38,
      "texts": 34,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/uqlm/thumb.png",
      "reference": "figures/uqlm/reference.png",
      "ppt": "figures/uqlm/ppt.png",
      "drawing": "figures/uqlm/drawio.png",
      "pptx": "figures/uqlm/uqlm.pptx",
      "drawio": "figures/uqlm/uqlm.drawio"
    },
    "palette": {
      "name": "冰蓝与墨绿",
      "roles": [
        {
          "hex": "#F1FAFE",
          "role": "回答与判断结果"
        },
        {
          "hex": "#F2F3F5",
          "role": "拼接后的问答"
        },
        {
          "hex": "#278754",
          "role": "最终置信度"
        },
        {
          "hex": "#282C33",
          "role": "文字"
        },
        {
          "hex": "#333333",
          "role": "数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 90.702
        },
        {
          "hex": "#F2F3F5",
          "pct": 1.5
        },
        {
          "hex": "#F1FAFE",
          "pct": 1.057
        },
        {
          "hex": "#333333",
          "pct": 0.654
        },
        {
          "hex": "#282C33",
          "pct": 0.617
        },
        {
          "hex": "#000000",
          "pct": 0.601
        },
        {
          "hex": "#010101",
          "pct": 0.204
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.15
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.086
        },
        {
          "hex": "#F7F7F7",
          "pct": 0.076
        }
      ],
      "measurement": "原图裁区按 5 倍渲染，以含白底的全部像素为分母，列出频数前十的精确 RGB 值。角色色取自重绘对象。"
    },
    "caption_title": "Illustration of LLM-as-a-Judge Workflow",
    "page_link": "index.html#uqlm",
    "copyright": "© 2026 Dylan Bouchard, Mohit Singh Chauhan, David Skarbrevik, Ho-Kyeong Ra, Viren Bajaj, Zeya Ahmad"
  },
  {
    "id": "catmod",
    "name": "Overview of Asymmetric Routing Pathways.",
    "title": "Cat-MoD: Accelerating Multimodal Alignment via Caption Token Guided Asymmetric Mixture-of-Depths",
    "year": 2026,
    "authors": "Yijie Huang, Xiaocui Yang, Shi Feng, Wen Zhang, Kaisong Song, Yifei Zhang, Daling Wang",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1213/",
    "pdf": "https://aclanthology.org/2026.acl-long.1213.pdf",
    "page": 4,
    "section": "§3.2 · Asymmetric Mixture-of-Depths",
    "figure": "4",
    "type": "模块交互图",
    "layout": "两列对照，自下而上读取活跃与饱和词元路径",
    "function": "活跃词元经过交叉注意力后进入前馈网络，饱和词元仍参与自注意力，但通过右侧旁路跳过交叉注意力。",
    "transfer": "保留两路相同的背景和模块位置，淡化跳过的计算，用折线标明旁路。",
    "keywords": [
      "Cat-MoD",
      "词元路由",
      "多模态对齐",
      "跳层",
      "交叉注意力",
      "稀疏计算"
    ],
    "changes": "用统一字体重绘两条路径。虚线框和淡化模块保留，右侧旁路由四个相接的连接段组成，调整形状时可分别移动拐点。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 78,
      "texts": 13,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/catmod/thumb.png",
      "reference": "figures/catmod/reference.png",
      "ppt": "figures/catmod/ppt.png",
      "drawing": "figures/catmod/drawio.png",
      "pptx": "figures/catmod/catmod.pptx",
      "drawio": "figures/catmod/catmod.drawio"
    },
    "palette": {
      "name": "浅橙与天蓝",
      "roles": [
        {
          "hex": "#F4B083",
          "role": "引导词元"
        },
        {
          "hex": "#9DC3E6",
          "role": "探索词元"
        },
        {
          "hex": "#C5DFB4",
          "role": "路由器"
        },
        {
          "hex": "#FFE699",
          "role": "交叉注意力"
        },
        {
          "hex": "#F8E3CA",
          "role": "自注意力"
        },
        {
          "hex": "#F6DADA",
          "role": "前馈层"
        },
        {
          "hex": "#ECECEC",
          "role": "路径背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#ECECEC",
          "pct": 51.708
        },
        {
          "hex": "#FFFFFF",
          "pct": 16.578
        },
        {
          "hex": "#F6DADA",
          "pct": 5.598
        },
        {
          "hex": "#F8E3CA",
          "pct": 5.172
        },
        {
          "hex": "#C5DFB4",
          "pct": 2.517
        },
        {
          "hex": "#EEEBE1",
          "pct": 2.068
        },
        {
          "hex": "#FFE699",
          "pct": 2.06
        },
        {
          "hex": "#000000",
          "pct": 1.821
        },
        {
          "hex": "#9DC3E6",
          "pct": 1.756
        },
        {
          "hex": "#F4B083",
          "pct": 1.371
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "Overview of Asymmetric Routing Pathways.",
    "page_link": "index.html#catmod",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "hpo",
    "name": "Model architecture of HPO.",
    "title": "Hierarchical Policy Optimization for Simultaneous Translation of Unbounded Speech",
    "year": 2026,
    "authors": "Siqi Ouyang, Shuoyang Ding, Oleksii Hrinchuk, Vitaly Lavrukhin, Brian Yan, Boris Ginsburg, Lei Li",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.80/",
    "pdf": "https://aclanthology.org/2026.acl-long.80.pdf",
    "page": 2,
    "section": "§3.2 · Model Architecture",
    "figure": "1",
    "type": "模型结构图",
    "layout": "自下向上，沿箭头读特征拼接顺序",
    "function": "语音编码器逐块输出特征。语言模型把第一段特征、上一次译文和新特征交错排列，生成下一段译文。",
    "transfer": "把上一轮输出放在两组特征之间，用颜色区分历史译文与新输入。",
    "keywords": [
      "HPO",
      "同声传译",
      "语音编码",
      "流式翻译",
      "输入拼接",
      "大语言模型",
      "绿色",
      "蓝色"
    ],
    "changes": "保留两个特征复用方向。数学下标使用可编辑字符，画布下方增加署名。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 11,
      "texts": 11,
      "drawio_edges": 2,
      "ppt_attached": 2,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/hpo/thumb.png",
      "reference": "figures/hpo/reference.png",
      "ppt": "figures/hpo/ppt.png",
      "drawing": "figures/hpo/drawio.png",
      "pptx": "figures/hpo/hpo.pptx",
      "drawio": "figures/hpo/hpo.drawio"
    },
    "palette": {
      "name": "草绿与天蓝",
      "roles": [
        {
          "hex": "#B4E5A1",
          "role": "编码器和语言模型"
        },
        {
          "hex": "#61CAF3",
          "role": "语音片段与特征"
        },
        {
          "hex": "#F2AA84",
          "role": "译文"
        },
        {
          "hex": "#156082",
          "role": "特征传递"
        },
        {
          "hex": "#000000",
          "role": "标签"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 52.745
        },
        {
          "hex": "#B4E5A1",
          "pct": 27.671
        },
        {
          "hex": "#61CAF3",
          "pct": 11.5
        },
        {
          "hex": "#F2AA84",
          "pct": 3.705
        },
        {
          "hex": "#000000",
          "pct": 1.013
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.154
        },
        {
          "hex": "#BDE8AD",
          "pct": 0.15
        },
        {
          "hex": "#E6F6DF",
          "pct": 0.15
        },
        {
          "hex": "#156082",
          "pct": 0.135
        },
        {
          "hex": "#CAEDFB",
          "pct": 0.109
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "Model architecture of HPO.",
    "page_link": "index.html#hpo",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "comet-global",
    "name": "Architecture of the global memory mechanism.",
    "title": "CoMeT: Collaborative Memory Transformer for Efficient Long Context Modeling",
    "year": 2026,
    "authors": "Runsong Zhao, Shilei Liu, Jiwei Tang, Langming Liu, Haibin Chen, Weidong Zhang, Yujin Yuan, Tong Xiao, Jingbo Zhu, Wenbo Su, Bo Zheng",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1779/",
    "pdf": "https://aclanthology.org/2026.acl-long.1779.pdf",
    "page": 4,
    "section": "§3.2 · Collaborative Memory Mechanisms",
    "figure": "3",
    "type": "模块交互图",
    "layout": "自左向右逐块递推，每一列由下向上",
    "function": "当前块的读出词元更新跨块传递的状态。更新后的状态产生下一块可读取的全局记忆。",
    "transfer": "用横向箭头表示持续传递的状态，用竖向箭头说明每一步的局部读写。",
    "keywords": [
      "CoMeT",
      "全局记忆",
      "读出词元",
      "递归",
      "状态更新",
      "长上下文",
      "粉色",
      "黄色"
    ],
    "changes": "保留四组记忆、读出状态和跨块递推。数学上下标拆为可编辑文字，虚线间隔略有差异。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 63,
      "texts": 34,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/comet-global/thumb.png",
      "reference": "figures/comet-global/reference.png",
      "ppt": "figures/comet-global/ppt.png",
      "drawing": "figures/comet-global/drawio.png",
      "pptx": "figures/comet-global/comet-global.pptx",
      "drawio": "figures/comet-global/comet-global.drawio"
    },
    "palette": {
      "name": "浅绯与麦黄",
      "roles": [
        {
          "hex": "#EDB8AF",
          "role": "当前读出词元"
        },
        {
          "hex": "#F5E3E0",
          "role": "下一块的全局记忆"
        },
        {
          "hex": "#F2DA8E",
          "role": "跨块状态"
        },
        {
          "hex": "#000000",
          "role": "传递方向与虚线框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 81.307
        },
        {
          "hex": "#EDB8AF",
          "pct": 4.09
        },
        {
          "hex": "#F5E3E0",
          "pct": 3.975
        },
        {
          "hex": "#000000",
          "pct": 3.41
        },
        {
          "hex": "#F2DA8E",
          "pct": 1.616
        },
        {
          "hex": "#CDCDCD",
          "pct": 0.176
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.141
        },
        {
          "hex": "#212121",
          "pct": 0.131
        },
        {
          "hex": "#9A9A9A",
          "pct": 0.116
        },
        {
          "hex": "#777777",
          "pct": 0.109
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "Architecture of the global memory mechanism.",
    "page_link": "index.html#comet-global",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "comet-fifo",
    "name": "The architecture of the temporary memory mechanism.",
    "title": "CoMeT: Collaborative Memory Transformer for Efficient Long Context Modeling",
    "year": 2026,
    "authors": "Runsong Zhao, Shilei Liu, Jiwei Tang, Langming Liu, Haibin Chen, Weidong Zhang, Yujin Yuan, Tong Xiao, Jingbo Zhu, Wenbo Su, Bo Zheng",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1779/",
    "pdf": "https://aclanthology.org/2026.acl-long.1779.pdf",
    "page": 5,
    "section": "§3.2 · Collaborative Memory Mechanisms",
    "figure": "4",
    "type": "模块交互图",
    "layout": "从左到右，逐列由下向上",
    "function": "压缩词元经 RLA 写入容量为四的临时记忆。第三个块进入时，队列移除最旧的一对词元。",
    "transfer": "用连续快照区分已保留、刚写入和已移出的元素。",
    "keywords": [
      "CoMeT",
      "临时记忆",
      "FIFO",
      "队列",
      "滑动窗口",
      "长上下文",
      "压缩",
      "蓝色"
    ],
    "changes": "保留 FIFO 的三幅快照。上标与下标分别可编辑，连接线指向最新写入的位置。 已补回被移出队列的块编号 0。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 60,
      "texts": 31,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/comet-fifo/thumb.png",
      "reference": "figures/comet-fifo/reference.png",
      "ppt": "figures/comet-fifo/ppt.png",
      "drawing": "figures/comet-fifo/drawio.png",
      "pptx": "figures/comet-fifo/comet-fifo.pptx",
      "drawio": "figures/comet-fifo/comet-fifo.drawio"
    },
    "palette": {
      "name": "雾蓝与青灰",
      "roles": [
        {
          "hex": "#D3E8F1",
          "role": "保留的记忆"
        },
        {
          "hex": "#AECFD4",
          "role": "当前压缩词元"
        },
        {
          "hex": "#FFFFFF",
          "role": "移出队列的词元与模块底色"
        },
        {
          "hex": "#000000",
          "role": "分隔线与流向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 84.904
        },
        {
          "hex": "#D3E8F1",
          "pct": 4.382
        },
        {
          "hex": "#000000",
          "pct": 2.765
        },
        {
          "hex": "#AECFD4",
          "pct": 2.716
        },
        {
          "hex": "#656565",
          "pct": 0.167
        },
        {
          "hex": "#101010",
          "pct": 0.16
        },
        {
          "hex": "#323232",
          "pct": 0.138
        },
        {
          "hex": "#B5B5B5",
          "pct": 0.136
        },
        {
          "hex": "#C4C4C4",
          "pct": 0.134
        },
        {
          "hex": "#D3D3D3",
          "pct": 0.119
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "The architecture of the temporary memory mechanism.",
    "page_link": "index.html#comet-fifo",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "comet-parallel",
    "name": "Our proposed layer-level pipeline parallelism.",
    "title": "CoMeT: Collaborative Memory Transformer for Efficient Long Context Modeling",
    "year": 2026,
    "authors": "Runsong Zhao, Shilei Liu, Jiwei Tang, Langming Liu, Haibin Chen, Weidong Zhang, Yujin Yuan, Tong Xiao, Jingbo Zhu, Wenbo Su, Bo Zheng",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1779/",
    "pdf": "https://aclanthology.org/2026.acl-long.1779.pdf",
    "page": 5,
    "section": "§3.3 · Efficient Long Context Training",
    "figure": "6",
    "type": "训练流程图",
    "layout": "从左下角起读，同一列逐层向上，跨列向右传递",
    "function": "相邻工作进程在同一层交换状态，下一进程收到对应层状态即可计算。相同颜色表示同一时间步并行执行的任务。",
    "transfer": "把时间编码成颜色，纵轴表示层级，横轴表示输入块，用虚线区分跨进程通信。",
    "keywords": [
      "CoMeT",
      "上下文并行",
      "分布式训练",
      "流水线",
      "时间步",
      "点对点通信",
      "长上下文"
    ],
    "changes": "保留全部 18 个层块和通信方向。底部进程分组用直角括线表示，PPT 和 draw.io 的虚线长度略有差异。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 79,
      "texts": 34,
      "drawio_edges": 40,
      "ppt_attached": 40,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/comet-parallel/thumb.png",
      "reference": "figures/comet-parallel/reference.png",
      "ppt": "figures/comet-parallel/ppt.png",
      "drawing": "figures/comet-parallel/drawio.png",
      "pptx": "figures/comet-parallel/comet-parallel.pptx",
      "drawio": "figures/comet-parallel/comet-parallel.drawio"
    },
    "palette": {
      "name": "沙黄与雾蓝",
      "roles": [
        {
          "hex": "#EDE2BD",
          "role": "时间步 0"
        },
        {
          "hex": "#93ACCD",
          "role": "时间步 1"
        },
        {
          "hex": "#F6CDCC",
          "role": "时间步 2"
        },
        {
          "hex": "#DFAE36",
          "role": "时间步 3"
        },
        {
          "hex": "#D5E7D3",
          "role": "时间步 4"
        },
        {
          "hex": "#000000",
          "role": "通信与计算依赖"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.638
        },
        {
          "hex": "#000000",
          "pct": 5.381
        },
        {
          "hex": "#F6CDCC",
          "pct": 5.2
        },
        {
          "hex": "#93ACCD",
          "pct": 3.51
        },
        {
          "hex": "#DFAE36",
          "pct": 2.601
        },
        {
          "hex": "#F7F7F7",
          "pct": 2.571
        },
        {
          "hex": "#D5E7D3",
          "pct": 0.875
        },
        {
          "hex": "#EDE2BD",
          "pct": 0.872
        },
        {
          "hex": "#D4E6D4",
          "pct": 0.867
        },
        {
          "hex": "#DFAD35",
          "pct": 0.865
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "Our proposed layer-level pipeline parallelism.",
    "page_link": "index.html#comet-parallel",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "parita",
    "name": "The three-stage annotation and evaluation pipeline.",
    "title": "Par-ITA: Benchmarking Seq2Seq and LLMs on a Human-Supervised Parallel Corpus for Italian Hyperpartisan Neutralization",
    "year": 2026,
    "authors": "Michele Joshua Maggini, Søren Fomsgaard, Michele Maestroni, Gaël Dias, Pablo Gamallo",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.253/",
    "pdf": "https://aclanthology.org/2026.acl-long.253.pdf",
    "page": 2,
    "section": "§3.3 · Three-Stage Annotation Pipeline",
    "figure": "1",
    "type": "数据处理流程图",
    "layout": "从左到右，按列阅读三个阶段",
    "function": "先按四项任务筛选语言模型，再由选定模型生成数据并由人工编辑，最后抽取样本进行独立验证。",
    "transfer": "三个阶段沿用相同字段，方便比较参与者、指标和样本范围。",
    "keywords": [
      "Par-ITA",
      "数据标注",
      "人工监督",
      "数据生成",
      "评估方案",
      "三阶段",
      "语料库",
      "灰阶"
    ],
    "changes": "字段与内容分别可编辑。保留原始缩写、样本数和阶段顺序，调整卡片内边距并增加署名。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 36,
      "texts": 33,
      "drawio_edges": 2,
      "ppt_attached": 2,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/parita/thumb.png",
      "reference": "figures/parita/reference.png",
      "ppt": "figures/parita/ppt.png",
      "drawing": "figures/parita/drawio.png",
      "pptx": "figures/parita/parita.pptx",
      "drawio": "figures/parita/parita.drawio"
    },
    "palette": {
      "name": "石墨与浅灰",
      "roles": [
        {
          "hex": "#F2F2F2",
          "role": "阶段标题"
        },
        {
          "hex": "#4C4C4C",
          "role": "边框"
        },
        {
          "hex": "#666666",
          "role": "流程箭头"
        },
        {
          "hex": "#000000",
          "role": "文字"
        },
        {
          "hex": "#FFFFFF",
          "role": "卡片底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 71.589
        },
        {
          "hex": "#F2F2F2",
          "pct": 15.026
        },
        {
          "hex": "#000000",
          "pct": 3.781
        },
        {
          "hex": "#4C4C4C",
          "pct": 2.184
        },
        {
          "hex": "#B7B7B7",
          "pct": 0.282
        },
        {
          "hex": "#C5C5C5",
          "pct": 0.26
        },
        {
          "hex": "#555555",
          "pct": 0.259
        },
        {
          "hex": "#A4A4A4",
          "pct": 0.256
        },
        {
          "hex": "#676767",
          "pct": 0.252
        },
        {
          "hex": "#E0E0E0",
          "pct": 0.111
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "The three-stage annotation and evaluation pipeline.",
    "page_link": "index.html#parita",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "uqlm-black",
    "name": "Illustration of a Black-Box Scorer Workflow",
    "title": "UQLM: A Python Package for Uncertainty Quantification in Large Language Models",
    "year": 2026,
    "authors": "Dylan Bouchard, Mohit Singh Chauhan, David Skarbrevik, Ho-Kyeong Ra, Viren Bajaj, Zeya Ahmad",
    "edition": "JMLR 27(13), 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/25-1557.html",
    "pdf": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf",
    "page": 3,
    "section": "§2.1 · Black-Box Uncertainty Quantification",
    "figure": "1",
    "type": "技术路线图",
    "layout": "从左到右，分成原始回答与候选回答两路，再做成对比较",
    "function": "对同一问题生成多条回答，逐一比较原始回答与候选回答的语义相似度，由一致性得到置信度。",
    "transfer": "用一条独立支路保留原始回答，在候选列表旁逐行展示比较对象。",
    "keywords": [
      "UQLM",
      "黑盒",
      "不确定性",
      "置信度",
      "多次生成",
      "语义一致性",
      "LLM"
    ],
    "changes": "保留问答和成对相似度示例，将模型、候选回答和相似度区域分别分组。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf#page=1",
    "objects": {
      "nodes": 37,
      "texts": 34,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/uqlm-black/thumb.png",
      "reference": "figures/uqlm-black/reference.png",
      "ppt": "figures/uqlm-black/ppt.png",
      "drawing": "figures/uqlm-black/drawio.png",
      "pptx": "figures/uqlm-black/uqlm-black.pptx",
      "drawio": "figures/uqlm-black/uqlm-black.drawio"
    },
    "palette": {
      "name": "冰蓝与浅灰",
      "roles": [
        {
          "hex": "#F1FAFE",
          "role": "原始回答"
        },
        {
          "hex": "#F2F3F5",
          "role": "候选回答背景"
        },
        {
          "hex": "#63E080",
          "role": "置信度"
        },
        {
          "hex": "#282C33",
          "role": "正文"
        },
        {
          "hex": "#333333",
          "role": "分支和汇合"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.665
        },
        {
          "hex": "#F2F3F5",
          "pct": 3.548
        },
        {
          "hex": "#F1FAFE",
          "pct": 1.899
        },
        {
          "hex": "#282C33",
          "pct": 0.646
        },
        {
          "hex": "#333333",
          "pct": 0.452
        },
        {
          "hex": "#000000",
          "pct": 0.263
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.247
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.144
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.132
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.121
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "Illustration of a Black-Box Scorer Workflow",
    "page_link": "index.html#uqlm-black",
    "copyright": "© 2026 Dylan Bouchard, Mohit Singh Chauhan, David Skarbrevik, Ho-Kyeong Ra, Viren Bajaj, Zeya Ahmad"
  },
  {
    "id": "uqlm-white",
    "name": "Illustration of a Single-Generation White-Box Scorer Workflow",
    "title": "UQLM: A Python Package for Uncertainty Quantification in Large Language Models",
    "year": 2026,
    "authors": "Dylan Bouchard, Mohit Singh Chauhan, David Skarbrevik, Ho-Kyeong Ra, Viren Bajaj, Zeya Ahmad",
    "edition": "JMLR 27(13), 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/25-1557.html",
    "pdf": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf",
    "page": 3,
    "section": "§2.2 · White-Box Uncertainty Quantification",
    "figure": "2",
    "type": "推理流程图",
    "layout": "从左到右，回答中的每个词元向下对应自己的概率",
    "function": "只生成一次回答，读取每个词元的预测概率。示例用红色标出低概率词元与较低的整体置信度。",
    "transfer": "让每个局部概率垂直对应一个词元，并用强调色指出对总分影响最大的低置信位置。",
    "keywords": [
      "UQLM",
      "白盒",
      "不确定性",
      "置信度",
      "词元概率",
      "单次生成",
      "LLM"
    ],
    "changes": "保留低置信度示例。将模型与四角星分组，将词元与对应概率分组。 组内对象可分别编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf#page=1",
    "objects": {
      "nodes": 21,
      "texts": 19,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/uqlm-white/thumb.png",
      "reference": "figures/uqlm-white/reference.png",
      "ppt": "figures/uqlm-white/ppt.png",
      "drawing": "figures/uqlm-white/drawio.png",
      "pptx": "figures/uqlm-white/uqlm-white.pptx",
      "drawio": "figures/uqlm-white/uqlm-white.drawio"
    },
    "palette": {
      "name": "浅绿与珊瑚红",
      "roles": [
        {
          "hex": "#63E080",
          "role": "较高概率"
        },
        {
          "hex": "#FF6947",
          "role": "低概率词元"
        },
        {
          "hex": "#FE7171",
          "role": "置信度"
        },
        {
          "hex": "#282C33",
          "role": "文字"
        },
        {
          "hex": "#333333",
          "role": "推理路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.666
        },
        {
          "hex": "#282C33",
          "pct": 0.997
        },
        {
          "hex": "#000000",
          "pct": 0.641
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.394
        },
        {
          "hex": "#F9F9F9",
          "pct": 0.292
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.281
        },
        {
          "hex": "#F2F2F2",
          "pct": 0.235
        },
        {
          "hex": "#FAFAFA",
          "pct": 0.234
        },
        {
          "hex": "#333333",
          "pct": 0.22
        },
        {
          "hex": "#010101",
          "pct": 0.194
        }
      ],
      "measurement": "原始裁区的像素频率含背景。重绘角色色在两种源文件中逐色检查。"
    },
    "caption_title": "Illustration of a Single-Generation White-Box Scorer Workflow",
    "page_link": "index.html#uqlm-white",
    "copyright": "© 2026 Dylan Bouchard, Mohit Singh Chauhan, David Skarbrevik, Ho-Kyeong Ra, Viren Bajaj, Zeya Ahmad"
  },
  {
    "id": "foldmoe",
    "name": "Two categories of data dependencies in the attention-MoE pipeline.",
    "title": "FoldMoE: Efficient Long Sequence MoE Training via Attention-MoE Pipelining",
    "year": 2025,
    "authors": "Guichao Zhu, Lintian Lei, Yuhao Qing, Yichao Fu, Fanxin Li, Dong Huang, Zekai Sun, Heming Cui",
    "edition": "ACL 2025 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.186/",
    "pdf": "https://aclanthology.org/2025.acl-long.186.pdf",
    "page": 5,
    "section": "§4.1 · 1A1M Scheduling",
    "figure": "4",
    "type": "模块交互图",
    "layout": "上排从右到左看阶段间依赖，下排按同一方向看相邻微批次的依赖",
    "function": "上排的箭头指向当前阶段依赖的前置阶段。下排用同色注意力块表示相邻微批次之间的依赖，左右两端还会继续延伸。",
    "transfer": "用两排不同的索引拆开两种依赖，明确区分依赖方向与执行顺序。",
    "keywords": [
      "FoldMoE",
      "MoE",
      "注意力",
      "流水线",
      "微批次",
      "阶段依赖"
    ],
    "changes": "保留原图的 Ai、Di、Mi、Ci 写法与向左箭头。按原图重取填色，统一箭头样式和边界高度，加署名。5 条线连接两个模块，另 2 条延伸至图外方向的端点。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 12,
      "texts": 10,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/foldmoe/thumb.png",
      "reference": "figures/foldmoe/reference.png",
      "ppt": "figures/foldmoe/ppt.png",
      "drawing": "figures/foldmoe/drawio.png",
      "pptx": "figures/foldmoe/foldmoe.pptx",
      "drawio": "figures/foldmoe/foldmoe.drawio"
    },
    "palette": {
      "name": "粉红、草绿、浅蓝与杏橙",
      "roles": [
        {
          "hex": "#F7CDCC",
          "role": "注意力及各微批次"
        },
        {
          "hex": "#97D077",
          "role": "Di 阶段"
        },
        {
          "hex": "#D9E7FB",
          "role": "Mi 阶段"
        },
        {
          "hex": "#FFB46F",
          "role": "Ci 阶段"
        },
        {
          "hex": "#000000",
          "role": "依赖箭头与边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 65.265
        },
        {
          "hex": "#F7CDCC",
          "pct": 14.319
        },
        {
          "hex": "#000000",
          "pct": 5.932
        },
        {
          "hex": "#FFB46F",
          "pct": 2.699
        },
        {
          "hex": "#97D077",
          "pct": 2.692
        },
        {
          "hex": "#D9E7FB",
          "pct": 1.653
        },
        {
          "hex": "#212121",
          "pct": 0.657
        },
        {
          "hex": "#524443",
          "pct": 0.42
        },
        {
          "hex": "#725F5E",
          "pct": 0.42
        },
        {
          "hex": "#030303",
          "pct": 0.123
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.092
        },
        {
          "hex": "#272727",
          "pct": 0.091
        }
      ],
      "measurement": "按整张原图统计像素占比，含白底。角色色逐项核对 PPT 和 draw.io。"
    },
    "caption_title": "Two categories of data dependencies in the attention-MoE pipeline.",
    "page_link": "index.html#foldmoe",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "edd",
    "name": "Overview of our proposed Effective Draft Decoder.",
    "title": "Faster Speculative Decoding via Effective Draft Decoder with Pruned Candidate Tree",
    "year": 2025,
    "authors": "Huanran Zheng, Xiaoling Wang",
    "edition": "ACL 2025 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.486/",
    "pdf": "https://aclanthology.org/2025.acl-long.486.pdf",
    "page": 3,
    "section": "§3.1 · Effective Draft Decoder",
    "figure": "2",
    "type": "模块交互图",
    "layout": "两列自下而上，跨列传递",
    "function": "说明推测解码时，目标模型如何把隐藏状态交给草稿模型，以生成下一步候选词元。",
    "transfer": "并列画出两个模型，把同类层放在同一高度，用跨列箭头标清共享信息。",
    "keywords": [
      "推测解码",
      "Transformer",
      "隐藏状态",
      "推理流程",
      "草稿模型",
      "验证",
      "橙色",
      "黄色",
      "蓝色",
      "模型结构图"
    ],
    "changes": "按原图统一双栏层次与词元次序。六个主模块设置分列连接点，41 条竖箭头与一条隐藏状态折线均可随节点移动。保留可编辑下标与判断符号。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 43,
      "texts": 38,
      "drawio_edges": 42,
      "ppt_attached": 42,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/edd/thumb.png",
      "reference": "figures/edd/reference.png",
      "ppt": "figures/edd/ppt.png",
      "drawing": "figures/edd/drawio.png",
      "pptx": "figures/edd/edd.pptx",
      "drawio": "figures/edd/edd.drawio"
    },
    "palette": {
      "name": "杏橙与浅蓝",
      "roles": [
        {
          "hex": "#DAE8FB",
          "role": "嵌入层"
        },
        {
          "hex": "#FFE699",
          "role": "Transformer 层"
        },
        {
          "hex": "#F4B083",
          "role": "语言模型输出头"
        },
        {
          "hex": "#D3DCE4",
          "role": "隐藏状态与历史"
        },
        {
          "hex": "#DDECDD",
          "role": "草稿词元"
        },
        {
          "hex": "#FAE0D5",
          "role": "目标模型词元"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 45.036
        },
        {
          "hex": "#F7FAFE",
          "pct": 14.076
        },
        {
          "hex": "#FFFCF5",
          "pct": 11.785
        },
        {
          "hex": "#FFE699",
          "pct": 9.185
        },
        {
          "hex": "#DAE8FB",
          "pct": 4.209
        },
        {
          "hex": "#000000",
          "pct": 3.699
        },
        {
          "hex": "#F4B083",
          "pct": 3.517
        },
        {
          "hex": "#DDECDD",
          "pct": 1.718
        },
        {
          "hex": "#FAE0D5",
          "pct": 1.561
        },
        {
          "hex": "#D3DCE4",
          "pct": 0.767
        }
      ],
      "measurement": "原图裁区按 5 倍渲染，以含白底的全部像素为分母，列出频数前十的精确 RGB 值。角色色取自重绘对象。"
    },
    "caption_title": "Overview of our proposed Effective Draft Decoder.",
    "page_link": "index.html#edd",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "video-vlm",
    "name": "Overview of a Typical VLM Architecture from raw video and text inputs through encoding, mul-timodal fusion, and final text generation.",
    "title": "Deep Temporal Reasoning in Video Language Models: A Cross-Linguistic Evaluation of Action Duration and Completion through Perfect Times",
    "year": 2025,
    "authors": "Olga Loginova, Sofía Ortega Loguinova",
    "edition": "ACL 2025 · Long Papers, pp. 20472–20502",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.1000/",
    "pdf": "https://aclanthology.org/2025.acl-long.1000.pdf",
    "page": 18,
    "section": "Appendix F · Models",
    "figure": "8",
    "type": "模型结构图",
    "layout": "左侧自上而下处理视频帧，右侧编码问题。两条路径通过独立接口接入下方的语言模型，由它生成答案、描述或摘要。",
    "function": "说明典型视频语言模型如何从视频和问题生成文本。视频帧经抽样、视觉编码和时序聚合后投影到语言模型的嵌入空间，问题则经语言编码器直接送入语言模型。",
    "transfer": "可以替换两种输入、编码器和时序建模模块。保留右侧直连语言模型的路径，以区分文本编码和视觉特征投影。",
    "keywords": [
      "视频语言模型",
      "VLM",
      "视觉编码器",
      "时序建模",
      "多模态融合",
      "视频问答"
    ],
    "changes": "将原稿中的独立线段和箭头重建为八条连接符，恢复粗体标题及示例分行。用可编辑形状重绘胶片和对话气泡。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 76,
      "texts": 22,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/video-vlm/thumb.png",
      "reference": "figures/video-vlm/reference.png",
      "ppt": "figures/video-vlm/ppt.png",
      "drawing": "figures/video-vlm/drawio.png",
      "pptx": "figures/video-vlm/video-vlm.pptx",
      "drawio": "figures/video-vlm/video-vlm.drawio"
    },
    "palette": {
      "name": "黑白双路结构",
      "roles": [
        {
          "hex": "#FFFFFF",
          "role": "画布与模块底色"
        },
        {
          "hex": "#000000",
          "role": "标题、说明、边框、图标和箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 86.808
        },
        {
          "hex": "#000000",
          "pct": 2.397
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.205
        },
        {
          "hex": "#828282",
          "pct": 0.197
        },
        {
          "hex": "#FAFAFA",
          "pct": 0.186
        },
        {
          "hex": "#414141",
          "pct": 0.184
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.178
        },
        {
          "hex": "#010101",
          "pct": 0.174
        },
        {
          "hex": "#ECECEC",
          "pct": 0.171
        },
        {
          "hex": "#050505",
          "pct": 0.167
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of a Typical VLM Architecture from raw video and text inputs through encoding, mul-timodal fusion, and final text generation.",
    "page_link": "index.html#video-vlm",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "proxy-vae",
    "name": "The overall architecture of the Variational Autoencoder.",
    "title": "Proxy-Driven Robust Multimodal Sentiment Analysis with Incomplete Data",
    "year": 2025,
    "authors": "Aoqiang Zhu, Min Hu, Xiaohua Wang, Jiaoyun Yang, Yiming Tang, Ning An",
    "edition": "ACL 2025 · Long Papers, pp. 22123–22138",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.1075/",
    "pdf": "https://aclanthology.org/2025.acl-long.1075.pdf",
    "page": 4,
    "section": "§3.3 · Proxy Modality Generation",
    "figure": "3",
    "type": "模型结构图",
    "layout": "从左下角开始沿编码器向上读。分布参数从中间折向下方的采样模块，采样结果从右侧进入解码器。",
    "function": "展示变分自编码器如何为单个模态学习潜在分布，利用均值和方差重参数化采样，再解码重建输入。顶部标出分布约束与重建损失。",
    "transfer": "可替换编码层、解码层和损失项。保留均值与方差的两条支路，调整采样模块时检查右侧折线是否仍指向映射层。",
    "keywords": [
      "变分自编码器",
      "VAE",
      "多模态情感分析",
      "重参数化",
      "潜变量",
      "模态缺失"
    ],
    "changes": "重建两列编码与解码模块、两条采样折线和分布参数分支。恢复输入上标、两个损失符号及下标，调整间距。右侧映射层按出版图保留原拼写 “dimensional pace”。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 47,
      "texts": 27,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proxy-vae/thumb.png",
      "reference": "figures/proxy-vae/reference.png",
      "ppt": "figures/proxy-vae/ppt.png",
      "drawing": "figures/proxy-vae/drawio.png",
      "pptx": "figures/proxy-vae/proxy-vae.pptx",
      "drawio": "figures/proxy-vae/proxy-vae.drawio"
    },
    "palette": {
      "name": "绿、蓝、粉与杏色分区",
      "roles": [
        {
          "hex": "#F6BD95",
          "role": "输入模态特征"
        },
        {
          "hex": "#A0DEBE",
          "role": "参数化潜空间"
        },
        {
          "hex": "#BCD6ED",
          "role": "采样"
        },
        {
          "hex": "#FFB3B3",
          "role": "重建"
        },
        {
          "hex": "#ECECEC",
          "role": "映射、分布参数与重参数化"
        },
        {
          "hex": "#D7D7D7",
          "role": "编码端和解码端标题"
        },
        {
          "hex": "#FFFFFF",
          "role": "Transformer 层"
        },
        {
          "hex": "#000000",
          "role": "文字及数据流"
        },
        {
          "hex": "#585858",
          "role": "模块边界"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 72.552
        },
        {
          "hex": "#ECECEC",
          "pct": 8.769
        },
        {
          "hex": "#FFB3B3",
          "pct": 2.452
        },
        {
          "hex": "#A0DEBE",
          "pct": 2.402
        },
        {
          "hex": "#BCD6ED",
          "pct": 2.395
        },
        {
          "hex": "#000000",
          "pct": 2.273
        },
        {
          "hex": "#D7D7D7",
          "pct": 1.765
        },
        {
          "hex": "#F6BD95",
          "pct": 0.639
        },
        {
          "hex": "#585858",
          "pct": 0.565
        },
        {
          "hex": "#999999",
          "pct": 0.162
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The overall architecture of the Variational Autoencoder.",
    "page_link": "index.html#proxy-vae",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "eierl",
    "name": "Framework of the EIERL method, comprising two modules: exploration and exploitation.",
    "title": "An Efficient Task-Oriented Dialogue Policy: Evolutionary Reinforcement Learning Injected by Elite Individuals",
    "year": 2025,
    "authors": "Yangyang Zhao, Ben Niu, Libo Qin, Shihan Wang",
    "edition": "ACL 2025 · Long Papers, pp. 3429–3442",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.171/",
    "pdf": "https://aclanthology.org/2025.acl-long.171.pdf",
    "page": 2,
    "section": "§1 · Introduction",
    "figure": "1",
    "type": "算法机制图",
    "layout": "沿环境发出的两条经验路径向下读。左侧的更新步骤同时通向判别器和注入步骤。底部两支箭头指向中央种群框，双向箭头表示种群与环境交互。",
    "function": "用于任务型对话的策略学习。左侧通过选择、交叉和变异探索新策略，并按精英判别器的决定注入优良个体。右侧用经验回放训练智能体并复制个体。两个种群都与环境交互。",
    "transfer": "移动判别器时核对两个出口和更新回线。选择菱形、汇合点与个体均可单独移动。修改中央种群的内容时可进入组合逐个改字。",
    "keywords": [
      "EIERL",
      "精英个体注入",
      "任务型对话",
      "进化算法",
      "经验回放",
      "深度强化学习",
      "探索与利用"
    ],
    "changes": "重排顶部经验标签，恢复两条选择支路和更新回线，在变异与注入交汇处加入可移动的连接点。将中央空心双箭头改为连接环境与种群的双向线，交互标签移至线旁。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 84,
      "texts": 38,
      "drawio_edges": 17,
      "ppt_attached": 17,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/eierl/thumb.png",
      "reference": "figures/eierl/reference.png",
      "ppt": "figures/eierl/ppt.png",
      "drawing": "figures/eierl/drawio.png",
      "pptx": "figures/eierl/eierl.pptx",
      "drawio": "figures/eierl/eierl.drawio"
    },
    "palette": {
      "name": "蓝色探索与粉红色利用，米黄环境与浅绿判别器",
      "roles": [
        {
          "hex": "#92CDDC",
          "role": "精英个体注入区域"
        },
        {
          "hex": "#B7DDE8",
          "role": "进化算法区域及个体"
        },
        {
          "hex": "#DBEEF3",
          "role": "选择与操作节点"
        },
        {
          "hex": "#F2DCDA",
          "role": "深度强化学习区域"
        },
        {
          "hex": "#E5B9B5",
          "role": "经验回放、智能体和复制个体"
        },
        {
          "hex": "#FCF2D2",
          "role": "交互环境"
        },
        {
          "hex": "#EBF1DF",
          "role": "精英判别器"
        },
        {
          "hex": "#FF0000",
          "role": "三个模块缩写"
        },
        {
          "hex": "#000000",
          "role": "文字与连线"
        },
        {
          "hex": "#969696",
          "role": "种群的边框与分隔线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 53.464
        },
        {
          "hex": "#92CDDC",
          "pct": 10.452
        },
        {
          "hex": "#F2DCDA",
          "pct": 7.611
        },
        {
          "hex": "#E5B9B5",
          "pct": 6.047
        },
        {
          "hex": "#B7DDE8",
          "pct": 5.245
        },
        {
          "hex": "#DBEEF3",
          "pct": 1.944
        },
        {
          "hex": "#FCF2D2",
          "pct": 1.765
        },
        {
          "hex": "#EBF1DF",
          "pct": 1.641
        },
        {
          "hex": "#000000",
          "pct": 0.508
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.137
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Framework of the EIERL method, comprising two modules: exploration and exploitation.",
    "page_link": "index.html#eierl",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "ut-oracle",
    "name": "The architecture of intramorphic testing (we define P, Ci, R as the program, the i-th component of the program, and the program’s output, respectively).",
    "title": "UTBoost: Rigorous Evaluation of Coding Agents on SWE-Bench",
    "year": 2025,
    "authors": "Boxi Yu, Yuxuan Zhu, Pinjia He, Daniel Kang",
    "edition": "ACL 2025 · Long Papers, pp. 3762–3774",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.189/",
    "pdf": "https://aclanthology.org/2025.acl-long.189.pdf",
    "page": 3,
    "section": "§3.1 · Test Oracle",
    "figure": "1",
    "type": "算法机制图",
    "layout": "中间的虚线表示替换第 i 个组件。两列分别向下执行测试，底部双向箭头表示对照两侧的输出。",
    "function": "用相同的测试分别运行应用参考补丁和应用生成补丁的程序，再比较两组输出。若输出一致，就满足图中定义的关系。",
    "transfer": "两列中的程序、测试及结果可分别移动。替换中间的组件时，同步修改右上方的程序表达式。",
    "keywords": [
      "UTBoost",
      "SWE-Bench",
      "测试预言机",
      "程序变换",
      "补丁评估",
      "结果对照"
    ],
    "changes": "重建两列组件，分开编辑八处下标并恢复撇号。将底部空心图形换成绑定两个结果的双向连接符。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 83,
      "texts": 43,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ut-oracle/thumb.png",
      "reference": "figures/ut-oracle/reference.png",
      "ppt": "figures/ut-oracle/ppt.png",
      "drawing": "figures/ut-oracle/drawio.png",
      "pptx": "figures/ut-oracle/ut-oracle.pptx",
      "drawio": "figures/ut-oracle/ut-oracle.drawio"
    },
    "palette": {
      "name": "黑白对照与浅灰替换区",
      "roles": [
        {
          "hex": "#FFFFFF",
          "role": "程序与结果底色"
        },
        {
          "hex": "#000000",
          "role": "字符、边界和连接符"
        },
        {
          "hex": "#E8E8E8",
          "role": "替换前后的组件"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 86.287
        },
        {
          "hex": "#E8E8E8",
          "pct": 4.126
        },
        {
          "hex": "#000000",
          "pct": 3.621
        },
        {
          "hex": "#545454",
          "pct": 0.412
        },
        {
          "hex": "#999999",
          "pct": 0.275
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.234
        },
        {
          "hex": "#3D3D3D",
          "pct": 0.187
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.169
        },
        {
          "hex": "#323232",
          "pct": 0.165
        },
        {
          "hex": "#BBBBBB",
          "pct": 0.147
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of intramorphic testing (we define P, Ci, R as the program, the i-th component of the program, and the program’s output, respectively).",
    "page_link": "index.html#ut-oracle",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "ut-boost",
    "name": "The architecture of UTBoost.",
    "title": "UTBoost: Rigorous Evaluation of Coding Agents on SWE-Bench",
    "year": 2025,
    "authors": "Boxi Yu, Yuxuan Zhu, Pinjia He, Daniel Kang",
    "edition": "ACL 2025 · Long Papers, pp. 3762–3774",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.189/",
    "pdf": "https://aclanthology.org/2025.acl-long.189.pdf",
    "page": 4,
    "section": "§3.2 · UTBoost Workflow",
    "figure": "2",
    "type": "技术路线图",
    "layout": "从左到右读取三个输入、第一次测试、测试生成器和第二次测试。红框对应第一次失败，橙框和绿框分别对应第二次失败与通过。",
    "function": "先用原有测试对照参考补丁与生成补丁。第一轮失败则判为错误。通过后生成补充测试，第二轮失败标为可疑，通过则按流程判为正确。",
    "transfer": "可分别修改输入、测试、生成器及判定框。移动结果框时连线随框移动，分叉点可以单独调整。",
    "keywords": [
      "UTBoost",
      "SWE-Bench",
      "补丁评估",
      "测试生成",
      "UTGenerator",
      "两阶段测试"
    ],
    "changes": "重建三路输入和两轮判定，图标改用独立几何对象与字符，分开绑定两处失败出口，保留原始三色框。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 75,
      "texts": 30,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ut-boost/thumb.png",
      "reference": "figures/ut-boost/reference.png",
      "ppt": "figures/ut-boost/ppt.png",
      "drawing": "figures/ut-boost/drawio.png",
      "pptx": "figures/ut-boost/ut-boost.pptx",
      "drawio": "figures/ut-boost/ut-boost.drawio"
    },
    "palette": {
      "name": "灰色步骤与三色判定",
      "roles": [
        {
          "hex": "#FFFFFF",
          "role": "输入与输出底色"
        },
        {
          "hex": "#000000",
          "role": "文字、连线和图标"
        },
        {
          "hex": "#D1D1D1",
          "role": "测试与生成步骤"
        },
        {
          "hex": "#FF0000",
          "role": "错误"
        },
        {
          "hex": "#4EA72E",
          "role": "正确"
        },
        {
          "hex": "#E97131",
          "role": "可疑"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.35
        },
        {
          "hex": "#D1D1D1",
          "pct": 6.359
        },
        {
          "hex": "#000000",
          "pct": 2.335
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.145
        },
        {
          "hex": "#BBBBBB",
          "pct": 0.11
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.094
        },
        {
          "hex": "#262626",
          "pct": 0.091
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.088
        },
        {
          "hex": "#999999",
          "pct": 0.086
        },
        {
          "hex": "#888888",
          "pct": 0.084
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of UTBoost.",
    "page_link": "index.html#ut-boost",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "interact-loop",
    "name": "Workflow of the evaluation process in each dialogue turn of the dynamic interactions setting, starting with the student asking a concept-related question.",
    "title": "INTERACT: Enabling Interactive, Question-Driven Learning in Large Language Models",
    "year": 2025,
    "authors": "Aum Kendapadi, Kerem Zaman, Rakesh R. Menon, Shashank Srivastava",
    "edition": "ACL 2025 · Long Papers, pp. 8992–9024",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.441/",
    "pdf": "https://aclanthology.org/2025.acl-long.441.pdf",
    "page": 5,
    "section": "§3.4 · Models and Evaluation Metrics",
    "figure": "2",
    "type": "模块交互图",
    "layout": "左上角为起点。四个节点按顺时针排列，评估后回到提问环节。",
    "function": "展示动态对话中的单轮评估。学生提问，教师回答，学生把新信息整合到已有知识中，随后接受测验。",
    "transfer": "适合说明分轮反馈过程。可逐组改写对话双方、更新步骤和评估任务，拖动框时保留首尾相连的四条箭头。",
    "keywords": [
      "INTERACT",
      "交互学习",
      "动态评估",
      "多轮对话",
      "师生模型",
      "问题驱动学习"
    ],
    "changes": "恢复四色圆角框、黑色粗描边和等宽粗体，微调框高及行距。换为原生箭头，重新连接四条脱离模块的连线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 16,
      "texts": 12,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/interact-loop/thumb.png",
      "reference": "figures/interact-loop/reference.png",
      "ppt": "figures/interact-loop/ppt.png",
      "drawing": "figures/interact-loop/drawio.png",
      "pptx": "figures/interact-loop/interact-loop.pptx",
      "drawio": "figures/interact-loop/interact-loop.drawio"
    },
    "palette": {
      "name": "粉、紫、蓝、绿四色循环",
      "roles": [
        {
          "hex": "#F4CCCC",
          "role": "学生提问"
        },
        {
          "hex": "#D9D2E9",
          "role": "教师回答"
        },
        {
          "hex": "#C9DAF8",
          "role": "学生整合信息"
        },
        {
          "hex": "#D9EAD3",
          "role": "学生接受评估"
        },
        {
          "hex": "#000000",
          "role": "文字、轮廓及流程方向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 37.276
        },
        {
          "hex": "#D9D2E9",
          "pct": 14.306
        },
        {
          "hex": "#C9DAF8",
          "pct": 12.771
        },
        {
          "hex": "#000000",
          "pct": 11.046
        },
        {
          "hex": "#D9EAD3",
          "pct": 9.192
        },
        {
          "hex": "#F4CCCC",
          "pct": 9.103
        },
        {
          "hex": "#BCBCBC",
          "pct": 0.199
        },
        {
          "hex": "#CDCDCD",
          "pct": 0.198
        },
        {
          "hex": "#545454",
          "pct": 0.196
        },
        {
          "hex": "#323232",
          "pct": 0.194
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow of the evaluation process in each dialogue turn of the dynamic interactions setting, starting with the student asking a concept-related question.",
    "page_link": "index.html#interact-loop",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "pasa",
    "name": "Architecture of PaSa.",
    "title": "PaSa: An LLM Agent for Comprehensive Academic Paper Search",
    "year": 2025,
    "authors": "Yichen He, Guanhua Huang, Peiyuan Feng, Yuan Lin, Yuchen Zhang, Hang Li, Weinan E",
    "edition": "ACL 2025 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.572/",
    "pdf": "https://aclanthology.org/2025.acl-long.572.pdf",
    "page": 2,
    "section": "图见 §1，方法见 §4 · Crawler 与 Selector",
    "figure": "1",
    "type": "系统架构图",
    "layout": "从左向右展示两名智能体，底部回路连接队列与当前论文",
    "function": "说明爬取器如何检索论文、沿引文扩展或停止处理当前论文，以及筛选器怎样结合用户要求逐篇判断。",
    "transfer": "用队列分开检索与筛选。把回流路径放在主流程下方，避免遮挡检索和扩展分支。",
    "keywords": [
      "PaSa",
      "学术检索",
      "智能体",
      "引文扩展",
      "文献筛选",
      "队列",
      "Crawler",
      "Selector"
    ],
    "changes": "用原生图元重新设计机器人、检索工具、文献与判断符号。空心箭头改用深色实心连接线，保留检索、引文扩展与队列回流。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 135,
      "texts": 18,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/pasa/thumb.png",
      "reference": "figures/pasa/reference.png",
      "ppt": "figures/pasa/ppt.png",
      "drawing": "figures/pasa/drawio.png",
      "pptx": "figures/pasa/pasa.pptx",
      "drawio": "figures/pasa/pasa.drawio"
    },
    "palette": {
      "name": "浅蓝与薄荷绿，橙红标记操作",
      "roles": [
        {
          "hex": "#EEF6FF",
          "role": "爬取器机身"
        },
        {
          "hex": "#DDF1D2",
          "role": "筛选器机身"
        },
        {
          "hex": "#708DB7",
          "role": "爬取器轮廓"
        },
        {
          "hex": "#FFC66C",
          "role": "检索工具"
        },
        {
          "hex": "#72D8FF",
          "role": "放大镜"
        },
        {
          "hex": "#D81E06",
          "role": "停止处理"
        },
        {
          "hex": "#042433",
          "role": "流程与论文轮廓"
        },
        {
          "hex": "#091B48",
          "role": "模块名称与虚线边框"
        },
        {
          "hex": "#A6CAEC",
          "role": "用户问题边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 88.044
        },
        {
          "hex": "#000000",
          "pct": 1.58
        },
        {
          "hex": "#042433",
          "pct": 1.037
        },
        {
          "hex": "#DDF1D2",
          "pct": 0.356
        },
        {
          "hex": "#091B48",
          "pct": 0.353
        },
        {
          "hex": "#EEF6FF",
          "pct": 0.341
        },
        {
          "hex": "#A6CAEC",
          "pct": 0.327
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.312
        },
        {
          "hex": "#FFC66C",
          "pct": 0.273
        },
        {
          "hex": "#DDE1E3",
          "pct": 0.212
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of PaSa.",
    "page_link": "index.html#pasa",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "weak-strong",
    "name": "Weak-to-strong paradigms.",
    "title": "Interactive Evolution: A Neural-Symbolic Self-Training Framework For Large Language Models",
    "year": 2025,
    "authors": "Fangzhi Xu, Qiushi Sun, Kanzhi Cheng, Jun Liu, Yu Qiao, Zhiyong Wu",
    "edition": "ACL 2025 · Long Papers, pp. 12975–12993",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.635/",
    "pdf": "https://aclanthology.org/2025.acl-long.635.pdf",
    "page": 2,
    "section": "§1 · Introduction",
    "figure": "1",
    "type": "算法机制图",
    "layout": "由下向上读各列。后两列的右弧从语言模型向上，左弧把反馈传回语言模型。绿色框表示待训练的模型。",
    "function": "比较三类弱到强的训练方法。左列由教师模型向学生模型提供监督，中列与奖励模型交互，右列通过与环境交互进行自训练。",
    "transfer": "可分别改动教师、奖励模型和环境，或复用单向监督与双向反馈的对照布局。每列下方的字母与输入箭头起点同组。",
    "keywords": [
      "弱到强学习",
      "自训练",
      "奖励模型",
      "环境反馈",
      "蒸馏",
      "ENVISIONS"
    ],
    "changes": "改用八条原生连接符，重建三列输入和两组闭合反馈路径。为保持箭头可随模块移动，将直箭头接至框边。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 21,
      "texts": 12,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/weak-strong/thumb.png",
      "reference": "figures/weak-strong/reference.png",
      "ppt": "figures/weak-strong/ppt.png",
      "drawing": "figures/weak-strong/drawio.png",
      "pptx": "figures/weak-strong/weak-strong.pptx",
      "drawio": "figures/weak-strong/weak-strong.drawio"
    },
    "palette": {
      "name": "绿色模型、蓝色监督与灰色环境",
      "roles": [
        {
          "hex": "#E2F0D9",
          "role": "受训模型"
        },
        {
          "hex": "#DDEAF7",
          "role": "教师与奖励模型"
        },
        {
          "hex": "#E7E6E6",
          "role": "交互环境"
        },
        {
          "hex": "#70AD47",
          "role": "受训模型边框"
        },
        {
          "hex": "#5B9BD5",
          "role": "监督模块边框"
        },
        {
          "hex": "#A6A6A6",
          "role": "环境边框"
        },
        {
          "hex": "#000000",
          "role": "标签和箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.204
        },
        {
          "hex": "#E2F0D9",
          "pct": 8.695
        },
        {
          "hex": "#DDEAF7",
          "pct": 5.799
        },
        {
          "hex": "#E7E6E6",
          "pct": 3.129
        },
        {
          "hex": "#000000",
          "pct": 0.88
        },
        {
          "hex": "#70AD47",
          "pct": 0.776
        },
        {
          "hex": "#5B9BD5",
          "pct": 0.518
        },
        {
          "hex": "#A6A6A6",
          "pct": 0.257
        },
        {
          "hex": "#ECF4E6",
          "pct": 0.124
        },
        {
          "hex": "#E9F1F9",
          "pct": 0.072
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Weak-to-strong paradigms.",
    "page_link": "index.html#weak-strong",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "takin-context",
    "name": "Schematic of the context-aware module.",
    "title": "Takin-VC: Expressive Zero-Shot Voice Conversion via Adaptive Hybrid Content Encoding and Enhanced Timbre Modeling",
    "year": 2025,
    "authors": "Yang Yuguang, Yu Pan, Jixun Yao, Xiang Zhang, Jianhao Ye, Hongbin Zhou, Lei Xie, Lei Ma, Jianjun Zhao",
    "edition": "ACL 2025 · Long Papers, pp. 1731–1742",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.87/",
    "pdf": "https://aclanthology.org/2025.acl-long.87.pdf",
    "page": 5,
    "section": "§3.3.2 · Context-aware Timbre Modeling",
    "figure": "3",
    "type": "模块交互图",
    "layout": "从底部橙色序列向上读，在交叉注意力层接入左侧蓝色序列，再沿主干读到顶部的融合特征。",
    "function": "展示 Takin-VC 如何让目标音色与源语音的内容对齐。源内容经投影后提供查询，目标音色提供键和值。多头交叉注意力的输出经层归一化和前馈网络得到融合特征。",
    "transfer": "适合表示两路输入在中间层汇合的结构。按组替换特征序列和变量，保留左侧分支的接入层，避免把音色输入接到线性投影。",
    "keywords": [
      "语音转换",
      "Takin-VC",
      "上下文感知",
      "音色建模",
      "交叉注意力",
      "查询",
      "键值"
    ],
    "changes": "重建两组输入、四层主干和灰色底板。恢复三个变量的两层下标，按原页补足底板右侧留白，微调行距和输出箭头的间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 34,
      "texts": 17,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/takin-context/thumb.png",
      "reference": "figures/takin-context/reference.png",
      "ppt": "figures/takin-context/ppt.png",
      "drawing": "figures/takin-context/drawio.png",
      "pptx": "figures/takin-context/takin-context.pptx",
      "drawio": "figures/takin-context/takin-context.drawio"
    },
    "palette": {
      "name": "橙色内容与浅蓝音色",
      "roles": [
        {
          "hex": "#ED732E",
          "role": "源内容序列"
        },
        {
          "hex": "#C0E9FF",
          "role": "目标音色序列"
        },
        {
          "hex": "#FDF0CA",
          "role": "投影与归一化"
        },
        {
          "hex": "#FEF1CB",
          "role": "交叉注意力与前馈网络"
        },
        {
          "hex": "#FBFBFB",
          "role": "模块底色"
        },
        {
          "hex": "#19191A",
          "role": "色块边框与模块文字"
        },
        {
          "hex": "#000000",
          "role": "数学符号与信息流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 49.752
        },
        {
          "hex": "#FBFBFB",
          "pct": 23.364
        },
        {
          "hex": "#FEF1CB",
          "pct": 9.3
        },
        {
          "hex": "#FDF0CA",
          "pct": 6.293
        },
        {
          "hex": "#19191A",
          "pct": 1.509
        },
        {
          "hex": "#ED732E",
          "pct": 1.062
        },
        {
          "hex": "#C0E9FF",
          "pct": 1.053
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.226
        },
        {
          "hex": "#FAFAFA",
          "pct": 0.166
        },
        {
          "hex": "#1B1B1B",
          "pct": 0.151
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Schematic of the context-aware module.",
    "page_link": "index.html#takin-context",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "dncasr-model",
    "name": "Model architecture of DNCASR, Ew is the output of the Wav encoder, Es is the output of the speaker encoder.",
    "title": "DNCASR: End-to-End Training for Speaker-Attributed ASR",
    "year": 2025,
    "authors": "Xianrui Zheng, Chao Zhang, Phil Woodland",
    "edition": "ACL 2025 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.899/",
    "pdf": "https://aclanthology.org/2025.acl-long.899.pdf",
    "page": 3,
    "section": "§3 · DNCASR Methodology",
    "figure": "2",
    "type": "模型结构图",
    "layout": "两个模块左右并列，输入自下向上，右侧解码器将特征传给左侧解码器。",
    "function": "低分辨率说话人编码与高分辨率语音编码分别送入两个解码器。ASR 解码器再向 DNC 解码器提供特征，帮助对齐转写与说话人轮次。",
    "transfer": "把分辨率不同的输入画在各自分支底部，用一条横向箭头标清跨分支传递发生在哪一层。",
    "keywords": [
      "DNCASR",
      "语音识别",
      "说话人归属",
      "DNC",
      "ASR",
      "语音波形",
      "交叉注意力",
      "双编码器"
    ],
    "changes": "按原图重建 8 个说话人嵌入色块、14 根波形条和带下标的特征标签，调整间距，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 37,
      "texts": 13,
      "drawio_edges": 3,
      "ppt_attached": 3,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dncasr-model/thumb.png",
      "reference": "figures/dncasr-model/reference.png",
      "ppt": "figures/dncasr-model/ppt.png",
      "drawing": "figures/dncasr-model/drawio.png",
      "pptx": "figures/dncasr-model/dncasr-model.pptx",
      "drawio": "figures/dncasr-model/dncasr-model.drawio"
    },
    "palette": {
      "name": "蓝、青绿、赭黄与青色",
      "roles": [
        {
          "hex": "#4969C6",
          "role": "第一段嵌入"
        },
        {
          "hex": "#33B088",
          "role": "第二段前两个嵌入"
        },
        {
          "hex": "#34B189",
          "role": "第二段末个嵌入"
        },
        {
          "hex": "#C98422",
          "role": "第三段嵌入"
        },
        {
          "hex": "#22B2C9",
          "role": "第四段嵌入"
        },
        {
          "hex": "#CA8523",
          "role": "波形"
        },
        {
          "hex": "#000000",
          "role": "模块、文字和流向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 84.635
        },
        {
          "hex": "#000000",
          "pct": 3.596
        },
        {
          "hex": "#CA8523",
          "pct": 0.938
        },
        {
          "hex": "#C98422",
          "pct": 0.603
        },
        {
          "hex": "#4969C6",
          "pct": 0.601
        },
        {
          "hex": "#33B088",
          "pct": 0.6
        },
        {
          "hex": "#9A9A9A",
          "pct": 0.332
        },
        {
          "hex": "#34B189",
          "pct": 0.3
        },
        {
          "hex": "#22B2C9",
          "pct": 0.299
        },
        {
          "hex": "#CDCDCD",
          "pct": 0.296
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Model architecture of DNCASR, Ew is the output of the Wav encoder, Es is the output of the speaker encoder.",
    "page_link": "index.html#dncasr-model",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "dncasr-decoders",
    "name": "Detailed architecture of the decoder blocks in DNCASR during joint fine-tuning stage 1.",
    "title": "DNCASR: End-to-End Training for Speaker-Attributed ASR",
    "year": 2025,
    "authors": "Xianrui Zheng, Chao Zhang, Phil Woodland",
    "edition": "ACL 2025 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.899/",
    "pdf": "https://aclanthology.org/2025.acl-long.899.pdf",
    "page": 4,
    "section": "§3.1 · Joint Fine-tuning – Stage 1",
    "figure": "3",
    "type": "模块交互图",
    "layout": "两个解码器自下向上排列，左侧三条、右侧两条残差连接，横向边由右指向左。",
    "function": "第一阶段联合微调时，ASR 解码器把波形交叉注意力的输出送入同层 DNC 解码器的连接注意力模块。词序列和说话人序列分别提供训练目标。",
    "transfer": "把需要交换特征的模块对齐到同一高度，残差连接走外侧，输入和监督目标逐行排列。",
    "keywords": [
      "DNCASR",
      "语音识别",
      "说话人归属",
      "DNC",
      "ASR",
      "语音波形",
      "交叉注意力",
      "联合微调",
      "残差连接"
    ],
    "changes": "按原图重建 8 个说话人嵌入色块、14 根波形条和带下标的特征标签，调整间距，补充出处。把同一层的残差出入点分开，各词元独立可编辑。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 71,
      "texts": 47,
      "drawio_edges": 18,
      "ppt_attached": 18,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dncasr-decoders/thumb.png",
      "reference": "figures/dncasr-decoders/reference.png",
      "ppt": "figures/dncasr-decoders/ppt.png",
      "drawing": "figures/dncasr-decoders/drawio.png",
      "pptx": "figures/dncasr-decoders/dncasr-decoders.pptx",
      "drawio": "figures/dncasr-decoders/dncasr-decoders.drawio"
    },
    "palette": {
      "name": "蓝、青绿、赭黄与青色",
      "roles": [
        {
          "hex": "#4969C6",
          "role": "第一段嵌入"
        },
        {
          "hex": "#33B088",
          "role": "第二段前两个嵌入"
        },
        {
          "hex": "#34B189",
          "role": "第二段末个嵌入"
        },
        {
          "hex": "#C98422",
          "role": "第三段嵌入"
        },
        {
          "hex": "#22B2C9",
          "role": "第四段嵌入"
        },
        {
          "hex": "#CA8523",
          "role": "波形"
        },
        {
          "hex": "#000000",
          "role": "模块、文字和流向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 89.693
        },
        {
          "hex": "#000000",
          "pct": 2.158
        },
        {
          "hex": "#CA8523",
          "pct": 0.355
        },
        {
          "hex": "#4969C6",
          "pct": 0.226
        },
        {
          "hex": "#33B088",
          "pct": 0.209
        },
        {
          "hex": "#C98422",
          "pct": 0.204
        },
        {
          "hex": "#545454",
          "pct": 0.203
        },
        {
          "hex": "#323232",
          "pct": 0.194
        },
        {
          "hex": "#101010",
          "pct": 0.192
        },
        {
          "hex": "#BCBCBC",
          "pct": 0.174
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Detailed architecture of the decoder blocks in DNCASR during joint fine-tuning stage 1.",
    "page_link": "index.html#dncasr-decoders",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "dncasr-stage1",
    "name": "Information flow from WCA to SCA features between each pairs of decoder block in stage 1.",
    "title": "DNCASR: End-to-End Training for Speaker-Attributed ASR",
    "year": 2025,
    "authors": "Xianrui Zheng, Chao Zhang, Phil Woodland",
    "edition": "ACL 2025 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.899/",
    "pdf": "https://aclanthology.org/2025.acl-long.899.pdf",
    "page": 4,
    "section": "§3.1 · Joint Fine-tuning – Stage 1",
    "figure": "4",
    "type": "模块交互图",
    "layout": "由下向上读。左侧一个填充标记分为三路，右侧两组词特征各自汇入一个索引。",
    "function": "解释第一阶段联合微调如何在 ASR 和 DNC 解码器之间传递信息。前三个历史索引使用填充嵌入，后两个当前索引只关注各自轮次的词和边界标记。",
    "transfer": "在同一排布中同时表明共享输入和分组汇合，用颜色区分说话人，用下标保留轮次顺序。",
    "keywords": [
      "DNCASR",
      "语音识别",
      "说话人归属",
      "联合微调",
      "掩码",
      "交叉注意力",
      "WCA",
      "SCA"
    ],
    "changes": "将原图六个输入和五个带下标的索引改为可编辑文本，拉开单词和特殊标记间距，分别绑定汇入同一索引的箭头。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 12,
      "texts": 12,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dncasr-stage1/thumb.png",
      "reference": "figures/dncasr-stage1/reference.png",
      "ppt": "figures/dncasr-stage1/ppt.png",
      "drawing": "figures/dncasr-stage1/drawio.png",
      "pptx": "figures/dncasr-stage1/dncasr-stage1.pptx",
      "drawio": "figures/dncasr-stage1/dncasr-stage1.drawio"
    },
    "palette": {
      "name": "蓝、青绿和橙色",
      "roles": [
        {
          "hex": "#4969C6",
          "role": "第一个历史索引"
        },
        {
          "hex": "#34B189",
          "role": "第二、三个历史索引"
        },
        {
          "hex": "#CA8523",
          "role": "两个当前索引"
        },
        {
          "hex": "#000000",
          "role": "词、特殊标记与信息流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 90.942
        },
        {
          "hex": "#000000",
          "pct": 1.682
        },
        {
          "hex": "#34B189",
          "pct": 0.182
        },
        {
          "hex": "#CA8523",
          "pct": 0.178
        },
        {
          "hex": "#010101",
          "pct": 0.125
        },
        {
          "hex": "#020202",
          "pct": 0.109
        },
        {
          "hex": "#4969C6",
          "pct": 0.098
        },
        {
          "hex": "#181818",
          "pct": 0.085
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.078
        },
        {
          "hex": "#E6E6E6",
          "pct": 0.075
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Information flow from WCA to SCA features between each pairs of decoder block in stage 1.",
    "page_link": "index.html#dncasr-stage1",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "dncasr",
    "name": "Information flow in stage 2.",
    "title": "DNCASR: End-to-End Training for Speaker-Attributed ASR",
    "year": 2025,
    "authors": "Xianrui Zheng, Chao Zhang, Phil Woodland",
    "edition": "ACL 2025 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.899/",
    "pdf": "https://aclanthology.org/2025.acl-long.899.pdf",
    "page": 5,
    "section": "§3.2 · Joint Fine-tuning – Stage 2",
    "figure": "5",
    "type": "模块交互图",
    "layout": "从下往上读，横向依次排列六个说话轮次，每轮的词特征连到上方同色索引",
    "function": "解释第二阶段微调时，DNC 解码器如何按说话轮次使用预先计算的词特征。每个色块对应一个 W_CA 特征。",
    "transfer": "用同色标明归属，保留各组不同的输入数量。箭头分别连接到标签底部，移动标签时各条线随之调整。",
    "keywords": [
      "DNCASR",
      "语音识别",
      "说话人归属",
      "DNC",
      "ASR",
      "多对一",
      "联合微调",
      "注意力"
    ],
    "changes": "按原图轮次重建 15 个特征块，按轮次分组。将汇入同一标签的箭头略微分开，便于独立调整。下标采用可编辑字符。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 22,
      "texts": 7,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dncasr/thumb.png",
      "reference": "figures/dncasr/reference.png",
      "ppt": "figures/dncasr/ppt.png",
      "drawing": "figures/dncasr/drawio.png",
      "pptx": "figures/dncasr/dncasr.pptx",
      "drawio": "figures/dncasr/dncasr.drawio"
    },
    "palette": {
      "name": "红蓝绿、橙青与品红",
      "roles": [
        {
          "hex": "#A51C1C",
          "role": "第 1 轮特征"
        },
        {
          "hex": "#3434B1",
          "role": "第 2 轮特征与索引"
        },
        {
          "hex": "#34B142",
          "role": "第 3 轮特征与索引"
        },
        {
          "hex": "#B56D41",
          "role": "第 4 轮特征"
        },
        {
          "hex": "#3BA5B3",
          "role": "第 5 轮前两个特征"
        },
        {
          "hex": "#33A2B0",
          "role": "第 5 轮第三个特征"
        },
        {
          "hex": "#CA23AC",
          "role": "第 6 轮特征与索引"
        },
        {
          "hex": "#A41B1B",
          "role": "第 1 轮索引"
        },
        {
          "hex": "#B16434",
          "role": "第 4 轮索引"
        },
        {
          "hex": "#34A3B1",
          "role": "第 5 轮索引"
        },
        {
          "hex": "#000000",
          "role": "特征传递方向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 74.205
        },
        {
          "hex": "#3434B1",
          "pct": 3.382
        },
        {
          "hex": "#CA23AC",
          "pct": 3.363
        },
        {
          "hex": "#34B142",
          "pct": 2.267
        },
        {
          "hex": "#A51C1C",
          "pct": 2.164
        },
        {
          "hex": "#3BA5B3",
          "pct": 2.164
        },
        {
          "hex": "#B56D41",
          "pct": 2.12
        },
        {
          "hex": "#000000",
          "pct": 1.69
        },
        {
          "hex": "#33A2B0",
          "pct": 1.087
        },
        {
          "hex": "#34A3B1",
          "pct": 0.113
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Information flow in stage 2.",
    "page_link": "index.html#dncasr",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "model-merging",
    "name": "Overview of model merging techniques.",
    "title": "A Modular Approach for Clinical SLMs Driven by Synthetic Data with Pre-Instruction Tuning, Model Merging, and Clinical-Tasks Alignment",
    "year": 2025,
    "authors": "Jean-Philippe Corbeil, Amin Dada, Jean-Michel Attendu, Asma Ben Abacha, Alessandro Sordoni, Lucas Caccia, Francois Beaulieu, Thomas Lin, Jens Kleesiek, Paul Vozila",
    "edition": "ACL 2025 · Long Papers, pp. 19352–19374",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.950/",
    "pdf": "https://aclanthology.org/2025.acl-long.950.pdf",
    "page": 4,
    "section": "§3.1.3 · Domain-Specific Model Merging",
    "figure": "2",
    "type": "算法机制图",
    "layout": "上图沿两条输入路径进入 SLERP。下图左侧分流给多个专家，右侧合流进入同一算子。两图都保留从基座模型直达算子的连线。",
    "function": "对比两种模型合并方法。单专家方案把基座模型和领域专家模型做球面线性插值。多专家方案从同一基座分别训练多个领域专家，再用合并算子形成统一模型。",
    "transfer": "可分别移动两个六边形和各个专家模块。增加专家时，在相邻两条竖线各增设一个连接点，再将分支接至输入与输出。红色圆点说明预训练发生的位置。",
    "keywords": [
      "模型合并",
      "SLERP",
      "多专家",
      "领域预训练",
      "球面线性插值",
      "小语言模型"
    ],
    "changes": "按原稿恢复两组方案、六边形和阶段标记。把两侧共用连线拆成带连接点的分段，保留两个基座模型的直连路径与专家分支。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 54,
      "texts": 33,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/model-merging/thumb.png",
      "reference": "figures/model-merging/reference.png",
      "ppt": "figures/model-merging/ppt.png",
      "drawing": "figures/model-merging/drawio.png",
      "pptx": "figures/model-merging/model-merging.pptx",
      "drawio": "figures/model-merging/model-merging.drawio"
    },
    "palette": {
      "name": "浅黄基座、绿蓝粉三类专家与淡紫合并模型",
      "roles": [
        {
          "hex": "#FFF2CC",
          "role": "基座模型"
        },
        {
          "hex": "#FFD5CE",
          "role": "领域预训练"
        },
        {
          "hex": "#DE827B",
          "role": "训练位置标记"
        },
        {
          "hex": "#D5E8D4",
          "role": "首个专家"
        },
        {
          "hex": "#AAD8E4",
          "role": "第二个专家"
        },
        {
          "hex": "#FAD8FE",
          "role": "其余专家示例"
        },
        {
          "hex": "#F5F5F5",
          "role": "模型合并算子"
        },
        {
          "hex": "#E0D4E6",
          "role": "合并模型"
        },
        {
          "hex": "#000000",
          "role": "文字和数据路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.541
        },
        {
          "hex": "#F5F5F5",
          "pct": 5.87
        },
        {
          "hex": "#FFD5CE",
          "pct": 4.599
        },
        {
          "hex": "#FFF2CC",
          "pct": 3.442
        },
        {
          "hex": "#D5E8D4",
          "pct": 3.368
        },
        {
          "hex": "#E0D4E6",
          "pct": 3.197
        },
        {
          "hex": "#AAD8E4",
          "pct": 1.657
        },
        {
          "hex": "#FAD8FE",
          "pct": 1.655
        },
        {
          "hex": "#000000",
          "pct": 1.442
        },
        {
          "hex": "#010101",
          "pct": 0.148
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of model merging techniques.",
    "page_link": "index.html#model-merging",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "dischargeqa",
    "name": "Inference pipeline of DISCHARGEQA.",
    "title": "Experience Retrieval-Augmentation with Electronic Health Records Enables Accurate Discharge QA",
    "year": 2026,
    "authors": "Justice Ou, Tinglin Huang, Yilun Zhao, Ziyang Yu, Yifei Shen, Peiqing Lu, Rex Ying",
    "edition": "ACL 2026 · Long Papers, pp. 23406–23430",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1073/",
    "pdf": "https://aclanthology.org/2026.acl-long.1073.pdf",
    "page": 5,
    "section": "§4.1 · Dataset Introduction",
    "figure": "3",
    "type": "推理流程图",
    "layout": "从底部两个输入开始。患者标识只进入排序器，问题与选项分成三路。中间从左向右依次是排序、检索和生成，每列列出可选实现。",
    "function": "说明 DISCHARGEQA 如何把问题与备选项同时送给报告排序器、经验检索器和语言模型，再结合检索内容生成答案。",
    "transfer": "适合比较模块可替换的检索增强流程。替换列内的算法或模型名时，保留问题分别通向三个模块的连线。",
    "keywords": [
      "DischargeQA",
      "经验检索",
      "检索增强生成",
      "出院问答",
      "报告排序"
    ],
    "changes": "按出版页重建三列与十三个选项。收细框线，保留列名开口，七支箭头改为随模块移动的原生连接线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 47,
      "texts": 25,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dischargeqa/thumb.png",
      "reference": "figures/dischargeqa/reference.png",
      "ppt": "figures/dischargeqa/ppt.png",
      "drawing": "figures/dischargeqa/drawio.png",
      "pptx": "figures/dischargeqa/dischargeqa.pptx",
      "drawio": "figures/dischargeqa/dischargeqa.drawio"
    },
    "palette": {
      "name": "冷色输入和由红到黄的三列选项",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "患者标识"
        },
        {
          "hex": "#E1D5E7",
          "role": "问题和备选项"
        },
        {
          "hex": "#F7CDCC",
          "role": "排序方法"
        },
        {
          "hex": "#FFE6CC",
          "role": "检索方法"
        },
        {
          "hex": "#FFF1CC",
          "role": "语言模型"
        },
        {
          "hex": "#B9C7D3",
          "role": "数据流向"
        },
        {
          "hex": "#000000",
          "role": "文字和边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.956
        },
        {
          "hex": "#FFF1CC",
          "pct": 7.08
        },
        {
          "hex": "#FFE6CC",
          "pct": 5.813
        },
        {
          "hex": "#F7CDCC",
          "pct": 2.202
        },
        {
          "hex": "#D5E7D4",
          "pct": 2.054
        },
        {
          "hex": "#E1D5E7",
          "pct": 1.902
        },
        {
          "hex": "#B9C7D3",
          "pct": 1.85
        },
        {
          "hex": "#000000",
          "pct": 1.133
        },
        {
          "hex": "#D5B556",
          "pct": 0.24
        },
        {
          "hex": "#E1E1E1",
          "pct": 0.116
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Inference pipeline of DISCHARGEQA.",
    "page_link": "index.html#dischargeqa",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "koco-bench",
    "name": "Construction pipeline of KOCO-BENCH.",
    "title": "KoCo-Bench: Can Large Language Models Leverage Domain Knowledge in Software Development?",
    "year": 2026,
    "authors": "Xue Jiang, Ge Li, Jiaru Qian, Xianjie Shi, Chenjie Li, Hao Zhu, Ziyu Wang, Jielun Zhang, Zeyu Zhao, Kechi Zhang, Jia Li, Wenpin Jiao, Zhi Jin, Yihong Dong",
    "edition": "ACL 2026 · Long Papers, pp. 28422–28441",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1311/",
    "pdf": "https://aclanthology.org/2026.acl-long.1311.pdf",
    "page": 3,
    "section": "§3.2 · Benchmark Construction",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左侧建立知识语料库。上方两组弧线分别表示需求描述与澄清、测试编写与执行验证之间的往返。下方按从左到右的顺序进行标注、筛选和人工复核。",
    "function": "展示 KoCo-Bench 如何从软件框架和项目出发，构建领域代码生成与知识理解两类评测任务。",
    "transfer": "两条分支可替换为项目的两个任务方向。上方适合需要反复验证的步骤，下方适合顺序执行的步骤。",
    "keywords": [
      "KoCo-Bench",
      "领域知识",
      "代码生成",
      "评测集构建",
      "标注流程"
    ],
    "changes": "重绘 11 条原生连接线，包含两条分叉曲线和两组往返弧线。加高框体，将分支文字移开并居中排列条目。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 55,
      "texts": 38,
      "drawio_edges": 11,
      "ppt_attached": 11,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/koco-bench/thumb.png",
      "reference": "figures/koco-bench/reference.png",
      "ppt": "figures/koco-bench/ppt.png",
      "drawing": "figures/koco-bench/drawio.png",
      "pptx": "figures/koco-bench/koco-bench.pptx",
      "drawio": "figures/koco-bench/koco-bench.drawio"
    },
    "palette": {
      "name": "橙黄双分支与浅黄、浅蓝条目",
      "roles": [
        {
          "hex": "#C45A11",
          "role": "代码生成标题"
        },
        {
          "hex": "#BF9000",
          "role": "知识理解标题"
        },
        {
          "hex": "#FFF6DB",
          "role": "前两层描述和单元测试"
        },
        {
          "hex": "#CEDEEE",
          "role": "核心函数描述和集成测试"
        },
        {
          "hex": "#000000",
          "role": "文字和箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "模块底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.931
        },
        {
          "hex": "#000000",
          "pct": 3.698
        },
        {
          "hex": "#FFF6DB",
          "pct": 1.633
        },
        {
          "hex": "#CEDEEE",
          "pct": 0.919
        },
        {
          "hex": "#323232",
          "pct": 0.245
        },
        {
          "hex": "#BF9000",
          "pct": 0.233
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.229
        },
        {
          "hex": "#999999",
          "pct": 0.189
        },
        {
          "hex": "#434343",
          "pct": 0.185
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.183
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Construction pipeline of KOCO-BENCH.",
    "page_link": "index.html#koco-bench",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "decisive-docs",
    "name": "Overview of the data generation process.",
    "title": "Decisive: Guiding User Decisions with Optimal Preference Elicitation from Unstructured Documents",
    "year": 2026,
    "authors": "Akriti Jain, Anish Mulay, Divyansh Verma, Aishani Pandey, Pritika Ramu, Aparna Garimella",
    "edition": "ACL 2026 · Volume 1, Long Papers, pp. 31774–31786",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1465/",
    "pdf": "https://aclanthology.org/2026.acl-long.1465.pdf",
    "page": 4,
    "section": "§3.2 · Synthetic Data Generation Pipeline",
    "figure": "2",
    "type": "数据处理流程图",
    "layout": "上方给出问题和两份候选文档。下方三个编号步骤垂直对齐，标题与正文间有独立分隔线。",
    "function": "Decisive 以选校为例，先生成决策问题和候选文档规格，再建立文档提纲，结合已写内容逐节生成，最后整理为文件。",
    "transfer": "以整个步骤为单位调整位置。两份示例文档的名称和输出文件名可分别编辑，保留路径中的下划线与大小写。",
    "keywords": [
      "Decisive",
      "决策支持",
      "文档生成",
      "合成数据",
      "上下文"
    ],
    "changes": "重建四个分组和三个向下箭头。用基础图形重画文件图标，简化折角，恢复分栏线及文件名，统一流程中轴线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 47,
      "texts": 27,
      "drawio_edges": 3,
      "ppt_attached": 3,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/decisive-docs/thumb.png",
      "reference": "figures/decisive-docs/reference.png",
      "ppt": "figures/decisive-docs/ppt.png",
      "drawing": "figures/decisive-docs/drawio.png",
      "pptx": "figures/decisive-docs/decisive-docs.pptx",
      "drawio": "figures/decisive-docs/decisive-docs.drawio"
    },
    "palette": {
      "name": "黑白分栏配橙色文档标记",
      "roles": [
        {
          "hex": "#000000",
          "role": "文字、分隔线和箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "步骤底色"
        },
        {
          "hex": "#FFA528",
          "role": "文档图标"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.464
        },
        {
          "hex": "#000000",
          "pct": 1.73
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.784
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.391
        },
        {
          "hex": "#F8F8F8",
          "pct": 0.335
        },
        {
          "hex": "#F4F4F4",
          "pct": 0.32
        },
        {
          "hex": "#0A0A0A",
          "pct": 0.317
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.271
        },
        {
          "hex": "#010101",
          "pct": 0.259
        },
        {
          "hex": "#050505",
          "pct": 0.235
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the data generation process.",
    "page_link": "index.html#decisive-docs",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "lopt",
    "name": "This figure illustrates the workflow of our method, with the green sections representing our method modules.",
    "title": "LoPT: Lossless Parallel Tokenization Acceleration for Long Context Inference of Large Language Model",
    "year": 2026,
    "authors": "Wei Shao, Zheng Lingchao, Pengyu Wang, Peizhen Zheng, Li Jun, Yuwei Fan",
    "edition": "ACL 2026 · Long Papers, pp. 33107–33122",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1529/",
    "pdf": "https://aclanthology.org/2026.acl-long.1529.pdf",
    "page": 5,
    "section": "§3 · LoPT",
    "figure": "2",
    "type": "算法机制图",
    "layout": "从上向下读两条分词路径。中间两行蓝格分别表示编号和位置，绿色大框内用黑框标记匹配段。右边的长折线返回分块模块。",
    "function": "长文本先切成有重叠的片段，并行分词时同时输出词元编号和字符位置。合并模块依据位置序列找出重叠区，匹配长度超过阈值才输出，否则调整块长后重试。",
    "transfer": "保留原图各行的示意格数，修改编号和位置时按列同步更新。可移动两组输入、共享区、判断框和输出行，重设阈值文字后检查回路方向。",
    "keywords": [
      "LoPT",
      "长上下文",
      "并行分词",
      "位置匹配",
      "文本分块",
      "重叠区间"
    ],
    "changes": "按原图重排编号和位置格，恢复分块标记、阈值分支和块长反馈线。将匹配位置的斜指引改为垂直箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 223,
      "texts": 112,
      "drawio_edges": 17,
      "ppt_attached": 17,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/lopt/thumb.png",
      "reference": "figures/lopt/reference.png",
      "ppt": "figures/lopt/ppt.png",
      "drawing": "figures/lopt/drawio.png",
      "pptx": "figures/lopt/lopt.pptx",
      "drawio": "figures/lopt/lopt.drawio"
    },
    "palette": {
      "name": "浅黄文本条、浅绿模块与蓝色词元格",
      "roles": [
        {
          "hex": "#FFEA98",
          "role": "长文本和分块"
        },
        {
          "hex": "#BEE7A6",
          "role": "分词与合并模块"
        },
        {
          "hex": "#99CCFF",
          "role": "编号和位置"
        },
        {
          "hex": "#DFF3D2",
          "role": "匹配条件"
        },
        {
          "hex": "#1D1D1A",
          "role": "轮廓和箭头"
        },
        {
          "hex": "#000000",
          "role": "注释"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 43.167
        },
        {
          "hex": "#BEE7A6",
          "pct": 28.138
        },
        {
          "hex": "#1D1D1A",
          "pct": 7.233
        },
        {
          "hex": "#99CCFF",
          "pct": 6.994
        },
        {
          "hex": "#FFEA98",
          "pct": 5.682
        },
        {
          "hex": "#DFF3D2",
          "pct": 0.613
        },
        {
          "hex": "#000000",
          "pct": 0.304
        },
        {
          "hex": "#DCDCDC",
          "pct": 0.125
        },
        {
          "hex": "#B2D89C",
          "pct": 0.092
        },
        {
          "hex": "#898989",
          "pct": 0.089
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "This figure illustrates the workflow of our method, with the green sections representing our method modules.",
    "page_link": "index.html#lopt",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "adab-ner",
    "name": "Multi-label token classification architecture for nested NER.",
    "title": "AdabNER: Arabic Digital Archive Books with Nested Entity Recognition",
    "year": 2026,
    "authors": "Aya Mourad, Mustafa Jarrar",
    "edition": "ACL 2026 · Volume 1, Long Papers, pp. 33382–33396",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1541/",
    "pdf": "https://aclanthology.org/2026.acl-long.1541.pdf",
    "page": 7,
    "section": "§4.2 · Fig. 2, p. 33388",
    "figure": "2",
    "type": "模型结构图",
    "layout": "上方词元从右向左读，中间两层垂直连接，下方三列各显示四种标签的概率。",
    "function": "AdabNER 先用 BERT 编码，再经线性分类器和 Sigmoid 为每个词元独立计算标签概率。中间词元同时标记组织内部与地名开头，示范嵌套实体。",
    "transfer": "按列移动概率示例。数字和色条可分别修改，色条长度沿用示意图，没有按概率重新缩放。原图注末尾的 4 指向该页脚注。",
    "keywords": [
      "AdabNER",
      "嵌套实体识别",
      "阿拉伯语",
      "BERT",
      "Sigmoid",
      "多标签分类"
    ],
    "changes": "复原三个阿拉伯语词元、四类标签和十二个示例概率。七条箭头绑定到对应词元、模型和输出列。保留原图色条的示意长度，统一行列间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 49,
      "texts": 23,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/adab-ner/thumb.png",
      "reference": "figures/adab-ner/reference.png",
      "ppt": "figures/adab-ner/ppt.png",
      "drawing": "figures/adab-ner/drawio.png",
      "pptx": "figures/adab-ner/adab-ner.pptx",
      "drawio": "figures/adab-ner/adab-ner.drawio"
    },
    "palette": {
      "name": "浅橙底与红绿概率条",
      "roles": [
        {
          "hex": "#FFF9F2",
          "role": "模型背景"
        },
        {
          "hex": "#E67E23",
          "role": "模型轮廓"
        },
        {
          "hex": "#E5E5E5",
          "role": "概率条底色"
        },
        {
          "hex": "#26AE60",
          "role": "高于阈值"
        },
        {
          "hex": "#E74B3C",
          "role": "低于阈值"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 57.158
        },
        {
          "hex": "#FFF9F2",
          "pct": 19.78
        },
        {
          "hex": "#E5E5E5",
          "pct": 6.41
        },
        {
          "hex": "#26AE60",
          "pct": 2.715
        },
        {
          "hex": "#E67E23",
          "pct": 2.431
        },
        {
          "hex": "#E74B3C",
          "pct": 1.369
        },
        {
          "hex": "#000000",
          "pct": 0.763
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.421
        },
        {
          "hex": "#232323",
          "pct": 0.242
        },
        {
          "hex": "#EDEDED",
          "pct": 0.167
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Multi-label token classification architecture for nested NER.",
    "page_link": "index.html#adab-ner",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "plurule",
    "name": "PLURULE construction pipeline",
    "title": "PluRule: A Benchmark for Moderating Pluralistic Communities on Social Media",
    "year": 2026,
    "authors": "Zoher Kachwala, Bao Tran Truong, Rasika Muralidharan, Haewoon Kwak, Jisun An, Filippo Menczer",
    "edition": "ACL 2026 · Long Papers, pp. 34452–34471",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1590/",
    "pdf": "https://aclanthology.org/2026.acl-long.1590.pdf",
    "page": 4,
    "section": "§4 · PLURULE Construction",
    "figure": "2",
    "type": "技术路线图",
    "layout": "从左往右读。灰色框表示起点和产物。五个阶段从蓝色过渡到红色，深色框内用浅色字。",
    "function": "说明如何从 Pushshift 归档出发，将版主评论与社区规则匹配，构造含图实例，核验标注后划分数据并聚类。",
    "transfer": "适合展示数据集的构建过程。改写每一阶段的标题和说明后，可以整体移动模块，保留前后连接。",
    "keywords": [
      "PluRule",
      "社区规则",
      "多模态",
      "数据集构建",
      "质量核验",
      "聚类"
    ],
    "changes": "按出版页重建七个分组，统一输出名为大写，微调行距。将分离箭头换成随模块移动的连接线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 31,
      "texts": 24,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/plurule/thumb.png",
      "reference": "figures/plurule/reference.png",
      "ppt": "figures/plurule/ppt.png",
      "drawing": "figures/plurule/drawio.png",
      "pptx": "figures/plurule/plurule.pptx",
      "drawio": "figures/plurule/plurule.drawio"
    },
    "palette": {
      "name": "从深蓝到深红的五阶段配色",
      "roles": [
        {
          "hex": "#354B9A",
          "role": "采集评论与规则"
        },
        {
          "hex": "#98CAE0",
          "role": "匹配评论和规则"
        },
        {
          "hex": "#FED98B",
          "role": "构造含图实例"
        },
        {
          "hex": "#F67E4B",
          "role": "核验与评估"
        },
        {
          "hex": "#A50026",
          "role": "数据划分与聚类"
        },
        {
          "hex": "#E5E5E5",
          "role": "首尾背景及深底文字"
        },
        {
          "hex": "#333332",
          "role": "阶段边框"
        },
        {
          "hex": "#656665",
          "role": "连接线及首尾框线"
        },
        {
          "hex": "#000000",
          "role": "浅底文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 37.087
        },
        {
          "hex": "#FED98B",
          "pct": 9.094
        },
        {
          "hex": "#98CAE0",
          "pct": 8.704
        },
        {
          "hex": "#354B9A",
          "pct": 8.689
        },
        {
          "hex": "#F67E4B",
          "pct": 8.645
        },
        {
          "hex": "#A50026",
          "pct": 8.351
        },
        {
          "hex": "#E5E5E5",
          "pct": 6.187
        },
        {
          "hex": "#333332",
          "pct": 2.272
        },
        {
          "hex": "#000000",
          "pct": 1.675
        },
        {
          "hex": "#656665",
          "pct": 0.736
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "PLURULE construction pipeline",
    "page_link": "index.html#plurule",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "diningbench",
    "name": "DiningBench Data Construction Pipeline.",
    "title": "DiningBench: A Hierarchical Multi-view Benchmark for Perception and Reasoning in the Dietary Domain",
    "year": 2026,
    "authors": "Song Jin, Juntian Zhang, Xun Zhang, Zeying Tian, Fei Jiang, Guojun Yin, Wei Lin, Yong Liu, Rui Yan",
    "edition": "ACL 2026 · Long Papers, pp. 35289–35310",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1630/",
    "pdf": "https://aclanthology.org/2026.acl-long.1630.pdf",
    "page": 4,
    "section": "§3.2 · Dataset Construction Pipeline",
    "figure": "2",
    "type": "数据处理流程图",
    "layout": "上排从左到右展示原始输入、筛选及基础库。下排共用一条分支线，三个任务各经两道处理步骤输出对应数据集。",
    "function": "将用户上传的图像和描述筛选为 6,057 条基础菜品记录，再分别制作分类、营养估计和视觉问答数据。基础库条目数和最终基准的去重菜品数口径不同。",
    "transfer": "修改两阶段标题、各列处理步骤与样本量即可复用。橙色标签与所属模块一起移动，底部输出框可单独改动。",
    "keywords": [
      "DiningBench",
      "数据构建",
      "多视角",
      "营养估计",
      "细粒度分类",
      "视觉问答",
      "困难负例"
    ],
    "changes": "恢复两阶段文字、模型标记、任务分支和样本数。放宽行距并上移模型标签，改为原生箭头并简化底色阴影。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 53,
      "texts": 35,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/diningbench/thumb.png",
      "reference": "figures/diningbench/reference.png",
      "ppt": "figures/diningbench/ppt.png",
      "drawing": "figures/diningbench/drawio.png",
      "pptx": "figures/diningbench/diningbench.pptx",
      "drawio": "figures/diningbench/diningbench.drawio"
    },
    "palette": {
      "name": "浅青色数据集、灰色处理模块与橙色模型标签",
      "roles": [
        {
          "hex": "#EBF6F3",
          "role": "数据集底色"
        },
        {
          "hex": "#4B9E86",
          "role": "数据集边框"
        },
        {
          "hex": "#D8833B",
          "role": "模型标签"
        },
        {
          "hex": "#303E4F",
          "role": "标题和连线"
        },
        {
          "hex": "#828C8D",
          "role": "阶段标记"
        },
        {
          "hex": "#437EB4",
          "role": "任务步骤"
        },
        {
          "hex": "#B14434",
          "role": "数量"
        },
        {
          "hex": "#EDF0F1",
          "role": "任务标题栏"
        },
        {
          "hex": "#F8F9F9",
          "role": "处理模块底色"
        },
        {
          "hex": "#555555",
          "role": "说明文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 45.61
        },
        {
          "hex": "#F8F9F9",
          "pct": 18.497
        },
        {
          "hex": "#EBF6F3",
          "pct": 12.404
        },
        {
          "hex": "#EDF0F1",
          "pct": 4.005
        },
        {
          "hex": "#FDFDFD",
          "pct": 1.412
        },
        {
          "hex": "#303E4F",
          "pct": 1.402
        },
        {
          "hex": "#4B9E86",
          "pct": 1.136
        },
        {
          "hex": "#D8833B",
          "pct": 0.84
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.766
        },
        {
          "hex": "#F6F7F7",
          "pct": 0.594
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "DiningBench Data Construction Pipeline.",
    "page_link": "index.html#diningbench",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "evm-quest",
    "name": "End-to-end evaluation pipeline of EVM-QuestBench.",
    "title": "EVM-QuestBench: An Execution-Grounded Benchmark for Natural-Language Transaction Code Generation",
    "year": 2026,
    "authors": "Pei Yang, Wanyi Chen, Ke Wang, Lynn Ai, Eric Yang, Tianyu Shi",
    "edition": "ACL 2026 · Long Papers, pp. 35513–35529",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1642/",
    "pdf": "https://aclanthology.org/2026.acl-long.1642.pdf",
    "page": 6,
    "section": "§4 · Evaluation pipeline · Isolation, Inference and Subtask Planning, Scoring",
    "figure": "2",
    "type": "技术路线图",
    "layout": "六栏依次表示任务定义、动态实例化、环境配置、模型交互、代码执行及验证。栏内从上到下阅读，最后一步带箭头。",
    "function": "解释 EVM-QuestBench 如何评价模型生成的脚本。先按任务模板采样参数，再让模型生成脚本，最后在快照隔离的环境中执行并按状态变化打分。",
    "transfer": "移动整栏可以保留跨栏箭头。每栏内部可独立改写文字及改变卡片底色。深灰框和终端符号也可编辑。",
    "keywords": [
      "EVM-QuestBench",
      "代码生成",
      "执行评估",
      "快照隔离",
      "动态实例化",
      "模型评测"
    ],
    "changes": "按原图重建六栏及二十四张卡片。加粗标题，调整执行步骤间距，以五条跨栏连接符和十八条栏内连接符恢复顺序。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 84,
      "texts": 53,
      "drawio_edges": 23,
      "ppt_attached": 23,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/evm-quest/thumb.png",
      "reference": "figures/evm-quest/reference.png",
      "ppt": "figures/evm-quest/ppt.png",
      "drawing": "figures/evm-quest/drawio.png",
      "pptx": "figures/evm-quest/evm-quest.pptx",
      "drawio": "figures/evm-quest/evm-quest.drawio"
    },
    "palette": {
      "name": "金黄环境栏与浅蓝执行栏",
      "roles": [
        {
          "hex": "#FBFBFF",
          "role": "任务定义"
        },
        {
          "hex": "#F0F2FD",
          "role": "动态实例化"
        },
        {
          "hex": "#FFD963",
          "role": "环境设置"
        },
        {
          "hex": "#FAFDE3",
          "role": "模型交互"
        },
        {
          "hex": "#F0F5FB",
          "role": "执行与验证"
        },
        {
          "hex": "#FFFBF6",
          "role": "步骤卡片"
        },
        {
          "hex": "#D5D7F0",
          "role": "实例化步骤"
        },
        {
          "hex": "#E0E2F9",
          "role": "交互步骤"
        },
        {
          "hex": "#404040",
          "role": "终端底色"
        },
        {
          "hex": "#80340E",
          "role": "流程方向"
        },
        {
          "hex": "#ABABAB",
          "role": "轮廓"
        },
        {
          "hex": "#000000",
          "role": "标题与正文"
        },
        {
          "hex": "#FFFFFF",
          "role": "终端文字"
        },
        {
          "hex": "#BFBFBF",
          "role": "提示符底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFBF6",
          "pct": 23.092
        },
        {
          "hex": "#FFFFFF",
          "pct": 12.963
        },
        {
          "hex": "#F0F5FB",
          "pct": 9.485
        },
        {
          "hex": "#FFD963",
          "pct": 8.515
        },
        {
          "hex": "#FAFDE3",
          "pct": 8.461
        },
        {
          "hex": "#D5D7F0",
          "pct": 7.912
        },
        {
          "hex": "#FBFBFF",
          "pct": 5.138
        },
        {
          "hex": "#E0E2F9",
          "pct": 4.775
        },
        {
          "hex": "#F0F2FD",
          "pct": 4.036
        },
        {
          "hex": "#000000",
          "pct": 2.511
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "End-to-end evaluation pipeline of EVM-QuestBench.",
    "page_link": "index.html#evm-quest",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "emr",
    "name": "An illustration of the EMR architecture and the role of episodic memory.",
    "title": "Beyond Markovian Forgetfulness: Episodic Memory for Reasoning-Intensive Retrieval",
    "year": 2026,
    "authors": "Dohyeon Lee, Yeonseok Jeong, Seung-won Hwang",
    "edition": "ACL 2026 · Long Papers, pp. 37266–37280",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1728/",
    "pdf": "https://aclanthology.org/2026.acl-long.1728.pdf",
    "page": 4,
    "section": "§3.2.2 · Memory Read and Write Operations",
    "figure": "2",
    "type": "模块交互图",
    "layout": "左栏按时间列出查询与文档。右栏在同一高度列出累积记忆。横箭头表示写入，斜箭头经策略模型返回下一步状态。",
    "function": "演示检索过程中策略模型如何利用已有查询和文档编号决定下一步。每次写入新状态时保留此前的记录，三个时刻的记忆分别有一行、两行和三行。",
    "transfer": "可以分别移动三个状态、三组记忆表及两个策略模型。更新案例时，同步更改对应状态在后续记忆表中的重复内容。",
    "keywords": [
      "EMR",
      "情节记忆",
      "迭代检索",
      "状态转移",
      "策略模型",
      "查询优化"
    ],
    "changes": "重建三步状态、累计六行的记忆表和两次策略决策。将读写标记改为可编辑对象，对齐表格边界和箭头端点。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 133,
      "texts": 66,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/emr/thumb.png",
      "reference": "figures/emr/reference.png",
      "ppt": "figures/emr/ppt.png",
      "drawing": "figures/emr/drawio.png",
      "pptx": "figures/emr/emr.pptx",
      "drawio": "figures/emr/emr.drawio"
    },
    "palette": {
      "name": "浅蓝状态与浅红记忆",
      "roles": [
        {
          "hex": "#DCE6F1",
          "role": "状态区"
        },
        {
          "hex": "#F1DCDB",
          "role": "情节记忆区"
        },
        {
          "hex": "#94B3D6",
          "role": "步骤与字段名"
        },
        {
          "hex": "#D99593",
          "role": "记忆字段名"
        },
        {
          "hex": "#4F81BC",
          "role": "状态区标题和虚线轮廓"
        },
        {
          "hex": "#C0504D",
          "role": "记忆区标题和虚线轮廓"
        },
        {
          "hex": "#000000",
          "role": "文字与读写箭头"
        },
        {
          "hex": "#F1F2F1",
          "role": "策略模型"
        },
        {
          "hex": "#FFFFFF",
          "role": "图面底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F1DCDB",
          "pct": 46.584
        },
        {
          "hex": "#FFFFFF",
          "pct": 22.095
        },
        {
          "hex": "#DCE6F1",
          "pct": 17.711
        },
        {
          "hex": "#D99593",
          "pct": 3.57
        },
        {
          "hex": "#94B3D6",
          "pct": 2.667
        },
        {
          "hex": "#000000",
          "pct": 0.907
        },
        {
          "hex": "#F1F2F1",
          "pct": 0.789
        },
        {
          "hex": "#C0504D",
          "pct": 0.297
        },
        {
          "hex": "#4F81BC",
          "pct": 0.22
        },
        {
          "hex": "#908483",
          "pct": 0.146
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "An illustration of the EMR architecture and the role of episodic memory.",
    "page_link": "index.html#emr",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "nha-layers",
    "name": "Inter-Layer Hybrid in NHA.",
    "title": "Native Hybrid Attention for Efficient Sequence Modeling",
    "year": 2026,
    "authors": "Jusen Du, Jiaxi Hu, Tao Zhang, Weigao Sun, Yu Cheng",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.176/",
    "pdf": "https://aclanthology.org/2026.acl-long.176.pdf",
    "page": 4,
    "section": "§3.3 · Level 3: Inter-Layer Hybrid via Window Size Adjustment",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左侧按箭头从下向上读四层，向右对照每层记忆布局与窗口大小",
    "function": "说明同一层结构如何通过调整窗口大小，从线性循环网络过渡到层内混合，最终实现全注意力。",
    "transfer": "按行对齐网络层、记忆块和参数，保持层框尺寸一致，用颜色和方块数量展示配置差异。",
    "keywords": [
      "NHA",
      "注意力",
      "滑动窗口",
      "层间混合",
      "循环记忆",
      "Transformer",
      "模型深度",
      "立体记忆块"
    ],
    "changes": "原生形状分别绘制记忆块的三个可见面，按行分组。层间箭头与层框绑定。两版渐变过渡和分隔虚线的间距略有差别。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 87,
      "texts": 22,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/nha-layers/thumb.png",
      "reference": "figures/nha-layers/reference.png",
      "ppt": "figures/nha-layers/ppt.png",
      "drawing": "figures/nha-layers/drawio.png",
      "pptx": "figures/nha-layers/nha-layers.pptx",
      "drawio": "figures/nha-layers/nha-layers.drawio"
    },
    "palette": {
      "name": "陶土、灰紫与浅粉",
      "roles": [
        {
          "hex": "#6B6774",
          "role": "全注意力层与短期记忆"
        },
        {
          "hex": "#AE857E",
          "role": "线性循环层与长期记忆"
        },
        {
          "hex": "#A06F68",
          "role": "混合层的暖色端"
        },
        {
          "hex": "#BC9A93",
          "role": "长期记忆单元"
        },
        {
          "hex": "#DBCAC8",
          "role": "浅色记忆单元"
        },
        {
          "hex": "#89858E",
          "role": "短期记忆顶面"
        },
        {
          "hex": "#363636",
          "role": "记忆块轮廓"
        },
        {
          "hex": "#000000",
          "role": "层间传递与说明"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.961
        },
        {
          "hex": "#6B6774",
          "pct": 5.492
        },
        {
          "hex": "#AE857E",
          "pct": 3.913
        },
        {
          "hex": "#363636",
          "pct": 1.779
        },
        {
          "hex": "#6E6874",
          "pct": 1.602
        },
        {
          "hex": "#A06F68",
          "pct": 1.593
        },
        {
          "hex": "#A07067",
          "pct": 1.265
        },
        {
          "hex": "#BC9A93",
          "pct": 1.256
        },
        {
          "hex": "#89858E",
          "pct": 0.756
        },
        {
          "hex": "#000000",
          "pct": 0.695
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Inter-Layer Hybrid in NHA.",
    "page_link": "index.html#nha-layers",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "rrg-stages",
    "name": "RRG Pipeline with bias induced in each step.",
    "title": "Looking at Radiology Report Generation through a Causal Lens: A Survey",
    "year": 2026,
    "authors": "Satyam Kumar, Kaustubh Shivshankar Shejole, Pushpak Bhattacharyya",
    "edition": "ACL 2026 · Long Papers, pp. 4029–4057",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.186/",
    "pdf": "https://aclanthology.org/2026.acl-long.186.pdf",
    "page": 2,
    "section": "§2 · Origin of Bias in RRG",
    "figure": "1",
    "type": "技术路线图",
    "layout": "首行按时间顺序从左到右推进，虚线向下标出各自偏差。六条绿色支线汇合，部署阶段没有向下的偏差箭头。",
    "function": "展示放射学报告生成流程从采集到部署的七个阶段，将前六个阶段可能引入的偏差分别连接到共同的因果推断缓解策略。",
    "transfer": "可从上到下改写同一列的模块和偏差名称。移动列时同时选择阶段与偏差两组，底部的汇线和策略框可另行移动。",
    "keywords": [
      "RRG",
      "放射学报告生成",
      "偏差",
      "因果推断",
      "部署",
      "因果指标"
    ],
    "changes": "按论文图 1 恢复阶段文字分行、六条偏差虚线和共同策略入口，略增行距及线宽。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 55,
      "texts": 40,
      "drawio_edges": 19,
      "ppt_attached": 19,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/rrg-stages/thumb.png",
      "reference": "figures/rrg-stages/reference.png",
      "ppt": "figures/rrg-stages/ppt.png",
      "drawing": "figures/rrg-stages/drawio.png",
      "pptx": "figures/rrg-stages/rrg-stages.pptx",
      "drawio": "figures/rrg-stages/rrg-stages.drawio"
    },
    "palette": {
      "name": "紫色阶段、橙底红字偏差与绿色缓解策略",
      "roles": [
        {
          "hex": "#F4F4F4",
          "role": "阶段底色"
        },
        {
          "hex": "#4C0099",
          "role": "阶段名称"
        },
        {
          "hex": "#FFE6CC",
          "role": "偏差底色"
        },
        {
          "hex": "#CC0000",
          "role": "偏差名称"
        },
        {
          "hex": "#E4F0E4",
          "role": "策略底色"
        },
        {
          "hex": "#006600",
          "role": "缓解策略名称"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.888
        },
        {
          "hex": "#F4F4F4",
          "pct": 9.209
        },
        {
          "hex": "#FFE6CC",
          "pct": 7.319
        },
        {
          "hex": "#E4F0E4",
          "pct": 4.168
        },
        {
          "hex": "#CC0000",
          "pct": 0.607
        },
        {
          "hex": "#4C0099",
          "pct": 0.55
        },
        {
          "hex": "#006600",
          "pct": 0.407
        },
        {
          "hex": "#D7D7D7",
          "pct": 0.279
        },
        {
          "hex": "#828282",
          "pct": 0.14
        },
        {
          "hex": "#797979",
          "pct": 0.138
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "RRG Pipeline with bias induced in each step.",
    "page_link": "index.html#rrg-stages",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "dem-moe",
    "name": "The architecture of our DEM-MOE model.",
    "title": "Modeling Annotator Disagreement with Demographic-Aware Experts and Synthetic Perspectives",
    "year": 2026,
    "authors": "Yinuo Xu, Veronica Derricks, Allison Earl, David Jurgens",
    "edition": "ACL 2026 · Volume 1, Long Papers, pp. 41260–41294",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1914/",
    "pdf": "https://aclanthology.org/2026.acl-long.1914.pdf",
    "page": 4,
    "section": "§4 · DEM-MOE for Modeling Disagreement",
    "figure": "1",
    "type": "模型结构图",
    "layout": "左侧三条输入路径在拼接层汇合。中间两个标签代表专家池的首尾，省略号表示其他专家。右侧合并所选专家的输出。",
    "function": "DEM-MoE 拼接文本、人口属性和标注者嵌入，选择器按样本从共享专家中选出前 k 个，归一化后加权组合专家输出，得到单个评分。",
    "transfer": "调整专家数量时同步修改末项编号和 Top-k 说明。可移动选择器、单个专家或加权节点来改变两支路的间距。",
    "keywords": [
      "DEM-MoE",
      "混合专家",
      "标注者分歧",
      "主观任务",
      "Modern-BERT",
      "专家选择",
      "Top-k"
    ],
    "changes": "按原图重建三路拼接、选择器、两个专家标签与加权输出。扩大编码器圆形以容纳名称，去除误加的黑描边。简化图标并下移选择器卡片以避开文字。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 75,
      "texts": 26,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dem-moe/thumb.png",
      "reference": "figures/dem-moe/reference.png",
      "ppt": "figures/dem-moe/ppt.png",
      "drawing": "figures/dem-moe/drawio.png",
      "pptx": "figures/dem-moe/dem-moe.pptx",
      "drawio": "figures/dem-moe/dem-moe.drawio"
    },
    "palette": {
      "name": "浅黄文本、蓝粉嵌入与青紫路由",
      "roles": [
        {
          "hex": "#FFF2D8",
          "role": "输入文本"
        },
        {
          "hex": "#FFDCA5",
          "role": "文本编码器和末位专家"
        },
        {
          "hex": "#ECF4FF",
          "role": "人口属性嵌入"
        },
        {
          "hex": "#FFD8D8",
          "role": "标注者嵌入"
        },
        {
          "hex": "#E2F9E2",
          "role": "拼接层"
        },
        {
          "hex": "#D6F9F4",
          "role": "专家选择器"
        },
        {
          "hex": "#FFD5F4",
          "role": "首位专家"
        },
        {
          "hex": "#DDDDFF",
          "role": "加权组合"
        },
        {
          "hex": "#F3D8FF",
          "role": "最终评分"
        },
        {
          "hex": "#394049",
          "role": "路径和标签"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 73.492
        },
        {
          "hex": "#F3D8FF",
          "pct": 3.149
        },
        {
          "hex": "#DDDDFF",
          "pct": 2.81
        },
        {
          "hex": "#D6F9F4",
          "pct": 2.555
        },
        {
          "hex": "#FFDCA5",
          "pct": 2.249
        },
        {
          "hex": "#FFF2D8",
          "pct": 1.84
        },
        {
          "hex": "#FFD8D8",
          "pct": 1.821
        },
        {
          "hex": "#ECF4FF",
          "pct": 1.777
        },
        {
          "hex": "#E2F9E2",
          "pct": 1.438
        },
        {
          "hex": "#FFD5F4",
          "pct": 1.32
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of our DEM-MOE model.",
    "page_link": "index.html#dem-moe",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "umcts",
    "name": "Uncertainty-aware MCTS Framework for Optimization Problem Solving.",
    "title": "Uncertainty-Aware Test-Time Search for Optimization Problem Solving",
    "year": 2026,
    "authors": "Linlin Yu, Xujiang Zhao, Dong Li, Yanchi Liu, Wei Cheng, Zhengzhang Chen, Chen Zhao, Feng Chen, Haifeng Chen",
    "edition": "ACL 2026 · Volume 1, Long Papers, pp. 42658–42669",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1975/",
    "pdf": "https://aclanthology.org/2026.acl-long.1975.pdf",
    "page": 4,
    "section": "§3.2 · MCTS for Optimization Formulation",
    "figure": "2",
    "type": "算法机制图",
    "layout": "从左到右四个阶段，上排为说明，中排为树，下方为剪枝、模拟和反馈规则。",
    "function": "沿搜索树选择叶节点并扩展，按语义等价性和先验策略剪枝。模拟到终点后评估可行性、价值和不确定性，再沿路径反向更新，用反馈引导下一次扩展。",
    "transfer": "按组移动圆形状态及文字。调整最后一棵树的高亮路径时，检查反向箭头和指向扩展说明的虚线。",
    "keywords": [
      "UMCTS",
      "树搜索",
      "不确定性",
      "优化建模",
      "剪枝",
      "反向传播"
    ],
    "changes": "依据原页补齐四个阶段标题和说明，重绘四棵树。阶段间改用实心箭头，反馈改用直角虚线以避开节点，说明统一字重。补充来源和许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 168,
      "texts": 68,
      "drawio_edges": 38,
      "ppt_attached": 38,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/umcts/thumb.png",
      "reference": "figures/umcts/reference.png",
      "ppt": "figures/umcts/ppt.png",
      "drawing": "figures/umcts/drawio.png",
      "pptx": "figures/umcts/umcts.pptx",
      "drawio": "figures/umcts/umcts.drawio"
    },
    "palette": {
      "name": "灰阶搜索树与红色指令节点",
      "roles": [
        {
          "hex": "#EDEDED",
          "role": "常规搜索状态"
        },
        {
          "hex": "#FF3434",
          "role": "更新后引导下一次扩展的指令节点"
        },
        {
          "hex": "#000000",
          "role": "选中路径与反向传播"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 87.855
        },
        {
          "hex": "#EDEDED",
          "pct": 3.492
        },
        {
          "hex": "#000000",
          "pct": 1.884
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.232
        },
        {
          "hex": "#434343",
          "pct": 0.148
        },
        {
          "hex": "#656565",
          "pct": 0.138
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.135
        },
        {
          "hex": "#999999",
          "pct": 0.113
        },
        {
          "hex": "#767676",
          "pct": 0.106
        },
        {
          "hex": "#FF3434",
          "pct": 0.094
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Uncertainty-aware MCTS Framework for Optimization Problem Solving.",
    "page_link": "index.html#umcts",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "leaf-model",
    "name": "leaf model architecture.",
    "title": "LEAF: Knowledge Distillation of Text Embedding Models with Teacher-Aligned Representations",
    "year": 2026,
    "authors": "Robin Vujanic, Thomas Rückstieß",
    "edition": "ACL 2026 · Long Papers, pp. 43362–43383",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.2008/",
    "pdf": "https://aclanthology.org/2026.acl-long.2008.pdf",
    "page": 4,
    "section": "§3 · Approach",
    "figure": "3",
    "type": "模型结构图",
    "layout": "从左至右，五个方框依次对应分词器、Transformer 骨干、均值池化、线性层与归一化。输入、词元序列与输出向量标在箭头上方。",
    "function": "说明 leaf 如何把文本编码为向量。骨干网络的输出先作均值池化，再投影到教师模型的维度，最后归一化。",
    "transfer": "移动任意阶段时可保留前后连接。符号与上下标可以单独改字，替换池化方式时也需修改括号中的说明。",
    "keywords": [
      "LEAF",
      "知识蒸馏",
      "文本嵌入",
      "均值池化",
      "线性投影",
      "归一化"
    ],
    "changes": "重建五个方框和首尾变量组，改用两端原生箭头。分开排版三个下标和投影上标，留出行距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 23,
      "texts": 16,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/leaf-model/thumb.png",
      "reference": "figures/leaf-model/reference.png",
      "ppt": "figures/leaf-model/ppt.png",
      "drawing": "figures/leaf-model/drawio.png",
      "pptx": "figures/leaf-model/leaf-model.pptx",
      "drawio": "figures/leaf-model/leaf-model.drawio"
    },
    "palette": {
      "name": "黑白单线结构图",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、标签、方框轮廓和连接线"
        },
        {
          "hex": "#FFFFFF",
          "role": "方框内部及画布"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 94.488
        },
        {
          "hex": "#000000",
          "pct": 1.361
        },
        {
          "hex": "#323232",
          "pct": 0.355
        },
        {
          "hex": "#898989",
          "pct": 0.34
        },
        {
          "hex": "#DEDEDE",
          "pct": 0.127
        },
        {
          "hex": "#CDCDCD",
          "pct": 0.124
        },
        {
          "hex": "#626262",
          "pct": 0.083
        },
        {
          "hex": "#C4C4C4",
          "pct": 0.061
        },
        {
          "hex": "#838383",
          "pct": 0.058
        },
        {
          "hex": "#E2E2E2",
          "pct": 0.058
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "leaf model architecture.",
    "page_link": "index.html#leaf-model",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "eavae-prompt",
    "name": "The architecture of unified generator with hybrid prompting mechanism.",
    "title": "Explainable Disentangled Representation Learning for Generalizable Authorship Attribution in the Era of Generative AI",
    "year": 2026,
    "authors": "Hieu Man, Van-Cuong Pham, Nghia Trung Ngo, Franck Dernoncourt, Thien Huu Nguyen",
    "edition": "ACL 2026 · Long Papers, pp. 43592–43604",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.2018/",
    "pdf": "https://aclanthology.org/2026.acl-long.2018.pdf",
    "page": 4,
    "section": "§2.3.3 · Generator with Hybrid Prompting",
    "figure": "3",
    "type": "模型结构图",
    "layout": "从下向上读。图中第 3 和第 5 个位置先标红。右侧两份表示进入替换模块后，这两个位置变绿，其余三个蓝色位置保持不变。",
    "function": "展示 EAVAE 如何将风格和内容表示填入提示中的占位符，由同一个生成器输出带解释的标签或重构输入。",
    "transfer": "可单独改动词元方块和两侧说明。改变占位符的位置时，同时调整替换前后的两排颜色。",
    "keywords": [
      "EAVAE",
      "混合提示",
      "风格与内容解耦",
      "占位符",
      "文本生成",
      "作者归属"
    ],
    "changes": "依据出版页重建两排词元、右侧输入与生成器，绑定七条箭头。加高输出框，为第二行文字留出间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 33,
      "texts": 13,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/eavae-prompt/thumb.png",
      "reference": "figures/eavae-prompt/reference.png",
      "ppt": "figures/eavae-prompt/ppt.png",
      "drawing": "figures/eavae-prompt/drawio.png",
      "pptx": "figures/eavae-prompt/eavae-prompt.pptx",
      "drawio": "figures/eavae-prompt/eavae-prompt.drawio"
    },
    "palette": {
      "name": "蓝色提示、橙色生成器与红绿占位符对照",
      "roles": [
        {
          "hex": "#FFE6CC",
          "role": "嵌入层与生成器"
        },
        {
          "hex": "#D9E7FB",
          "role": "输入、输出与保留的词元"
        },
        {
          "hex": "#B0DDF0",
          "role": "替换前的嵌入序列"
        },
        {
          "hex": "#B0E3E6",
          "role": "混合后的嵌入序列"
        },
        {
          "hex": "#F7CDCC",
          "role": "原始占位符"
        },
        {
          "hex": "#D5E7D4",
          "role": "风格与内容表示"
        },
        {
          "hex": "#E1D5E7",
          "role": "替换操作"
        },
        {
          "hex": "#FFF1CC",
          "role": "右侧表示输入框"
        },
        {
          "hex": "#000000",
          "role": "正文和箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.018
        },
        {
          "hex": "#FFE6CC",
          "pct": 12.164
        },
        {
          "hex": "#D9E7FB",
          "pct": 6.054
        },
        {
          "hex": "#D5E7D4",
          "pct": 1.283
        },
        {
          "hex": "#B0DDF0",
          "pct": 1.224
        },
        {
          "hex": "#B0E3E6",
          "pct": 1.192
        },
        {
          "hex": "#E1D5E7",
          "pct": 0.936
        },
        {
          "hex": "#F7CDCC",
          "pct": 0.632
        },
        {
          "hex": "#FFF1CC",
          "pct": 0.586
        },
        {
          "hex": "#000000",
          "pct": 0.409
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of unified generator with hybrid prompting mechanism.",
    "page_link": "index.html#eavae-prompt",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "gmoe",
    "name": "Overview of the proposed GMoE architecture.",
    "title": "GMoE: Global Mixture of Experts with Logit Propagation",
    "year": 2026,
    "authors": "Geonwoo Hong, Taehwan Kim",
    "edition": "ACL 2026 · Long Papers, pp. 44599–44614",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.2065/",
    "pdf": "https://aclanthology.org/2026.acl-long.2065.pdf",
    "page": 2,
    "section": "§3.2 · Global Mixture of Experts",
    "figure": "1",
    "type": "模型结构图",
    "layout": "先看上方灰线的分流和相加，再沿蓝线查看上一层分数如何经过停止梯度的投影，最后沿紫线查看 GRU 的跨层递推。灰蓝交叉处没有分支。",
    "function": "展示相邻两层如何同时传递隐藏表示、路由分数与路由器隐状态。每层将选中的全局专家输出与该层局部专家的输出相加。",
    "transfer": "可分别改动每一层的专家、路由头与状态符号。上下标与主符号独立可编辑，移动时选中整个模块即可。",
    "keywords": [
      "GMoE",
      "混合专家",
      "GRU",
      "路由分数",
      "停止梯度",
      "局部专家",
      "全局专家"
    ],
    "changes": "核实出版页并补齐截断图注，分离变量的上下标，恢复加法节点和三个通道。使用原生虚线、箭头和分支点。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 76,
      "texts": 43,
      "drawio_edges": 31,
      "ppt_attached": 31,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gmoe/thumb.png",
      "reference": "figures/gmoe/reference.png",
      "ppt": "figures/gmoe/ppt.png",
      "drawing": "figures/gmoe/drawio.png",
      "pptx": "figures/gmoe/gmoe.pptx",
      "drawio": "figures/gmoe/gmoe.drawio"
    },
    "palette": {
      "name": "灰蓝紫三路连线与浅绿、粉红专家模块",
      "roles": [
        {
          "hex": "#747474",
          "role": "隐藏表示"
        },
        {
          "hex": "#0070C0",
          "role": "路由分数"
        },
        {
          "hex": "#7030A0",
          "role": "路由器隐状态"
        },
        {
          "hex": "#B4E5A2",
          "role": "局部专家"
        },
        {
          "hex": "#FF9F9F",
          "role": "全局专家"
        },
        {
          "hex": "#96DCF8",
          "role": "路由与投影"
        },
        {
          "hex": "#FFE38B",
          "role": "门控循环单元"
        },
        {
          "hex": "#E59EDD",
          "role": "路由器状态"
        },
        {
          "hex": "#C4C4C4",
          "role": "隐藏状态和加法"
        },
        {
          "hex": "#BFBFBF",
          "role": "层与图例框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.944
        },
        {
          "hex": "#FF9F9F",
          "pct": 2.581
        },
        {
          "hex": "#96DCF8",
          "pct": 2.564
        },
        {
          "hex": "#FFE38B",
          "pct": 2.107
        },
        {
          "hex": "#B4E5A2",
          "pct": 1.551
        },
        {
          "hex": "#C4C4C4",
          "pct": 1.281
        },
        {
          "hex": "#747474",
          "pct": 1.143
        },
        {
          "hex": "#E59EDD",
          "pct": 1.124
        },
        {
          "hex": "#0070C0",
          "pct": 0.947
        },
        {
          "hex": "#000000",
          "pct": 0.818
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the proposed GMoE architecture.",
    "page_link": "index.html#gmoe",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "scl-slt",
    "name": "Overview of the SCL-SLT pipeline.",
    "title": "Selective Contrastive Learning For Gloss Free Sign Language Translation",
    "year": 2026,
    "authors": "Chang Hao Lai, Rui Zhao, Xuewen Zhong, Jinsong Su, Yidong Chen",
    "edition": "ACL 2026 · Long Papers, pp. 45648–45660",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.2116/",
    "pdf": "https://aclanthology.org/2026.acl-long.2116.pdf",
    "page": 4,
    "section": "§3 · Method · Pair Selection and Selective Contrastive Learning",
    "figure": "5",
    "type": "技术路线图",
    "layout": "从左到右依次放置数据、训练步骤、参考网络、筛选步骤、样本对、翻译训练与最终网络。三列浅蓝卡片说明操作。",
    "function": "说明无手语词标注的手语翻译训练。用视频与文本训练参考模型，按训练期间的相似度变化筛选负样本对，再用选中的样本对训练手语翻译模型。",
    "transfer": "按七组移动，编辑各步骤时保留左右箭头。两张网络示意图内部使用独立圆形和连接线，整体移动模型组可同时移动端口。",
    "keywords": [
      "SCL-SLT",
      "手语翻译",
      "对比学习",
      "视频文本",
      "负样本筛选",
      "课程学习"
    ],
    "changes": "重建三个步骤和六条主箭头，补齐两个网络内共四十条线。统一框高、步骤编号间距与文字留白，用带端点的连接符替代粗块箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 134,
      "texts": 29,
      "drawio_edges": 46,
      "ppt_attached": 46,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/scl-slt/thumb.png",
      "reference": "figures/scl-slt/reference.png",
      "ppt": "figures/scl-slt/ppt.png",
      "drawing": "figures/scl-slt/drawio.png",
      "pptx": "figures/scl-slt/scl-slt.pptx",
      "drawio": "figures/scl-slt/scl-slt.drawio"
    },
    "palette": {
      "name": "浅蓝步骤与黄红样本标记",
      "roles": [
        {
          "hex": "#D9E7FB",
          "role": "训练与筛选步骤"
        },
        {
          "hex": "#6B8EBE",
          "role": "步骤轮廓"
        },
        {
          "hex": "#F7CDCC",
          "role": "选中样本对"
        },
        {
          "hex": "#DF161C",
          "role": "选中样本外框"
        },
        {
          "hex": "#FFF1CC",
          "role": "视频文本数据"
        },
        {
          "hex": "#FFA500",
          "role": "数据入口外框"
        },
        {
          "hex": "#4B7EAD",
          "role": "参考网络"
        },
        {
          "hex": "#487BAA",
          "role": "翻译模型输出层"
        },
        {
          "hex": "#6F7F8B",
          "role": "网络框与连线"
        },
        {
          "hex": "#000000",
          "role": "主流程和文字"
        },
        {
          "hex": "#61AB62",
          "role": "翻译模型输入层"
        },
        {
          "hex": "#E37B36",
          "role": "翻译模型中间层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 58.485
        },
        {
          "hex": "#D9E7FB",
          "pct": 23.368
        },
        {
          "hex": "#000000",
          "pct": 2.596
        },
        {
          "hex": "#F7CDCC",
          "pct": 2.075
        },
        {
          "hex": "#FFF1CC",
          "pct": 2.037
        },
        {
          "hex": "#6B8EBE",
          "pct": 0.814
        },
        {
          "hex": "#FEFEFD",
          "pct": 0.692
        },
        {
          "hex": "#FFA500",
          "pct": 0.599
        },
        {
          "hex": "#DF161C",
          "pct": 0.583
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.381
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the SCL-SLT pipeline.",
    "page_link": "index.html#scl-slt",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "proxy-explanation",
    "name": "The workflow for leveraging proxy explanations from budget-friendly models to reduce the cost of explaining expensive LLMs.",
    "title": "Revitalizing Black-Box Interpretability: Actionable Interpretability for LLMs via Proxy Models",
    "year": 2026,
    "authors": "Junhao Liu, Haonan Yu, Zhenyu Yan, Xin Zhang",
    "edition": "ACL 2026 · Long Papers, pp. 4806–4844",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.220/",
    "pdf": "https://aclanthology.org/2026.acl-long.220.pdf",
    "page": 3,
    "section": "§3 · Proxy Explanation Framework",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左侧输入一分为二。上方虚线经过目标模型，下方实线经过较小的模型。两路在用户处汇合，右边并列三种操作。",
    "function": "对比直接向目标模型获取局部解释与借助低成本模型生成代理解释的过程，展示用户如何利用解释预测、干预和优化目标模型。",
    "transfer": "适合对比两种代价不同的方法。替换模型、解释框和操作文字时，保留上下两路的虚实线区别和同一目标模型的顶部连线。",
    "keywords": [
      "Proxy Explanation",
      "大语言模型",
      "局部解释",
      "代理模型",
      "可解释性",
      "模型优化"
    ],
    "changes": "将输入、模型、局部解释和用户分组，重绘人物和模型三面。调整留白、虚线节距及箭头，保留模型大小关系和三条操作路径。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 39,
      "texts": 12,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proxy-explanation/thumb.png",
      "reference": "figures/proxy-explanation/reference.png",
      "ppt": "figures/proxy-explanation/ppt.png",
      "drawing": "figures/proxy-explanation/drawio.png",
      "pptx": "figures/proxy-explanation/proxy-explanation.pptx",
      "drawio": "figures/proxy-explanation/proxy-explanation.drawio"
    },
    "palette": {
      "name": "蓝色输入与深灰模型",
      "roles": [
        {
          "hex": "#4471C4",
          "role": "输入与成本下降标记"
        },
        {
          "hex": "#002060",
          "role": "模型和输入标签"
        },
        {
          "hex": "#172B51",
          "role": "输入及模型轮廓"
        },
        {
          "hex": "#181717",
          "role": "模型正面与解释框"
        },
        {
          "hex": "#444444",
          "role": "模型顶面"
        },
        {
          "hex": "#131212",
          "role": "模型侧面"
        },
        {
          "hex": "#000000",
          "role": "操作、用户与路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 89.492
        },
        {
          "hex": "#181717",
          "pct": 2.783
        },
        {
          "hex": "#000000",
          "pct": 2.273
        },
        {
          "hex": "#4471C4",
          "pct": 0.666
        },
        {
          "hex": "#444444",
          "pct": 0.568
        },
        {
          "hex": "#131212",
          "pct": 0.379
        },
        {
          "hex": "#002060",
          "pct": 0.348
        },
        {
          "hex": "#172B51",
          "pct": 0.265
        },
        {
          "hex": "#888888",
          "pct": 0.136
        },
        {
          "hex": "#646464",
          "pct": 0.127
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The workflow for leveraging proxy explanations from budget-friendly models to reduce the cost of explaining expensive LLMs.",
    "page_link": "index.html#proxy-explanation",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "imreasoner",
    "name": "ImReasoner inference algorithm flowchart.",
    "title": "ImReasoner: Improving Memory-based Language Models for Reasoning-in-a-Haystack Tasks",
    "year": 2026,
    "authors": "Ching-Yun Ko, Payel Das, Sihui Dai, Georgios Kollias, Subhajit Chaudhury, Aurelie C. Lozano, Pin-Yu Chen",
    "edition": "ACL 2026 · Volume 1, Long Papers, pp. 606–622",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.26/",
    "pdf": "https://aclanthology.org/2026.acl-long.26.pdf",
    "page": 5,
    "section": "§2.3.4 · Inference algorithms and complexity analysis",
    "figure": "2",
    "type": "推理流程图",
    "layout": "左侧初始化，中下方过滤并写回，右上方进行多跳判断，右下方输出答案。",
    "function": "先为查询和上下文编码并写入记忆。读取查询后，可筛选相关上下文、重新编码再写回。随后选取支持上下文。若仍需推理，更新查询并再次读取，否则用提示和已收集的支持集解码答案。",
    "transfer": "可以分别修改两个判断条件，沿 Yes 和 No 分支移动处理框。读取节点的三个入口各有独立连接。",
    "keywords": [
      "ImReasoner",
      "记忆增强",
      "多跳推理",
      "上下文筛选",
      "时序编码",
      "条件分支"
    ],
    "changes": "按论文页独立重绘，补回编码框中的上下文、初始空集及支持集公式。分开两路写回后的读取端点，恢复过滤和多跳的条件分支。补充论文出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 53,
      "texts": 40,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/imreasoner/thumb.png",
      "reference": "figures/imreasoner/reference.png",
      "ppt": "figures/imreasoner/ppt.png",
      "drawing": "figures/imreasoner/drawio.png",
      "pptx": "figures/imreasoner/imreasoner.pptx",
      "drawio": "figures/imreasoner/imreasoner.drawio"
    },
    "palette": {
      "name": "淡紫步骤框与橙色判断节点",
      "roles": [
        {
          "hex": "#D6E8D4",
          "role": "开始节点"
        },
        {
          "hex": "#ECECFF",
          "role": "编码、读写和计算步骤"
        },
        {
          "hex": "#FFC5AF",
          "role": "条件判断"
        },
        {
          "hex": "#F5F5F5",
          "role": "记忆初始化区"
        },
        {
          "hex": "#FFF6DA",
          "role": "读取、选择和更新查询"
        },
        {
          "hex": "#EFF7FE",
          "role": "过滤后重新编码和写回"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 36.7
        },
        {
          "hex": "#FFF6DA",
          "pct": 14.819
        },
        {
          "hex": "#ECECFF",
          "pct": 14.612
        },
        {
          "hex": "#F5F5F5",
          "pct": 12.372
        },
        {
          "hex": "#EFF7FE",
          "pct": 6.566
        },
        {
          "hex": "#FFC5AF",
          "pct": 2.067
        },
        {
          "hex": "#D6E8D4",
          "pct": 0.312
        },
        {
          "hex": "#EBEBFE",
          "pct": 0.161
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.14
        },
        {
          "hex": "#F2F1F4",
          "pct": 0.115
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "ImReasoner inference algorithm flowchart.",
    "page_link": "index.html#imreasoner",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "ifeval-plus",
    "name": "Conceptual Illustration of the Augmentation-Filtering Data Curation Pipeline.",
    "title": "Revisiting the Reliability of Language Models in Instruction-Following",
    "year": 2026,
    "authors": "Jianshuo Dong, Yutong Zhang, Liu Yan, Zhenyu Zhong, Tao Wei, Chao Zhang, Han Qiu",
    "edition": "ACL 2026 · Long Papers, pp. 7784–7812",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.354/",
    "pdf": "https://aclanthology.org/2026.acl-long.354.pdf",
    "page": 4,
    "section": "§3 · Curating Cousin Prompts At Scale",
    "figure": "4",
    "type": "数据处理流程图",
    "layout": "沿三行从左到右读。改写和添加干扰项沿用原评测配置，重设约束或任务后要调整配置。三路变体都要检查有效性。",
    "function": "展示 IFEval++ 如何从同一提示构造三类变体，并检查这些变体能否用于评测。",
    "transfer": "可替换三种处理方式与各自的评测规则。用强调色突出需要调整的步骤，保留右侧共用的检查模块。",
    "keywords": [
      "IFEval++",
      "指令遵循",
      "提示变体",
      "数据增强",
      "有效性检查",
      "三路分支"
    ],
    "changes": "按出版页恢复浅绿圆角底板。将分支、合流及判定路径绘为 15 条原生连接线，调整双色文字间距，统一判定圆直径。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 29,
      "texts": 16,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ifeval-plus/thumb.png",
      "reference": "figures/ifeval-plus/reference.png",
      "ppt": "figures/ifeval-plus/ppt.png",
      "drawing": "figures/ifeval-plus/drawio.png",
      "pptx": "figures/ifeval-plus/ifeval-plus.pptx",
      "drawio": "figures/ifeval-plus/ifeval-plus.drawio"
    },
    "palette": {
      "name": "浅绿底板、浅橙操作框与紫色调整标记",
      "roles": [
        {
          "hex": "#ECF5EF",
          "role": "底板与判定圆"
        },
        {
          "hex": "#F7E9D5",
          "role": "三种变换"
        },
        {
          "hex": "#F2F2F2",
          "role": "评测配置"
        },
        {
          "hex": "#F2F3F7",
          "role": "有效性检查"
        },
        {
          "hex": "#7030A0",
          "role": "调整评测配置"
        },
        {
          "hex": "#042433",
          "role": "输入和变换框轮廓"
        },
        {
          "hex": "#FFFFFF",
          "role": "提示框"
        },
        {
          "hex": "#000000",
          "role": "正文、判定和连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#ECF5EF",
          "pct": 47.501
        },
        {
          "hex": "#FFFFFF",
          "pct": 13.108
        },
        {
          "hex": "#F2F3F7",
          "pct": 10.837
        },
        {
          "hex": "#F2F2F2",
          "pct": 9.526
        },
        {
          "hex": "#F7E9D5",
          "pct": 9.466
        },
        {
          "hex": "#000000",
          "pct": 3.393
        },
        {
          "hex": "#042433",
          "pct": 0.935
        },
        {
          "hex": "#CCD4CF",
          "pct": 0.218
        },
        {
          "hex": "#CDD9D6",
          "pct": 0.192
        },
        {
          "hex": "#505050",
          "pct": 0.151
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Conceptual Illustration of the Augmentation-Filtering Data Curation Pipeline.",
    "page_link": "index.html#ifeval-plus",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "capc-corpus",
    "name": "Workflow for Corpus Creation",
    "title": "CAPC-CG: A Large-Scale, Expert-Directed LLM-Annotated Corpus of Adaptive Policy Communication in China",
    "year": 2026,
    "authors": "Bolun Sun, Charles Chang, Yuen Yuen Ang, Ruotong Mu, Yuchen Xu, Zhengxin Zhang, Pingxu Hao",
    "edition": "ACL 2026 · Long Papers, pp. 944–966",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.42/",
    "pdf": "https://aclanthology.org/2026.acl-long.42.pdf",
    "page": 3,
    "section": "§3 · Corpus Creation and Structure",
    "figure": "1",
    "type": "技术路线图",
    "layout": "上排从左向右，中间两框通过上下两个方向相反的箭头形成回路。定稿后从右侧转到下排，向左推进。",
    "function": "展示政策语料库的创建过程。标注人员经培训后先做小规模编码，反复校准规则。规则定稿后标注主数据与补充数据，交叉核查后用于训练与评估。",
    "transfer": "按步骤整体移动框和文字。替换训练集名称时保留从规则定稿到主数据的向下连线，以及校准返回编码的上方回路。",
    "keywords": [
      "CAPC-CG",
      "语料库",
      "标注规则",
      "交叉核查",
      "数据集构建"
    ],
    "changes": "恢复九个步骤和双向校准回路，弧线改为折线。将原图末框的 Trainging 更正为 Training，保留原图注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 31,
      "texts": 22,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/capc-corpus/thumb.png",
      "reference": "figures/capc-corpus/reference.png",
      "ppt": "figures/capc-corpus/ppt.png",
      "drawing": "figures/capc-corpus/drawio.png",
      "pptx": "figures/capc-corpus/capc-corpus.pptx",
      "drawio": "figures/capc-corpus/capc-corpus.drawio"
    },
    "palette": {
      "name": "浅蓝到深蓝的语料创建阶段",
      "roles": [
        {
          "hex": "#EDF5FF",
          "role": "手册与培训"
        },
        {
          "hex": "#CFE4FF",
          "role": "编码与校准"
        },
        {
          "hex": "#6DB1FF",
          "role": "标注与核查"
        },
        {
          "hex": "#1071E5",
          "role": "训练与评估"
        },
        {
          "hex": "#3A414A",
          "role": "流程箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 58.7
        },
        {
          "hex": "#6DB1FF",
          "pct": 11.358
        },
        {
          "hex": "#CFE4FF",
          "pct": 9.909
        },
        {
          "hex": "#EDF5FF",
          "pct": 6.816
        },
        {
          "hex": "#1071E5",
          "pct": 3.259
        },
        {
          "hex": "#F8F8F8",
          "pct": 0.268
        },
        {
          "hex": "#6A6A6A",
          "pct": 0.188
        },
        {
          "hex": "#5C5C5C",
          "pct": 0.185
        },
        {
          "hex": "#434A53",
          "pct": 0.116
        },
        {
          "hex": "#C7DBF6",
          "pct": 0.113
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow for Corpus Creation",
    "page_link": "index.html#capc-corpus",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "capc-labels",
    "name": "Two-Round Labeling Workflow",
    "title": "CAPC-CG: A Large-Scale, Expert-Directed LLM-Annotated Corpus of Adaptive Policy Communication in China",
    "year": 2026,
    "authors": "Bolun Sun, Charles Chang, Yuen Yuen Ang, Ruotong Mu, Yuchen Xu, Zhengxin Zhang, Pingxu Hao",
    "edition": "ACL 2026 · Long Papers, pp. 944–966",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.42/",
    "pdf": "https://aclanthology.org/2026.acl-long.42.pdf",
    "page": 5,
    "section": "§3.2 · Annotation Scheme and Process · Two-Round Labeling Workflow",
    "figure": "3",
    "type": "数据处理流程图",
    "layout": "左侧输入进入浅绿色一级区。上下两路直达结束菱形，中间一路进入青色二级区，经五类判别后结束。",
    "function": "按段落进行两轮标注。中性 N 与禁止 R 直接结束，肯定 W 进入第二轮。第二轮区分授权、灵活、模糊和施压，难以确定时标 U。",
    "transfer": "各字母与底圆成组。移动分支时分别核对 N、W、R 的去向，U 表示无法确定，不能当成独立的最终训练类别。",
    "keywords": [
      "CAPC-CG",
      "段落分类",
      "标注规范",
      "两轮标注",
      "决策流程"
    ],
    "changes": "重建两级底板、八个类别圆与三组括线，用直角连接替代圆角路径，保留第二轮的 U 和全部分支。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 34,
      "texts": 13,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/capc-labels/thumb.png",
      "reference": "figures/capc-labels/reference.png",
      "ppt": "figures/capc-labels/ppt.png",
      "drawing": "figures/capc-labels/drawio.png",
      "pptx": "figures/capc-labels/capc-labels.pptx",
      "drawio": "figures/capc-labels/capc-labels.drawio"
    },
    "palette": {
      "name": "绿青分区与八类标签",
      "roles": [
        {
          "hex": "#E3FAE3",
          "role": "一级区域"
        },
        {
          "hex": "#D7FAF5",
          "role": "二级区域"
        },
        {
          "hex": "#00C2A8",
          "role": "段落入口"
        },
        {
          "hex": "#6DB1FF",
          "role": "结束"
        },
        {
          "hex": "#000000",
          "role": "授权 B 与轮廓"
        },
        {
          "hex": "#3A414A",
          "role": "灵活 C 与层级名"
        },
        {
          "hex": "#FFF7A1",
          "role": "施压 Y"
        },
        {
          "hex": "#FBF0FF",
          "role": "待定 U"
        },
        {
          "hex": "#E81313",
          "role": "禁止 R"
        },
        {
          "hex": "#979EA8",
          "role": "模糊 G"
        },
        {
          "hex": "#CFE4FF",
          "role": "中性 N"
        },
        {
          "hex": "#FFFFFF",
          "role": "肯定 W 与深底文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 48.638
        },
        {
          "hex": "#E3FAE3",
          "pct": 20.48
        },
        {
          "hex": "#D7FAF5",
          "pct": 19.139
        },
        {
          "hex": "#00C2A8",
          "pct": 1.555
        },
        {
          "hex": "#6DB1FF",
          "pct": 1.15
        },
        {
          "hex": "#000000",
          "pct": 0.83
        },
        {
          "hex": "#3A414A",
          "pct": 0.482
        },
        {
          "hex": "#FFF7A1",
          "pct": 0.432
        },
        {
          "hex": "#FBF0FF",
          "pct": 0.425
        },
        {
          "hex": "#E81313",
          "pct": 0.423
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Two-Round Labeling Workflow",
    "page_link": "index.html#capc-labels",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "capc-segment",
    "name": "Segmentation Workflow",
    "title": "CAPC-CG: A Large-Scale, Expert-Directed LLM-Annotated Corpus of Adaptive Policy Communication in China",
    "year": 2026,
    "authors": "Bolun Sun, Charles Chang, Yuen Yuen Ang, Ruotong Mu, Yuchen Xu, Zhengxin Zhang, Pingxu Hao",
    "edition": "ACL 2026 · Long Papers, pp. 944–966",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.42/",
    "pdf": "https://aclanthology.org/2026.acl-long.42.pdf",
    "page": 14,
    "section": "Appendix C.3 · Pipeline Workflow",
    "figure": "8",
    "type": "数据处理流程图",
    "layout": "左列三个文件由虚线串联。右列上半为预处理和接口调用，下半为解析与切分。黄色菱形独立指向中间文件。",
    "function": "第一阶段预处理文档并调用批量接口，结合模型输出和本地重建形成带标记文档。第二阶段解析标记并用启发式脚本分段，输出分段文件。",
    "transfer": "文件名可独立编辑。调整步骤时保持两条虚线和实线分离，保留右侧本地重建到左侧标记文件的方向。",
    "keywords": [
      "CAPC-CG",
      "文档分段",
      "批处理",
      "预处理",
      "启发式分割"
    ],
    "changes": "重建三个文件、六个处理节点和本地重建菱形，保留两条虚线文件关系，将两处阶段名移至实线正上方。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 24,
      "texts": 14,
      "drawio_edges": 11,
      "ppt_attached": 11,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/capc-segment/thumb.png",
      "reference": "figures/capc-segment/reference.png",
      "ppt": "figures/capc-segment/ppt.png",
      "drawing": "figures/capc-segment/drawio.png",
      "pptx": "figures/capc-segment/capc-segment.pptx",
      "drawio": "figures/capc-segment/capc-segment.drawio"
    },
    "palette": {
      "name": "蓝色文件、青绿处理与黄色本地重建",
      "roles": [
        {
          "hex": "#CFE4FF",
          "role": "标记文件"
        },
        {
          "hex": "#6DB1FF",
          "role": "分段文件"
        },
        {
          "hex": "#EDF5FF",
          "role": "原始文件"
        },
        {
          "hex": "#54C45E",
          "role": "最终输出"
        },
        {
          "hex": "#E3FAE3",
          "role": "文档解析"
        },
        {
          "hex": "#D7FAF5",
          "role": "预处理"
        },
        {
          "hex": "#B8F5ED",
          "role": "批量调用"
        },
        {
          "hex": "#C3F7C8",
          "role": "启发式脚本"
        },
        {
          "hex": "#00C2A8",
          "role": "模型输出"
        },
        {
          "hex": "#FFE342",
          "role": "本地重建"
        },
        {
          "hex": "#000000",
          "role": "文字与轮廓"
        },
        {
          "hex": "#3A414A",
          "role": "连接线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 66.062
        },
        {
          "hex": "#CFE4FF",
          "pct": 3.947
        },
        {
          "hex": "#6DB1FF",
          "pct": 3.867
        },
        {
          "hex": "#EDF5FF",
          "pct": 3.198
        },
        {
          "hex": "#54C45E",
          "pct": 2.506
        },
        {
          "hex": "#E3FAE3",
          "pct": 2.466
        },
        {
          "hex": "#D7FAF5",
          "pct": 2.443
        },
        {
          "hex": "#B8F5ED",
          "pct": 2.421
        },
        {
          "hex": "#C3F7C8",
          "pct": 2.327
        },
        {
          "hex": "#00C2A8",
          "pct": 1.878
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Segmentation Workflow",
    "page_link": "index.html#capc-segment",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "piast",
    "name": "Pipeline of PIAST.",
    "title": "PIAST: Rapid Prompting with In-context Augmentation for Scarce Training data",
    "year": 2026,
    "authors": "Paweł Batorski, Paul Swoboda",
    "edition": "ACL 2026 · Long Papers, pp. 11222–11242",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.515/",
    "pdf": "https://aclanthology.org/2026.acl-long.515.pdf",
    "page": 4,
    "section": "Prompt Evaluator · Example Improver · Example Selection via Shapley Values",
    "figure": "2",
    "type": "算法机制图",
    "layout": "左下为初始示例，右下为人工指令。两路在评估器汇合，沿右侧上行，经顶栏返回左侧的虚线示例集。",
    "function": "示例提议器生成初始集合。提示评估器在数据子集上估算各示例的贡献，把贡献最低的示例交给改进器，再从替换、删除和保留三种操作中选择并更新集合。",
    "transfer": "每个角色、相邻注释和操作集合分组。可替换集合内的示例及下方指令，改动循环时注意改进器输出和评估器输入的方向。",
    "keywords": [
      "PIAST",
      "提示优化",
      "上下文学习",
      "示例选择",
      "Shapley",
      "示例替换"
    ],
    "changes": "还原七组模块与示例更新回路，按原图取样用纯色代替渐变和阴影，将紫色曲线改为带端点的折线，移开遮挡线条的标注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 46,
      "texts": 27,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/piast/thumb.png",
      "reference": "figures/piast/reference.png",
      "ppt": "figures/piast/ppt.png",
      "drawing": "figures/piast/drawio.png",
      "pptx": "figures/piast/piast.pptx",
      "drawio": "figures/piast/piast.drawio"
    },
    "palette": {
      "name": "青色角色、蓝色示例与紫色评估",
      "roles": [
        {
          "hex": "#D2F1F7",
          "role": "操作卡片"
        },
        {
          "hex": "#DEE3E9",
          "role": "注释边框"
        },
        {
          "hex": "#0E172A",
          "role": "模块文字"
        },
        {
          "hex": "#184098",
          "role": "示例轮廓"
        },
        {
          "hex": "#DFE8FC",
          "role": "示例底色"
        },
        {
          "hex": "#E3F4F4",
          "role": "提议与改进角色"
        },
        {
          "hex": "#FCE3E3",
          "role": "最低贡献示例"
        },
        {
          "hex": "#FEEBDE",
          "role": "人工指令"
        },
        {
          "hex": "#E9DEFC",
          "role": "提示评估"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.714
        },
        {
          "hex": "#D2F1F7",
          "pct": 2.594
        },
        {
          "hex": "#DEE3E9",
          "pct": 1.104
        },
        {
          "hex": "#0E172A",
          "pct": 0.802
        },
        {
          "hex": "#184098",
          "pct": 0.49
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.411
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.335
        },
        {
          "hex": "#0C0C0C",
          "pct": 0.255
        },
        {
          "hex": "#037689",
          "pct": 0.255
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.238
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Pipeline of PIAST.",
    "page_link": "index.html#piast",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "spiderflow",
    "name": "SpiderFlow architecture.",
    "title": "SpiderFlow: Efficient Topology-Aware Scheduling for LLM Training Across Decentralized GPU Clusters",
    "year": 2026,
    "authors": "Zihan Chang, Shuibing He, Bo Zhou, Sheng Xiao, Siling Yang, Rui Wang, Zhe Pan",
    "edition": "ACL 2026 · Long Papers, pp. 13603–13615",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.619/",
    "pdf": "https://aclanthology.org/2026.acl-long.619.pdf",
    "page": 4,
    "section": "§3.1 · Architecture",
    "figure": "3",
    "type": "系统架构图",
    "layout": "沿蓝色箭头从作业队列读到资源编排器。顶部黑色箭头把带宽和可用资源传回 SpinSearch，右侧三条无箭头连线表示集群归属。",
    "function": "训练作业按顺序提交。SpinSearch 根据带宽和可用资源选择集群并分配 GPU 数量。TPA 决定并行方式和具体设备，资源编排器部署作业并回传状态。",
    "transfer": "成组移动两个调度模块或资源编排器。右侧的集群名、设备和端口均可编辑。复用时同步修改返回线标签和下方职责说明。",
    "keywords": [
      "SpiderFlow",
      "SpinSearch",
      "TPA",
      "拓扑感知调度",
      "GPU 集群",
      "分布式训练",
      "资源编排"
    ],
    "changes": "移除初稿重叠边框。把竖排资源编排器改为横排两行，集群中的三个服务器并排画出。三支淡蓝色流程箭头、黑色状态反馈与三条集群连线均绑定端点。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 80,
      "texts": 27,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/spiderflow/thumb.png",
      "reference": "figures/spiderflow/reference.png",
      "ppt": "figures/spiderflow/ppt.png",
      "drawing": "figures/spiderflow/drawio.png",
      "pptx": "figures/spiderflow/spiderflow.pptx",
      "drawio": "figures/spiderflow/spiderflow.drawio"
    },
    "palette": {
      "name": "灰色资源与橙色调度模块，淡蓝色表示作业流向",
      "roles": [
        {
          "hex": "#D9D9D9",
          "role": "监控、分配及资源编排"
        },
        {
          "hex": "#F4B183",
          "role": "作业调度与并行适配"
        },
        {
          "hex": "#B4C7E7",
          "role": "作业主流程"
        },
        {
          "hex": "#ED7D31",
          "role": "职责说明"
        },
        {
          "hex": "#000000",
          "role": "标签、设备、状态反馈与连接"
        },
        {
          "hex": "#FFFFFF",
          "role": "背景及设备端口"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 71.323
        },
        {
          "hex": "#D9D9D9",
          "pct": 7.727
        },
        {
          "hex": "#F4B183",
          "pct": 4.135
        },
        {
          "hex": "#000000",
          "pct": 2.723
        },
        {
          "hex": "#B4C7E7",
          "pct": 0.244
        },
        {
          "hex": "#D6D6D6",
          "pct": 0.214
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.187
        },
        {
          "hex": "#D0D0D0",
          "pct": 0.154
        },
        {
          "hex": "#9E9E9E",
          "pct": 0.15
        },
        {
          "hex": "#CBCBCB",
          "pct": 0.149
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "SpiderFlow architecture.",
    "page_link": "index.html#spiderflow",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "context-compression",
    "name": "Context compression architecture.",
    "title": "Bridging the Memorization-Utilization Gap: Near-Lossless Context Compression via Reinforcement Learning",
    "year": 2026,
    "authors": "Yujan Ting, Xu Tang, Terrence Chen, Weijing Huang",
    "edition": "ACL 2026 · Long Papers, pp. 14949–14972",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.682/",
    "pdf": "https://aclanthology.org/2026.acl-long.682.pdf",
    "page": 3,
    "section": "§3.1 · Model Architecture",
    "figure": "2",
    "type": "模型结构图",
    "layout": "从上往下读。中间三列表示首块、第二块和末块，蓝色虚线表示权重共享。橙色记忆向量排在浅黄色指令词元之前。",
    "function": "把长上下文分块编码，对每块的隐状态做平均池化和投影，得到放在指令前的记忆向量。编码与解码共享同一语言模型。",
    "transfer": "适合说明分块压缩、池化和共享模型。各行可整体移动，变量与下标可分别编辑。",
    "keywords": [
      "上下文压缩",
      "分块编码",
      "平均池化",
      "共享权重",
      "记忆向量",
      "长文本",
      "LLM"
    ],
    "changes": "重建三个代表性分块、共享权重支路、记忆序列和指令。用直角括线代替花括号，下标拆成独立文本。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 95,
      "texts": 59,
      "drawio_edges": 23,
      "ppt_attached": 23,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/context-compression/thumb.png",
      "reference": "figures/context-compression/reference.png",
      "ppt": "figures/context-compression/ppt.png",
      "drawing": "figures/context-compression/drawio.png",
      "pptx": "figures/context-compression/context-compression.pptx",
      "drawio": "figures/context-compression/context-compression.drawio"
    },
    "palette": {
      "name": "蓝紫色共享模型、绿色压缩层与橙色记忆向量",
      "roles": [
        {
          "hex": "#7F7FFF",
          "role": "共享语言模型"
        },
        {
          "hex": "#E5E5FF",
          "role": "上下文分块"
        },
        {
          "hex": "#E5F2F2",
          "role": "分块隐状态"
        },
        {
          "hex": "#D8FFD8",
          "role": "池化和投影"
        },
        {
          "hex": "#FFDFBF",
          "role": "记忆向量"
        },
        {
          "hex": "#FFFDE8",
          "role": "指令词元"
        },
        {
          "hex": "#F2E5F2",
          "role": "生成结果"
        },
        {
          "hex": "#F2F2F2",
          "role": "原始输入"
        },
        {
          "hex": "#4C4CFF",
          "role": "共享权重说明"
        },
        {
          "hex": "#A5A5A5",
          "role": "数据流向"
        },
        {
          "hex": "#FFFFFF",
          "role": "模型标题与底色"
        },
        {
          "hex": "#000000",
          "role": "模块文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 69.723
        },
        {
          "hex": "#7F7FFF",
          "pct": 7.82
        },
        {
          "hex": "#F2F2F2",
          "pct": 4.351
        },
        {
          "hex": "#D8FFD8",
          "pct": 3.437
        },
        {
          "hex": "#E5F2F2",
          "pct": 1.774
        },
        {
          "hex": "#FFDFBF",
          "pct": 1.704
        },
        {
          "hex": "#E5E5FF",
          "pct": 1.599
        },
        {
          "hex": "#F2E5F2",
          "pct": 1.484
        },
        {
          "hex": "#FFFDE8",
          "pct": 0.711
        },
        {
          "hex": "#000000",
          "pct": 0.444
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Context compression architecture.",
    "page_link": "index.html#context-compression",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "proactor-training-free",
    "name": "Training-free baseline Workflow: We initialize each training-free baseline agent using the unified action catalog and its configuration.",
    "title": "ProActor: Timing-Aware Reinforcement Learning for Proactive Task Scheduling Agents",
    "year": 2026,
    "authors": "Lei Ding, Bin He, Chenguang Wang, Yang Liu",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.832/",
    "pdf": "https://aclanthology.org/2026.acl-long.832.pdf",
    "page": 19,
    "section": "附录 C · Training-free baseline",
    "figure": "10",
    "type": "推理流程图",
    "layout": "初始化在左，输入和评委模型分列下方与上方。右侧两条支路最后汇合。",
    "function": "免训练代理从工具目录和配置初始化，读取对话后逐轮预测。语言模型参与主动性评估，预测结果和统计数据分别进入可视化分析。",
    "transfer": "将预测样本和汇总指标分别送入分析模块，在不同接点汇合，便于移动单个分支。",
    "keywords": [
      "ProActor",
      "免训练",
      "对话代理",
      "预测",
      "指标",
      "LLM 评估"
    ],
    "changes": "拉开编号与折线的间距，保留右侧外绕路径，分析模块的两条入边使用分开的接点。两版均使用可编辑形状和连接线，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 17,
      "texts": 16,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proactor-training-free/thumb.png",
      "reference": "figures/proactor-training-free/reference.png",
      "ppt": "figures/proactor-training-free/ppt.png",
      "drawing": "figures/proactor-training-free/drawio.png",
      "pptx": "figures/proactor-training-free/proactor-training-free.pptx",
      "drawio": "figures/proactor-training-free/proactor-training-free.drawio"
    },
    "palette": {
      "name": "浅橙与粉红，蓝绿输入",
      "roles": [
        {
          "hex": "#B0DDF0",
          "role": "统一动作目录"
        },
        {
          "hex": "#D5E7D4",
          "role": "配置"
        },
        {
          "hex": "#FFE6CC",
          "role": "代理和评估"
        },
        {
          "hex": "#F7CDCC",
          "role": "对话、结果与分析"
        },
        {
          "hex": "#000000",
          "role": "文字与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 61.606
        },
        {
          "hex": "#F7CDCC",
          "pct": 13.531
        },
        {
          "hex": "#FFE6CC",
          "pct": 9.621
        },
        {
          "hex": "#D5E7D4",
          "pct": 3.361
        },
        {
          "hex": "#B0DDF0",
          "pct": 2.998
        },
        {
          "hex": "#000000",
          "pct": 0.724
        },
        {
          "hex": "#EED699",
          "pct": 0.178
        },
        {
          "hex": "#F4E4BB",
          "pct": 0.177
        },
        {
          "hex": "#E2BAB8",
          "pct": 0.127
        },
        {
          "hex": "#ECD1D0",
          "pct": 0.127
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Training-free baseline Workflow: We initialize each training-free baseline agent using the unified action catalog and its configuration.",
    "page_link": "index.html#proactor-training-free",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "proactor-sft",
    "name": "SFT baseline Workflow: We integrate the ArcticTraining Framework into the baseline workflow by customizing data format, plugging the evaluation at the fixed steps, and simplifying the analysis step, which is highlighted in purple color in the diagram.",
    "title": "ProActor: Timing-Aware Reinforcement Learning for Proactive Task Scheduling Agents",
    "year": 2026,
    "authors": "Lei Ding, Bin He, Chenguang Wang, Yang Liu",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.832/",
    "pdf": "https://aclanthology.org/2026.acl-long.832.pdf",
    "page": 19,
    "section": "附录 C · SFT baseline",
    "figure": "11",
    "type": "训练流程图",
    "layout": "底部的标注数据与格式转换向上接入训练主线，评委模型在上，分析模块在右下角。",
    "function": "标注数据转换格式后交给 ArcticTraining。按固定步数评估训练中的模型，汇总预测和指标并送往分析模块。",
    "transfer": "与免训练基线使用相同布局，用紫色标记训练引入或修改的四个模块。",
    "keywords": [
      "ProActor",
      "监督微调",
      "SFT",
      "ArcticTraining",
      "评估",
      "基线"
    ],
    "changes": "恢复格式转换、训练、评估和分析四个紫色模块，修正初始化标签并拆分分析模块的两个入口。两版均使用可编辑形状和连接线，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 18,
      "texts": 17,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proactor-sft/thumb.png",
      "reference": "figures/proactor-sft/reference.png",
      "ppt": "figures/proactor-sft/ppt.png",
      "drawing": "figures/proactor-sft/drawio.png",
      "pptx": "figures/proactor-sft/proactor-sft.pptx",
      "drawio": "figures/proactor-sft/proactor-sft.drawio"
    },
    "palette": {
      "name": "淡紫、橙黄与粉红",
      "roles": [
        {
          "hex": "#B0DDF0",
          "role": "统一动作目录"
        },
        {
          "hex": "#D5E7D4",
          "role": "配置"
        },
        {
          "hex": "#FFE6CC",
          "role": "评委模型"
        },
        {
          "hex": "#E1D5E7",
          "role": "SFT 变更"
        },
        {
          "hex": "#F7CDCC",
          "role": "数据与统计"
        },
        {
          "hex": "#000000",
          "role": "文字与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.591
        },
        {
          "hex": "#E1D5E7",
          "pct": 10.17
        },
        {
          "hex": "#F7CDCC",
          "pct": 7.31
        },
        {
          "hex": "#D5E7D4",
          "pct": 2.423
        },
        {
          "hex": "#FFE6CC",
          "pct": 2.184
        },
        {
          "hex": "#B0DDF0",
          "pct": 2.117
        },
        {
          "hex": "#000000",
          "pct": 0.555
        },
        {
          "hex": "#EAB4B3",
          "pct": 0.141
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.096
        },
        {
          "hex": "#E2A4A2",
          "pct": 0.093
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "SFT baseline Workflow: We integrate the ArcticTraining Framework into the baseline workflow by customizing data format, plugging the evaluation at the fixed steps, and simplifying the analysis step, which is highlighted in purple color in the diagram.",
    "page_link": "index.html#proactor-sft",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "proactor-ddp",
    "name": "DDP-Based Training Phase Summary: ART-F orchestrates distributed data-parallel (DDP) training by initializing a master process and multiple worker processes, distributing training payloads—rollout trajectory groups with rewards—across workers, coordinating checkpoints, and aggregating progress and results throughout training.",
    "title": "ProActor: Timing-Aware Reinforcement Learning for Proactive Task Scheduling Agents",
    "year": 2026,
    "authors": "Lei Ding, Bin He, Chenguang Wang, Yang Liu",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.832/",
    "pdf": "https://aclanthology.org/2026.acl-long.832.pdf",
    "page": 25,
    "section": "附录 E 前的 DDP 训练说明 · Master Process / Worker Processes",
    "figure": "20",
    "type": "训练流程图",
    "layout": "主进程在下，多个工作进程在上。中间两条折线分别表示任务分发和进度回报。",
    "function": "主进程初始化训练，分发带奖励的轨迹组。工作进程执行分布式训练并向主队列回报，主进程汇总进度并协调检查点。",
    "transfer": "用叠放卡片表示多份任务和多个进程，以较粗的箭头连接主流程，双向通信分两侧走线。",
    "keywords": [
      "ProActor",
      "DDP",
      "分布式训练",
      "ART-F",
      "主进程",
      "工作进程",
      "并行训练"
    ],
    "changes": "恢复轨迹卡片和工作进程底板的错层，拆开 Report to 与 Master Queue，分开中间两条传递路径。两版均使用可编辑形状和连接线，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 20,
      "texts": 14,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proactor-ddp/thumb.png",
      "reference": "figures/proactor-ddp/reference.png",
      "ppt": "figures/proactor-ddp/ppt.png",
      "drawing": "figures/proactor-ddp/drawio.png",
      "pptx": "figures/proactor-ddp/proactor-ddp.pptx",
      "drawio": "figures/proactor-ddp/proactor-ddp.drawio"
    },
    "palette": {
      "name": "灰底、浅橙与浅绿",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "配置和训练轨迹组"
        },
        {
          "hex": "#FFE6CC",
          "role": "主进程与工作进程操作"
        },
        {
          "hex": "#F5F5F5",
          "role": "进程背景"
        },
        {
          "hex": "#000000",
          "role": "文字与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 54.538
        },
        {
          "hex": "#FFE6CC",
          "pct": 16.381
        },
        {
          "hex": "#F5F5F5",
          "pct": 13.378
        },
        {
          "hex": "#D5E7D4",
          "pct": 5.751
        },
        {
          "hex": "#000000",
          "pct": 0.677
        },
        {
          "hex": "#EAE6ED",
          "pct": 0.28
        },
        {
          "hex": "#888888",
          "pct": 0.258
        },
        {
          "hex": "#545454",
          "pct": 0.257
        },
        {
          "hex": "#F6F6F6",
          "pct": 0.243
        },
        {
          "hex": "#EAD6A3",
          "pct": 0.242
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "DDP-Based Training Phase Summary: ART-F orchestrates distributed data-parallel (DDP) training by initializing a master process and multiple worker processes, distributing training payloads—rollout trajectory groups with rewards—across workers, coordinating checkpoints, and aggregating progress and results throughout training.",
    "page_link": "index.html#proactor-ddp",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "proactor-client",
    "name": "ART-F Client Workflow: The training client coordinates with the ART-F backend to manage parallel rollout requests through a load-balanced inference cluster, collect reward-annotated trajectories, and trigger single-GPU or DDP training, enabling efficient end-to-end reinforcement learning.",
    "title": "ProActor: Timing-Aware Reinforcement Learning for Proactive Task Scheduling Agents",
    "year": 2026,
    "authors": "Lei Ding, Bin He, Chenguang Wang, Yang Liu",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.832/",
    "pdf": "https://aclanthology.org/2026.acl-long.832.pdf",
    "page": 27,
    "section": "附录 E.1 · Workflow",
    "figure": "21",
    "type": "训练流程图",
    "layout": "左侧上下两块分别显示初始化和循环训练。后端在右侧，继续训练的回路沿左侧返回。",
    "function": "客户端加载数据并注册 ART-F 后端。第二阶段并行生成轨迹、评估奖励并训练模型，经过验证后决定返回下一轮或保存最终结果。",
    "transfer": "把训练与服务的每条通信线分别接到独立端口。循环从左侧回到起点，停止分支向下通往最终输出。",
    "keywords": [
      "ProActor",
      "ART-F",
      "负载均衡",
      "并行采样",
      "RULER",
      "奖励",
      "训练循环",
      "DDP"
    ],
    "changes": "恢复阶段底板、负载均衡器和后端通信接点，分开继续训练与终止分支并调整判断框文字。两版均使用可编辑形状和连接线，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 23,
      "texts": 19,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proactor-client/thumb.png",
      "reference": "figures/proactor-client/reference.png",
      "ppt": "figures/proactor-client/ppt.png",
      "drawing": "figures/proactor-client/drawio.png",
      "pptx": "figures/proactor-client/proactor-client.pptx",
      "drawio": "figures/proactor-client/proactor-client.drawio"
    },
    "palette": {
      "name": "灰底、橙红与蓝紫",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "配置和负载均衡"
        },
        {
          "hex": "#FFE6CC",
          "role": "初始化和最终评估"
        },
        {
          "hex": "#F7CDCC",
          "role": "后端、生成与奖励"
        },
        {
          "hex": "#E1D5E7",
          "role": "模型训练"
        },
        {
          "hex": "#D9E7FB",
          "role": "验证集"
        },
        {
          "hex": "#E1F5FE",
          "role": "循环条件"
        },
        {
          "hex": "#F5F5F5",
          "role": "阶段背景"
        },
        {
          "hex": "#000000",
          "role": "文字与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 36.26
        },
        {
          "hex": "#F5F5F5",
          "pct": 23.227
        },
        {
          "hex": "#F7CDCC",
          "pct": 16.12
        },
        {
          "hex": "#FFE6CC",
          "pct": 8.519
        },
        {
          "hex": "#D5E7D4",
          "pct": 2.302
        },
        {
          "hex": "#E1D5E7",
          "pct": 2.273
        },
        {
          "hex": "#D9E7FB",
          "pct": 1.963
        },
        {
          "hex": "#000000",
          "pct": 1.484
        },
        {
          "hex": "#E1F5FE",
          "pct": 0.688
        },
        {
          "hex": "#B8534F",
          "pct": 0.406
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "ART-F Client Workflow: The training client coordinates with the ART-F backend to manage parallel rollout requests through a load-balanced inference cluster, collect reward-annotated trajectories, and trigger single-GPU or DDP training, enabling efficient end-to-end reinforcement learning.",
    "page_link": "index.html#proactor-client",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "proactor-annotation",
    "name": "The annotation data pipeline unifies domain metadata and dialogue inputs into standardized tool catalogs, initializes a configurable AI agent, and performs scalable batch annotation to produce structured annotated outputs.",
    "title": "ProActor: Timing-Aware Reinforcement Learning for Proactive Task Scheduling Agents",
    "year": 2026,
    "authors": "Lei Ding, Bin He, Chenguang Wang, Yang Liu",
    "edition": "ACL 2026 · Volume 1, Long Papers",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.832/",
    "pdf": "https://aclanthology.org/2026.acl-long.832.pdf",
    "page": 15,
    "section": "附录 B.1 · Annotation Data Pipeline",
    "figure": "7",
    "type": "数据处理流程图",
    "layout": "左侧列出领域工具与动作样例，中间定义元数据和工具目录，右侧自下向上展示并行处理。",
    "function": "统一不同应用领域的工具定义，用 Jinja 模板生成动作目录。标注代理结合配置与对话数据，执行并行批量标注，输出标注结果。",
    "transfer": "用两处大括号归并输入。并行任务共用起点模块，在不同位置接出三条箭头。",
    "keywords": [
      "ProActor",
      "标注代理",
      "对话数据",
      "Jinja",
      "MCP",
      "元数据",
      "并行标注"
    ],
    "changes": "恢复应用领域外框，分开两处大括号和步骤号，将并行分支放在三个独立接点上。两版均使用可编辑形状和连接线，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 26,
      "texts": 22,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proactor-annotation/thumb.png",
      "reference": "figures/proactor-annotation/reference.png",
      "ppt": "figures/proactor-annotation/ppt.png",
      "drawing": "figures/proactor-annotation/drawio.png",
      "pptx": "figures/proactor-annotation/proactor-annotation.pptx",
      "drawio": "figures/proactor-annotation/proactor-annotation.drawio"
    },
    "palette": {
      "name": "浅绿、天蓝与珊瑚粉",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "工具、元数据与批处理"
        },
        {
          "hex": "#D9E7FB",
          "role": "元数据区"
        },
        {
          "hex": "#B0DDF0",
          "role": "工具目录"
        },
        {
          "hex": "#FFE6CC",
          "role": "标注代理"
        },
        {
          "hex": "#F7CDCC",
          "role": "样例、输入与输出"
        },
        {
          "hex": "#000000",
          "role": "文字与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 57.514
        },
        {
          "hex": "#D5E7D4",
          "pct": 20.164
        },
        {
          "hex": "#F7CDCC",
          "pct": 5.737
        },
        {
          "hex": "#D9E7FB",
          "pct": 4.839
        },
        {
          "hex": "#FFE6CC",
          "pct": 1.717
        },
        {
          "hex": "#B0DDF0",
          "pct": 1.696
        },
        {
          "hex": "#000000",
          "pct": 0.433
        },
        {
          "hex": "#ADCEA0",
          "pct": 0.143
        },
        {
          "hex": "#CFE3CC",
          "pct": 0.127
        },
        {
          "hex": "#A8CB9A",
          "pct": 0.09
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The annotation data pipeline unifies domain metadata and dialogue inputs into standardized tool catalogs, initializes a configurable AI agent, and performs scalable batch annotation to produce structured annotated outputs.",
    "page_link": "index.html#proactor-annotation",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "msmo-distill",
    "name": "The multilingual distillation process.",
    "title": "MSMO-ABSA: Multi-Scale and Multi-Objective Optimization for Cross-Lingual Aspect-Based Sentiment Analysis",
    "year": 2026,
    "authors": "Chengyan Wu, Bolei Ma, Ningyuan Deng, Yanqing He, Yun Xue, Xiaoyong Liu",
    "edition": "ACL 2026 · Long Papers, pp. 18723–18735",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.851/",
    "pdf": "https://aclanthology.org/2026.acl-long.851.pdf",
    "page": 6,
    "section": "§3.3 · Knowledge Distillation Settings",
    "figure": "5",
    "type": "训练流程图",
    "layout": "左侧首行为英语，其余四行分别表示法语、西班牙语、荷兰语和俄语。中间的曲线表示教师的输出分布，最右侧的箭头向左指向学生。",
    "function": "MSMO-ABSA 用英语和四个目标语言的多种数据训练教师模型，再用教师输出的概率分布指导学生模型。学生还接收目标语言数据。",
    "transfer": "可更改语言行与数据下标。移动教师、输出分布或学生时，保留学生左右两路输入。",
    "keywords": [
      "MSMO-ABSA",
      "多语言蒸馏",
      "跨语言情感分析",
      "教师模型",
      "学生模型",
      "软标签"
    ],
    "changes": "分离并放大 14 处下标，将概率分布绘成可缩放的矢量曲线，重连四条箭头。依据正文校正章节为 3.3。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 60,
      "texts": 39,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/msmo-distill/thumb.png",
      "reference": "figures/msmo-distill/reference.png",
      "ppt": "figures/msmo-distill/ppt.png",
      "drawing": "figures/msmo-distill/drawio.png",
      "pptx": "figures/msmo-distill/msmo-distill.pptx",
      "drawio": "figures/msmo-distill/msmo-distill.drawio"
    },
    "palette": {
      "name": "浅绿教师数据与橙色学生数据",
      "roles": [
        {
          "hex": "#E2F0D9",
          "role": "教师数据背景与概率分布底色"
        },
        {
          "hex": "#A9D18E",
          "role": "教师、训练数据和分布曲线"
        },
        {
          "hex": "#F8CAAD",
          "role": "学生和目标语言数据"
        },
        {
          "hex": "#FBE5D6",
          "role": "目标语言输入底色"
        },
        {
          "hex": "#000000",
          "role": "文字、外框与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 66.361
        },
        {
          "hex": "#E2F0D9",
          "pct": 11.889
        },
        {
          "hex": "#A9D18E",
          "pct": 11.277
        },
        {
          "hex": "#F8CAAD",
          "pct": 3.136
        },
        {
          "hex": "#FBE5D6",
          "pct": 0.82
        },
        {
          "hex": "#000000",
          "pct": 0.544
        },
        {
          "hex": "#999999",
          "pct": 0.179
        },
        {
          "hex": "#767676",
          "pct": 0.156
        },
        {
          "hex": "#101010",
          "pct": 0.154
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.142
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The multilingual distillation process.",
    "page_link": "index.html#msmo-distill",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "umvib-shared",
    "name": "Encoder and decoder graphs for a single shared latent representation UMVIB",
    "title": "Deep Variational Multivariate Information Bottleneck - A Framework for Variational Losses",
    "year": 2025,
    "authors": "Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini",
    "edition": "JMLR 26(140), 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/24-0204.html",
    "pdf": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf",
    "page": 25,
    "section": "B.3.1 · Unsupervised Multi-View IB",
    "figure": "15",
    "type": "模型结构图",
    "layout": "左右各三条边，箭头方向相反。",
    "function": "UMVIB₁。三个视图压缩到同一个 Z，再用 Z 分别重构三个视图。",
    "transfer": "适合展示多输入信息融合和共享表征的重构任务。",
    "keywords": [
      "UMVIB₁",
      "UMVIB",
      "信息瓶颈",
      "多视图学习",
      "编码器",
      "解码器",
      "无监督",
      "共享表征"
    ],
    "changes": "用可编辑圆形和原生开口箭头重建左右两图。调整文字基线及连接位置，页脚增加出处和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf#page=1",
    "objects": {
      "nodes": 13,
      "texts": 13,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/umvib-shared/thumb.png",
      "reference": "figures/umvib-shared/reference.png",
      "ppt": "figures/umvib-shared/ppt.png",
      "drawing": "figures/umvib-shared/drawio.png",
      "pptx": "figures/umvib-shared/umvib-shared.pptx",
      "drawio": "figures/umvib-shared/umvib-shared.drawio"
    },
    "palette": {
      "name": "黑白线稿",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、圆形轮廓与箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点填充与画布"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 95.348
        },
        {
          "hex": "#000000",
          "pct": 1.961
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.059
        },
        {
          "hex": "#050505",
          "pct": 0.046
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.045
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.033
        },
        {
          "hex": "#6F6F6F",
          "pct": 0.03
        },
        {
          "hex": "#020202",
          "pct": 0.03
        },
        {
          "hex": "#F9F9F9",
          "pct": 0.028
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.028
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Encoder and decoder graphs for a single shared latent representation UMVIB",
    "page_link": "index.html#umvib-shared",
    "copyright": "© 2025 Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini"
  },
  {
    "id": "umvib-private",
    "name": "Encoder and decoder graphs for shared and private latent representations UMVIB",
    "title": "Deep Variational Multivariate Information Bottleneck - A Framework for Variational Losses",
    "year": 2025,
    "authors": "Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini",
    "edition": "JMLR 26(140), 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/24-0204.html",
    "pdf": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf",
    "page": 26,
    "section": "B.3.1 · Unsupervised Multi-View IB",
    "figure": "16",
    "type": "模型结构图",
    "layout": "左右各六条边。共享变量在左，三个私有变量分别位于各自视图下方。",
    "function": "UMVIB₂。每个视图同时生成共享变量 Z 和自己的私有变量。重构该视图时同时用到两者。",
    "transfer": "把私有路径垂直对齐，共享路径斜向展开，方便跟踪每个重构分支。",
    "keywords": [
      "UMVIB₂",
      "UMVIB",
      "信息瓶颈",
      "多视图学习",
      "编码器",
      "解码器",
      "无监督",
      "共享和私有表征"
    ],
    "changes": "排除式 44 尾部及 UMVIB₂ 段标题。增加上下行间距，错开共享与私有节点。用可编辑圆形和原生开口箭头重建左右两图。调整文字基线及连接位置，页脚增加出处和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf#page=1",
    "objects": {
      "nodes": 19,
      "texts": 19,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/umvib-private/thumb.png",
      "reference": "figures/umvib-private/reference.png",
      "ppt": "figures/umvib-private/ppt.png",
      "drawing": "figures/umvib-private/drawio.png",
      "pptx": "figures/umvib-private/umvib-private.pptx",
      "drawio": "figures/umvib-private/umvib-private.drawio"
    },
    "palette": {
      "name": "黑白线稿",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、圆形轮廓与箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点填充与画布"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 91.857
        },
        {
          "hex": "#000000",
          "pct": 3.113
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.084
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.07
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.067
        },
        {
          "hex": "#020202",
          "pct": 0.063
        },
        {
          "hex": "#010101",
          "pct": 0.056
        },
        {
          "hex": "#2E2E2E",
          "pct": 0.046
        },
        {
          "hex": "#030303",
          "pct": 0.046
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.045
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Encoder and decoder graphs for shared and private latent representations UMVIB",
    "page_link": "index.html#umvib-private",
    "copyright": "© 2025 Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini"
  },
  {
    "id": "smvib-shared",
    "name": "Encoder and decoder graphs for a single shared latent representation SMVIB",
    "title": "Deep Variational Multivariate Information Bottleneck - A Framework for Variational Losses",
    "year": 2025,
    "authors": "Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini",
    "edition": "JMLR 26(140), 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/24-0204.html",
    "pdf": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf",
    "page": 27,
    "section": "B.3.2 · Supervised Multi-View IB",
    "figure": "17",
    "type": "模型结构图",
    "layout": "左侧 Y 不参与编码，右侧三个视图均无连线，解码器只保留 Z 到 Y 的箭头。",
    "function": "SMVIB₁。将三个视图压缩到共享变量 Z，仅由 Z 预测标签 Y。",
    "transfer": "用对齐的节点展示压缩和预测两种任务，保留孤立节点以明确哪些变量不参与计算。",
    "keywords": [
      "SMVIB₁",
      "SMVIB",
      "信息瓶颈",
      "多视图学习",
      "编码器",
      "解码器",
      "有监督",
      "共享表征"
    ],
    "changes": "用可编辑圆形和原生开口箭头重建左右两图。调整文字基线及连接位置，页脚增加出处和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf#page=1",
    "objects": {
      "nodes": 15,
      "texts": 15,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/smvib-shared/thumb.png",
      "reference": "figures/smvib-shared/reference.png",
      "ppt": "figures/smvib-shared/ppt.png",
      "drawing": "figures/smvib-shared/drawio.png",
      "pptx": "figures/smvib-shared/smvib-shared.pptx",
      "drawio": "figures/smvib-shared/smvib-shared.drawio"
    },
    "palette": {
      "name": "黑白线稿",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、圆形轮廓与箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点填充与画布"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 95.824
        },
        {
          "hex": "#000000",
          "pct": 1.76
        },
        {
          "hex": "#020202",
          "pct": 0.047
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.039
        },
        {
          "hex": "#0E0E0E",
          "pct": 0.032
        },
        {
          "hex": "#050505",
          "pct": 0.027
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.026
        },
        {
          "hex": "#030303",
          "pct": 0.025
        },
        {
          "hex": "#010101",
          "pct": 0.024
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.024
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Encoder and decoder graphs for a single shared latent representation SMVIB",
    "page_link": "index.html#smvib-shared",
    "copyright": "© 2025 Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini"
  },
  {
    "id": "smvib-private",
    "name": "Encoder and decoder graphs for shared and private latent representations SMVIB",
    "title": "Deep Variational Multivariate Information Bottleneck - A Framework for Variational Losses",
    "year": 2025,
    "authors": "Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini",
    "edition": "JMLR 26(140), 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/24-0204.html",
    "pdf": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf",
    "page": 27,
    "section": "B.3.2 · Supervised Multi-View IB",
    "figure": "18",
    "type": "模型结构图",
    "layout": "编码器六条边，解码器七条边。编码器的 Y 为孤点，解码器的 Y 仅接收共享 Z。",
    "function": "SMVIB₂。用共享变量预测标签 Y，并结合对应私有变量重构每个视图。",
    "transfer": "并列展示预测和重构目标。用竖向边表示每个视图的私有路径，用斜边表示跨视图的共享路径。",
    "keywords": [
      "SMVIB₂",
      "SMVIB",
      "信息瓶颈",
      "多视图学习",
      "编码器",
      "解码器",
      "有监督",
      "共享和私有表征"
    ],
    "changes": "排除式 48 及 SMVIB₂ 段标题。增加上下行间距，错开共享与私有节点。用可编辑圆形和原生开口箭头重建左右两图。调整文字基线及连接位置，页脚增加出处和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/24-0204/24-0204.pdf#page=1",
    "objects": {
      "nodes": 21,
      "texts": 21,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/smvib-private/thumb.png",
      "reference": "figures/smvib-private/reference.png",
      "ppt": "figures/smvib-private/ppt.png",
      "drawing": "figures/smvib-private/drawio.png",
      "pptx": "figures/smvib-private/smvib-private.pptx",
      "drawio": "figures/smvib-private/smvib-private.drawio"
    },
    "palette": {
      "name": "黑白线稿",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、圆形轮廓与箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点填充与画布"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 92.569
        },
        {
          "hex": "#000000",
          "pct": 2.893
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.07
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.068
        },
        {
          "hex": "#D2D2D2",
          "pct": 0.063
        },
        {
          "hex": "#020202",
          "pct": 0.051
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.046
        },
        {
          "hex": "#010101",
          "pct": 0.045
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.045
        },
        {
          "hex": "#272727",
          "pct": 0.044
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Encoder and decoder graphs for shared and private latent representations SMVIB",
    "page_link": "index.html#smvib-private",
    "copyright": "© 2025 Eslam Abdelaleem, Ilya Nemenman, K. Michael Martini"
  },
  {
    "id": "torchcp",
    "name": "The modules of TorchCP.",
    "title": "TorchCP: A Python Library for Conformal Prediction",
    "year": 2025,
    "authors": "Jianguo Huang, Jianqing Song, Xuanning Zhou, Bingyi Jing, Hongxin Wei",
    "edition": "JMLR 26(266), 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/24-2141.html",
    "pdf": "https://www.jmlr.org/papers/volume26/24-2141/24-2141.pdf",
    "page": 2,
    "section": "2.1 Advantages for DL scenarios · Low-coupling design",
    "figure": "1",
    "type": "模块交互图",
    "layout": "上排为评分和训练模块，左下方的预测模块接收两个输入，右侧列出输出。",
    "function": "Score 为训练和预测提供评分对象。Predictor 结合评分对象与 Trainer 训练好的模型，输出预测区间或集合、p 值及共形预测分布。",
    "transfer": "同一组件服务训练和推理时，可在两条路径上标注传递的对象，并为汇合处设置独立连接点。",
    "keywords": [
      "TorchCP",
      "共形预测",
      "保形预测",
      "不确定性量化",
      "评分函数",
      "校准",
      "训练",
      "预测"
    ],
    "changes": "只取右侧 TorchCP 模块图，去除正文。以原生形状和箭头重绘，分开两个输入连接点，微调文字、留白与折线路径，增加出处和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/24-2141/24-2141.pdf#page=1",
    "objects": {
      "nodes": 9,
      "texts": 8,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/torchcp/thumb.png",
      "reference": "figures/torchcp/reference.png",
      "ppt": "figures/torchcp/ppt.png",
      "drawing": "figures/torchcp/drawio.png",
      "pptx": "figures/torchcp/torchcp.pptx",
      "drawio": "figures/torchcp/torchcp.drawio"
    },
    "palette": {
      "name": "浅蓝与中性灰",
      "roles": [
        {
          "hex": "#DAE3F3",
          "role": "三个核心模块"
        },
        {
          "hex": "#F2F2F2",
          "role": "模块图底板"
        },
        {
          "hex": "#0F1843",
          "role": "底板、评分与预测模块边框"
        },
        {
          "hex": "#000000",
          "role": "训练模块边框"
        },
        {
          "hex": "#191919",
          "role": "模块名称、箭头及传递对象"
        },
        {
          "hex": "#5E5E5E",
          "role": "预测输出"
        },
        {
          "hex": "#FFFFFF",
          "role": "连线标签底色及画布"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F2F2F2",
          "pct": 53.738
        },
        {
          "hex": "#DAE3F3",
          "pct": 20.985
        },
        {
          "hex": "#FFFFFF",
          "pct": 14.32
        },
        {
          "hex": "#0F1843",
          "pct": 2.151
        },
        {
          "hex": "#191919",
          "pct": 2.064
        },
        {
          "hex": "#5E5E5E",
          "pct": 0.461
        },
        {
          "hex": "#000000",
          "pct": 0.429
        },
        {
          "hex": "#A6A9B7",
          "pct": 0.221
        },
        {
          "hex": "#7E839A",
          "pct": 0.22
        },
        {
          "hex": "#BFC1CD",
          "pct": 0.22
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The modules of TorchCP.",
    "page_link": "index.html#torchcp",
    "copyright": "© 2025 Jianguo Huang, Jianqing Song, Xuanning Zhou, Bingyi Jing, Hongxin Wei"
  },
  {
    "id": "path-drift",
    "name": "Architecture of the neural network",
    "title": "Nonparametric generative modeling for time series via Schrödinger bridge",
    "year": 2026,
    "authors": "Mohamed Hamdouche, Pierre Henry-Labordère, Huyên Pham",
    "edition": "JMLR 27(58), 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/23-1162.html",
    "pdf": "https://www.jmlr.org/papers/volume27/23-1162/23-1162.pdf",
    "page": 10,
    "section": "LSTM network approximation of the path-dependent drift",
    "figure": "1",
    "type": "模型结构图",
    "layout": "主干按时间序列编码、拼接、前馈网络和函数输出从左至右排列。位置和时间从下方输入。",
    "function": "LSTM 将历史序列编码成向量。Concat 把该向量与位置 x 和时间 t 拼接，前馈网络据此近似路径依赖漂移项中的条件期望。",
    "transfer": "将序列输入和查询条件分成两个方向。在箭头上标出中间表征，在输出端写出函数及参数。",
    "keywords": [
      "LSTM",
      "FFNN",
      "Concat",
      "时间序列",
      "薛定谔桥",
      "路径依赖",
      "漂移函数",
      "条件期望"
    ],
    "changes": "用原生形状和连接符重建网络。公式以分组文本复现，分别设置粗体、斜体与两级下标，微调间距，补充出处和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/23-1162/23-1162.pdf#page=1",
    "objects": {
      "nodes": 26,
      "texts": 25,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/path-drift/thumb.png",
      "reference": "figures/path-drift/reference.png",
      "ppt": "figures/path-drift/ppt.png",
      "drawing": "figures/path-drift/drawio.png",
      "pptx": "figures/path-drift/path-drift.pptx",
      "drawio": "figures/path-drift/path-drift.drawio"
    },
    "palette": {
      "name": "浅红、浅蓝与浅绿",
      "roles": [
        {
          "hex": "#F7CDCC",
          "role": "历史序列与查询条件"
        },
        {
          "hex": "#D9E7FB",
          "role": "LSTM 与前馈网络"
        },
        {
          "hex": "#D5E7D4",
          "role": "拼接节点"
        },
        {
          "hex": "#000000",
          "role": "文字、公式和箭头"
        },
        {
          "hex": "#6B8EBE",
          "role": "网络边框"
        },
        {
          "hex": "#B8534F",
          "role": "输入边框"
        },
        {
          "hex": "#82B366",
          "role": "拼接边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 78.172
        },
        {
          "hex": "#D9E7FB",
          "pct": 12.037
        },
        {
          "hex": "#F7CDCC",
          "pct": 3.418
        },
        {
          "hex": "#D5E7D4",
          "pct": 2.984
        },
        {
          "hex": "#000000",
          "pct": 0.862
        },
        {
          "hex": "#6B8EBE",
          "pct": 0.198
        },
        {
          "hex": "#B8534F",
          "pct": 0.096
        },
        {
          "hex": "#7E9DC6",
          "pct": 0.088
        },
        {
          "hex": "#AFC2DC",
          "pct": 0.088
        },
        {
          "hex": "#7293C2",
          "pct": 0.086
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of the neural network",
    "page_link": "index.html#path-drift",
    "copyright": "© 2026 Mohamed Hamdouche, Pierre Henry-Labordère, Huyên Pham"
  },
  {
    "id": "deeponet",
    "name": "Illustration of the DeepONet architecture.",
    "title": "Neural Scaling Laws of Deep ReLU and Deep Operator Network: A Theoretical Study",
    "year": 2026,
    "authors": "Hao Liu, Zecheng Zhang, Wenjing Liao, Hayden Schaeffer",
    "edition": "JMLR 27(215), 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/24-1862.html",
    "pdf": "https://www.jmlr.org/papers/volume27/24-1862/24-1862.pdf",
    "page": 8,
    "section": "§3.2 Deep Operator Learning",
    "figure": "1",
    "type": "模型结构图",
    "layout": "上下两条输入支路并行编码，右侧六边形表示对 N 项求和。",
    "function": "Branch Net 把离散化的函数输入 u 编码为系数，Trunk Net 将查询位置 y 编码为基函数值。两路按相同下标相乘并求和，得到算子在 y 处的输出。",
    "transfer": "复用并行编码结构，分别标明两路输入和各自的输出，再在汇合节点列出聚合公式。",
    "keywords": [
      "DeepONet",
      "算子学习",
      "Branch Net",
      "Trunk Net",
      "函数离散化",
      "内积"
    ],
    "changes": "用可编辑图元重建网络。将求和上下限置于符号正上、下方，调整间距，公式按模块分组，补署名和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/24-1862/24-1862.pdf#page=1",
    "objects": {
      "nodes": 62,
      "texts": 56,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/deeponet/thumb.png",
      "reference": "figures/deeponet/reference.png",
      "ppt": "figures/deeponet/ppt.png",
      "drawing": "figures/deeponet/drawio.png",
      "pptx": "figures/deeponet/deeponet.pptx",
      "drawio": "figures/deeponet/deeponet.drawio"
    },
    "palette": {
      "name": "浅红、浅橙、浅绿与蓝紫",
      "roles": [
        {
          "hex": "#F7CDCC",
          "role": "输入与输出区"
        },
        {
          "hex": "#FFE6CC",
          "role": "变量与子网络表达式"
        },
        {
          "hex": "#D5E7D4",
          "role": "求和模块"
        },
        {
          "hex": "#000000",
          "role": "文字、公式与箭头"
        },
        {
          "hex": "#B8534F",
          "role": "输入与输出边框"
        },
        {
          "hex": "#D69A00",
          "role": "变量与表达式边框"
        },
        {
          "hex": "#81B366",
          "role": "求和边框"
        },
        {
          "hex": "#D9E7FB",
          "role": "分支网络"
        },
        {
          "hex": "#E1D5E7",
          "role": "主干网络"
        },
        {
          "hex": "#6B8EBE",
          "role": "分支网络边框"
        },
        {
          "hex": "#9673A6",
          "role": "主干网络边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 60.052
        },
        {
          "hex": "#FFE6CC",
          "pct": 12.231
        },
        {
          "hex": "#D5E7D4",
          "pct": 7.932
        },
        {
          "hex": "#F7CDCC",
          "pct": 7.32
        },
        {
          "hex": "#D9E7FB",
          "pct": 4.159
        },
        {
          "hex": "#E1D5E7",
          "pct": 3.111
        },
        {
          "hex": "#000000",
          "pct": 1.144
        },
        {
          "hex": "#D69A00",
          "pct": 0.339
        },
        {
          "hex": "#B8534F",
          "pct": 0.228
        },
        {
          "hex": "#81B366",
          "pct": 0.113
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the DeepONet architecture.",
    "page_link": "index.html#deeponet",
    "copyright": "© 2026 Hao Liu, Zecheng Zhang, Wenjing Liao, Hayden Schaeffer"
  },
  {
    "id": "theorem11",
    "name": "Illustration of the network architecture in Theorem 11.",
    "title": "Neural Scaling Laws of Deep ReLU and Deep Operator Network: A Theoretical Study",
    "year": 2026,
    "authors": "Hao Liu, Zecheng Zhang, Wenjing Liao, Hayden Schaeffer",
    "edition": "JMLR 27(215), 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/24-1862.html",
    "pdf": "https://www.jmlr.org/papers/volume27/24-1862/24-1862.pdf",
    "page": 17,
    "section": "Theorem 11 · proof of Theorem 4",
    "figure": "2",
    "type": "模型结构图",
    "layout": "输入向右分成多路，用第一项、第 k 项和末项代表各子网络，右侧汇合为加权和。",
    "function": "同一离散化输入 u 分给 H 个子网络。将各子网络的输出乘以对应系数再相加，用于逼近定理 11 中的 Lipschitz 泛函。",
    "transfer": "复用扇出与汇合布局，用省略号和下标表示同构分支数量。",
    "keywords": [
      "Theorem 11",
      "Lipschitz 泛函",
      "子网络",
      "函数离散化",
      "加权求和"
    ],
    "changes": "用可编辑图元重建网络。将求和上下限置于符号正上、下方，调整间距，公式按模块分组，补署名和改编说明。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/24-1862/24-1862.pdf#page=1",
    "objects": {
      "nodes": 46,
      "texts": 33,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/theorem11/thumb.png",
      "reference": "figures/theorem11/reference.png",
      "ppt": "figures/theorem11/ppt.png",
      "drawing": "figures/theorem11/drawio.png",
      "pptx": "figures/theorem11/theorem11.pptx",
      "drawio": "figures/theorem11/theorem11.drawio"
    },
    "palette": {
      "name": "浅红、浅橙与浅绿",
      "roles": [
        {
          "hex": "#F7CDCC",
          "role": "输入与输出区"
        },
        {
          "hex": "#FFE6CC",
          "role": "变量与子网络表达式"
        },
        {
          "hex": "#D5E7D4",
          "role": "求和模块"
        },
        {
          "hex": "#000000",
          "role": "文字、公式与箭头"
        },
        {
          "hex": "#B8534F",
          "role": "输入与输出边框"
        },
        {
          "hex": "#D69A00",
          "role": "变量与表达式边框"
        },
        {
          "hex": "#81B366",
          "role": "求和边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.999
        },
        {
          "hex": "#FFE6CC",
          "pct": 9.168
        },
        {
          "hex": "#F7CDCC",
          "pct": 8.274
        },
        {
          "hex": "#D5E7D4",
          "pct": 6.949
        },
        {
          "hex": "#000000",
          "pct": 1.196
        },
        {
          "hex": "#D69A00",
          "pct": 0.298
        },
        {
          "hex": "#B8534F",
          "pct": 0.242
        },
        {
          "hex": "#81B366",
          "pct": 0.12
        },
        {
          "hex": "#F2CF90",
          "pct": 0.042
        },
        {
          "hex": "#F9F1DD",
          "pct": 0.042
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the network architecture in Theorem 11.",
    "page_link": "index.html#theorem11",
    "copyright": "© 2026 Hao Liu, Zecheng Zhang, Wenjing Liao, Hayden Schaeffer"
  },
  {
    "id": "cyclinbayes",
    "name": "Typical cyclinbayes workflow: run a sampler, then perform graph selection, interval estimation, and motif posterior analysis.",
    "title": "cyclinbayes: Bayesian Causal Discovery with Linear Non-Gaussian Directed Acyclic and Cyclic Graphical Models",
    "year": 2026,
    "authors": "Robert D. Lee, Raymond K. W. Wong, Yang Ni",
    "edition": "JMLR 27(277), 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/26-0709.html",
    "pdf": "https://www.jmlr.org/papers/volume27/26-0709/26-0709.pdf",
    "page": 3,
    "section": "§3 · Package Implementation",
    "figure": "1",
    "type": "技术路线图",
    "layout": "上方是两种采样器，下方从左到右依次是图选择、区间估计和模体分析。",
    "function": "先选择 BayesDAG() 或 BayesDCG() 进行采样，再用后验样本估计图结构、计算区间或统计网络模体的相对频率。SID 只适用于有向无环图。",
    "transfer": "多个方法共用一次采样时，将共同输入放在上层。每个分支把函数名和输出含义分两行写，方便替换接口。",
    "keywords": [
      "cyclinbayes",
      "贝叶斯因果发现",
      "DAG",
      "DCG",
      "图选择",
      "区间估计",
      "网络模体",
      "R"
    ],
    "changes": "按图 1 重建四组可移动模块与三条连接线，恢复函数名中的下划线，调整字距与行距，将箭头改为直线开口，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/26-0709/26-0709.pdf#page=1",
    "objects": {
      "nodes": 15,
      "texts": 11,
      "drawio_edges": 3,
      "ppt_attached": 3,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cyclinbayes/thumb.png",
      "reference": "figures/cyclinbayes/reference.png",
      "ppt": "figures/cyclinbayes/ppt.png",
      "drawing": "figures/cyclinbayes/drawio.png",
      "pptx": "figures/cyclinbayes/cyclinbayes.pptx",
      "drawio": "figures/cyclinbayes/cyclinbayes.drawio"
    },
    "palette": {
      "name": "黑白线框",
      "roles": [
        {
          "hex": "#000000",
          "role": "函数、说明、边框与箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "模块底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 89.223
        },
        {
          "hex": "#000000",
          "pct": 3.882
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.358
        },
        {
          "hex": "#999999",
          "pct": 0.353
        },
        {
          "hex": "#656565",
          "pct": 0.259
        },
        {
          "hex": "#101010",
          "pct": 0.216
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.199
        },
        {
          "hex": "#888888",
          "pct": 0.195
        },
        {
          "hex": "#545454",
          "pct": 0.192
        },
        {
          "hex": "#767676",
          "pct": 0.125
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Typical cyclinbayes workflow: run a sampler, then perform graph selection, interval estimation, and motif posterior analysis.",
    "page_link": "index.html#cyclinbayes",
    "copyright": "© 2026 Robert D. Lee, Raymond K. W. Wong and Yang Ni"
  },
  {
    "id": "parallel-ops",
    "name": "Illustration of the computational graph for algorithms such as (cumulative) sum/minimum (on the left) and sorting (on the right) for n = 4.",
    "title": "Positional Attention: Expressivity and Learnability of Algorithmic Computation",
    "year": 2025,
    "authors": "Artur Back De Luca, George Giapitzakis, Shenghao Yang, Petar Veličković, Kimon Fountoulakis",
    "edition": "ICML 2025 · PMLR 267, pp. 2335–2390",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/back-de-luca25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/back-de-luca25a/back-de-luca25a.pdf",
    "page": 15,
    "section": "Appendix A.3 · Illustration of parallel algorithms",
    "figure": "7",
    "type": "算法机制图",
    "layout": "左右两幅计算图按行标记机器编号，按列标记通信轮次。",
    "function": "示例展示四台机器如何按轮次交换信息。左图所有连线表示累积求和或求最小值，橙色子集对应非累积计算。右图按奇偶轮次交替比较相邻机器上的值。这是论文用来解释任务的算法示例，不能当作模型学出的计算图。",
    "transfer": "按组移动机器节点，分别改写上标轮次和下标编号。保留黑色与橙色路径的区分。",
    "keywords": [
      "并行计算",
      "通信拓扑",
      "奇偶排序",
      "累积求和",
      "最小值",
      "算法示例"
    ],
    "changes": "补回两种算法的标题，用原生形状重画 28 个节点，将同一圆周上的入线分开，斜线端点与所属圆形分组。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 143,
      "texts": 87,
      "drawio_edges": 34,
      "ppt_attached": 34,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/parallel-ops/thumb.png",
      "reference": "figures/parallel-ops/reference.png",
      "ppt": "figures/parallel-ops/ppt.png",
      "drawing": "figures/parallel-ops/drawio.png",
      "pptx": "figures/parallel-ops/parallel-ops.pptx",
      "drawio": "figures/parallel-ops/parallel-ops.drawio"
    },
    "palette": {
      "name": "黑色与橙色路径",
      "roles": [
        {
          "hex": "#000000",
          "role": "累积计算的附加边、排序通信与文字"
        },
        {
          "hex": "#CC6600",
          "role": "求和或最小值的非累积计算路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 91.189
        },
        {
          "hex": "#000000",
          "pct": 2.762
        },
        {
          "hex": "#040300",
          "pct": 0.254
        },
        {
          "hex": "#CC6600",
          "pct": 0.191
        },
        {
          "hex": "#656565",
          "pct": 0.168
        },
        {
          "hex": "#323232",
          "pct": 0.113
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.103
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.066
        },
        {
          "hex": "#434343",
          "pct": 0.062
        },
        {
          "hex": "#F9F9F9",
          "pct": 0.06
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the computational graph for algorithms such as (cumulative) sum/minimum (on the left) and sorting (on the right) for n = 4.",
    "page_link": "index.html#parallel-ops",
    "copyright": "© 2025 Artur Back De Luca, George Giapitzakis, Shenghao Yang, Petar Veličković, Kimon Fountoulakis"
  },
  {
    "id": "eeg-encoder",
    "name": "An identical EEG encoder architecture is used across all analyses.",
    "title": "EEG-Language Pretraining for Highly Label-Efficient Clinical Phenotyping",
    "year": 2025,
    "authors": "Sam Gijsen, Kerstin Ritter",
    "edition": "ICML 2025 · PMLR 267, pp. 19480–19504",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/gijsen25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/gijsen25a/gijsen25a.pdf",
    "page": 17,
    "section": "Appendix B.2 · EEG Encoder",
    "figure": "7",
    "type": "模型结构图",
    "layout": "主干自上而下，投影支路与残差支路在加号处合并。右上单列并行卷积的内部结构。",
    "function": "左侧为各项实验共用的脑电编码器，虚线框中的残差单元重复四次，再做平均池化和展平。右上展开并行卷积，反射填充后分别用大小为 4、8、16 的一维卷积核，每路输出 32 维，拼接成 96 维。",
    "transfer": "可以成组移动连续层，双击组内一层改名。调整卷积核大小时分别修改右上三路，保留每路维数与拼接后维数的对应关系。",
    "keywords": [
      "脑电",
      "残差网络",
      "并行卷积",
      "编码器",
      "时间序列"
    ],
    "changes": "按原图重建主干、残差块和并行卷积展开区。保留原始层序和重复次数，拉开背景间距，调整分支间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 30,
      "texts": 26,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/eeg-encoder/thumb.png",
      "reference": "figures/eeg-encoder/reference.png",
      "ppt": "figures/eeg-encoder/ppt.png",
      "drawing": "figures/eeg-encoder/drawio.png",
      "pptx": "figures/eeg-encoder/eeg-encoder.pptx",
      "drawio": "figures/eeg-encoder/eeg-encoder.drawio"
    },
    "palette": {
      "name": "暖色卷积与浅蓝激活层",
      "roles": [
        {
          "hex": "#E99999",
          "role": "并行卷积"
        },
        {
          "hex": "#F4CCCC",
          "role": "一维卷积"
        },
        {
          "hex": "#FBE4CD",
          "role": "批归一化"
        },
        {
          "hex": "#C8DAF8",
          "role": "ELU 激活"
        },
        {
          "hex": "#D8D1E8",
          "role": "反射填充"
        },
        {
          "hex": "#D8D8D8",
          "role": "拼接"
        },
        {
          "hex": "#FFF2CC",
          "role": "最大池化"
        },
        {
          "hex": "#CFDFE2",
          "role": "平均池化"
        },
        {
          "hex": "#FFF9E8",
          "role": "残差单元背景"
        },
        {
          "hex": "#FCF4FC",
          "role": "并行卷积展开区"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 55.662
        },
        {
          "hex": "#FFF9E8",
          "pct": 9.479
        },
        {
          "hex": "#FCF4FC",
          "pct": 8.766
        },
        {
          "hex": "#000000",
          "pct": 4.233
        },
        {
          "hex": "#F4CCCC",
          "pct": 3.785
        },
        {
          "hex": "#E99999",
          "pct": 3.625
        },
        {
          "hex": "#FBE4CD",
          "pct": 3.62
        },
        {
          "hex": "#C8DAF8",
          "pct": 1.985
        },
        {
          "hex": "#FFF2CC",
          "pct": 0.98
        },
        {
          "hex": "#D8D8D8",
          "pct": 0.933
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "An identical EEG encoder architecture is used across all analyses.",
    "page_link": "index.html#eeg-encoder",
    "copyright": "© 2025 Sam Gijsen, Kerstin Ritter"
  },
  {
    "id": "layernorm",
    "name": "Res-Post-LayerNorm.",
    "title": "μnit Scaling: Simple and Scalable FP8 LLM Training",
    "year": 2025,
    "authors": "Saaketh Narayan, Abhay Gupta, Mansheej Paul, Davis Blalock",
    "edition": "ICML 2025 · PMLR 267, pp. 45720–45736",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/narayan25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25b/narayan25b.pdf",
    "page": 5,
    "section": "Fig. 4(a) · Res-Post-LayerNorm",
    "figure": "4",
    "type": "模型结构图",
    "layout": "上下两行均从左向右。横线传递残差，折线经过两个计算模块后自下方接入加法节点。",
    "function": "比较 Transformer 残差分支中两种层归一化位置。上排先归一化，再做注意力或前馈计算。下排在计算后归一化，再与残差相加。",
    "transfer": "可单独移动注意力、层归一化、前馈模块，或修改组内文字。修改支路时应保留加法节点的两个输入。",
    "keywords": [
      "Transformer",
      "残差连接",
      "LayerNorm",
      "μnit Scaling",
      "注意力",
      "前馈网络"
    ],
    "changes": "仅取图 4(a) 的两种模型结构，移除 (b) 和 (c) 的训练曲线。将输入 x 对齐残差线，转角改为直角，分别重建四个加法节点及各自的直连和计算支路。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 30,
      "texts": 22,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/layernorm/thumb.png",
      "reference": "figures/layernorm/reference.png",
      "ppt": "figures/layernorm/ppt.png",
      "drawing": "figures/layernorm/drawio.png",
      "pptx": "figures/layernorm/layernorm.pptx",
      "drawio": "figures/layernorm/layernorm.drawio"
    },
    "palette": {
      "name": "浅绿、淡蓝与米黄",
      "roles": [
        {
          "hex": "#E6F9E4",
          "role": "层归一化"
        },
        {
          "hex": "#EDF5FE",
          "role": "注意力"
        },
        {
          "hex": "#FDF3DC",
          "role": "前馈网络"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 31.096
        },
        {
          "hex": "#FFFFFE",
          "pct": 8.208
        },
        {
          "hex": "#FEFFFF",
          "pct": 7.994
        },
        {
          "hex": "#FFFEFF",
          "pct": 7.95
        },
        {
          "hex": "#FEFFFE",
          "pct": 7.382
        },
        {
          "hex": "#FEFEFF",
          "pct": 5.742
        },
        {
          "hex": "#FFFEFE",
          "pct": 4.997
        },
        {
          "hex": "#FEFEFE",
          "pct": 3.717
        },
        {
          "hex": "#FDF3DC",
          "pct": 2.138
        },
        {
          "hex": "#E7F9E5",
          "pct": 1.801
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Res-Post-LayerNorm.",
    "page_link": "index.html#layernorm",
    "copyright": "© 2025 Saaketh Narayan, Abhay Gupta, Mansheej Paul, Davis Blalock"
  },
  {
    "id": "slide-sparse",
    "name": "SlideSparse system overview.",
    "title": "SlideSparse: Fast and Flexible (2N-2):2N Structured Sparsity",
    "year": 2026,
    "authors": "Yingbo Hao, Hanyong Shao, Ting Song, Yan Xia, Di Zhang, Shaohan Huang, Xun Wu, Songchen Xu, Le Xu, Li Dong, Zewen Chi, Yi Zou, Furu Wei",
    "edition": "ICML 2026 · PMLR 306, pp. 40420–40477",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/hao26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/hao26a/hao26a.pdf",
    "page": 5,
    "section": "§4.3 · System Integration",
    "figure": "5",
    "type": "系统架构图",
    "layout": "按执行时机排成三列。虚线传递权重，在线激活从上方流向两步计算与输出。",
    "function": "离线把权重按滑动窗口扩展为满足 2:4 约束的表示，部署初始化时压缩。每次推理将激活量化与滑动变换合并，再使用压缩权重完成稀疏矩阵乘法。",
    "transfer": "单独移动各步模块时检查维度、数值精度与稀疏度说明。保留压缩权重直达第二步的虚线。",
    "keywords": [
      "SlideSparse",
      "结构化稀疏",
      "推理加速",
      "权重压缩",
      "量化",
      "cuSPARSELt"
    ],
    "changes": "依论文原页补全三块背景的圆角与留白。重绘跨阶段虚线、在线计算边框和五条纵向实线。维度整段斜体，保留原图标签及精度选项。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 33,
      "texts": 21,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/slide-sparse/thumb.png",
      "reference": "figures/slide-sparse/reference.png",
      "ppt": "figures/slide-sparse/ppt.png",
      "drawing": "figures/slide-sparse/drawio.png",
      "pptx": "figures/slide-sparse/slide-sparse.pptx",
      "drawio": "figures/slide-sparse/slide-sparse.drawio"
    },
    "palette": {
      "name": "灰蓝绿分区与紫色计算模块",
      "roles": [
        {
          "hex": "#EBEBEB",
          "role": "离线准备"
        },
        {
          "hex": "#DDEEFC",
          "role": "部署初始化"
        },
        {
          "hex": "#E0F1E1",
          "role": "在线推理"
        },
        {
          "hex": "#B8CDE4",
          "role": "原始稀疏权重"
        },
        {
          "hex": "#006FC0",
          "role": "原始权重轮廓"
        },
        {
          "hex": "#AFCFA2",
          "role": "扩展权重"
        },
        {
          "hex": "#FBD294",
          "role": "压缩及压缩结果"
        },
        {
          "hex": "#D9C0DD",
          "role": "在线计算区域"
        },
        {
          "hex": "#E2D1E7",
          "role": "计算步骤"
        },
        {
          "hex": "#D5B0DA",
          "role": "激活和输出"
        },
        {
          "hex": "#853C91",
          "role": "在线模块描边"
        }
      ],
      "top_pixels": [
        {
          "hex": "#DDEEFC",
          "pct": 26.157
        },
        {
          "hex": "#EBEBEB",
          "pct": 18.737
        },
        {
          "hex": "#E0F1E1",
          "pct": 16.063
        },
        {
          "hex": "#D9C0DD",
          "pct": 6.295
        },
        {
          "hex": "#E2D1E7",
          "pct": 5.053
        },
        {
          "hex": "#FFFFFF",
          "pct": 4.673
        },
        {
          "hex": "#FBD294",
          "pct": 3.798
        },
        {
          "hex": "#000000",
          "pct": 3.781
        },
        {
          "hex": "#D5B0DA",
          "pct": 2.516
        },
        {
          "hex": "#853C91",
          "pct": 2.354
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "SlideSparse system overview.",
    "page_link": "index.html#slide-sparse",
    "copyright": "© 2026 Yingbo Hao, Hanyong Shao, Ting Song, Yan Xia, Di Zhang, Shaohan Huang, Xun Wu, Songchen Xu, Le Xu, Li Dong, Zewen Chi, Yi Zou, Furu Wei"
  },
  {
    "id": "hisd",
    "name": "Overview of the HiSD pipeline.",
    "title": "Unsupervised Hierarchical Skill Discovery",
    "year": 2026,
    "authors": "Damion Harvey, Geraud Nangue Tasse, Benjamin Rosman, Branden Ingram, Steven James",
    "edition": "ICML 2026 · PMLR 306, pp. 40711–40737",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/harvey26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/harvey26a/harvey26a.pdf",
    "page": 4,
    "section": "§4 · Hierarchical Skill Discovery",
    "figure": "2",
    "type": "技术路线图",
    "layout": "从左向右依次展示观测、技能识别、分段轨迹、序列压缩及符号层次。右侧树中 H1 分成 N1 和 N2，两支依次覆盖 a、b 和 c、d。",
    "function": "HiSD 用时间动作分割方法把无标签轨迹切成技能序列。改进的 Sequitur 算法找出重复的子序列，构成可复用的技能层次。",
    "transfer": "可单独改写观测下标、阶段标题和树节点。更换技能时按轨迹顺序对应叶节点，整棵树移动时同时选中外框和七个节点。",
    "keywords": [
      "HiSD",
      "无监督技能发现",
      "轨迹分割",
      "TAS",
      "Sequitur",
      "语法归纳",
      "层次强化学习"
    ],
    "changes": "重建五段流程、十组带独立下标的变量、四个主箭头和六条树边。分开五组图下说明，恢复树内的全部标签。叠页用细描边替代阴影，调整箭头粗细。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 88,
      "texts": 68,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/hisd/thumb.png",
      "reference": "figures/hisd/reference.png",
      "ppt": "figures/hisd/ppt.png",
      "drawing": "figures/hisd/drawio.png",
      "pptx": "figures/hisd/hisd.pptx",
      "drawio": "figures/hisd/hisd.drawio"
    },
    "palette": {
      "name": "浅蓝识别、浅粉压缩与分段色带",
      "roles": [
        {
          "hex": "#CEE3FF",
          "role": "技能识别"
        },
        {
          "hex": "#FFEFEF",
          "role": "序列压缩"
        },
        {
          "hex": "#B7F4EC",
          "role": "第一段"
        },
        {
          "hex": "#FFF6A0",
          "role": "第二段与叶 b"
        },
        {
          "hex": "#FFD8D8",
          "role": "第三段与叶 c"
        },
        {
          "hex": "#53C35D",
          "role": "根节点"
        },
        {
          "hex": "#FFDCA5",
          "role": "中间节点"
        },
        {
          "hex": "#C2F6C7",
          "role": "叶 a"
        },
        {
          "hex": "#D6F9F4",
          "role": "叶 d"
        },
        {
          "hex": "#000000",
          "role": "箭头与正文"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 60.541
        },
        {
          "hex": "#FFEFEF",
          "pct": 11.472
        },
        {
          "hex": "#CEE3FF",
          "pct": 7.659
        },
        {
          "hex": "#000000",
          "pct": 2.531
        },
        {
          "hex": "#FFD8D8",
          "pct": 1.099
        },
        {
          "hex": "#FFF6A0",
          "pct": 1.068
        },
        {
          "hex": "#FDBDD8",
          "pct": 0.522
        },
        {
          "hex": "#B7F4EC",
          "pct": 0.471
        },
        {
          "hex": "#272B33",
          "pct": 0.434
        },
        {
          "hex": "#B4D5FF",
          "pct": 0.422
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the HiSD pipeline.",
    "page_link": "index.html#hisd",
    "copyright": "© 2026 Damion Harvey, Geraud Nangue Tasse, Benjamin Rosman, Branden Ingram, Steven James"
  },
  {
    "id": "memory-pipeline",
    "name": "Four-Step Memory Processing Pipeline in LLMs: Prepare Memory preprocesses and structures raw memory for efficient access; Compute Relevancy assigns relevance scores to memory entries with respect to the input query; Retrieval extracts the most relevant memory based on these scores; and Apply to Inference integrates retrieved content and input into intermediate outputs, used in the rest operations in LLMs to produce tokens.",
    "title": "Understand and Accelerate Memory Processing Pipeline for Large Language Model Inference",
    "year": 2026,
    "authors": "Zifan He, Rui Ma, Yizhou Sun, Jason Cong",
    "edition": "ICML 2026 · PMLR 306, pp. 41729–41752",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/he26ab.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/he26ab/he26ab.pdf",
    "page": 3,
    "section": "§3.1 · Memory Processing Pipeline",
    "figure": "2",
    "type": "推理流程图",
    "layout": "横向四步。上方原始记忆直达检索，下方输入分两路，分别进入相关度计算和推理。推理入口分开接收两路数据。",
    "function": "大语言模型推理先为记忆建立索引，再结合当前输入计算相关度。检索步骤按分数从原始记忆中提取内容。推理模块同时接收检索结果和当前输入，产生中间输出。",
    "transfer": "修改检索或推理步骤时，分别保留记忆和输入两条旁路。分数、索引和检索内容的文字说明可独立移动。",
    "keywords": [
      "LLM",
      "长上下文",
      "记忆处理",
      "稀疏注意力",
      "RAG",
      "检索",
      "推理加速"
    ],
    "changes": "恢复四个阶段及两路外部输入和中间输出，分开推理入口，增加列间距。文档属性只用冒号前的标题，目录和来源文件保留完整原图注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 25,
      "texts": 18,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/memory-pipeline/thumb.png",
      "reference": "figures/memory-pipeline/reference.png",
      "ppt": "figures/memory-pipeline/ppt.png",
      "drawing": "figures/memory-pipeline/drawio.png",
      "pptx": "figures/memory-pipeline/memory-pipeline.pptx",
      "drawio": "figures/memory-pipeline/memory-pipeline.drawio"
    },
    "palette": {
      "name": "蓝色准备、绿色计算、红色检索与紫色推理",
      "roles": [
        {
          "hex": "#D9E7FB",
          "role": "记忆准备"
        },
        {
          "hex": "#D5E7D4",
          "role": "相关度计算"
        },
        {
          "hex": "#F7CDCC",
          "role": "检索"
        },
        {
          "hex": "#E1D5E7",
          "role": "推理"
        },
        {
          "hex": "#6B8EBE",
          "role": "准备边框"
        },
        {
          "hex": "#81B366",
          "role": "计算边框"
        },
        {
          "hex": "#B8534F",
          "role": "检索边框"
        },
        {
          "hex": "#9573A6",
          "role": "推理边框"
        },
        {
          "hex": "#000000",
          "role": "文字与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 66.564
        },
        {
          "hex": "#F7CDCC",
          "pct": 5.385
        },
        {
          "hex": "#D9E7FB",
          "pct": 4.992
        },
        {
          "hex": "#E1D5E7",
          "pct": 4.923
        },
        {
          "hex": "#D5E7D4",
          "pct": 4.803
        },
        {
          "hex": "#000000",
          "pct": 2.068
        },
        {
          "hex": "#9573A6",
          "pct": 0.519
        },
        {
          "hex": "#6B8EBE",
          "pct": 0.518
        },
        {
          "hex": "#81B366",
          "pct": 0.468
        },
        {
          "hex": "#B8534F",
          "pct": 0.466
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Four-Step Memory Processing Pipeline in LLMs: Prepare Memory preprocesses and structures raw memory for efficient access; Compute Relevancy assigns relevance scores to memory entries with respect to the input query; Retrieval extracts the most relevant memory based on these scores; and Apply to Inference integrates retrieved content and input into intermediate outputs, used in the rest operations in LLMs to produce tokens.",
    "page_link": "index.html#memory-pipeline",
    "copyright": "© 2026 Zifan He, Rui Ma, Yizhou Sun, Jason Cong"
  },
  {
    "id": "iapo",
    "name": "Illustration of the information-aware advantage shaping module, where s_{i,j} and c_{i,j} are token-wise advantages of the informativeness level and exploration adjustment of the jth token in the ith completion o_i of the completions group {o_i}_{i=1}^G.",
    "title": "IAPO: Information-Aware Policy Optimization for Token-Efficient Reasoning",
    "year": 2026,
    "authors": "Yinhan He, Yaochen Zhu, Mingjia Shi, Wendy Zheng, Lin Su, Xiaoqing Wang, Qi Guo, Jundong Li",
    "edition": "ICML 2026 · PMLR 306, pp. 42352–42396",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/he26ba.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/he26ba/he26ba.pdf",
    "page": 3,
    "section": "§3.1、§3.2 · Information-aware advantage shaping",
    "figure": "2",
    "type": "模块交互图",
    "layout": "水平采样与评分主线，上下两个矩阵分支在中央汇合，顶边回传。",
    "function": "把序列奖励与词元级的信息量、探索调整一起送入组内计算，所得优势值沿上方回路返回策略模型。",
    "transfer": "成组移动奖励序列和两块矩阵，改写每格的变量及双下标。用两种填充色区分参与更新和冻结的模型。",
    "keywords": [
      "IAPO",
      "强化学习",
      "策略优化",
      "组内计算",
      "优势塑形",
      "词元",
      "奖励模型"
    ],
    "changes": "重新排布输出、奖励、优势值和两块矩阵，恢复回传线的汇合点。按论文页补全图注末尾的求值范围。变量与下标用可编辑文字分组，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 95,
      "texts": 66,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/iapo/thumb.png",
      "reference": "figures/iapo/reference.png",
      "ppt": "figures/iapo/ppt.png",
      "drawing": "figures/iapo/drawio.png",
      "pptx": "figures/iapo/iapo.pptx",
      "drawio": "figures/iapo/iapo.drawio"
    },
    "palette": {
      "name": "浅蓝、淡黄与橙色虚线",
      "roles": [
        {
          "hex": "#DFEAF8",
          "role": "冻结的模型"
        },
        {
          "hex": "#FFF2CC",
          "role": "更新的策略模型"
        },
        {
          "hex": "#F2F2F2",
          "role": "分组序列与矩阵底板"
        },
        {
          "hex": "#F8CAAD",
          "role": "优势塑形区域的虚线边界"
        },
        {
          "hex": "#000000",
          "role": "文字与连接线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 63.403
        },
        {
          "hex": "#DFEAF8",
          "pct": 8.37
        },
        {
          "hex": "#F2F2F2",
          "pct": 8.209
        },
        {
          "hex": "#FFF2CC",
          "pct": 3.496
        },
        {
          "hex": "#EDEDED",
          "pct": 2.534
        },
        {
          "hex": "#000000",
          "pct": 2.213
        },
        {
          "hex": "#E0EAF8",
          "pct": 1.541
        },
        {
          "hex": "#172B51",
          "pct": 1.214
        },
        {
          "hex": "#F8CAAD",
          "pct": 0.735
        },
        {
          "hex": "#323232",
          "pct": 0.17
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the information-aware advantage shaping module, where s_{i,j} and c_{i,j} are token-wise advantages of the informativeness level and exploration adjustment of the jth token in the ith completion o_i of the completions group {o_i}_{i=1}^G.",
    "page_link": "index.html#iapo",
    "copyright": "© 2026 Yinhan He, Yaochen Zhu, Mingjia Shi, Wendy Zheng, Lin Su, Xiaoqing Wang, Qi Guo, Jundong Li"
  },
  {
    "id": "feature-embed",
    "name": "Model architecture.",
    "title": "Private Learning with Public Feature Conditioning",
    "year": 2026,
    "authors": "Shuli Jiang, Walid Krichene, Nicolas Mayoraz",
    "edition": "ICML 2026 · PMLR 306, pp. 52582–52607",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/jiang26w.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/jiang26w/jiang26w.pdf",
    "page": 2,
    "section": "Introduction · Model architecture",
    "figure": "1",
    "type": "模型结构图",
    "layout": "两组蓝色输入自下而上汇入橙色预测层，左侧列出三个层级。",
    "function": "公共特征和私有特征分别经过线性嵌入，再送入共享预测层。论文也讨论省略预测层的线性回归情形。",
    "transfer": "替换两路特征名称，按组移动输入和嵌入模块，单独编辑参数与上标。",
    "keywords": [
      "特征嵌入",
      "公共特征",
      "私有特征",
      "回归",
      "差分隐私",
      "Cond-DP"
    ],
    "changes": "从同页拆出图 1，去掉图 2 的特征谱。渐变取原图代表色，分层括号改用直角，空心箭头改为原生实心连接符。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 39,
      "texts": 19,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/feature-embed/thumb.png",
      "reference": "figures/feature-embed/reference.png",
      "ppt": "figures/feature-embed/ppt.png",
      "drawing": "figures/feature-embed/drawio.png",
      "pptx": "figures/feature-embed/feature-embed.pptx",
      "drawio": "figures/feature-embed/feature-embed.drawio"
    },
    "palette": {
      "name": "橙色参数与蓝色输入",
      "roles": [
        {
          "hex": "#E9A590",
          "role": "可训练的嵌入和预测参数"
        },
        {
          "hex": "#7EB7E5",
          "role": "两路输入数据"
        },
        {
          "hex": "#E9E9E9",
          "role": "图例底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.323
        },
        {
          "hex": "#E9E9E9",
          "pct": 4.993
        },
        {
          "hex": "#EDB19C",
          "pct": 0.693
        },
        {
          "hex": "#E9A590",
          "pct": 0.641
        },
        {
          "hex": "#EB997C",
          "pct": 0.626
        },
        {
          "hex": "#EA9A7F",
          "pct": 0.599
        },
        {
          "hex": "#EAA792",
          "pct": 0.584
        },
        {
          "hex": "#EAAA94",
          "pct": 0.542
        },
        {
          "hex": "#EBAE99",
          "pct": 0.541
        },
        {
          "hex": "#E9A48F",
          "pct": 0.53
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Model architecture.",
    "page_link": "index.html#feature-embed",
    "copyright": "© 2026 Shuli Jiang, Walid Krichene, Nicolas Mayoraz"
  },
  {
    "id": "couplednet",
    "name": "Architecture of CoupledNet: The network consists of (a) an input layer (either linear or Fourier-embedded), which elevates the original coordinates to a high-dimensional embedding space.",
    "title": "Deep Coupling Learning for Solving PDEs",
    "year": 2026,
    "authors": "Lingshi Meng, Haosen Shi, Sinno Jialin Pan",
    "edition": "ICML 2026 · PMLR 306, pp. 88038–88056",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/meng26i.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/meng26i/meng26i.pdf",
    "page": 4,
    "section": "§3.1 Coupled Block，式 (3)",
    "figure": "1",
    "type": "模型结构图",
    "layout": "横向主干，上方直通与两条变换支路，下方先乘后加。",
    "function": "把输入按分量拆开。第一分量直通，同时计算缩放和偏移。第二分量依次乘上缩放系数、加上偏移量，两者再合并输出。",
    "transfer": "分别编辑内层两组线性层与激活层的重复次数、外层耦合块的堆叠次数。移动两个运算圆时保留入线方向。",
    "keywords": [
      "CoupledNet",
      "偏微分方程",
      "耦合层",
      "仿射变换",
      "LayerNorm",
      "可逆网络"
    ],
    "changes": "重画跨模块直通线、运算圆和矩阵括号，区分内部 ×2 和整块 ×N。变量与下标用可编辑文字分组，补充出处。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 58,
      "texts": 32,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/couplednet/thumb.png",
      "reference": "figures/couplednet/reference.png",
      "ppt": "figures/couplednet/ppt.png",
      "drawing": "figures/couplednet/drawio.png",
      "pptx": "figures/couplednet/couplednet.pptx",
      "drawio": "figures/couplednet/couplednet.drawio"
    },
    "palette": {
      "name": "蓝色层、浅粉变换与米色外框",
      "roles": [
        {
          "hex": "#B0DDF0",
          "role": "输入、输出与线性层"
        },
        {
          "hex": "#FAD9D5",
          "role": "置换、激活与归一化"
        },
        {
          "hex": "#B9C7D3",
          "role": "分量与输出向量"
        },
        {
          "hex": "#F9F6EC",
          "role": "重复耦合块"
        },
        {
          "hex": "#000000",
          "role": "文字与连接线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F9F6EC",
          "pct": 60.097
        },
        {
          "hex": "#FFFFFF",
          "pct": 21.142
        },
        {
          "hex": "#FAD9D5",
          "pct": 4.753
        },
        {
          "hex": "#B0DDF0",
          "pct": 4.649
        },
        {
          "hex": "#B9C7D3",
          "pct": 3.446
        },
        {
          "hex": "#000000",
          "pct": 1.408
        },
        {
          "hex": "#D7D5CC",
          "pct": 0.292
        },
        {
          "hex": "#36383C",
          "pct": 0.068
        },
        {
          "hex": "#F9F6ED",
          "pct": 0.054
        },
        {
          "hex": "#FBF9F3",
          "pct": 0.053
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of CoupledNet: The network consists of (a) an input layer (either linear or Fourier-embedded), which elevates the original coordinates to a high-dimensional embedding space.",
    "page_link": "index.html#couplednet",
    "copyright": "© 2026 Lingshi Meng, Haosen Shi, Sinno Jialin Pan"
  },
  {
    "id": "bilevel-mdp",
    "name": "Bi-level (two-layer) MDP construction.",
    "title": "OGPO: Sample Efficient Full-Finetuning of Generative Control Policies",
    "year": 2026,
    "authors": "Sarvesh Patil, Mitsuhiko Nakamoto, Manan Agarwal, Shashwat Saxena, Jesse Zhang, Giri Anantharaman, Cleah Winston, Chaoyi Pan, Douglas Chen, Nai-Chieh Huang, Zeynep Temel, Oliver Kroemer, Sergey Levine, Abhishek Gupta, Hongkai Dai, Paarth Shah, Max Simchowitz",
    "edition": "ICML 2026 · PMLR 306, pp. 97448–97485",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/patil26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/patil26a/patil26a.pdf",
    "page": 21,
    "section": "Appendix D · Bi-Level MDP",
    "figure": "9",
    "type": "算法机制图",
    "layout": "左右两个时间段，蓝色节点显示状态和内部动作，红色节点展开动作生成，绿色节点表示奖励。",
    "function": "在每个环境步中，策略通过多个内部步骤更新动作变量，环境状态保持不变。只有内部索引降到零时才产生奖励并转入下一环境步。",
    "transfer": "修改步数和动作下标，整体移动圆形节点与内部标签。虚线指向下一个环境步。",
    "keywords": [
      "双层马尔可夫决策过程",
      "生成式策略",
      "动作生成",
      "MDP",
      "OGPO",
      "强化学习"
    ],
    "changes": "重建两组状态、动作和奖励，区分实线和跨步虚线。统一使用实心箭头，斜线的透明端点与圆形节点同组，红色箭头保留 Q 值标记。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 117,
      "texts": 61,
      "drawio_edges": 25,
      "ppt_attached": 25,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/bilevel-mdp/thumb.png",
      "reference": "figures/bilevel-mdp/reference.png",
      "ppt": "figures/bilevel-mdp/ppt.png",
      "drawing": "figures/bilevel-mdp/drawio.png",
      "pptx": "figures/bilevel-mdp/bilevel-mdp.pptx",
      "drawio": "figures/bilevel-mdp/bilevel-mdp.drawio"
    },
    "palette": {
      "name": "状态蓝、动作红与奖励绿",
      "roles": [
        {
          "hex": "#E9EFF7",
          "role": "本步的第一个状态节点"
        },
        {
          "hex": "#CEDEF8",
          "role": "第二个状态节点"
        },
        {
          "hex": "#B2CCF1",
          "role": "第三个状态节点"
        },
        {
          "hex": "#97BEF6",
          "role": "内部索引为一的状态节点"
        },
        {
          "hex": "#FFF0F0",
          "role": "初始动作"
        },
        {
          "hex": "#FDC8C8",
          "role": "中间动作"
        },
        {
          "hex": "#F09D99",
          "role": "本步最终动作"
        },
        {
          "hex": "#D5E7D4",
          "role": "奖励"
        },
        {
          "hex": "#B10000",
          "role": "Q 值的时间边界"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F5F5F5",
          "pct": 44.259
        },
        {
          "hex": "#FFFFFF",
          "pct": 30.808
        },
        {
          "hex": "#F09D99",
          "pct": 2.028
        },
        {
          "hex": "#FFF0F0",
          "pct": 2.012
        },
        {
          "hex": "#97BEF6",
          "pct": 2.004
        },
        {
          "hex": "#D5E7D4",
          "pct": 1.996
        },
        {
          "hex": "#E9EFF7",
          "pct": 1.991
        },
        {
          "hex": "#FDC8C8",
          "pct": 1.985
        },
        {
          "hex": "#CEDEF8",
          "pct": 1.973
        },
        {
          "hex": "#B2CCF1",
          "pct": 1.97
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Bi-level (two-layer) MDP construction.",
    "page_link": "index.html#bilevel-mdp",
    "copyright": "© 2026 Sarvesh Patil, Mitsuhiko Nakamoto, Manan Agarwal, Shashwat Saxena, Jesse Zhang, Giri Anantharaman, Cleah Winston, Chaoyi Pan, Douglas Chen, Nai-Chieh Huang, Zeynep Temel, Oliver Kroemer, Sergey Levine, Abhishek Gupta, Hongkai Dai, Paarth Shah, Max Simchowitz"
  },
  {
    "id": "earl-afs",
    "name": "Detailed architecture of the proposed AFS.",
    "title": "EARL: Towards a Unified Analysis-Guided Reinforcement Learning Framework for Egocentric Interaction Reasoning and Pixel Grounding",
    "year": 2026,
    "authors": "Yuejiao Su, Xinshen Zhang, Zhen Ye, Lei Yao, Lap-Pui Chau, Yi Wang",
    "edition": "ICML 2026 · PMLR 306, pp. 116184–116201",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/su26q.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/su26q/su26q.pdf",
    "page": 5,
    "section": "§3.3 · Analysis-guided Feature Synthesizer, Eqs. 4–5",
    "figure": "3",
    "type": "模块交互图",
    "layout": "左列自上而下，中央三路自下而上。右列由注意力矩阵向下流到残差相加。下方图例分别表示点积与加法。",
    "function": "EARL 的 AFS 将分析特征依次送入感知机、层归一化和卷积，生成 Q、K、V。由 Q 和 K 计算注意力矩阵 A，用 A 加权 V，经过感知机后与嵌入特征相加得到输出。",
    "transfer": "替换四组特征的色块，成组移动卷积、Q、K、V 或注意力矩阵。维度后缀和特征下标可独立修改。",
    "keywords": [
      "EARL",
      "AFS",
      "自注意力",
      "特征合成",
      "残差相加",
      "第一视角",
      "QKV"
    ],
    "changes": "按同版论文去除页眉，重建输入、卷积、三组投影、两次乘积与残差加法。将共用线段分成三条独立引线，注意力矩阵的渐变按行取色，手写字母改为斜体。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 87,
      "texts": 33,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/earl-afs/thumb.png",
      "reference": "figures/earl-afs/reference.png",
      "ppt": "figures/earl-afs/ppt.png",
      "drawing": "figures/earl-afs/drawio.png",
      "pptx": "figures/earl-afs/earl-afs.pptx",
      "drawio": "figures/earl-afs/earl-afs.drawio"
    },
    "palette": {
      "name": "浅黄表示处理模块，蓝绿表示注意力，淡紫表示输出",
      "roles": [
        {
          "hex": "#FFF6CD",
          "role": "感知机、归一化与卷积"
        },
        {
          "hex": "#042433",
          "role": "特征边框"
        },
        {
          "hex": "#E8E8E8",
          "role": "三路向量底色"
        },
        {
          "hex": "#000000",
          "role": "主线、字与运算符"
        },
        {
          "hex": "#DCEAF7",
          "role": "输入、投影及 Q"
        },
        {
          "hex": "#7F7F7F",
          "role": "维度及边界"
        },
        {
          "hex": "#F0EDFE",
          "role": "输出"
        },
        {
          "hex": "#C1E5F5",
          "role": "加权特征"
        },
        {
          "hex": "#DAF2D0",
          "role": "K"
        },
        {
          "hex": "#83CBEB",
          "role": "V"
        },
        {
          "hex": "#CAF0FA",
          "role": "注意力首行"
        },
        {
          "hex": "#C8F1ED",
          "role": "注意力中行"
        },
        {
          "hex": "#C5F2D8",
          "role": "注意力末行"
        },
        {
          "hex": "#FFFFFF",
          "role": "底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 69.371
        },
        {
          "hex": "#FFF6CD",
          "pct": 9.256
        },
        {
          "hex": "#042433",
          "pct": 1.638
        },
        {
          "hex": "#E8E8E8",
          "pct": 1.536
        },
        {
          "hex": "#000000",
          "pct": 1.48
        },
        {
          "hex": "#DCEAF7",
          "pct": 1.176
        },
        {
          "hex": "#7F7F7F",
          "pct": 1.069
        },
        {
          "hex": "#F0EDFE",
          "pct": 0.858
        },
        {
          "hex": "#C1E5F5",
          "pct": 0.436
        },
        {
          "hex": "#DAF2D0",
          "pct": 0.221
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Detailed architecture of the proposed AFS.",
    "page_link": "index.html#earl-afs",
    "copyright": "© 2026 Yuejiao Su, Xinshen Zhang, Zhen Ye, Lei Yao, Lap-Pui Chau, Yi Wang"
  },
  {
    "id": "infer-acoustics",
    "name": "A visualization of our network architecture.",
    "title": "INFER: Learning Implicit Neural Frequency Response Fields for Confined Acoustic Environments",
    "year": 2026,
    "authors": "Harshvardhan C. Takawale, Nirupam Roy, C. Phillip Brown",
    "edition": "ICML 2026 · PMLR 306, pp. 118334–118353",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/takawale26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/takawale26a/takawale26a.pdf",
    "page": 14,
    "section": "Appendix A.2.1 · Model Architecture, Datasets and Renderer Details",
    "figure": "5",
    "type": "模型结构图",
    "layout": "左侧共享输入，上排衰减编解码，下排信号网络。右侧两种输出与对应分支水平对齐。",
    "function": "INFER 预测封闭空间的声学频率响应。衰减编码器把特征同时送入解码器和信号网络。信号网络另接编码输入，两个分支分别给出带物理约束的复衰减和复频域信号。",
    "transfer": "移动编码器时保留两路输出。编辑信号网络时分别检查来自输入及编码器的连线。宽度依照图 5 与附录 A.2.1 的分模块说明，表 7 另列 8 层和每层 256 个单元。",
    "keywords": [
      "INFER",
      "声学神经场",
      "复频率响应",
      "频率相关衰减",
      "物理约束",
      "信号网络"
    ],
    "changes": "按图 5 重建六个可移动分组和六条连接。保留两条输入曲线，统一曲率和箭头，编码器到另两个模块用直线连接。保留输入中的下划线和各层宽度。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 25,
      "texts": 19,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/infer-acoustics/thumb.png",
      "reference": "figures/infer-acoustics/reference.png",
      "ppt": "figures/infer-acoustics/ppt.png",
      "drawing": "figures/infer-acoustics/drawio.png",
      "pptx": "figures/infer-acoustics/infer-acoustics.pptx",
      "drawio": "figures/infer-acoustics/infer-acoustics.drawio"
    },
    "palette": {
      "name": "灰色输入、浅蓝网络与暖黄输出",
      "roles": [
        {
          "hex": "#E0E0E0",
          "role": "共享输入"
        },
        {
          "hex": "#E6F2FC",
          "role": "衰减与信号网络"
        },
        {
          "hex": "#FDF3E2",
          "role": "两类复数输出"
        },
        {
          "hex": "#9B81D9",
          "role": "模块边框"
        },
        {
          "hex": "#333333",
          "role": "文字与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 56.764
        },
        {
          "hex": "#E6F2FC",
          "pct": 13.479
        },
        {
          "hex": "#FDF3E2",
          "pct": 9.786
        },
        {
          "hex": "#E0E0E0",
          "pct": 4.165
        },
        {
          "hex": "#333333",
          "pct": 0.437
        },
        {
          "hex": "#E5F1FB",
          "pct": 0.164
        },
        {
          "hex": "#FCF2E1",
          "pct": 0.15
        },
        {
          "hex": "#FEFDFE",
          "pct": 0.125
        },
        {
          "hex": "#F8F7FC",
          "pct": 0.105
        },
        {
          "hex": "#9B81D9",
          "pct": 0.105
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A visualization of our network architecture.",
    "page_link": "index.html#infer-acoustics",
    "copyright": "© 2026 Harshvardhan C. Takawale, Nirupam Roy, C. Phillip Brown"
  },
  {
    "id": "consmsa",
    "name": "Details of our Consensus module.",
    "title": "ConsMSA: Semantic Distribution Consistency Learning for Multimodal Sentiment Analysis",
    "year": 2026,
    "authors": "Pan Wang, Lipeng Ke, Huajun Ying, Pritish Mohapatra, Rohan Sarkar, Suresh Lakhani, Sankar Venkataraman, Jingtong Hu",
    "edition": "ICML 2026 · PMLR 306, pp. 127412–127426",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/wang26cz.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26cz/wang26cz.pdf",
    "page": 4,
    "section": "§3.4 · I²CS-based Consistency Loss, Eqs. 3–8",
    "figure": "3",
    "type": "模块交互图",
    "layout": "从底部向上读。黄色为文本，蓝色为音频。两条交叉线向对侧 InterCS 输送分布。外侧 Max 给出权重，顶部先乘后相加。",
    "function": "文本与音频特征分别映射成情感类别分布。每个词元既与同模态词元比较，也与另一模态的词元比较。两类差异合成为 I²CS，再按最大类别概率加权，得到一致性损失。分值越低表示越一致。",
    "transfer": "移动一个 Softmax，检查通向同模态、跨模态和最大值的分支。两条交叉线只在视觉上相交，各自连接独立的输入端口。",
    "keywords": [
      "ConsMSA",
      "多模态情感分析",
      "共识模块",
      "一致性损失",
      "文本与音频",
      "语义分布",
      "I²CS"
    ],
    "changes": "按原图恢复七对特征标记，分开两路跨模态输入，校正损失及概率上下标。输入小图形简化为圆角块。将交叉线改成有独立端口的折线，保留两个乘法节点及求和节点。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 85,
      "texts": 50,
      "drawio_edges": 27,
      "ppt_attached": 27,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/consmsa/thumb.png",
      "reference": "figures/consmsa/reference.png",
      "ppt": "figures/consmsa/ppt.png",
      "drawing": "figures/consmsa/drawio.png",
      "pptx": "figures/consmsa/consmsa.pptx",
      "drawio": "figures/consmsa/consmsa.drawio"
    },
    "palette": {
      "name": "浅绿底色，黄蓝区分模态，灰紫表示一致性评分",
      "roles": [
        {
          "hex": "#EAF4EA",
          "role": "共识模块底色"
        },
        {
          "hex": "#F7E386",
          "role": "文本通路"
        },
        {
          "hex": "#B0DAF0",
          "role": "音频通路"
        },
        {
          "hex": "#C4B4BB",
          "role": "模态内及模态间联合评分"
        },
        {
          "hex": "#FFE497",
          "role": "文本特征"
        },
        {
          "hex": "#95C8FF",
          "role": "音频特征"
        },
        {
          "hex": "#B8534F",
          "role": "相关性提示"
        },
        {
          "hex": "#000000",
          "role": "文字、边框与连接"
        },
        {
          "hex": "#FFFFFF",
          "role": "运算节点底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#EAF4EA",
          "pct": 55.892
        },
        {
          "hex": "#FFFFFF",
          "pct": 21.615
        },
        {
          "hex": "#000000",
          "pct": 6.4
        },
        {
          "hex": "#F7E386",
          "pct": 3.105
        },
        {
          "hex": "#B0DAF0",
          "pct": 3.087
        },
        {
          "hex": "#C4B4BB",
          "pct": 1.541
        },
        {
          "hex": "#FFE497",
          "pct": 0.544
        },
        {
          "hex": "#95C8FF",
          "pct": 0.541
        },
        {
          "hex": "#B8534F",
          "pct": 0.369
        },
        {
          "hex": "#2D2F2D",
          "pct": 0.163
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Details of our Consensus module.",
    "page_link": "index.html#consmsa",
    "copyright": "© 2026 Pan Wang, Lipeng Ke, Huajun Ying, Pritish Mohapatra, Rohan Sarkar, Suresh Lakhani, Sankar Venkataraman, Jingtong Hu"
  },
  {
    "id": "sparse-neighbor",
    "name": "The generation process of the sparse neighbor attention map, where 1 marks blocks included in attention.",
    "title": "Enhanced Latent-Space Adversarial Training for Super-Resolution",
    "year": 2026,
    "authors": "Liangbin Xie, Zheyuan Li, Fanghua Yu, Xinqi Lin, Jun-Hao Zhuang, Jinfan Hu, Jinjin Gu, Jiantao Zhou, Chao Dong",
    "edition": "ICML 2026 · PMLR 306, pp. 139491–139506",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/xie26n.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/xie26n/xie26n.pdf",
    "page": 5,
    "section": "§4.3 · Reducing Inference Latency",
    "figure": "7",
    "type": "算法机制图",
    "layout": "并列三幅 33×33 网格，从左到右展示完整注意力、邻域约束和 Top-k 选择。",
    "function": "为降低超分辨率推理延迟，先将完整的块注意力限制到邻域，再结合 Top-k 筛选形成稀疏注意力图。",
    "transfer": "单独编辑每个阶段的标题，移动整组矩阵。黑色连续区按矩形合并，调整掩码时按格距编辑矩形边界。",
    "keywords": [
      "稀疏注意力",
      "邻域限制",
      "Top-k",
      "块注意力",
      "超分辨率"
    ],
    "changes": "恢复完整横竖网格和两个黑白掩码，使用可编辑矩形消除拼接细缝，空心箭头改为实心连接符。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 381,
      "texts": 4,
      "drawio_edges": 2,
      "ppt_attached": 2,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sparse-neighbor/thumb.png",
      "reference": "figures/sparse-neighbor/reference.png",
      "ppt": "figures/sparse-neighbor/ppt.png",
      "drawing": "figures/sparse-neighbor/drawio.png",
      "pptx": "figures/sparse-neighbor/sparse-neighbor.pptx",
      "drawio": "figures/sparse-neighbor/sparse-neighbor.drawio"
    },
    "palette": {
      "name": "橙色边框与黑白矩阵",
      "roles": [
        {
          "hex": "#ED7D31",
          "role": "注意力图外框"
        },
        {
          "hex": "#010101",
          "role": "格线和掩码深色区"
        },
        {
          "hex": "#FFFFFF",
          "role": "矩阵浅色区"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 41.465
        },
        {
          "hex": "#010101",
          "pct": 15.281
        },
        {
          "hex": "#020202",
          "pct": 9.503
        },
        {
          "hex": "#FEFEFE",
          "pct": 6.888
        },
        {
          "hex": "#FDFDFD",
          "pct": 4.316
        },
        {
          "hex": "#FCFCFC",
          "pct": 2.135
        },
        {
          "hex": "#ED7D31",
          "pct": 1.847
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.742
        },
        {
          "hex": "#000000",
          "pct": 0.392
        },
        {
          "hex": "#F4B083",
          "pct": 0.264
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The generation process of the sparse neighbor attention map, where 1 marks blocks included in attention.",
    "page_link": "index.html#sparse-neighbor",
    "copyright": "© 2026 Liangbin Xie, Zheyuan Li, Fanghua Yu, Xinqi Lin, Jun-Hao Zhuang, Jinfan Hu, Jinjin Gu, Jiantao Zhou, Chao Dong"
  },
  {
    "id": "score-arbitration",
    "name": "Workflow of the proposed arbitration-based scoring data construction framework",
    "title": "From Knowledge to Inference: Formalizing Specialized Public Health Reasoning on GlobalHealthAtlas",
    "year": 2026,
    "authors": "Zhaokun Yan, Shan Xu, Wuzheng Dong, Zhaohan Liu, Lijie Feng, Chengxiao Dai, Chen Tianqi, Binfan Liu, Yunpu Ma, Wenting Wei, Yingting Li, Yi Zhang, Tongning Wu",
    "edition": "ICML 2026 · PMLR 306, pp. 143984–144038",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/yan26s.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/yan26s/yan26s.pdf",
    "page": 37,
    "section": "§D.2 · Scoring Data Construction via Multi-stage Arbitration",
    "figure": "6",
    "type": "技术路线图",
    "layout": "第一阶段横排两个评分模型，第一处判断向右直接采纳或向下进入第二阶段。第二处判断分出三种结果。",
    "function": "两个模型并行评分。一致时采用锚点评分，有分歧时由第三个模型仲裁。与哪一方匹配就采用该方评分，均不匹配则转人工复核。图中的 Δ ≤ 2 是简写，正文还要求两方均分之差的绝对值不超过 1.5，同时各维度分差均不超过 2。",
    "transfer": "先编辑两处判断文本，再替换评分器名称。两处锚点评分终点对应直接采纳和仲裁后采纳。按正文实现时需核对两项阈值。",
    "keywords": [
      "GlobalHealthAtlas",
      "评分数据构建",
      "多阶段仲裁",
      "一致性检验",
      "人工复核",
      "Anchor-Verifier"
    ],
    "changes": "按同版论文去除上方正文，保留图中简写，在用途说明中补充正文条件。手绘外框改为圆角框，改用正交连接线，分开两个判断与四处终点，保留三条红色分支说明。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 35,
      "texts": 20,
      "drawio_edges": 11,
      "ppt_attached": 11,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/score-arbitration/thumb.png",
      "reference": "figures/score-arbitration/reference.png",
      "ppt": "figures/score-arbitration/ppt.png",
      "drawing": "figures/score-arbitration/drawio.png",
      "pptx": "figures/score-arbitration/score-arbitration.pptx",
      "drawio": "figures/score-arbitration/score-arbitration.drawio"
    },
    "palette": {
      "name": "黄色标阶段，绿色标流程，红色标仲裁分支",
      "roles": [
        {
          "hex": "#FFEC99",
          "role": "两个阶段的底色"
        },
        {
          "hex": "#2F9E44",
          "role": "标题、节点和流程"
        },
        {
          "hex": "#E44B4B",
          "role": "仲裁结果标签"
        },
        {
          "hex": "#FFFFFF",
          "role": "画布与终点底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 62.411
        },
        {
          "hex": "#FFEC99",
          "pct": 26.477
        },
        {
          "hex": "#2F9E44",
          "pct": 1.629
        },
        {
          "hex": "#FDEB98",
          "pct": 0.142
        },
        {
          "hex": "#FEEC99",
          "pct": 0.106
        },
        {
          "hex": "#FCEB98",
          "pct": 0.1
        },
        {
          "hex": "#FEFFFE",
          "pct": 0.094
        },
        {
          "hex": "#FDFEFD",
          "pct": 0.08
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.075
        },
        {
          "hex": "#319F45",
          "pct": 0.065
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow of the proposed arbitration-based scoring data construction framework",
    "page_link": "index.html#score-arbitration",
    "copyright": "© 2026 Zhaokun Yan, Shan Xu, Wuzheng Dong, Zhaohan Liu, Lijie Feng, Chengxiao Dai, Chen Tianqi, Binfan Liu, Yunpu Ma, Wenting Wei, Yingting Li, Yi Zhang, Tongning Wu"
  },
  {
    "id": "softmoe-layer",
    "name": "Architecture of a SoftMoE layer.",
    "title": "SoftMoE: Soft Differentiable Routing for Mixture-of-Experts in LLMs",
    "year": 2026,
    "authors": "Mikołaj Zasada, Łukasz Struski, Jacek Tabor, Marcin Kurdziel",
    "edition": "ICML 2026 · PMLR 306, pp. 153148–153162",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zasada26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zasada26a/zasada26a.pdf",
    "page": 4,
    "section": "§4 · From Discrete to Soft Expert Selection",
    "figure": "2",
    "type": "模块交互图",
    "layout": "从上到下看门控、软选择和阈值。沿两侧看输入如何直达激活的专家。最后看两个乘号和一个加号。",
    "function": "门控网络为每个专家打分。SoftTopK 接收门控得分和该层学到的专家分配量，低于阈值的权重归零。图中只激活第一个和最后一个专家，将两份输出分别加权再求和。",
    "transfer": "调整专家个数时，把输入旁路接到选中的专家，再把筛选后的权重接到对应乘号。灰色专家在这次示例中没有输出。",
    "keywords": [
      "SoftMoE",
      "SoftTopK",
      "混合专家",
      "软路由",
      "门控",
      "截断",
      "稀疏激活"
    ],
    "changes": "对照论文原页补足裁片左边缘的底色和圆角。将共享输入线分到两侧，分开权重路径与专家输入，放大两个乘号和求和节点。下标和省略号可单独编辑。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 38,
      "texts": 16,
      "drawio_edges": 17,
      "ppt_attached": 17,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/softmoe-layer/thumb.png",
      "reference": "figures/softmoe-layer/reference.png",
      "ppt": "figures/softmoe-layer/ppt.png",
      "drawing": "figures/softmoe-layer/drawio.png",
      "pptx": "figures/softmoe-layer/softmoe-layer.pptx",
      "drawio": "figures/softmoe-layer/softmoe-layer.drawio"
    },
    "palette": {
      "name": "浅绿模块底色、粉红激活专家与灰色未激活专家",
      "roles": [
        {
          "hex": "#D6F9F4",
          "role": "输入词元"
        },
        {
          "hex": "#FFEFEF",
          "role": "学到的专家分配量"
        },
        {
          "hex": "#C2F6C7",
          "role": "模块标题与外框"
        },
        {
          "hex": "#E2F9E2",
          "role": "模块底色和运算节点"
        },
        {
          "hex": "#F1F1FF",
          "role": "门控网络"
        },
        {
          "hex": "#F6F3E3",
          "role": "软选择"
        },
        {
          "hex": "#FFD8D8",
          "role": "激活专家"
        },
        {
          "hex": "#F1F2F4",
          "role": "未激活专家"
        },
        {
          "hex": "#000000",
          "role": "文字和连接"
        }
      ],
      "top_pixels": [
        {
          "hex": "#E2F9E2",
          "pct": 59.099
        },
        {
          "hex": "#FFFFFF",
          "pct": 19.419
        },
        {
          "hex": "#F1F2F4",
          "pct": 2.491
        },
        {
          "hex": "#FFD8D8",
          "pct": 2.483
        },
        {
          "hex": "#C2F6C7",
          "pct": 2.277
        },
        {
          "hex": "#FFEFEF",
          "pct": 2.259
        },
        {
          "hex": "#000000",
          "pct": 2.123
        },
        {
          "hex": "#F1F1FF",
          "pct": 2.066
        },
        {
          "hex": "#D6F9F4",
          "pct": 1.463
        },
        {
          "hex": "#F6F3E3",
          "pct": 1.45
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of a SoftMoE layer.",
    "page_link": "index.html#softmoe-layer",
    "copyright": "© 2026 Mikołaj Zasada, Łukasz Struski, Jacek Tabor, Marcin Kurdziel"
  },
  {
    "id": "softmoe-budget",
    "name": "Transformer model with learned per-layer experts allo-cation and SoftMoE routing.",
    "title": "SoftMoE: Soft Differentiable Routing for Mixture-of-Experts in LLMs",
    "year": 2026,
    "authors": "Mikołaj Zasada, Łukasz Struski, Jacek Tabor, Marcin Kurdziel",
    "edition": "ICML 2026 · PMLR 306, pp. 153148–153162",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zasada26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zasada26a/zasada26a.pdf",
    "page": 5,
    "section": "§4 · Learning Expert Allocation Across Layers",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左列显示预算如何分配，右列按层展开网络。沿四个带下标的分支读取层号，再沿左侧虚线回到参数。",
    "function": "全局预算 K 与可学习参数 η 决定各层平均激活的专家数。每层至少分得一个专家，各层分配量之和等于 K。第三层展开为自注意力和 Soft MoE，训练损失沿红色虚线回传到 η。",
    "transfer": "用展开框显示某一层内部的细节。把预算分支与主干分开，并保留回传线与前向线的颜色和线型差异。",
    "keywords": [
      "SoftMoE",
      "混合专家",
      "专家预算",
      "Transformer",
      "重参数化",
      "反向传播",
      "分层路由"
    ],
    "changes": "将分配总线拆成四个单独的端口。按同页图注校正框内 Reparametrization 的拼写，重建 η、四个独立下标、省略号和回传虚线。目录保留采集图注中的 allo-cation 断词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 42,
      "texts": 21,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/softmoe-budget/thumb.png",
      "reference": "figures/softmoe-budget/reference.png",
      "ppt": "figures/softmoe-budget/ppt.png",
      "drawing": "figures/softmoe-budget/drawio.png",
      "pptx": "figures/softmoe-budget/softmoe-budget.pptx",
      "drawio": "figures/softmoe-budget/softmoe-budget.drawio"
    },
    "palette": {
      "name": "青色网络主干、杏色预算分配和红色回传",
      "roles": [
        {
          "hex": "#DDDDFF",
          "role": "可学习参数"
        },
        {
          "hex": "#FBFBC9",
          "role": "总预算"
        },
        {
          "hex": "#FFDCA5",
          "role": "重参数化"
        },
        {
          "hex": "#D6F9F4",
          "role": "Transformer 层"
        },
        {
          "hex": "#FFD8D8",
          "role": "自注意力"
        },
        {
          "hex": "#E2F9E2",
          "role": "软路由专家层"
        },
        {
          "hex": "#F1F1FF",
          "role": "训练损失"
        },
        {
          "hex": "#394049",
          "role": "前向和分配连线"
        },
        {
          "hex": "#E71212",
          "role": "反向传播虚线"
        },
        {
          "hex": "#000000",
          "role": "文字与模块边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.583
        },
        {
          "hex": "#D6F9F4",
          "pct": 12.122
        },
        {
          "hex": "#FFDCA5",
          "pct": 3.338
        },
        {
          "hex": "#F1F1FF",
          "pct": 2.479
        },
        {
          "hex": "#FFD8D8",
          "pct": 2.167
        },
        {
          "hex": "#E2F9E2",
          "pct": 2.156
        },
        {
          "hex": "#000000",
          "pct": 2.075
        },
        {
          "hex": "#DDDDFF",
          "pct": 1.331
        },
        {
          "hex": "#FBFBC9",
          "pct": 0.991
        },
        {
          "hex": "#394049",
          "pct": 0.271
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Transformer model with learned per-layer experts allo-cation and SoftMoE routing.",
    "page_link": "index.html#softmoe-budget",
    "copyright": "© 2026 Mikołaj Zasada, Łukasz Struski, Jacek Tabor, Marcin Kurdziel"
  },
  {
    "id": "gated-fusion",
    "name": "Gated Fusion architecture.",
    "title": "HELIX: Hybrid Encoding with Learnable Identity and Cross-dimensional Synthesis for Time Series Imputation",
    "year": 2026,
    "authors": "Fengming Zhang, Wenjie Du, Huan Zhang, Ke Yu, Shen Qu",
    "edition": "ICML 2026 · PMLR 306, pp. 155101–155130",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhang26ak.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26ak/zhang26ak.pdf",
    "page": 21,
    "section": "Appendix D.1 · Gated Fusion Architecture",
    "figure": "6",
    "type": "模块交互图",
    "layout": "上排五路表示和省略号，下方依次拼接、映射、计算权重、加权求和。",
    "function": "HELIX 附录考察的门控融合变体。先拼接输入及各层的时间、特征和交叉注意力表示，经过线性层与 Softmax 得到逐路权重，再加权求和。正文主模型使用均值融合。",
    "transfer": "分别调整上层的时间和特征索引，保持 TF 与 FT 的顺序。按组移动拼接、权重和输出模块，每路箭头都有独立端点。",
    "keywords": [
      "HELIX",
      "门控融合",
      "多层特征",
      "时间序列插补",
      "加权求和",
      "Softmax"
    ],
    "changes": "恢复五路箭头、拼接双竖线、带波浪号的输出与求和号。层号和通道下标可单独编辑。保留原图省略号与末项 4L，按公式 15、16 核对。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 53,
      "texts": 44,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gated-fusion/thumb.png",
      "reference": "figures/gated-fusion/reference.png",
      "ppt": "figures/gated-fusion/ppt.png",
      "drawing": "figures/gated-fusion/drawio.png",
      "pptx": "figures/gated-fusion/gated-fusion.pptx",
      "drawio": "figures/gated-fusion/gated-fusion.drawio"
    },
    "palette": {
      "name": "淡紫输入与黄橙门控",
      "roles": [
        {
          "hex": "#D8D8FF",
          "role": "输入表示"
        },
        {
          "hex": "#E5E5E5",
          "role": "拼接"
        },
        {
          "hex": "#FFFAC1",
          "role": "线性层及 Softmax"
        },
        {
          "hex": "#FFE5CC",
          "role": "门控权重"
        },
        {
          "hex": "#D8FFD8",
          "role": "加权和"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.021
        },
        {
          "hex": "#D8D8FF",
          "pct": 7.131
        },
        {
          "hex": "#E5E5E5",
          "pct": 6.239
        },
        {
          "hex": "#FFE5CC",
          "pct": 4.358
        },
        {
          "hex": "#FFFAC1",
          "pct": 3.941
        },
        {
          "hex": "#D8FFD8",
          "pct": 3.019
        },
        {
          "hex": "#000000",
          "pct": 1.713
        },
        {
          "hex": "#BBBBBB",
          "pct": 0.177
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.175
        },
        {
          "hex": "#101010",
          "pct": 0.116
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Gated Fusion architecture.",
    "page_link": "index.html#gated-fusion",
    "copyright": "© 2026 Fengming Zhang, Wenjie Du, Huan Zhang, Ke Yu, Shen Qu"
  },
  {
    "id": "gorl",
    "name": "Overview of the GORL framework.",
    "title": "Generative Online Reinforcement Learning",
    "year": 2026,
    "authors": "Chubin Zhang, Zhenglin Wan, Feng Chen, Fuchao Yang, Lang Feng, Yaxin Zhou, Xingrui Yu, Yang You, Ivor Tsang, Bo An",
    "edition": "ICML 2026 · PMLR 306, pp. 158816–158837",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhang26fu.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26fu/zhang26fu.pdf",
    "page": 4,
    "section": "§3.2 · Latent optimization and decoder refinement",
    "figure": "2",
    "type": "训练流程图",
    "layout": "左右并列两个阶段，下方图例区分训练状态、数据流、梯度和损失。",
    "function": "第一阶段冻结解码器，用动作优势更新潜空间编码器。第二阶段冻结编码器，用固定高斯先验和缓存中的状态生成动作，再对照目标动作训练解码器。",
    "transfer": "修改两阶段的可训练模块、采样先验与损失。分别移动编码器、解码器及缓存，保留各自连线。",
    "keywords": [
      "GORL",
      "在线强化学习",
      "生成式策略",
      "潜空间",
      "解码器",
      "监督训练",
      "轨迹缓存"
    ],
    "changes": "从同版论文恢复完整两阶段和图例。用可编辑文字分组表示变量与下标，重画训练标志、缓存、梯度虚线和双向损失线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 127,
      "texts": 39,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gorl/thumb.png",
      "reference": "figures/gorl/reference.png",
      "ppt": "figures/gorl/ppt.png",
      "drawing": "figures/gorl/drawio.png",
      "pptx": "figures/gorl/gorl.pptx",
      "drawio": "figures/gorl/gorl.drawio"
    },
    "palette": {
      "name": "冷暖分区与玫红回传",
      "roles": [
        {
          "hex": "#0064B3",
          "role": "编码器与采样"
        },
        {
          "hex": "#C85014",
          "role": "解码器"
        },
        {
          "hex": "#288C50",
          "role": "轨迹缓存"
        },
        {
          "hex": "#4B4B4B",
          "role": "数据流"
        },
        {
          "hex": "#CC6677",
          "role": "梯度与损失"
        },
        {
          "hex": "#F6F9FF",
          "role": "潜空间优化区域"
        },
        {
          "hex": "#FFF9F6",
          "role": "解码器精调区域"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 33.717
        },
        {
          "hex": "#F6F9FF",
          "pct": 33.026
        },
        {
          "hex": "#FFF9F6",
          "pct": 24.634
        },
        {
          "hex": "#F4F9F6",
          "pct": 1.421
        },
        {
          "hex": "#4B4B4B",
          "pct": 0.6
        },
        {
          "hex": "#000000",
          "pct": 0.49
        },
        {
          "hex": "#C85014",
          "pct": 0.406
        },
        {
          "hex": "#333333",
          "pct": 0.394
        },
        {
          "hex": "#ECECEC",
          "pct": 0.379
        },
        {
          "hex": "#F2F2F2",
          "pct": 0.357
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the GORL framework.",
    "page_link": "index.html#gorl",
    "copyright": "© 2026 Chubin Zhang, Zhenglin Wan, Feng Chen, Fuchao Yang, Lang Feng, Yaxin Zhou, Xingrui Yu, Yang You, Ivor Tsang, Bo An"
  },
  {
    "id": "prefix-parse",
    "name": "Illustration of token-level attention and information flow in the theoretical model, which first performs progressive local aggregation (blue) and then carries out Earley-style global prefix parsing (green).",
    "title": "How Transformers Represent Hierarchies: A Local-to-Global Mechanism",
    "year": 2026,
    "authors": "Zhiling Zhou, Tianhao Wang, Zhuoran Yang",
    "edition": "ICML 2026 · PMLR 306, pp. 165889–165934",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhou26at.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhou26at/zhou26at.pdf",
    "page": 8,
    "section": "§4.2 · Earley-style global prefix parsing",
    "figure": "4",
    "type": "算法机制图",
    "layout": "四行蓝色词元按区间堆叠，上方两次前缀查询共用左侧初始状态。",
    "function": "蓝色词元由下向上逐层聚合局部信息，绿色的 P7 和 P12 查询已聚合的区间与初始状态 [BOS]。箭头从查询指向被关注的位置。",
    "transfer": "按区间移动整组卡片，改写起止位置，用蓝色深浅表示聚合跨度。保留论文右侧的 8–12 标记与省略号。",
    "keywords": [
      "Transformer",
      "前缀解析",
      "层次结构",
      "局部聚合",
      "注意力",
      "Earley",
      "词元"
    ],
    "changes": "从原论文同页补全取图范围，重建分层卡片和指向底层词元或区间的注意力连线。把入线接在叠放卡片的可见上缘。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 69,
      "texts": 47,
      "drawio_edges": 27,
      "ppt_attached": 27,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/prefix-parse/thumb.png",
      "reference": "figures/prefix-parse/reference.png",
      "ppt": "figures/prefix-parse/ppt.png",
      "drawing": "figures/prefix-parse/drawio.png",
      "pptx": "figures/prefix-parse/prefix-parse.pptx",
      "drawio": "figures/prefix-parse/prefix-parse.drawio"
    },
    "palette": {
      "name": "分层蓝与浅绿",
      "roles": [
        {
          "hex": "#96DCF8",
          "role": "单个词元与初始状态"
        },
        {
          "hex": "#4E95D9",
          "role": "相邻词元聚合"
        },
        {
          "hex": "#215E9A",
          "role": "中间层聚合"
        },
        {
          "hex": "#163E64",
          "role": "区间 1–8"
        },
        {
          "hex": "#8ED973",
          "role": "全局前缀查询"
        },
        {
          "hex": "#000000",
          "role": "注意力方向与边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 57.975
        },
        {
          "hex": "#96DCF8",
          "pct": 17.899
        },
        {
          "hex": "#4E95D9",
          "pct": 7.05
        },
        {
          "hex": "#215E9A",
          "pct": 4.201
        },
        {
          "hex": "#8ED973",
          "pct": 1.413
        },
        {
          "hex": "#000000",
          "pct": 0.99
        },
        {
          "hex": "#163E64",
          "pct": 0.933
        },
        {
          "hex": "#999999",
          "pct": 0.323
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.234
        },
        {
          "hex": "#6492A5",
          "pct": 0.227
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of token-level attention and information flow in the theoretical model, which first performs progressive local aggregation (blue) and then carries out Earley-style global prefix parsing (green).",
    "page_link": "index.html#prefix-parse",
    "copyright": "© 2026 Zhiling Zhou, Tianhao Wang, Zhuoran Yang"
  },
  {
    "id": "communication-mesh",
    "name": "Two network architectures: master-worker and mesh networks.",
    "title": "Decentralized Sparse Linear Regression via Gradient-Tracking",
    "year": 2025,
    "authors": "Marie Maros, Gesualdo Scutari, Ying Sun, Guang Cheng",
    "edition": "JMLR 26(197), pp. 1–56, 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/23-1168.html",
    "pdf": "https://www.jmlr.org/papers/volume26/23-1168/23-1168.pdf",
    "page": 2,
    "section": "§1 · Introduction",
    "figure": "1",
    "type": "模块交互图",
    "layout": "左侧为中心辐射，右侧是无中心网络。每对相邻节点间有两条方向相反的平行箭头。",
    "function": "对比稀疏线性回归的两种通信架构。左边每个工作节点与主节点双向交换信息，右边各节点只与相连的邻居交换信息。",
    "transfer": "整组移动工作节点以保留双向连接。使用虚线表示原图中的延伸节点和链路。",
    "keywords": [
      "主从架构",
      "网状网络",
      "双向通信",
      "梯度跟踪",
      "分布式回归"
    ],
    "changes": "重绘 13 个节点和 12 对有向箭头，箭头接入同组端口。统一圆周与线宽，保留两个空心虚线节点及相连的六条虚线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/23-1168/23-1168.pdf#page=1",
    "objects": {
      "nodes": 65,
      "texts": 4,
      "drawio_edges": 24,
      "ppt_attached": 24,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/communication-mesh/thumb.png",
      "reference": "figures/communication-mesh/reference.png",
      "ppt": "figures/communication-mesh/ppt.png",
      "drawing": "figures/communication-mesh/drawio.png",
      "pptx": "figures/communication-mesh/communication-mesh.pptx",
      "drawio": "figures/communication-mesh/communication-mesh.drawio"
    },
    "palette": {
      "name": "绿色主节点与灰色工作节点",
      "roles": [
        {
          "hex": "#989898",
          "role": "工作或对等节点"
        },
        {
          "hex": "#40AD48",
          "role": "主节点"
        },
        {
          "hex": "#000000",
          "role": "通信方向和轮廓"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 88.581
        },
        {
          "hex": "#989898",
          "pct": 5.959
        },
        {
          "hex": "#40AD48",
          "pct": 1.791
        },
        {
          "hex": "#000000",
          "pct": 0.926
        },
        {
          "hex": "#020202",
          "pct": 0.044
        },
        {
          "hex": "#010101",
          "pct": 0.043
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.041
        },
        {
          "hex": "#545454",
          "pct": 0.027
        },
        {
          "hex": "#323232",
          "pct": 0.026
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.025
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Two network architectures: master-worker and mesh networks.",
    "page_link": "index.html#communication-mesh",
    "copyright": "© 2025 Marie Maros, Gesualdo Scutari, Ying Sun, Guang Cheng"
  },
  {
    "id": "concept-paths",
    "name": "Scheme of CBM (left) and CEM (right) architectures.",
    "title": "Leakage and Interpretability in Concept-Based Models",
    "year": 2026,
    "authors": "Enrico Parisini, Tapabrata Chakraborti, Chris Harbron, Ben D. MacArthur, Christopher R.S. Banerji",
    "edition": "JMLR 27(174), pp. 1–40, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/25-1121.html",
    "pdf": "https://www.jmlr.org/papers/volume27/25-1121/25-1121.pdf",
    "page": 4,
    "section": "§2 · Concept bottleneck models",
    "figure": "1",
    "type": "模型结构图",
    "layout": "两个架构水平并排，绿色为标量，蓝色为向量，红线标出绕过标量瓶颈的信息通路。",
    "function": "对比概念瓶颈模型与概念嵌入模型。左侧用预测概念标量生成输出。右侧从正负概念向量估计标量并构造加权向量，红色路径显示信息可经向量传给预测头。",
    "transfer": "整体移动梯形编码器或概念节点，单独修改正负、加权与索引。替换类别数时同步更新首末向量和标量。",
    "keywords": [
      "CBM",
      "CEM",
      "概念瓶颈",
      "概念嵌入",
      "信息泄漏",
      "可解释性"
    ],
    "changes": "恢复两个梯形编码器、正负概念向量与上下两路 MLP。预测头的共用入口分开，避免箭头重合。省略支路保留短线，变量和上下标分件组合。红色说明采用统一字体。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-1121/25-1121.pdf#page=1",
    "objects": {
      "nodes": 66,
      "texts": 44,
      "drawio_edges": 30,
      "ppt_attached": 30,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/concept-paths/thumb.png",
      "reference": "figures/concept-paths/reference.png",
      "ppt": "figures/concept-paths/ppt.png",
      "drawing": "figures/concept-paths/drawio.png",
      "pptx": "figures/concept-paths/concept-paths.pptx",
      "drawio": "figures/concept-paths/concept-paths.drawio"
    },
    "palette": {
      "name": "标量绿、向量蓝与信息通路红",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "标量底色"
        },
        {
          "hex": "#81B366",
          "role": "标量轮廓"
        },
        {
          "hex": "#D9E7FB",
          "role": "向量底色"
        },
        {
          "hex": "#6B8EBE",
          "role": "向量轮廓"
        },
        {
          "hex": "#990000",
          "role": "自由信息通路与说明"
        },
        {
          "hex": "#000000",
          "role": "常规计算路径和文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 89.151
        },
        {
          "hex": "#D5E7D4",
          "pct": 2.527
        },
        {
          "hex": "#D9E7FB",
          "pct": 2.456
        },
        {
          "hex": "#000000",
          "pct": 1.318
        },
        {
          "hex": "#990000",
          "pct": 0.435
        },
        {
          "hex": "#6B8EBE",
          "pct": 0.24
        },
        {
          "hex": "#81B366",
          "pct": 0.239
        },
        {
          "hex": "#212121",
          "pct": 0.118
        },
        {
          "hex": "#686868",
          "pct": 0.105
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.069
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Scheme of CBM (left) and CEM (right) architectures.",
    "page_link": "index.html#concept-paths",
    "copyright": "© 2026 Enrico Parisini, Tapabrata Chakraborti, Chris Harbron, Ben D. MacArthur, Christopher R.S. Banerji"
  },
  {
    "id": "takin-memory",
    "name": "Schematic of the memory-augmented module.",
    "title": "Takin-VC: Expressive Zero-Shot Voice Conversion via Adaptive Hybrid Content Encoding and Enhanced Timbre Modeling",
    "year": 2025,
    "authors": "Yang Yuguang, Yu Pan, Jixun Yao, Xiang Zhang, Jianhao Ye, Hongbin Zhou, Lei Xie, Lei Ma, Jianjun Zhao",
    "edition": "ACL 2025 · Long Papers, pp. 1731–1742",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.87/",
    "pdf": "https://aclanthology.org/2025.acl-long.87.pdf",
    "page": 4,
    "section": "§3.3.1 · Memory-augmented Timbre Modeling",
    "figure": "2",
    "type": "模块交互图",
    "layout": "沿左侧从下往上读。沿两条斜虚线定位右侧放大图，跟随归一化后的两条路径，在加号处读出合并结果。",
    "function": "Takin-VC 用记忆增强模块提取目标音色条件。投影后的特征经过自注意力模块和 FiLM 层，右侧展开单个模块内的分组归一化、自注意力、卷积投影和残差相加。",
    "transfer": "适合在主干旁展开重复模块。可成组替换层名称和输入输出变量，保留归一化后分出的旁路，避免跳过归一化本身。",
    "keywords": [
      "语音转换",
      "Takin-VC",
      "音色建模",
      "分组归一化",
      "自注意力",
      "残差连接",
      "局部放大"
    ],
    "changes": "恢复两组音色下标和 Conv1d 原文，重画放大区域与残差分支。增大求和圆和两行标签间距，调整输出箭头位置并在底部补署名。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 32,
      "texts": 16,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/takin-memory/thumb.png",
      "reference": "figures/takin-memory/reference.png",
      "ppt": "figures/takin-memory/ppt.png",
      "drawing": "figures/takin-memory/drawio.png",
      "pptx": "figures/takin-memory/takin-memory.pptx",
      "drawio": "figures/takin-memory/takin-memory.drawio"
    },
    "palette": {
      "name": "浅绿主干与淡蓝放大区",
      "roles": [
        {
          "hex": "#E1EFD8",
          "role": "投影、FiLM 与内部处理层"
        },
        {
          "hex": "#C4DFB3",
          "role": "自注意力模块"
        },
        {
          "hex": "#EDEDED",
          "role": "主干底色"
        },
        {
          "hex": "#E0F5FF",
          "role": "放大区域"
        },
        {
          "hex": "#E0ECF2",
          "role": "放大区域与底板交叠"
        },
        {
          "hex": "#6E6E6E",
          "role": "细节框"
        },
        {
          "hex": "#19191A",
          "role": "文字与模块轮廓"
        },
        {
          "hex": "#000000",
          "role": "信息流与变量"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 49.576
        },
        {
          "hex": "#E1EFD8",
          "pct": 15.999
        },
        {
          "hex": "#EDEDED",
          "pct": 11.502
        },
        {
          "hex": "#C4DFB3",
          "pct": 4.592
        },
        {
          "hex": "#E0F5FF",
          "pct": 2.781
        },
        {
          "hex": "#E0EFD7",
          "pct": 2.626
        },
        {
          "hex": "#E0ECF2",
          "pct": 2.592
        },
        {
          "hex": "#19191A",
          "pct": 0.369
        },
        {
          "hex": "#6E6E6E",
          "pct": 0.33
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.282
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Schematic of the memory-augmented module.",
    "page_link": "index.html#takin-memory",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "conjoint-news",
    "name": "Proposed Conjoint Fake News Detection Architecture",
    "title": "Detection of Human and Machine-Authored Fake News in Urdu",
    "year": 2025,
    "authors": "Muhammad Zain Ali, Yuxia Wang, Bernhard Pfahringer, Tony C Smith",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 3419–3428",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.170/",
    "pdf": "https://aclanthology.org/2025.acl-long.170.pdf",
    "page": 6,
    "section": "图见第 3424 页，方法见 §4.2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧两个箭头分出作者来源与真假判断。每条分支的虚线列出两个可能值，实线将判断送入标签拼接模块。右侧按原图顺序列出四种组合。",
    "function": "把新闻四分类拆成两个问题。上支判断文本由人还是机器撰写，下支判断内容真假。两种判断拼接得到四种标签。",
    "transfer": "可改写两个二分类任务及右侧标签。替换类别时保留上支在前、下支在后的拼接顺序，检查四个组合是否齐全。",
    "keywords": [
      "假新闻检测",
      "机器生成文本",
      "标签拼接",
      "文本分类",
      "Conjoint Fake News Detection"
    ],
    "changes": "恢复两个判别分支、蓝色加号、八条虚线、四种带下划线的标签和输出框的双段曲线。输入箭头改用可跟随模块移动的连接线，箭头轮廓、字距和虚线间隔有细微差异。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 44,
      "texts": 20,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/conjoint-news/thumb.png",
      "reference": "figures/conjoint-news/reference.png",
      "ppt": "figures/conjoint-news/ppt.png",
      "drawing": "figures/conjoint-news/drawio.png",
      "pptx": "figures/conjoint-news/conjoint-news.pptx",
      "drawio": "figures/conjoint-news/conjoint-news.drawio"
    },
    "palette": {
      "name": "深蓝分支与黑白分类框",
      "roles": [
        {
          "hex": "#156082",
          "role": "分支箭头、虚线与组合加号"
        },
        {
          "hex": "#000000",
          "role": "模块轮廓与文字"
        },
        {
          "hex": "#FFFFFF",
          "role": "模块填充与底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.124
        },
        {
          "hex": "#156082",
          "pct": 1.146
        },
        {
          "hex": "#F3F3F3",
          "pct": 0.105
        },
        {
          "hex": "#E4E4E4",
          "pct": 0.097
        },
        {
          "hex": "#0A0A0A",
          "pct": 0.097
        },
        {
          "hex": "#E5E5E5",
          "pct": 0.095
        },
        {
          "hex": "#363636",
          "pct": 0.095
        },
        {
          "hex": "#F4F4F4",
          "pct": 0.092
        },
        {
          "hex": "#373737",
          "pct": 0.09
        },
        {
          "hex": "#000000",
          "pct": 0.086
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Proposed Conjoint Fake News Detection Architecture",
    "page_link": "index.html#conjoint-news",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "draft-schedule",
    "name": "Parallelized pipeline for speculative decoding, where the draft model and TETRIS runtime can be hidden entirely through parallelization.",
    "title": "TETRIS: Optimal Draft Token Selection for Batch Speculative Decoding",
    "year": 2025,
    "authors": "Zhaoxuan Wu, Zijian Zhou, Arun Verma, Alok Prakash, Daniela Rus, Bryan Kian Hsiang Low",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 33329–33345",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.1598/",
    "pdf": "https://aclanthology.org/2025.acl-long.1598.pdf",
    "page": 8,
    "section": "图见第 33336 页，参见相邻正文关于并行执行的说明",
    "figure": "6",
    "type": "技术路线图",
    "layout": "上方单进程依次执行红、黄、蓝三段。下方第一进程运行目标模型，第二进程完成草稿和调度后空闲，三个周期的左右边界分别对齐。",
    "function": "说明推测解码中怎样用目标模型运行的时间覆盖草稿生成和 Tetris 调度开销。图中表示两种执行方案的时序关系，不能据色块长度推算实测加速比。",
    "transfer": "替换阶段名和耗时示意时，保持上下两行每轮的起止位置一致，绿色只标空闲时段。",
    "keywords": [
      "推测解码",
      "草稿模型",
      "并行调度",
      "流水线",
      "TETRIS",
      "speculative decoding"
    ],
    "changes": "重建两种执行方式和五个调度短段，恢复图例、三处 Idle、延续号与时间轴。标题字宽、延续号点形与轴端箭头略有差异。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 41,
      "texts": 16,
      "drawio_edges": 1,
      "ppt_attached": 1,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/draft-schedule/thumb.png",
      "reference": "figures/draft-schedule/reference.png",
      "ppt": "figures/draft-schedule/ppt.png",
      "drawing": "figures/draft-schedule/drawio.png",
      "pptx": "figures/draft-schedule/draft-schedule.pptx",
      "drawio": "figures/draft-schedule/draft-schedule.drawio"
    },
    "palette": {
      "name": "粉色分区与红黄蓝执行阶段、绿色空闲段",
      "roles": [
        {
          "hex": "#F5E1EC",
          "role": "两种执行方式的背景"
        },
        {
          "hex": "#DB3A26",
          "role": "草稿模型"
        },
        {
          "hex": "#EFBC3F",
          "role": "Tetris 调度"
        },
        {
          "hex": "#48A0F9",
          "role": "目标模型"
        },
        {
          "hex": "#54AE32",
          "role": "空闲时段"
        },
        {
          "hex": "#FFFFFF",
          "role": "图例与空闲标签"
        },
        {
          "hex": "#000000",
          "role": "文字和时间轴"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F5E1EC",
          "pct": 30.463
        },
        {
          "hex": "#FFFFFF",
          "pct": 20.783
        },
        {
          "hex": "#48A0F9",
          "pct": 7.499
        },
        {
          "hex": "#54AE32",
          "pct": 2.806
        },
        {
          "hex": "#F6E0EC",
          "pct": 1.706
        },
        {
          "hex": "#DB3A26",
          "pct": 1.268
        },
        {
          "hex": "#F3E2EC",
          "pct": 1.141
        },
        {
          "hex": "#F4E2EC",
          "pct": 0.984
        },
        {
          "hex": "#FEFFFF",
          "pct": 0.942
        },
        {
          "hex": "#F4E1EC",
          "pct": 0.811
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Parallelized pipeline for speculative decoding, where the draft model and TETRIS runtime can be hidden entirely through parallelization.",
    "page_link": "index.html#draft-schedule",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "dst-losses",
    "name": "Model architecture of the LLM-based generative accountability modeling for DST.",
    "title": "Know Your Mistakes: Towards Preventing Overreliance on Task-Oriented Conversational AI Through Accountability Modeling",
    "year": 2025,
    "authors": "Suvodip Dey, Yi-Jyun Sun, Gokhan Tur, Dilek Hakkani-Tür",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 28830–28843",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.1399/",
    "pdf": "https://aclanthology.org/2025.acl-long.1399.pdf",
    "page": 3,
    "section": "图见第 28832 页，方法见 §3.1–3.2，式 1–4",
    "figure": "2",
    "type": "模型结构图",
    "layout": "从底部的上下文、分隔符和对话状态向上读。分隔符上方接线性分类头，它与左上的槽位标签共同指向粉色损失。右侧大括号仅覆盖对话状态。",
    "function": "用上下文末尾分隔符的表示预测用户是否给出了各个槽位，同时训练语言模型生成对话状态。语言模型损失和加权的槽位二元交叉熵共同组成训练目标。",
    "transfer": "替换槽位和上下文示例时同步更改左上标签。监督信号送入分类损失，保留独立的状态生成分支。",
    "keywords": [
      "对话状态跟踪",
      "槽位分类",
      "二元交叉熵",
      "语言模型",
      "DST",
      "Accountability Modeling"
    ],
    "changes": "重画槽位序列和状态大括号，拆分变量与下标。标签到 BCE 的空心宽箭头改为实心连接线，便于移动后保持绑定。字号和端点间距略有调整。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 44,
      "texts": 27,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dst-losses/thumb.png",
      "reference": "figures/dst-losses/reference.png",
      "ppt": "figures/dst-losses/ppt.png",
      "drawing": "figures/dst-losses/drawio.png",
      "pptx": "figures/dst-losses/dst-losses.pptx",
      "drawio": "figures/dst-losses/dst-losses.drawio"
    },
    "palette": {
      "name": "浅绿主干、浅蓝分类头和粉橙双损失",
      "roles": [
        {
          "hex": "#CCFFCC",
          "role": "语言模型"
        },
        {
          "hex": "#CCE4FF",
          "role": "槽位分类头"
        },
        {
          "hex": "#FFCCFF",
          "role": "槽位二元交叉熵"
        },
        {
          "hex": "#FFE6CC",
          "role": "语言模型损失"
        },
        {
          "hex": "#994B00",
          "role": "上下文及对话状态示例"
        },
        {
          "hex": "#000000",
          "role": "框线、标签及路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.639
        },
        {
          "hex": "#CCFFCC",
          "pct": 18.057
        },
        {
          "hex": "#000000",
          "pct": 3.211
        },
        {
          "hex": "#CCE4FF",
          "pct": 3.115
        },
        {
          "hex": "#FFE6CC",
          "pct": 1.374
        },
        {
          "hex": "#FFCCFF",
          "pct": 1.339
        },
        {
          "hex": "#994B00",
          "pct": 0.37
        },
        {
          "hex": "#888888",
          "pct": 0.288
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.189
        },
        {
          "hex": "#516551",
          "pct": 0.188
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Model architecture of the LLM-based generative accountability modeling for DST.",
    "page_link": "index.html#dst-losses",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "evaluation-agent",
    "name": "Overview of our tool-using AI annotator architecture, referred to as Evaluation Agent.",
    "title": "Can External Validation Tools Improve Annotation Quality for LLM-as-a-Judge?",
    "year": 2025,
    "authors": "Arduin Findeis, Floris Weers, Guoli Yin, Ke Ye, Ruoming Pang, Tom Gunter",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 15997–16020",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.779/",
    "pdf": "https://aclanthology.org/2025.acl-long.779.pdf",
    "page": 2,
    "section": "图见第 15998 页，方法见 §3",
    "figure": "2",
    "type": "模块交互图",
    "layout": "由绿色回答框向右读。灰色区域内依次是领域判断、工具调用和最终决策。下方弧线绕过工具区和决策框，单独接入红色输出。",
    "function": "评估代理先判断哪些工具适合核查两份回答，再汇总所选工具的结果并作出偏好判断。如果两份回答都不适用任何工具，就退回基线标注器。",
    "transfer": "可替换中间的三种工具并保留上下两条路径。三支箭头表示可供选择的工具，实际只调用初判认为有用的工具。",
    "keywords": [
      "评估代理",
      "模型评测",
      "外部工具",
      "事实核查",
      "偏好标注",
      "LLM-as-a-Judge",
      "Evaluation Agent"
    ],
    "changes": "依出版页重建灰色分区、白字模块、三路输入输出、工具说明引线和两条基线弧线。保留图中 Select and runs 及 Judgement 的写法。调整底部说明行距、虚线间距和箭头，两个编辑器的弧线曲率略有差别。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 60,
      "texts": 25,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/evaluation-agent/thumb.png",
      "reference": "figures/evaluation-agent/reference.png",
      "ppt": "figures/evaluation-agent/ppt.png",
      "drawing": "figures/evaluation-agent/drawio.png",
      "pptx": "figures/evaluation-agent/evaluation-agent.pptx",
      "drawio": "figures/evaluation-agent/evaluation-agent.drawio"
    },
    "palette": {
      "name": "深蓝决策区、浅蓝工具与绿红端点",
      "roles": [
        {
          "hex": "#6AAA7E",
          "role": "模型回答"
        },
        {
          "hex": "#D3666C",
          "role": "最终评判"
        },
        {
          "hex": "#41627D",
          "role": "初判、工具标题和终判"
        },
        {
          "hex": "#5580A3",
          "role": "核查工具"
        },
        {
          "hex": "#D3D3D3",
          "role": "代理范围"
        },
        {
          "hex": "#E9E9E9",
          "role": "工具区"
        },
        {
          "hex": "#8C8C8C",
          "role": "基线标注器、编号和连线"
        },
        {
          "hex": "#666666",
          "role": "工具说明和基线描边"
        },
        {
          "hex": "#FFFFFF",
          "role": "框内文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 48.867
        },
        {
          "hex": "#D3D3D3",
          "pct": 17.028
        },
        {
          "hex": "#8C8C8C",
          "pct": 6.824
        },
        {
          "hex": "#41627D",
          "pct": 6.025
        },
        {
          "hex": "#E9E9E9",
          "pct": 5.042
        },
        {
          "hex": "#6AAA7E",
          "pct": 1.205
        },
        {
          "hex": "#5580A3",
          "pct": 0.663
        },
        {
          "hex": "#5581A3",
          "pct": 0.491
        },
        {
          "hex": "#5580A2",
          "pct": 0.459
        },
        {
          "hex": "#D3666C",
          "pct": 0.451
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of our tool-using AI annotator architecture, referred to as Evaluation Agent.",
    "page_link": "index.html#evaluation-agent",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "lexical-tasks",
    "name": "Overview of the proposed framework and the lexical proficiency tasks.",
    "title": "Evaluating Lexical Proficiency in Neural Language Models",
    "year": 2025,
    "authors": "Cristiano Ciaccio, Alessio Miaschi, Felice Dell’Orletta",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 1267–1286",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.64/",
    "pdf": "https://aclanthology.org/2025.acl-long.64.pdf",
    "page": 1,
    "section": "图见 §1，任务定义见 §§2.1–2.3，框架见 §3",
    "figure": "1",
    "type": "模块交互图",
    "layout": "沿每行从左到右读，三个输入汇入中间的 LM，再沿相同颜色找到各自的输出。上下两行粗体说明训练和测试范围。",
    "function": "用同一语言模型处理三种词汇任务。根据释义找词，根据词与释义生成例句，根据词与用例生成释义。训练使用词典词条，测试还覆盖新词和临时造词。",
    "transfer": "适合比较共享模型的多个输入输出任务。复制一行时成组移动文字和底板，并给图例补上相应色点。",
    "keywords": [
      "语言模型",
      "词汇能力",
      "反向词典",
      "用例生成",
      "释义生成",
      "多任务",
      "新词"
    ],
    "changes": "按原页去除误入裁区的作者单位和邮箱。重建三路输入输出、图例和六条原生连线，略调间距与曲率。保留释义任务框的浅橙和图例圆点的浅黄，补充来源和许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 23,
      "texts": 13,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/lexical-tasks/thumb.png",
      "reference": "figures/lexical-tasks/reference.png",
      "ppt": "figures/lexical-tasks/ppt.png",
      "drawing": "figures/lexical-tasks/drawio.png",
      "pptx": "figures/lexical-tasks/lexical-tasks.pptx",
      "drawio": "figures/lexical-tasks/lexical-tasks.drawio"
    },
    "palette": {
      "name": "粉蓝橙三路任务与薄荷绿模型",
      "roles": [
        {
          "hex": "#F8CDCC",
          "role": "反向词典任务"
        },
        {
          "hex": "#DAE8FB",
          "role": "用例生成任务"
        },
        {
          "hex": "#FFE6CC",
          "role": "释义生成任务框"
        },
        {
          "hex": "#FFF2CC",
          "role": "释义生成图例圆点"
        },
        {
          "hex": "#D4E8D4",
          "role": "语言模型"
        },
        {
          "hex": "#36383D",
          "role": "模块与图例轮廓"
        },
        {
          "hex": "#000000",
          "role": "文字和箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 63.469
        },
        {
          "hex": "#F8CDCC",
          "pct": 7.42
        },
        {
          "hex": "#FFE6CC",
          "pct": 6.859
        },
        {
          "hex": "#DAE8FB",
          "pct": 6.781
        },
        {
          "hex": "#36383D",
          "pct": 3.3
        },
        {
          "hex": "#D4E8D4",
          "pct": 1.117
        },
        {
          "hex": "#000000",
          "pct": 0.515
        },
        {
          "hex": "#6A6C6F",
          "pct": 0.345
        },
        {
          "hex": "#5D5E62",
          "pct": 0.343
        },
        {
          "hex": "#BCBDBF",
          "pct": 0.196
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the proposed framework and the lexical proficiency tasks.",
    "page_link": "index.html#lexical-tasks",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "register-attention",
    "name": "Illustration of the attention view among different architectures.",
    "title": "Registering Source Tokens to Target Language Spaces in Multilingual Neural Machine Translation",
    "year": 2025,
    "authors": "Zhi Qu, Yiran Wang, Jiannan Mao, Chenchen Ding, Hideki Tanaka, Masao Utiyama, Taro Watanabe",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 21687–21706",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.1052/",
    "pdf": "https://aclanthology.org/2025.acl-long.1052.pdf",
    "page": 1,
    "section": "图见 §1 前，机制见 §3.2 · Registering",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从上到下依次是编码器与解码器、纯解码器、注册机制。按红箭头从右向左读。第三行先从绿色指向橙色，再从橙色指向蓝色。",
    "function": "比较多语机器翻译架构中目标词元能关注哪些表示。第三行在源词元与目标词元之间插入注册词元，目标词元通过注册词元获取源侧信息。",
    "transfer": "每组三个圆可一起移动。保留中间橙色组的两个独立端点，即可分别调整两段注意力连接。",
    "keywords": [
      "机器翻译",
      "多语言",
      "注意力掩码",
      "注册词元",
      "Transformer",
      "Registering"
    ],
    "changes": "按出版图重建三行共 21 个词元和图例，恢复手写体风格。四条原生弧线使用随组移动的端口，微调曲率、箭头和末行两端口间距。合并图注断行词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 44,
      "texts": 10,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/register-attention/thumb.png",
      "reference": "figures/register-attention/reference.png",
      "ppt": "figures/register-attention/ppt.png",
      "drawing": "figures/register-attention/drawio.png",
      "pptx": "figures/register-attention/register-attention.pptx",
      "drawio": "figures/register-attention/register-attention.drawio"
    },
    "palette": {
      "name": "蓝绿区分源和目标，橙色标示注册词元",
      "roles": [
        {
          "hex": "#7E7F7E",
          "role": "编码器输出与图例框"
        },
        {
          "hex": "#3682BD",
          "role": "源词元"
        },
        {
          "hex": "#92C554",
          "role": "目标词元"
        },
        {
          "hex": "#FFA400",
          "role": "注册词元"
        },
        {
          "hex": "#FF0000",
          "role": "注意力方向"
        },
        {
          "hex": "#000000",
          "role": "文字与轮廓"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 81.051
        },
        {
          "hex": "#000000",
          "pct": 3.224
        },
        {
          "hex": "#92C554",
          "pct": 3.123
        },
        {
          "hex": "#7E7F7E",
          "pct": 2.66
        },
        {
          "hex": "#3682BD",
          "pct": 2.121
        },
        {
          "hex": "#FFA400",
          "pct": 1.115
        },
        {
          "hex": "#FF0000",
          "pct": 0.763
        },
        {
          "hex": "#C3C3C3",
          "pct": 0.158
        },
        {
          "hex": "#A8A9A8",
          "pct": 0.144
        },
        {
          "hex": "#979897",
          "pct": 0.144
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the attention view among different architectures.",
    "page_link": "index.html#register-attention",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "span-products",
    "name": "The workflow of the span-level correlation distillation.",
    "title": "Multi-Granularity Semantic Revision for Large Language Model Distillation",
    "year": 2026,
    "authors": "Xiaoyu Liu, Yun Zhang, Wei Li, Simiao Li, Xudong Huang, Hanting Chen, Yehui Tang, Jie Hu, Zhiwei Xiong, Yunhe Wang",
    "edition": "ACL 2026 · Volume 1, Long Papers, pp. 4637–4658",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.212/",
    "pdf": "https://aclanthology.org/2026.acl-long.212.pdf",
    "page": 6,
    "section": "图见第 4642 页，方法见第 4641 页式 10",
    "figure": "4",
    "type": "算法机制图",
    "layout": "上排是学生，下排是教师。蓝框包含前三个词元，绿框包含最后两个。右侧两块分别配对第 1 和 2、第 2 和 3、第 4 和 5 个词元。",
    "function": "把序列分成两个片段，在各片段内将相邻词元的概率向量逐元素相乘，再以 L2 距离约束学生与教师的结果。",
    "transfer": "替换词组时同步调整两个模型的分段和右侧配对。相邻词元只有同属一个片段才配对。",
    "keywords": [
      "知识蒸馏",
      "片段一致性",
      "相邻词元",
      "逐元素乘积",
      "Hadamard",
      "L2 距离"
    ],
    "changes": "按原页重建表格、两个片段、六处逐元素乘积与一处损失括号。用独立可编辑文本表示分布及上下标，调整间距和箭头端点以适应对象移动。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 116,
      "texts": 77,
      "drawio_edges": 3,
      "ppt_attached": 3,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/span-products/thumb.png",
      "reference": "figures/span-products/reference.png",
      "ppt": "figures/span-products/ppt.png",
      "drawing": "figures/span-products/drawio.png",
      "pptx": "figures/span-products/span-products.pptx",
      "drawio": "figures/span-products/span-products.drawio"
    },
    "palette": {
      "name": "浅黄与杏色区分师生，蓝绿区分片段",
      "roles": [
        {
          "hex": "#FFF9D9",
          "role": "学生模型"
        },
        {
          "hex": "#FAE1CB",
          "role": "教师模型"
        },
        {
          "hex": "#DBE7FA",
          "role": "词元分布"
        },
        {
          "hex": "#D9E7FB",
          "role": "相邻词元的配对格"
        },
        {
          "hex": "#7DA6DF",
          "role": "首个片段及其两组相邻词元"
        },
        {
          "hex": "#66AB9E",
          "role": "第二片段及其一组相邻词元"
        },
        {
          "hex": "#000000",
          "role": "变量、连线与损失括号"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 60.16
        },
        {
          "hex": "#DBE7FA",
          "pct": 9.474
        },
        {
          "hex": "#D9E7FB",
          "pct": 8.926
        },
        {
          "hex": "#FFF9D9",
          "pct": 3.123
        },
        {
          "hex": "#FAE1CB",
          "pct": 3.121
        },
        {
          "hex": "#7DA6DF",
          "pct": 2.712
        },
        {
          "hex": "#000000",
          "pct": 2.41
        },
        {
          "hex": "#66AB9E",
          "pct": 1.636
        },
        {
          "hex": "#99B9E7",
          "pct": 0.367
        },
        {
          "hex": "#89BDB9",
          "pct": 0.36
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The workflow of the span-level correlation distillation.",
    "page_link": "index.html#span-products",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "sql-preference",
    "name": "Overview of the proposed pipeline.",
    "title": "Uncovering the Impact of Chain-of-Thought Reasoning for Direct Preference Optimization: Lessons from Text-to-SQL",
    "year": 2025,
    "authors": "Hanbing Liu, Haoyang Li, Xiaokang Zhang, Ruotong Chen, Haiyong Xu, Tian Tian, Qi Qi, Jing Zhang",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 21223–21261",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.1031/",
    "pdf": "https://aclanthology.org/2025.acl-long.1031.pdf",
    "page": 4,
    "section": "图见第 21226 页，方法见 §3.2–3.4",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左侧三段大括号划分数据增强、监督微调与偏好优化。增强数据右侧的竖线进入采样比较。微调模型引出的折线跨过这条竖线，向下接入偏好优化。",
    "function": "先为问题和数据库合成推理过程并监督微调模型。对采样得到的 SQL 和标准 SQL 比较执行结果，构造正确与错误推理的偏好对，再做直接偏好优化。",
    "transfer": "可替换三个蓝框内的数据字段。保留微调模型与增强数据各自的去向，移动模型组后复核跨线弧和竖线的相对位置。",
    "keywords": [
      "Text-to-SQL",
      "CoT",
      "SFT",
      "DPO",
      "思维链",
      "直接偏好优化",
      "执行结果比较"
    ],
    "changes": "恢复三段大括号、独立模型下标、右侧跨线弧和两条独立输入。保留原图 Sampling and Compare 措辞。数据字段的尖括号单独可编辑。线端、行距和模型下标间距略有差异。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 47,
      "texts": 29,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sql-preference/thumb.png",
      "reference": "figures/sql-preference/reference.png",
      "ppt": "figures/sql-preference/ppt.png",
      "drawing": "figures/sql-preference/drawio.png",
      "pptx": "figures/sql-preference/sql-preference.pptx",
      "drawio": "figures/sql-preference/sql-preference.drawio"
    },
    "palette": {
      "name": "数据浅蓝、操作浅灰、模型浅绿",
      "roles": [
        {
          "hex": "#DDEAF5",
          "role": "原始、增强和偏好数据集"
        },
        {
          "hex": "#DADADA",
          "role": "合成、训练与比较步骤"
        },
        {
          "hex": "#E2F0D9",
          "role": "模型参数"
        },
        {
          "hex": "#B2B2B2",
          "role": "分步括号"
        },
        {
          "hex": "#000000",
          "role": "文字和连接线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 52.543
        },
        {
          "hex": "#DDEAF5",
          "pct": 22.841
        },
        {
          "hex": "#DADADA",
          "pct": 13.793
        },
        {
          "hex": "#E2F0D9",
          "pct": 2.427
        },
        {
          "hex": "#000000",
          "pct": 2.281
        },
        {
          "hex": "#B2B2B2",
          "pct": 0.162
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.124
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.118
        },
        {
          "hex": "#BCBCBC",
          "pct": 0.112
        },
        {
          "hex": "#E9E9E9",
          "pct": 0.11
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the proposed pipeline.",
    "page_link": "index.html#sql-preference",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "warmup-sequences",
    "name": "High-level workflow of Warmup Generations.",
    "title": "Warmup Generations: A Task-Agnostic Approach for Guiding Sequence-to-Sequence Learning with Unsupervised Initial State Generation",
    "year": 2025,
    "authors": "Senyu Li, Zipeng Sun, Jiayi Wang, Xue Liu, Pontus Stenetorp, Siva Reddy, David Ifeoluwa Adelani",
    "edition": "ACL 2025 · Volume 1, Long Papers, pp. 8870–8880",
    "venue": "ACL",
    "url": "https://aclanthology.org/2025.acl-long.434/",
    "pdf": "https://aclanthology.org/2025.acl-long.434.pdf",
    "page": 1,
    "section": "图见 §1，中间序列的条件生成见 §3",
    "figure": "1",
    "type": "推理流程图",
    "layout": "从左至右读蓝色输入、绿色预热序列和浅黄色输出。中间的双引号标出作者提出的中间状态。",
    "function": "模型先根据输入生成一段预热序列，再把预热序列和原输入一起作为条件生成目标序列。图中展示生成顺序，未展开训练目标。",
    "transfer": "适合说明两步生成流程。编辑每个椭圆中的两行文字，移动整组即可保留连线。",
    "keywords": [
      "序列生成",
      "预热序列",
      "条件生成",
      "中间状态",
      "自然语言处理",
      "Warmup Generations"
    ],
    "changes": "依据论文首页重新裁图，移除误入的邮箱。重建三个带原色描边的椭圆和两条可随节点移动的箭头。箭头略小于原图，调整行距，合并图注断词并补充署名与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 10,
      "texts": 7,
      "drawio_edges": 2,
      "ppt_attached": 2,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/warmup-sequences/thumb.png",
      "reference": "figures/warmup-sequences/reference.png",
      "ppt": "figures/warmup-sequences/ppt.png",
      "drawing": "figures/warmup-sequences/drawio.png",
      "pptx": "figures/warmup-sequences/warmup-sequences.pptx",
      "drawio": "figures/warmup-sequences/warmup-sequences.drawio"
    },
    "palette": {
      "name": "浅蓝、浅绿与浅黄序列",
      "roles": [
        {
          "hex": "#DAE8FC",
          "role": "输入序列"
        },
        {
          "hex": "#D5E8D4",
          "role": "预热序列"
        },
        {
          "hex": "#FFF2CC",
          "role": "输出序列"
        },
        {
          "hex": "#6C8EBF",
          "role": "输入轮廓"
        },
        {
          "hex": "#82B366",
          "role": "预热轮廓"
        },
        {
          "hex": "#D6B656",
          "role": "输出轮廓"
        },
        {
          "hex": "#000000",
          "role": "文字和箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 45.202
        },
        {
          "hex": "#DAE8FC",
          "pct": 15.201
        },
        {
          "hex": "#FFF2CC",
          "pct": 15.052
        },
        {
          "hex": "#D5E8D4",
          "pct": 14.835
        },
        {
          "hex": "#000000",
          "pct": 0.73
        },
        {
          "hex": "#6C8EBF",
          "pct": 0.217
        },
        {
          "hex": "#D6B656",
          "pct": 0.212
        },
        {
          "hex": "#82B366",
          "pct": 0.206
        },
        {
          "hex": "#010101",
          "pct": 0.157
        },
        {
          "hex": "#D4E7D3",
          "pct": 0.092
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "High-level workflow of Warmup Generations.",
    "page_link": "index.html#warmup-sequences",
    "copyright": "© 2025 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "plain-cnp",
    "name": "A diagram illustrating the architecture of the plain CNP (Garnelo et al., 2018a).",
    "title": "Gridded Transformer Neural Processes for Spatio-Temporal Data",
    "year": 2025,
    "authors": "Matthew Ashman, Cristiana Diaconu, Eric Langezaal, Adrian Weller, Richard E Turner",
    "edition": "ICML 2025 · PMLR 267, pp. 1722–1761",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/ashman25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/ashman25a/ashman25a.pdf",
    "page": 13,
    "section": "Appendix A · Original CNP, p. 13",
    "figure": "5",
    "type": "模型结构图",
    "layout": "从下往上读。两路红线进入求和块，随后与目标蓝线在 τ 汇合。紫线从解码器分到 μ 和 σ。",
    "function": "把各上下文样本分别嵌入并求和，再把聚合结果与目标表示拼接，交由解码器预测分布参数。",
    "transfer": "更换聚合算子时保留上下文与目标的颜色区分。仅在汇合以后使用表示共同依赖的紫色。",
    "keywords": [
      "条件神经过程",
      "CNP",
      "上下文聚合",
      "置换不变性",
      "Garnelo et al. 2018a"
    ],
    "changes": "重建逐点嵌入和求和、拼接、解码分支，将下标、公式与图例改为分组文本。将求和块上方的箭尾与求和符号分开。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 92,
      "texts": 53,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/plain-cnp/thumb.png",
      "reference": "figures/plain-cnp/reference.png",
      "ppt": "figures/plain-cnp/ppt.png",
      "drawing": "figures/plain-cnp/drawio.png",
      "pptx": "figures/plain-cnp/plain-cnp.pptx",
      "drawio": "figures/plain-cnp/plain-cnp.drawio"
    },
    "palette": {
      "name": "黄、粉、淡紫区分三个阶段，红、蓝、紫标记依赖关系",
      "roles": [
        {
          "hex": "#FFF2CC",
          "role": "逐点嵌入层"
        },
        {
          "hex": "#FFE6CC",
          "role": "嵌入函数"
        },
        {
          "hex": "#F8CECC",
          "role": "处理层"
        },
        {
          "hex": "#F2A19C",
          "role": "上下文运算"
        },
        {
          "hex": "#E1D5E7",
          "role": "解码层"
        },
        {
          "hex": "#FE0100",
          "role": "仅依赖上下文"
        },
        {
          "hex": "#0000FE",
          "role": "仅依赖目标"
        },
        {
          "hex": "#7D0180",
          "role": "同时依赖上下文和目标"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 57.605
        },
        {
          "hex": "#F8CECC",
          "pct": 17.016
        },
        {
          "hex": "#FFF2CC",
          "pct": 8.229
        },
        {
          "hex": "#E1D5E7",
          "pct": 7.999
        },
        {
          "hex": "#F2A19C",
          "pct": 1.409
        },
        {
          "hex": "#FFE6CC",
          "pct": 0.73
        },
        {
          "hex": "#B85450",
          "pct": 0.479
        },
        {
          "hex": "#9673A6",
          "pct": 0.449
        },
        {
          "hex": "#D6B656",
          "pct": 0.44
        },
        {
          "hex": "#FBE1E0",
          "pct": 0.257
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A diagram illustrating the architecture of the plain CNP (Garnelo et al., 2018a).",
    "page_link": "index.html#plain-cnp",
    "copyright": "© 2025 Matthew Ashman, Cristiana Diaconu, Eric Langezaal, Adrian Weller, Richard E Turner"
  },
  {
    "id": "conv-cnp",
    "name": "A diagram illustrating the architecture of the ConvCNP (Gordon et al., 2020).",
    "title": "Gridded Transformer Neural Processes for Spatio-Temporal Data",
    "year": 2025,
    "authors": "Matthew Ashman, Cristiana Diaconu, Eric Langezaal, Adrian Weller, Richard E Turner",
    "edition": "ICML 2025 · PMLR 267, pp. 1722–1761",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/ashman25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/ashman25a/ashman25a.pdf",
    "page": 14,
    "section": "Appendix A · ConvCNP, p. 14, Eqs. 6–8",
    "figure": "6",
    "type": "模型结构图",
    "layout": "红色支路从底部进入网格编码及第一到第 L 层卷积，顶部核求和接收蓝色目标输入，紫色路径表示共同依赖。",
    "function": "把上下文用核插值映射到网格，以卷积处理离散信号，再按目标位置插值并解码分布参数。",
    "transfer": "修改核函数时分别核对下方网格编码和上方目标解码。更改层数时同步修改中间特征的层号。",
    "keywords": [
      "条件神经过程",
      "ConvCNP",
      "核插值",
      "卷积神经网络",
      "Gordon et al. 2020"
    ],
    "changes": "重建离散化、卷积与两次核求和，恢复 σ、坐标、转置和层号。拉开粉色虚线与下方恒等编码公式的间距。公式为分组文本。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 151,
      "texts": 104,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/conv-cnp/thumb.png",
      "reference": "figures/conv-cnp/reference.png",
      "ppt": "figures/conv-cnp/ppt.png",
      "drawing": "figures/conv-cnp/drawio.png",
      "pptx": "figures/conv-cnp/conv-cnp.pptx",
      "drawio": "figures/conv-cnp/conv-cnp.drawio"
    },
    "palette": {
      "name": "黄、粉、淡紫区分三个阶段，红、蓝、紫标记依赖关系",
      "roles": [
        {
          "hex": "#FFF2CC",
          "role": "逐点嵌入层"
        },
        {
          "hex": "#FFE6CC",
          "role": "嵌入函数"
        },
        {
          "hex": "#F8CECC",
          "role": "处理层"
        },
        {
          "hex": "#F2A19C",
          "role": "上下文运算"
        },
        {
          "hex": "#E1D5E7",
          "role": "解码层"
        },
        {
          "hex": "#FE0100",
          "role": "仅依赖上下文"
        },
        {
          "hex": "#0000FE",
          "role": "仅依赖目标"
        },
        {
          "hex": "#7D0180",
          "role": "同时依赖上下文和目标"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 53.174
        },
        {
          "hex": "#F8CECC",
          "pct": 22.726
        },
        {
          "hex": "#FFF2CC",
          "pct": 6.443
        },
        {
          "hex": "#E1D5E7",
          "pct": 6.265
        },
        {
          "hex": "#F2A19C",
          "pct": 3.235
        },
        {
          "hex": "#FBE1DF",
          "pct": 1.042
        },
        {
          "hex": "#FFE6CC",
          "pct": 0.575
        },
        {
          "hex": "#B85450",
          "pct": 0.412
        },
        {
          "hex": "#9673A6",
          "pct": 0.352
        },
        {
          "hex": "#D6B656",
          "pct": 0.346
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A diagram illustrating the architecture of the ConvCNP (Gordon et al., 2020).",
    "page_link": "index.html#conv-cnp",
    "copyright": "© 2025 Matthew Ashman, Cristiana Diaconu, Eric Langezaal, Adrian Weller, Richard E Turner"
  },
  {
    "id": "conditional-transfer",
    "name": "Shared architecture for conditional diffusion generation.",
    "title": "Enhancing Accuracy in Generative Models via Knowledge Transfer",
    "year": 2026,
    "authors": "Xinyu Tian, Xiaotong Shen",
    "edition": "JMLR 27(79), pp. 1–58, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/24-1291.html",
    "pdf": "https://www.jmlr.org/papers/volume27/24-1291/24-1291.pdf",
    "page": 4,
    "section": "§2.1 · Conditional generation, p. 4",
    "figure": "1",
    "type": "模型结构图",
    "layout": "下方 Z 的两路输入进入共享骨干，输出分别送入上方两个域的反向过程。蓝箭头表示加噪，橙箭头表示去噪。",
    "function": "源域和目标域的条件变量分别通过同一骨干网络 h 编码。将在源域学到的表示用于目标域条件扩散。",
    "transfer": "修改条件变量时一并调整 Z、h 的输入下标及相应扩散分支。保留两侧不同的输入和输出时刻。",
    "keywords": [
      "条件扩散",
      "迁移学习",
      "共享骨干",
      "条件表示"
    ],
    "changes": "重建两个反向过程、共享骨干与三层网络，调整回弧避开时间变量。加深网络线和灰底标签文字。公式采用分组文本及上横线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/24-1291/24-1291.pdf#page=1",
    "objects": {
      "nodes": 342,
      "texts": 50,
      "drawio_edges": 74,
      "ppt_attached": 74,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/conditional-transfer/thumb.png",
      "reference": "figures/conditional-transfer/reference.png",
      "ppt": "figures/conditional-transfer/ppt.png",
      "drawing": "figures/conditional-transfer/drawio.png",
      "pptx": "figures/conditional-transfer/conditional-transfer.pptx",
      "drawio": "figures/conditional-transfer/conditional-transfer.drawio"
    },
    "palette": {
      "name": "橙蓝色区分网络层，浅蓝色标记时间或条件，深蓝与橙色区分正向和反向过程",
      "roles": [
        {
          "hex": "#D7D7D7",
          "role": "输入和输出标签底色"
        },
        {
          "hex": "#FBE3D6",
          "role": "共享网络参数底色"
        },
        {
          "hex": "#C1E5F5",
          "role": "时间及条件特征"
        },
        {
          "hex": "#EB7C30",
          "role": "网络中间层"
        },
        {
          "hex": "#5A99D3",
          "role": "蓝色神经元层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 88.087
        },
        {
          "hex": "#D7D7D7",
          "pct": 2.192
        },
        {
          "hex": "#C1E5F5",
          "pct": 0.924
        },
        {
          "hex": "#FBE3D6",
          "pct": 0.675
        },
        {
          "hex": "#EB7C30",
          "pct": 0.311
        },
        {
          "hex": "#5A99D3",
          "pct": 0.228
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.194
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.168
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.155
        },
        {
          "hex": "#FAFAFA",
          "pct": 0.13
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Shared architecture for conditional diffusion generation.",
    "page_link": "index.html#conditional-transfer",
    "copyright": "© 2026 Xinyu Tian, Xiaotong Shen"
  },
  {
    "id": "latent-transfer",
    "name": "Shared architecture for unconditional diffusion generation.",
    "title": "Enhancing Accuracy in Generative Models via Knowledge Transfer",
    "year": 2026,
    "authors": "Xinyu Tian, Xiaotong Shen",
    "edition": "JMLR 27(79), pp. 1–58, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/24-1291.html",
    "pdf": "https://www.jmlr.org/papers/volume27/24-1291/24-1291.pdf",
    "page": 6,
    "section": "§2.2 · Unconditional generation, p. 6",
    "figure": "2",
    "type": "模型结构图",
    "layout": "下方虚框中的扩散过程产生共享潜变量，两个向上箭头连接域特定的映射。图注末尾沿用原文 Θu，图内目标映射按原图标为 Θ 的 gt 下标。",
    "function": "在共享潜空间中学习无条件扩散，再由源域和目标域各自的生成映射把潜变量 U 还原为对应域的样本。",
    "transfer": "共享部分和两个域分组编辑，改映射名时同步更新下标。穿过网络的水平箭头表示从 U 到样本的方向。",
    "keywords": [
      "无条件扩散",
      "共享潜空间",
      "迁移学习",
      "生成映射"
    ],
    "changes": "重建共享扩散和两个生成映射，改用实心连接箭头。分开主路径与神经元，加深网线和灰底标签文字。公式采用分组文本及上横线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/24-1291/24-1291.pdf#page=1",
    "objects": {
      "nodes": 309,
      "texts": 31,
      "drawio_edges": 69,
      "ppt_attached": 69,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/latent-transfer/thumb.png",
      "reference": "figures/latent-transfer/reference.png",
      "ppt": "figures/latent-transfer/ppt.png",
      "drawing": "figures/latent-transfer/drawio.png",
      "pptx": "figures/latent-transfer/latent-transfer.pptx",
      "drawio": "figures/latent-transfer/latent-transfer.drawio"
    },
    "palette": {
      "name": "橙蓝色区分网络层，浅蓝色标记时间或条件，深蓝与橙色区分正向和反向过程",
      "roles": [
        {
          "hex": "#D7D7D7",
          "role": "输入和输出标签底色"
        },
        {
          "hex": "#FBE3D6",
          "role": "共享网络参数底色"
        },
        {
          "hex": "#C1E5F5",
          "role": "时间及条件特征"
        },
        {
          "hex": "#EB7C30",
          "role": "网络中间层"
        },
        {
          "hex": "#5A99D3",
          "role": "蓝色神经元层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 86.392
        },
        {
          "hex": "#D7D7D7",
          "pct": 2.848
        },
        {
          "hex": "#FBE3D6",
          "pct": 0.852
        },
        {
          "hex": "#EB7C30",
          "pct": 0.394
        },
        {
          "hex": "#C1E5F5",
          "pct": 0.334
        },
        {
          "hex": "#5A99D3",
          "pct": 0.282
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.27
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.214
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.2
        },
        {
          "hex": "#000000",
          "pct": 0.18
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Shared architecture for unconditional diffusion generation.",
    "page_link": "index.html#latent-transfer",
    "copyright": "© 2026 Xinyu Tian, Xiaotong Shen"
  },
  {
    "id": "neural-operator",
    "name": "Depiction of the architecture of our operator class.",
    "title": "Optimal Convergence Rates for Neural Operators",
    "year": 2026,
    "authors": "Mike Nguyen, Nicole Mücke",
    "edition": "JMLR 27(163), pp. 1–78, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/25-0507.html",
    "pdf": "https://www.jmlr.org/papers/volume27/25-0507/25-0507.pdf",
    "page": 6,
    "section": "§2.1 · Two-Layer Neural Operator, Eq. (3), pp. 5–6",
    "figure": "1",
    "type": "模型结构图",
    "layout": "上方是算子分支，中间是残差分支，下方偏置由给定函数与可训练矩阵相乘得到。三个加号表示共同求和。",
    "function": "输入函数分别经过算子变换与残差映射。两项和独立的偏置项相加，逐分量激活后由内积得到输出。",
    "transfer": "更改算子时保留输入的两条出边。偏置有自己的函数输入，图中没有从 u 直接到偏置的边。",
    "keywords": [
      "神经算子",
      "残差映射",
      "函数偏置",
      "逐分量激活",
      "内积"
    ],
    "changes": "按图 1 恢复灰底、三支公式、加号及输出内积，修复原稿白字。上下两条折线改为斜线，在激活节点分开接入。公式为分组文本。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-0507/25-0507.pdf#page=1",
    "objects": {
      "nodes": 41,
      "texts": 22,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/neural-operator/thumb.png",
      "reference": "figures/neural-operator/reference.png",
      "ppt": "figures/neural-operator/ppt.png",
      "drawing": "figures/neural-operator/drawio.png",
      "pptx": "figures/neural-operator/neural-operator.pptx",
      "drawio": "figures/neural-operator/neural-operator.drawio"
    },
    "palette": {
      "name": "浅灰底板与深灰文字、箭头",
      "roles": [
        {
          "hex": "#EDEDED",
          "role": "浅灰底板与节点填充"
        },
        {
          "hex": "#121212",
          "role": "公式、轮廓与传播方向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#EDEDED",
          "pct": 84.364
        },
        {
          "hex": "#121212",
          "pct": 5.418
        },
        {
          "hex": "#FFFFFF",
          "pct": 4.634
        },
        {
          "hex": "#ECECEC",
          "pct": 0.214
        },
        {
          "hex": "#131313",
          "pct": 0.143
        },
        {
          "hex": "#EAEAEA",
          "pct": 0.137
        },
        {
          "hex": "#212121",
          "pct": 0.123
        },
        {
          "hex": "#E9E9E9",
          "pct": 0.123
        },
        {
          "hex": "#232323",
          "pct": 0.121
        },
        {
          "hex": "#A5A5A5",
          "pct": 0.121
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Depiction of the architecture of our operator class.",
    "page_link": "index.html#neural-operator",
    "copyright": "© 2026 Mike Nguyen, Nicole Mücke"
  },
  {
    "id": "tcp-correction",
    "name": "Flowchart of the computation process for Λ(𝓘₁).",
    "title": "Transfer Conformal Predictive Inference for Regression",
    "year": 2026,
    "authors": "Ce Zhang, Ting Li, Jinhan Xie, Linglong Kong, Bei Jiang",
    "edition": "JMLR 27(90), pp. 1–68, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/24-1899.html",
    "pdf": "https://www.jmlr.org/papers/volume27/24-1899/24-1899.pdf",
    "page": 11,
    "section": "§3.2.2 · Debiasing step, Eq. (8), p. 11",
    "figure": "1",
    "type": "技术路线图",
    "layout": "四列代表第 1、2、中间省略的各次与第 T 次抽样。相同计算阶段横向对齐，结果向下汇合。",
    "function": "在多次自助抽样中分别估计回归函数和残差分位数，再用各次校准后的经验分布确定区间的修正量 Λ。",
    "transfer": "复制一个完整分支时同步更新抽样序号、分位数上标和分布函数下标。F 上的帽号是同组的矢量形状。",
    "keywords": [
      "迁移学习",
      "保形预测",
      "自助抽样",
      "分位数",
      "偏差校正"
    ],
    "changes": "从隔离稿重建 13 个节点组，恢复灰色初估层、橙色校准层中的公式和汇入黄色输出的四个箭头。F 的帽号单独绘制，补全图注第二句。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/24-1899/24-1899.pdf#page=1",
    "objects": {
      "nodes": 99,
      "texts": 59,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/tcp-correction/thumb.png",
      "reference": "figures/tcp-correction/reference.png",
      "ppt": "figures/tcp-correction/ppt.png",
      "drawing": "figures/tcp-correction/drawio.png",
      "pptx": "figures/tcp-correction/tcp-correction.pptx",
      "drawio": "figures/tcp-correction/tcp-correction.drawio"
    },
    "palette": {
      "name": "浅蓝输入、浅灰初估、橙色校准与亮黄输出",
      "roles": [
        {
          "hex": "#ADD8E6",
          "role": "输入数据"
        },
        {
          "hex": "#D3D3D3",
          "role": "初步估计"
        },
        {
          "hex": "#FFA500",
          "role": "分支计算"
        },
        {
          "hex": "#FFFF00",
          "role": "合并结果"
        },
        {
          "hex": "#000000",
          "role": "公式、轮廓与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.798
        },
        {
          "hex": "#D3D3D3",
          "pct": 5.958
        },
        {
          "hex": "#FFA500",
          "pct": 4.301
        },
        {
          "hex": "#ADD8E6",
          "pct": 2.232
        },
        {
          "hex": "#FFFF00",
          "pct": 1.862
        },
        {
          "hex": "#D2D2D2",
          "pct": 0.187
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.156
        },
        {
          "hex": "#000000",
          "pct": 0.141
        },
        {
          "hex": "#D5D5D5",
          "pct": 0.131
        },
        {
          "hex": "#D4D4D4",
          "pct": 0.13
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Flowchart of the computation process for Λ(𝓘₁).",
    "page_link": "index.html#tcp-correction",
    "copyright": "© 2026 Ce Zhang, Ting Li, Jinhan Xie, Linglong Kong, Bei Jiang"
  },
  {
    "id": "tcp-interval",
    "name": "Flowchart of the computation process for Ĉ(X_new).",
    "title": "Transfer Conformal Predictive Inference for Regression",
    "year": 2026,
    "authors": "Ce Zhang, Ting Li, Jinhan Xie, Linglong Kong, Bei Jiang",
    "edition": "JMLR 27(90), pp. 1–68, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/24-1899.html",
    "pdf": "https://www.jmlr.org/papers/volume27/24-1899/24-1899.pdf",
    "page": 12,
    "section": "§3.2.3 · Conformal step, Eq. (9), p. 12",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左侧 I₂、S₂ 与右侧 I₁、S₁ 分别汇入两枚橙色椭圆。黄色矩形表示最终预测区间。",
    "function": "左支计算校正后的回归预测，右支计算残差分位数和修正量。两支合并，为新样本构造迁移保形预测区间。",
    "transfer": "移动整组保留端口。回归函数的下标是 I₂，分位数的上标是 I₁。下方 X 的下标 new 表示新样本。",
    "keywords": [
      "迁移学习",
      "保形预测",
      "预测区间",
      "分位数",
      "回归"
    ],
    "changes": "按同版图 2 边界复裁，去掉外部正文与式（9）。重建四输入、两条计算分支和区间输出，校正图注中的帽号与下标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/24-1899/24-1899.pdf#page=1",
    "objects": {
      "nodes": 44,
      "texts": 25,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/tcp-interval/thumb.png",
      "reference": "figures/tcp-interval/reference.png",
      "ppt": "figures/tcp-interval/ppt.png",
      "drawing": "figures/tcp-interval/drawio.png",
      "pptx": "figures/tcp-interval/tcp-interval.pptx",
      "drawio": "figures/tcp-interval/tcp-interval.drawio"
    },
    "palette": {
      "name": "浅蓝输入、橙色计算与亮黄区间",
      "roles": [
        {
          "hex": "#ADD8E6",
          "role": "输入数据"
        },
        {
          "hex": "#FFA500",
          "role": "分支计算"
        },
        {
          "hex": "#FFFF00",
          "role": "合并结果"
        },
        {
          "hex": "#000000",
          "role": "公式、轮廓与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 73.305
        },
        {
          "hex": "#FFA500",
          "pct": 9.018
        },
        {
          "hex": "#ADD8E6",
          "pct": 5.898
        },
        {
          "hex": "#FFFF00",
          "pct": 3.872
        },
        {
          "hex": "#000000",
          "pct": 0.262
        },
        {
          "hex": "#FFA600",
          "pct": 0.121
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.095
        },
        {
          "hex": "#F7F7F7",
          "pct": 0.092
        },
        {
          "hex": "#F7F700",
          "pct": 0.091
        },
        {
          "hex": "#F8F800",
          "pct": 0.077
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Flowchart of the computation process for Ĉ(X_new).",
    "page_link": "index.html#tcp-interval",
    "copyright": "© 2026 Ce Zhang, Ting Li, Jinhan Xie, Linglong Kong, Bei Jiang"
  },
  {
    "id": "kernel-embedding",
    "name": "Architecture of functional net with kernel embedding.",
    "title": "Nonlinear functional regression by functional deep neural network with kernel embedding",
    "year": 2025,
    "authors": "Zhongjie Shi, Jun Fan, Linhao Song, Ding-Xuan Zhou, Johan A.K. Suykens",
    "edition": "JMLR 26(284), pp. 1–49, 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/23-0659.html",
    "pdf": "https://www.jmlr.org/papers/volume26/23-0659/23-0659.pdf",
    "page": 6,
    "section": "Definition 1, Eqs. (2.4)–(2.7), pp. 5–6",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从左到右依次看蓝色函数框、黄色投影系数、三列青色节点和紫色输出。各列的三点表示省略的分量。",
    "function": "输入函数经核积分变换得到嵌入，再投影到一组特征函数上。投影系数送入神经网络，最后一层的线性组合给出预测。",
    "transfer": "按列移动节点组可保留连线。修改核函数时同步更新两个 K 下标，输出的 NN 下标也可独立改写。",
    "keywords": [
      "函数型回归",
      "核嵌入",
      "特征函数",
      "投影",
      "降维",
      "全连接网络"
    ],
    "changes": "重画两个蓝色直角框和各层圆点，将 7 条初稿连线恢复为 39 条原生连接。重新排版三个下标，保留原图五种角色色。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/23-0659/23-0659.pdf#page=1",
    "objects": {
      "nodes": 123,
      "texts": 20,
      "drawio_edges": 39,
      "ppt_attached": 39,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/kernel-embedding/thumb.png",
      "reference": "figures/kernel-embedding/reference.png",
      "ppt": "figures/kernel-embedding/ppt.png",
      "drawing": "figures/kernel-embedding/drawio.png",
      "pptx": "figures/kernel-embedding/kernel-embedding.pptx",
      "drawio": "figures/kernel-embedding/kernel-embedding.drawio"
    },
    "palette": {
      "name": "青色网络搭配黄色投影、蓝色输入和紫色输出",
      "roles": [
        {
          "hex": "#00ADEF",
          "role": "输入函数与核嵌入"
        },
        {
          "hex": "#FFF100",
          "role": "投影系数"
        },
        {
          "hex": "#007F7F",
          "role": "网络各层"
        },
        {
          "hex": "#B266B2",
          "role": "预测值"
        },
        {
          "hex": "#000000",
          "role": "公式与连接"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 82.027
        },
        {
          "hex": "#007F7F",
          "pct": 7.898
        },
        {
          "hex": "#FFF100",
          "pct": 1.978
        },
        {
          "hex": "#000000",
          "pct": 1.431
        },
        {
          "hex": "#00ADEF",
          "pct": 1.337
        },
        {
          "hex": "#B266B2",
          "pct": 1.163
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.063
        },
        {
          "hex": "#898989",
          "pct": 0.051
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.049
        },
        {
          "hex": "#323232",
          "pct": 0.043
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of functional net with kernel embedding.",
    "page_link": "index.html#kernel-embedding",
    "copyright": "© 2025 Zhongjie Shi, Jun Fan, Linhao Song, Ding-Xuan Zhou, Johan A.K. Suykens"
  },
  {
    "id": "dropconnect",
    "name": "(a,b) Dropconnect’s training step (Wan et al., 2013) in a NN with L = 3 layers.",
    "title": "Almost Sure Convergence of Dropout Algorithms for Neural Networks",
    "year": 2025,
    "authors": "Albert Senen–Cerda, Jaron Sanders",
    "edition": "JMLR 26(283), pp. 1–53, 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/20-1396.html",
    "pdf": "https://www.jmlr.org/papers/volume26/20-1396/20-1396.pdf",
    "page": 2,
    "section": "§1 · Introduction, pp. 1–2",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从左到右比较全连接与稀疏连接，再看右侧树形网络。黑色箭头连接各层，灰色箭头标示输入与输出。",
    "function": "DropConnect 在每次训练时随机屏蔽连接。图 (a) 的完整网络有 240 条输入到输出路径，图 (b) 的稀疏网络只剩 5 条。图 (c) 给出深度为 3 的有根树。原图注称移除概率为 p，紧随图后的正文写为 1 − p。两幅图的标记与正文一致，按正文将 p 理解为保留概率。",
    "transfer": "按列移动节点组，灰色端口与变量可一起移动。制作稀疏示例时先确定需要保留的边，再核对输入到输出的路径数。",
    "keywords": [
      "DropConnect",
      "Dropout",
      "随机掩码",
      "网络稀疏化",
      "有根树",
      "神经网络"
    ],
    "changes": "按 PDF 的可见笔画重建 47 个圆和 102 条原生箭头，去掉双稿中误显示的 38 条透明连接。变量与下标分开排版，采用实心箭头，保留原图注及图中 p 的取值。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/20-1396/20-1396.pdf#page=1",
    "objects": {
      "nodes": 303,
      "texts": 52,
      "drawio_edges": 102,
      "ppt_attached": 102,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dropconnect/thumb.png",
      "reference": "figures/dropconnect/reference.png",
      "ppt": "figures/dropconnect/ppt.png",
      "drawing": "figures/dropconnect/drawio.png",
      "pptx": "figures/dropconnect/dropconnect.pptx",
      "drawio": "figures/dropconnect/dropconnect.drawio"
    },
    "palette": {
      "name": "黑白网络与灰色输入输出",
      "roles": [
        {
          "hex": "#000000",
          "role": "层间有向连接、圆周与文字"
        },
        {
          "hex": "#7F7F7F",
          "role": "输入输出箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点内部与背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 92.505
        },
        {
          "hex": "#000000",
          "pct": 1.207
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.106
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.086
        },
        {
          "hex": "#7F7F7F",
          "pct": 0.076
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.073
        },
        {
          "hex": "#010101",
          "pct": 0.073
        },
        {
          "hex": "#F6F6F6",
          "pct": 0.068
        },
        {
          "hex": "#020202",
          "pct": 0.066
        },
        {
          "hex": "#050505",
          "pct": 0.065
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "(a,b) Dropconnect’s training step (Wan et al., 2013) in a NN with L = 3 layers.",
    "page_link": "index.html#dropconnect",
    "copyright": "© 2025 Albert Senen–Cerda, Jaron Sanders"
  },
  {
    "id": "fdrr",
    "name": "Sketch of the FDRR architecture given in (14).",
    "title": "A Neural Network Approach to Learning Solutions of a Class of Elliptic Variational Inequalities",
    "year": 2026,
    "authors": "Amal Alphonse, Michael Hintermüller, Alexander Kister, Chin Hang Lun, Clemens Sirotenko",
    "edition": "JMLR 27(157), pp. 1–48, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/25-0034.html",
    "pdf": "https://www.jmlr.org/papers/volume27/25-0034/25-0034.pdf",
    "page": 9,
    "section": "Equation (14), pp. 8–9",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从左到右读深蓝色主路径。浅蓝色虚线框标出第一个和最后一个残差块，红色旁路从块输入直接连到加号，省略号表示中间的重复结构。",
    "function": "FDRR 先对输入 x 做仿射变换，再依次通过 d 个残差块。每个块重复两次仿射变换和激活，最后加回该块的输入。输出层将结果映射为 u(x)。",
    "transfer": "修改层数时同步编辑末块编号、两层仿射变换的下标和输出层下标。复制残差块时检查每条红线从该块的输入出发，并在加号上方接入。",
    "keywords": [
      "FDRR",
      "残差网络",
      "仿射变换",
      "激活函数",
      "跨层连接",
      "变分不等式"
    ],
    "changes": "重绘 14 条前向连接和两条红色残差连接。红线的圆角换成可编辑的直角折线，缩小加号以避开箭头。块名和各层下标分别可改，保留原图的六种功能色。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-0034/25-0034.pdf#page=1",
    "objects": {
      "nodes": 48,
      "texts": 25,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/fdrr/thumb.png",
      "reference": "figures/fdrr/reference.png",
      "ppt": "figures/fdrr/ppt.png",
      "drawing": "figures/fdrr/drawio.png",
      "pptx": "figures/fdrr/fdrr.pptx",
      "drawio": "figures/fdrr/fdrr.drawio"
    },
    "palette": {
      "name": "浅蓝底、绿黄模块与红色残差线",
      "roles": [
        {
          "hex": "#ADD6F1",
          "role": "输入与输出"
        },
        {
          "hex": "#A9DFBF",
          "role": "仿射变换"
        },
        {
          "hex": "#F8E69F",
          "role": "激活函数"
        },
        {
          "hex": "#EBF4FA",
          "role": "残差块底色"
        },
        {
          "hex": "#BF392B",
          "role": "残差连接"
        },
        {
          "hex": "#2C3E50",
          "role": "前向连接"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 47.942
        },
        {
          "hex": "#EBF4FA",
          "pct": 35.106
        },
        {
          "hex": "#A9DFBF",
          "pct": 9.999
        },
        {
          "hex": "#F8E69F",
          "pct": 1.597
        },
        {
          "hex": "#ADD6F1",
          "pct": 1.026
        },
        {
          "hex": "#BF392B",
          "pct": 0.428
        },
        {
          "hex": "#2C3E50",
          "pct": 0.26
        },
        {
          "hex": "#006600",
          "pct": 0.16
        },
        {
          "hex": "#C75E54",
          "pct": 0.11
        },
        {
          "hex": "#E5DBDE",
          "pct": 0.11
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Sketch of the FDRR architecture given in (14).",
    "page_link": "index.html#fdrr",
    "copyright": "© 2026 Amal Alphonse, Michael Hintermüller, Alexander Kister, Chin Hang Lun, Clemens Sirotenko"
  },
  {
    "id": "csslm",
    "name": "The flowchart of CSSLM.",
    "title": "Towards Convexity in Anomaly Detection: A New Formulation of SSLM with Unique Optimal Solutions",
    "year": 2026,
    "authors": "Hongying Liu, Hao Wang, Haoran Chu, Yibo Wu",
    "edition": "JMLR 27(89), pp. 1–36, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/24-1885.html",
    "pdf": "https://www.jmlr.org/papers/volume27/24-1885/24-1885.pdf",
    "page": 12,
    "section": "§2 · CSSLM, pp. 11–12",
    "figure": "1",
    "type": "技术路线图",
    "layout": "从左上角读入参数。第一个条件不成立时向下返回负无穷。第二个条件不成立时沿竖线分别检查开区间、右端点和零点，右侧列出对应的求解方式。",
    "function": "在异常检测中，CSSLM 依据参数取值选择求解方式。先排除目标无下界的情况，再根据 μ + ν 与 m/ℓ 的关系选择原二次规划，或按 μ 的取值切换到另一二次规划、线性规划或直接返回解。",
    "transfer": "保留第二个判断框与竖线的组合。修改阈值时同步核对开区间与两个端点，避免遗漏等号或改变分支的含义。",
    "keywords": [
      "CSSLM",
      "异常检测",
      "二次规划",
      "线性规划",
      "参数条件",
      "分支流程"
    ],
    "changes": "重建 11 组对象及 10 条有向连线。保留原图黑白配色与不等式。公式用可编辑的正体文本，空心箭头改为实心箭头，底部增加改编署名。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/24-1885/24-1885.pdf#page=1",
    "objects": {
      "nodes": 28,
      "texts": 16,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/csslm/thumb.png",
      "reference": "figures/csslm/reference.png",
      "ppt": "figures/csslm/ppt.png",
      "drawing": "figures/csslm/drawio.png",
      "pptx": "figures/csslm/csslm.pptx",
      "drawio": "figures/csslm/csslm.drawio"
    },
    "palette": {
      "name": "黑白分支流程",
      "roles": [
        {
          "hex": "#000000",
          "role": "条件、文字、边框与箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "画布及节点底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 94.5
        },
        {
          "hex": "#000000",
          "pct": 1.748
        },
        {
          "hex": "#DEDEDE",
          "pct": 0.265
        },
        {
          "hex": "#ABABAB",
          "pct": 0.227
        },
        {
          "hex": "#CDCDCD",
          "pct": 0.227
        },
        {
          "hex": "#898989",
          "pct": 0.196
        },
        {
          "hex": "#101010",
          "pct": 0.127
        },
        {
          "hex": "#9A9A9A",
          "pct": 0.121
        },
        {
          "hex": "#656565",
          "pct": 0.106
        },
        {
          "hex": "#F1F1F1",
          "pct": 0.084
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The flowchart of CSSLM.",
    "page_link": "index.html#csslm",
    "copyright": "© 2026 Hongying Liu, Hao Wang, Haoran Chu, Yibo Wu"
  },
  {
    "id": "memory-gym",
    "name": "Overview of the actor-critic model architecture.",
    "title": "Memory Gym: Towards Endless Tasks to Benchmark Memory Capabilities of Agents",
    "year": 2025,
    "authors": "Marco Pleines, Matthias Pallasch, Frank Zimmer, Mike Preuss",
    "edition": "JMLR 26(6), pp. 1–40, 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/24-0043.html",
    "pdf": "https://www.jmlr.org/papers/volume26/24-0043/24-0043.pdf",
    "page": 11,
    "section": "§4.1 · Actor-Critic Model Architecture, pp. 10–11",
    "figure": "4",
    "type": "模型结构图",
    "layout": "从顶部两类输入向下读。浅绿色带内，上方箭头把记忆送回 TrXL，下方箭头指向记忆。沿底部横线从左到右依次读策略、价值、观测重建与真值估计。",
    "function": "Memory Gym 用 Atari CNN 编码视觉观测，可选的向量观测经全连接层编码。两路特征合并后送入 TrXL，与情景记忆读写交互。策略和价值预测共享这一表征，另有视觉重建与真值估计两个辅助输出。",
    "transfer": "增减输出头时，将每个输出的连线接在 TrXL 分组的横线上。更换记忆模块时，保留相互独立的读取和写入端口。",
    "keywords": [
      "Memory Gym",
      "Actor-Critic",
      "TrXL",
      "情景记忆",
      "观测编码",
      "多任务学习"
    ],
    "changes": "按原图重建三层视觉观测卡、浅绿记忆区和四个输出。观测箭头垂直接入框边，读写各有一个方向。主色取自原图，细边框采用对应的近似色，底部加改编署名。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/24-0043/24-0043.pdf#page=1",
    "objects": {
      "nodes": 40,
      "texts": 23,
      "drawio_edges": 11,
      "ppt_attached": 11,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/memory-gym/thumb.png",
      "reference": "figures/memory-gym/reference.png",
      "ppt": "figures/memory-gym/ppt.png",
      "drawing": "figures/memory-gym/drawio.png",
      "pptx": "figures/memory-gym/memory-gym.pptx",
      "drawio": "figures/memory-gym/memory-gym.drawio"
    },
    "palette": {
      "name": "浅绿记忆区与红绿蓝叠层",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "记忆编码区和视觉观测中层"
        },
        {
          "hex": "#D9E7FB",
          "role": "视觉观测前层"
        },
        {
          "hex": "#F7CDCC",
          "role": "视觉观测后层"
        },
        {
          "hex": "#F5F5F5",
          "role": "编码器与输出区背景"
        },
        {
          "hex": "#FFFFFF",
          "role": "模块底色"
        },
        {
          "hex": "#000000",
          "role": "文字和有向连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F5F5F5",
          "pct": 44.299
        },
        {
          "hex": "#FFFFFF",
          "pct": 28.382
        },
        {
          "hex": "#D5E7D4",
          "pct": 17.164
        },
        {
          "hex": "#D9E7FB",
          "pct": 2.411
        },
        {
          "hex": "#000000",
          "pct": 2.185
        },
        {
          "hex": "#F7CDCC",
          "pct": 0.382
        },
        {
          "hex": "#D4D4D4",
          "pct": 0.234
        },
        {
          "hex": "#999999",
          "pct": 0.227
        },
        {
          "hex": "#666666",
          "pct": 0.172
        },
        {
          "hex": "#DDEADC",
          "pct": 0.126
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the actor-critic model architecture.",
    "page_link": "index.html#memory-gym",
    "copyright": "© 2025 Marco Pleines, Matthias Pallasch, Frank Zimmer, Mike Preuss"
  },
  {
    "id": "shift-explanations",
    "name": "Pipeline for our explanation framework.",
    "title": "\"What is Different Between These Datasets?\" A Framework for Explaining Data Distribution Shifts",
    "year": 2025,
    "authors": "Varun Babbar, Zhicheng Guo, Cynthia Rudin",
    "edition": "JMLR 26(180), pp. 1–64, 2025",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v26/24-0352.html",
    "pdf": "https://www.jmlr.org/papers/volume26/24-0352/24-0352.pdf",
    "page": 8,
    "section": "§3 · Explanation framework, pp. 7–8",
    "figure": "3",
    "type": "技术路线图",
    "layout": "从左侧判断框开始。下方的 Yes 通向四种方法，上方的 No 进入第二次判断。能构造特征时，顶部文字提示返回起点。否则沿右侧箭头进入潜空间。",
    "function": "比较两个数据集的分布时，先判断有没有可解释的特征。有这类特征时，可按数据类型选用降维可视化、影响样本、原型或属性解释。缺少时，先看能否构造可解释特征。若无法构造，则映射到潜空间做降维可视化或原型解释。",
    "transfer": "用两级判断组织方法选择。保留两个列表中的共同项，把有额外前提的方法放在较长的列表中。分支标签与起点分组，移动后可单独微调。",
    "keywords": [
      "数据集比较",
      "分布偏移",
      "可解释性",
      "潜空间",
      "原型解释",
      "条件分支"
    ],
    "changes": "重建 6 组可编辑对象及 5 条有向连线，将 4 个分支标签与判断框分组。恢复两份衬线字体列表，微调行距并让箭头贴齐框边。保留原图的浅灰底色。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume26/24-0352/24-0352.pdf#page=1",
    "objects": {
      "nodes": 32,
      "texts": 20,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/shift-explanations/thumb.png",
      "reference": "figures/shift-explanations/reference.png",
      "ppt": "figures/shift-explanations/ppt.png",
      "drawing": "figures/shift-explanations/drawio.png",
      "pptx": "figures/shift-explanations/shift-explanations.pptx",
      "drawio": "figures/shift-explanations/shift-explanations.drawio"
    },
    "palette": {
      "name": "白色画布上的黑色分支与浅灰框",
      "roles": [
        {
          "hex": "#EDEDED",
          "role": "判断框与方法列表底色"
        },
        {
          "hex": "#000000",
          "role": "说明、分支标签、边框与有向连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 62.533
        },
        {
          "hex": "#EDEDED",
          "pct": 27.38
        },
        {
          "hex": "#000000",
          "pct": 1.442
        },
        {
          "hex": "#ECECEC",
          "pct": 0.344
        },
        {
          "hex": "#010101",
          "pct": 0.246
        },
        {
          "hex": "#E4E4E4",
          "pct": 0.188
        },
        {
          "hex": "#EBEBEB",
          "pct": 0.15
        },
        {
          "hex": "#EAEAEA",
          "pct": 0.127
        },
        {
          "hex": "#0E0E0E",
          "pct": 0.122
        },
        {
          "hex": "#E1E1E1",
          "pct": 0.119
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Pipeline for our explanation framework.",
    "page_link": "index.html#shift-explanations",
    "copyright": "© 2025 Varun Babbar, Zhicheng Guo, Cynthia Rudin"
  },
  {
    "id": "ds-rank-lasso",
    "name": "Flowchart of the procedure for constructing the DS rank Lasso estimator.",
    "title": "Statistical Inference for High-dimensional Partially Linear Models via Debiased Rank Lasso",
    "year": 2026,
    "authors": "Songshan Yang, Delin Zhao, Runze Li",
    "edition": "JMLR 27(166), pp. 1–75, 2026",
    "venue": "JMLR",
    "url": "https://www.jmlr.org/papers/v27/25-0591.html",
    "pdf": "https://www.jmlr.org/papers/volume27/25-0591/25-0591.pdf",
    "page": 4,
    "section": "§2.1 · Data-Splitting Rank Lasso, pp. 3–4",
    "figure": "1",
    "type": "技术路线图",
    "layout": "沿黑线从上到下读。两条红色长虚线穿过中间区域，表示把另一组数据送入计算。交叉处没有节点。左右外侧蓝色支路供对照。",
    "function": "将样本等分，用第一组拟合非参数回归，再用第二组计算部分预测残差，得到第一份秩 Lasso 估计。两组交换角色后再估计一次，最后取均值。蓝色虚线给出同组拟合残差，只有红色虚线汇入的两组残差进入估计步骤。",
    "transfer": "让两条计算路径在左右两侧对称排列，用交叉线表明数据来自另一侧。将不参与最终计算的参照量放到外侧，两个估计量在底部汇合。",
    "keywords": [
      "数据拆分",
      "交叉拟合",
      "秩 Lasso",
      "半线性模型",
      "残差",
      "非参数回归",
      "样本外预测"
    ],
    "changes": "依原图重建 12 个公式框和 16 条带箭头的连线，略调字号与间距。变量及上下标用独立文本，对齐后与框分组。部分估计帽号改为同组的原生矢量形状。保留蓝色同组分支和红色交叉分支。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-0591/25-0591.pdf#page=1",
    "objects": {
      "nodes": 265,
      "texts": 233,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ds-rank-lasso/thumb.png",
      "reference": "figures/ds-rank-lasso/reference.png",
      "ppt": "figures/ds-rank-lasso/ppt.png",
      "drawing": "figures/ds-rank-lasso/drawio.png",
      "pptx": "figures/ds-rank-lasso/ds-rank-lasso.pptx",
      "drawio": "figures/ds-rank-lasso/ds-rank-lasso.drawio"
    },
    "palette": {
      "name": "浅蓝底与红蓝虚线",
      "roles": [
        {
          "hex": "#B4C7E7",
          "role": "数据、残差与估计量背景"
        },
        {
          "hex": "#000000",
          "role": "文字、边框和主流程实线"
        },
        {
          "hex": "#4472C4",
          "role": "同组数据的拟合残差"
        },
        {
          "hex": "#FF0000",
          "role": "交叉计算的部分预测残差"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 71.77
        },
        {
          "hex": "#B4C7E7",
          "pct": 18.799
        },
        {
          "hex": "#000000",
          "pct": 0.768
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.087
        },
        {
          "hex": "#CBCBCB",
          "pct": 0.078
        },
        {
          "hex": "#222222",
          "pct": 0.077
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.065
        },
        {
          "hex": "#ADBFDE",
          "pct": 0.064
        },
        {
          "hex": "#AFC1E0",
          "pct": 0.063
        },
        {
          "hex": "#454545",
          "pct": 0.062
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Flowchart of the procedure for constructing the DS rank Lasso estimator.",
    "page_link": "index.html#ds-rank-lasso",
    "copyright": "© 2026 Songshan Yang, Delin Zhao, Runze Li"
  },
  {
    "id": "gsa-training",
    "name": "Two-stage training of Gated Selective Attention (GSA).",
    "title": "Octopus: Gated Selective Attention for Memory-Bounded Long-Context Inference in Large Language Models",
    "year": 2026,
    "authors": "Chien Van Nguyen, Ryan A. Rossi, Linh Ngo Van, Franck Dernoncourt, Thien Huu Nguyen",
    "edition": "ACL 2026 · Long Papers, pp. 35311–35323",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1631/",
    "pdf": "https://aclanthology.org/2026.acl-long.1631.pdf",
    "page": 2,
    "section": "§3.3 · Training Objective, Fig. 2 on p. 35312",
    "figure": "2",
    "type": "训练流程图",
    "layout": "两栏均从下方的隐藏状态向上读。左栏对齐教师和学生的输出，右栏只保留学生分支。每栏最右的细线都从门控模块连到正则项。",
    "function": "冻结预训练主干，先把门控选择注意力的输出与教师注意力对齐，再用下一词元预测微调门控。两个阶段都保留门控正则项。",
    "transfer": "并列表示两个训练阶段时，将共享投影放在同一高度。把阶段特有的目标放在上方，贯穿两阶段的约束放在外侧。",
    "keywords": [
      "Octopus",
      "GSA",
      "注意力蒸馏",
      "门控",
      "语言建模",
      "稀疏注意力"
    ],
    "changes": "按原页重建两阶段分支、门控曲线和损失下标。将浅色短斜纹改为连续的可编辑细斜线，调整标题、公式间距与两栏对齐。保留原采集字段，另据出版页补全图注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 157,
      "texts": 40,
      "drawio_edges": 29,
      "ppt_attached": 29,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gsa-training/thumb.png",
      "reference": "figures/gsa-training/reference.png",
      "ppt": "figures/gsa-training/ppt.png",
      "drawing": "figures/gsa-training/drawio.png",
      "pptx": "figures/gsa-training/gsa-training.pptx",
      "drawio": "figures/gsa-training/gsa-training.drawio"
    },
    "palette": {
      "name": "蓝色教师和红色学生分支",
      "roles": [
        {
          "hex": "#D9E7FB",
          "role": "教师注意力"
        },
        {
          "hex": "#F7CDCC",
          "role": "蒸馏阶段学生注意力"
        },
        {
          "hex": "#FAD9D5",
          "role": "语言建模阶段的注意力"
        },
        {
          "hex": "#0000FF",
          "role": "查询、键、值投影"
        },
        {
          "hex": "#000000",
          "role": "损失和数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 79.854
        },
        {
          "hex": "#FAD9D5",
          "pct": 3.39
        },
        {
          "hex": "#D9E7FB",
          "pct": 1.42
        },
        {
          "hex": "#F7CDCC",
          "pct": 1.35
        },
        {
          "hex": "#000000",
          "pct": 0.582
        },
        {
          "hex": "#FFFEFE",
          "pct": 0.491
        },
        {
          "hex": "#FDFEFF",
          "pct": 0.437
        },
        {
          "hex": "#FEFFFF",
          "pct": 0.302
        },
        {
          "hex": "#FFFDFD",
          "pct": 0.27
        },
        {
          "hex": "#FEFEFF",
          "pct": 0.235
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Two-stage training of Gated Selective Attention (GSA).",
    "page_link": "index.html#gsa-training",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "gsa-cache",
    "name": "Inference with a budgeted KV cache.",
    "title": "Octopus: Gated Selective Attention for Memory-Bounded Long-Context Inference in Large Language Models",
    "year": 2026,
    "authors": "Chien Van Nguyen, Ryan A. Rossi, Linh Ngo Van, Franck Dernoncourt, Thien Huu Nguyen",
    "edition": "ACL 2026 · Long Papers, pp. 35311–35323",
    "venue": "ACL",
    "url": "https://aclanthology.org/2026.acl-long.1631/",
    "pdf": "https://aclanthology.org/2026.acl-long.1631.pdf",
    "page": 4,
    "section": "§3.4 · Inference with Budgeted KV Cache, Fig. 3 on p. 35314",
    "figure": "3",
    "type": "推理流程图",
    "layout": "上方是查询支路。下方三路汇成蓝色状态，进入预算框。十格中只有七格标着下标，斜纹表示未保留的位置。",
    "function": "将当前的键、值和门控分数组成缓存状态。示例保留一个起始位置、四个按分数选出的位置和两个最近位置。查询绕过缓存，直接进入注意力模块。",
    "transfer": "画带容量约束的选择过程时，把候选位置留在原顺序，用颜色标记保留原因。调整预算后同时核对着色格数、编号和图例。",
    "keywords": [
      "Octopus",
      "GSA",
      "键值缓存",
      "KV Cache",
      "长上下文",
      "TopB",
      "门控选择注意力"
    ],
    "changes": "按原图保留十个候选位置及七个状态编号。将三路汇合点略微分开，右移状态公式，避免与门控曲线重叠。保留查询旁路和三类图例。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 105,
      "texts": 59,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gsa-cache/thumb.png",
      "reference": "figures/gsa-cache/reference.png",
      "ppt": "figures/gsa-cache/ppt.png",
      "drawing": "figures/gsa-cache/drawio.png",
      "pptx": "figures/gsa-cache/gsa-cache.pptx",
      "drawio": "figures/gsa-cache/gsa-cache.drawio"
    },
    "palette": {
      "name": "黄蓝粉三类保留位置",
      "roles": [
        {
          "hex": "#FFFF87",
          "role": "固定保留的起始位置"
        },
        {
          "hex": "#B0DDF0",
          "role": "按门控值选中"
        },
        {
          "hex": "#F7CDCC",
          "role": "最近位置和注意力模块"
        },
        {
          "hex": "#E9F0F3",
          "role": "不保留的槽位斜纹"
        },
        {
          "hex": "#66B1FF",
          "role": "新增键值状态"
        },
        {
          "hex": "#0000FF",
          "role": "三个投影"
        },
        {
          "hex": "#FF3333",
          "role": "门控"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 79.953
        },
        {
          "hex": "#F5F5F5",
          "pct": 6.584
        },
        {
          "hex": "#F7CDCC",
          "pct": 3.461
        },
        {
          "hex": "#B0DDF0",
          "pct": 2.003
        },
        {
          "hex": "#FFFF87",
          "pct": 0.817
        },
        {
          "hex": "#000000",
          "pct": 0.724
        },
        {
          "hex": "#66B1FF",
          "pct": 0.424
        },
        {
          "hex": "#0000FF",
          "pct": 0.309
        },
        {
          "hex": "#EFEFEF",
          "pct": 0.212
        },
        {
          "hex": "#545454",
          "pct": 0.207
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Inference with a budgeted KV cache.",
    "page_link": "index.html#gsa-cache",
    "copyright": "© 2026 Association for Computational Linguistics (ACL)"
  },
  {
    "id": "toric-layout",
    "name": "Schematic of Code Topology: Layout of the Toric code (L = 4).",
    "title": "Neural Minimum Weight Perfect Matching for Quantum Error Codes",
    "year": 2026,
    "authors": "Yotam Peled, David Zenati, Eliya Nachmani",
    "edition": "ICML 2026 · PMLR 306, pp. 97778–97793",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/peled26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/peled26a/peled26a.pdf",
    "page": 14,
    "section": "Appendix A · Surface Codes, Fig. 5",
    "figure": "5",
    "type": "模型结构图",
    "layout": "横向与纵向各有 16 个独立位置。右侧与底部各画 4 个灰点，均为周期边界的重复表示。左侧引线指向一个白点。",
    "function": "用边长为 4 的网格说明环面码的量子比特位置。白色圆点位于边上，右侧和底部的灰点重复表示周期连接。蓝色十字和紫色方格分别标记顶点与面上的稳定子示例。",
    "transfer": "移动网格组可以保留引线连接。进入组内可分别修改节点、格线、两种标记及字母。改变边长时同步更新对边的重复位置。",
    "keywords": [
      "环面码",
      "网格拓扑",
      "量子纠错",
      "周期边界",
      "稳定子",
      "Toric code"
    ],
    "changes": "重建 4×4 网格，调整圆点和底线的先后层次。灰点在各格边中点对齐，左侧指示箭头吸附到圆周，X 标签上移避开蓝线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 58,
      "texts": 4,
      "drawio_edges": 1,
      "ppt_attached": 1,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/toric-layout/thumb.png",
      "reference": "figures/toric-layout/reference.png",
      "ppt": "figures/toric-layout/ppt.png",
      "drawing": "figures/toric-layout/drawio.png",
      "pptx": "figures/toric-layout/toric-layout.pptx",
      "drawio": "figures/toric-layout/toric-layout.drawio"
    },
    "palette": {
      "name": "黑白网格与蓝紫标记",
      "roles": [
        {
          "hex": "#FFFFFF",
          "role": "独立位置"
        },
        {
          "hex": "#CCCCCC",
          "role": "周期边界的重复位置"
        },
        {
          "hex": "#3333FF",
          "role": "顶点标记 X"
        },
        {
          "hex": "#E1D5E7",
          "role": "方格标记 Z"
        },
        {
          "hex": "#9573A6",
          "role": "方格外框"
        },
        {
          "hex": "#000000",
          "role": "网格与指示箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 87.587
        },
        {
          "hex": "#000000",
          "pct": 3.406
        },
        {
          "hex": "#E1D5E7",
          "pct": 2.96
        },
        {
          "hex": "#CCCCCC",
          "pct": 1.158
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.15
        },
        {
          "hex": "#9573A6",
          "pct": 0.15
        },
        {
          "hex": "#767676",
          "pct": 0.113
        },
        {
          "hex": "#878787",
          "pct": 0.111
        },
        {
          "hex": "#323232",
          "pct": 0.109
        },
        {
          "hex": "#A5A5A5",
          "pct": 0.107
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Schematic of Code Topology: Layout of the Toric code (L = 4).",
    "page_link": "index.html#toric-layout",
    "copyright": "© 2026 Yotam Peled, David Zenati, Eliya Nachmani"
  },
  {
    "id": "comem-schedule",
    "name": "Gantt chart illustrating the k-step-off pipeline.",
    "title": "CoMem: Context Management with A Decoupled Long-Context Model",
    "year": 2026,
    "authors": "Yuwei Zhang, Chengyu Dong, Shuowei Jin, Changlong Yu, Hejie Cui, Hongye Jin, Xinyang Zhang, Hamed Bonab, Colin Lockard, Jianshu Chen, Zhenyu Shi, Jingbo Shang, Xian Li, Bing Yin",
    "edition": "ICML 2026 · PMLR 306, pp. 155062–155077",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhang26ai.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26ai/zhang26ai.pdf",
    "page": 6,
    "section": "§3 · k-step-off pipeline, Fig. 4 on PDF p. 6",
    "figure": "4",
    "type": "技术路线图",
    "layout": "横向为五个时间步。全上下文只画智能体一行，另两种方案在下方并列显示记忆模型的执行时段。图中的一步延迟在第 3、4、5 步标斜纹，两步延迟仅在第 3、5 步标斜纹。",
    "function": "比较全上下文推理与两种异步记忆更新方式。浅蓝实色表示复用前缀后的增量预填充，斜纹表示摘要变化后需要重新编码，绿色表示解码。",
    "transfer": "可按行移动智能体和记忆模型，逐项修改时间式。更换调度周期时，同时调整斜纹、缓存前缀和记忆行。四条竖虚线表示时间边界。",
    "keywords": [
      "异步推理",
      "上下文管理",
      "前缀缓存",
      "CoMem",
      "KV cache",
      "k-step-off",
      "甘特图"
    ],
    "changes": "重建五步时间轴、缓存斜纹和上下标。底行两处记忆耗时式分成两行，避开时间分隔线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 543,
      "texts": 432,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/comem-schedule/thumb.png",
      "reference": "figures/comem-schedule/reference.png",
      "ppt": "figures/comem-schedule/ppt.png",
      "drawing": "figures/comem-schedule/drawio.png",
      "pptx": "figures/comem-schedule/comem-schedule.pptx",
      "drawio": "figures/comem-schedule/comem-schedule.drawio"
    },
    "palette": {
      "name": "蓝绿时段与缓存斜纹",
      "roles": [
        {
          "hex": "#C1E5F5",
          "role": "预填充及未缓存时的斜纹"
        },
        {
          "hex": "#C2F0C7",
          "role": "解码"
        },
        {
          "hex": "#042433",
          "role": "时段框线"
        },
        {
          "hex": "#000000",
          "role": "时间标记与计算式"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.157
        },
        {
          "hex": "#C2F0C7",
          "pct": 10.674
        },
        {
          "hex": "#C1E5F5",
          "pct": 4.196
        },
        {
          "hex": "#042433",
          "pct": 1.704
        },
        {
          "hex": "#000000",
          "pct": 1.154
        },
        {
          "hex": "#7E7E7E",
          "pct": 0.189
        },
        {
          "hex": "#BBBBBB",
          "pct": 0.123
        },
        {
          "hex": "#323232",
          "pct": 0.123
        },
        {
          "hex": "#434343",
          "pct": 0.121
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.119
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Gantt chart illustrating the k-step-off pipeline.",
    "page_link": "index.html#comem-schedule",
    "copyright": "© 2026 Yuwei Zhang, Chengyu Dong, Shuowei Jin, Changlong Yu, Hejie Cui, Hongye Jin, Xinyang Zhang, Hamed Bonab, Colin Lockard, Jianshu Chen, Zhenyu Shi, Jingbo Shang, Xian Li, Bing Yin"
  },
  {
    "id": "mas-audit",
    "name": "Recursive Audit Chain.",
    "title": "MAS-Architect: Declarative Multi-Agent System Design via Separation of Concerns",
    "year": 2026,
    "authors": "Jing Huang, Lidong Zhang, Mutian Bao, Yadong Li, Xingzhong Xu, Jinjian Zhang, Jie Liu, Ming Kong, Qiang Zhu",
    "edition": "ICML 2026 · PMLR 306, pp. 48248–48273",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/huang26by.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/huang26by/huang26by.pdf",
    "page": 14,
    "section": "Appendix D.1 · Emergent Pattern I, Fig. 6",
    "figure": "6",
    "type": "推理流程图",
    "layout": "上方进入求解，左列执行和审查，右侧反馈到求解器。原图 6 标为 Retries < 3，图 7 的代码判断是 retries > 3 时结束，二者在边界上有差异。这里按图 6 绘制。",
    "function": "规划后由求解器生成代码。工具执行和结果解析完成后，审查节点把结论交给路由器。批准和重试达限分别结束，拒绝且重试少于三次时反馈给求解器。",
    "transfer": "更换审查规则时分别修改批准、达限和拒绝三个标签，并核对反馈返回的节点。",
    "keywords": [
      "递归审查",
      "重试",
      "智能体",
      "HotpotQA",
      "MAS-Architect"
    ],
    "changes": "用出版页补回起点、首条箭头和反馈框底边。重建三条路由和右侧反馈，挪开条件文字以免遮住连线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 33,
      "texts": 21,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mas-audit/thumb.png",
      "reference": "figures/mas-audit/reference.png",
      "ppt": "figures/mas-audit/ppt.png",
      "drawing": "figures/mas-audit/drawio.png",
      "pptx": "figures/mas-audit/mas-audit.pptx",
      "drawio": "figures/mas-audit/mas-audit.drawio"
    },
    "palette": {
      "name": "淡紫执行链与粉色反馈",
      "roles": [
        {
          "hex": "#ECECFF",
          "role": "执行链和路由"
        },
        {
          "hex": "#FFF4DD",
          "role": "审查"
        },
        {
          "hex": "#FFEBEE",
          "role": "重试与反馈"
        },
        {
          "hex": "#FF99FF",
          "role": "起止"
        },
        {
          "hex": "#EAEAEA",
          "role": "分支与传递条件"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.831
        },
        {
          "hex": "#ECECFF",
          "pct": 9.103
        },
        {
          "hex": "#FFEBEE",
          "pct": 3.594
        },
        {
          "hex": "#FFF4DD",
          "pct": 1.419
        },
        {
          "hex": "#EAEAEA",
          "pct": 0.573
        },
        {
          "hex": "#FF99FF",
          "pct": 0.385
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.138
        },
        {
          "hex": "#E9E9E9",
          "pct": 0.098
        },
        {
          "hex": "#EDEDFF",
          "pct": 0.095
        },
        {
          "hex": "#E5E5E5",
          "pct": 0.081
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Recursive Audit Chain.",
    "page_link": "index.html#mas-audit",
    "copyright": "© 2026 Jing Huang, Lidong Zhang, Mutian Bao, Yadong Li, Xingzhong Xu, Jinjian Zhang, Jie Liu, Ming Kong, Qiang Zhu"
  },
  {
    "id": "mas-parallel",
    "name": "Conditional Parallelism.",
    "title": "MAS-Architect: Declarative Multi-Agent System Design via Separation of Concerns",
    "year": 2026,
    "authors": "Jing Huang, Lidong Zhang, Mutian Bao, Yadong Li, Xingzhong Xu, Jinjian Zhang, Jie Liu, Ming Kong, Qiang Zhu",
    "edition": "ICML 2026 · PMLR 306, pp. 48248–48273",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/huang26by.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/huang26by/huang26by.pdf",
    "page": 15,
    "section": "Appendix D.2 · Emergent Pattern II, Fig. 8",
    "figure": "8",
    "type": "模块交互图",
    "layout": "沿主链从上到下读取。一个研究节点表示并行任务，左侧标注聚合操作，右侧长弧回到规划节点。",
    "function": "规划智能体拆分问题，研究智能体并行检索。汇总后经质量检查，无效时返回分解步骤，有效或达到重试上限时结束。",
    "transfer": "可替换任务分解和结果归并方式。若更改重试规则，需同时更新回路与结束条件。",
    "keywords": [
      "条件并行",
      "任务分解",
      "Map Reduce",
      "HotpotQA",
      "MAS-Architect"
    ],
    "changes": "还原四个直角模块与角色斜体，删除重叠边框。加深曲线并将四组灰底标注移到连线旁。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 26,
      "texts": 16,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mas-parallel/thumb.png",
      "reference": "figures/mas-parallel/reference.png",
      "ppt": "figures/mas-parallel/ppt.png",
      "drawing": "figures/mas-parallel/drawio.png",
      "pptx": "figures/mas-parallel/mas-parallel.pptx",
      "drawio": "figures/mas-parallel/mas-parallel.drawio"
    },
    "palette": {
      "name": "粉紫绿分工与浅红质检",
      "roles": [
        {
          "hex": "#FF99FF",
          "role": "任务分解"
        },
        {
          "hex": "#BBBBFF",
          "role": "并行检索"
        },
        {
          "hex": "#DDFFDD",
          "role": "汇总"
        },
        {
          "hex": "#FFDDDD",
          "role": "质量检查"
        },
        {
          "hex": "#ECECFF",
          "role": "起止"
        },
        {
          "hex": "#EAEAEA",
          "role": "分支与传递条件"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 66.831
        },
        {
          "hex": "#BBBBFF",
          "pct": 4.579
        },
        {
          "hex": "#EAEAEA",
          "pct": 4.334
        },
        {
          "hex": "#FFDDDD",
          "pct": 3.926
        },
        {
          "hex": "#DDFFDD",
          "pct": 3.876
        },
        {
          "hex": "#FF99FF",
          "pct": 3.715
        },
        {
          "hex": "#ECECFF",
          "pct": 1.111
        },
        {
          "hex": "#E9E9E9",
          "pct": 0.338
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.218
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.159
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Conditional Parallelism.",
    "page_link": "index.html#mas-parallel",
    "copyright": "© 2026 Jing Huang, Lidong Zhang, Mutian Bao, Yadong Li, Xingzhong Xu, Jinjian Zhang, Jie Liu, Ming Kong, Qiang Zhu"
  },
  {
    "id": "mas-domain",
    "name": "Domain-Specific Adaptation.",
    "title": "MAS-Architect: Declarative Multi-Agent System Design via Separation of Concerns",
    "year": 2026,
    "authors": "Jing Huang, Lidong Zhang, Mutian Bao, Yadong Li, Xingzhong Xu, Jinjian Zhang, Jie Liu, Ming Kong, Qiang Zhu",
    "edition": "ICML 2026 · PMLR 306, pp. 48248–48273",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/huang26by.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/huang26by/huang26by.pdf",
    "page": 16,
    "section": "Appendix D.3 · Emergent Pattern III, Fig. 10",
    "figure": "10",
    "type": "推理流程图",
    "layout": "菱形路由器有三个出口。右侧回到地点调查，左侧绕过答案生成结束，下方进入导演资料查询。终点保留两条独立入边。",
    "function": "智能体按地点和年份查找影片。路由器在找到影片后转向导演信息与答案生成，未找到且步数少于四步时重新查找，达到上限时直接结束。",
    "transfer": "替换角色时保留下划线分隔的节点名，按实际任务修改条件与步数，并检查直接终止路径。",
    "keywords": [
      "任务路由",
      "角色分工",
      "领域适配",
      "HotpotQA",
      "MAS-Architect"
    ],
    "changes": "重建四个专职节点及菱形路由。去掉年份核验框的重复描边，移开灰底标签，保留步骤阈值和三条分支。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 23,
      "texts": 13,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mas-domain/thumb.png",
      "reference": "figures/mas-domain/reference.png",
      "ppt": "figures/mas-domain/ppt.png",
      "drawing": "figures/mas-domain/drawio.png",
      "pptx": "figures/mas-domain/mas-domain.pptx",
      "drawio": "figures/mas-domain/mas-domain.drawio"
    },
    "palette": {
      "name": "浅蓝角色与浅黄路由",
      "roles": [
        {
          "hex": "#E1F5FE",
          "role": "专职智能体"
        },
        {
          "hex": "#FFF4DD",
          "role": "条件路由"
        },
        {
          "hex": "#FF99FF",
          "role": "起止"
        },
        {
          "hex": "#EAEAEA",
          "role": "分支与传递条件"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 73.446
        },
        {
          "hex": "#E1F5FE",
          "pct": 8.881
        },
        {
          "hex": "#EAEAEA",
          "pct": 4.444
        },
        {
          "hex": "#FFF4DD",
          "pct": 2.9
        },
        {
          "hex": "#FF99FF",
          "pct": 0.809
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.301
        },
        {
          "hex": "#E9E9E9",
          "pct": 0.24
        },
        {
          "hex": "#EBEBEB",
          "pct": 0.139
        },
        {
          "hex": "#E2F6FE",
          "pct": 0.125
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.103
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Domain-Specific Adaptation.",
    "page_link": "index.html#mas-domain",
    "copyright": "© 2026 Jing Huang, Lidong Zhang, Mutian Bao, Yadong Li, Xingzhong Xu, Jinjian Zhang, Jie Liu, Ming Kong, Qiang Zhu"
  },
  {
    "id": "dp-cache",
    "name": "Bottom: Schematic illustration of the DP-Cache mechanism.",
    "title": "Characterizing Vision-Language-Action Models across XPUs: Constraints and Acceleration for On-Robot Deployment",
    "year": 2026,
    "authors": "Kaijun Zhou, Qiwei Chen, Da Peng, Zhiyang Li, Xijun Li, Jinyu Gu",
    "edition": "ICML 2026 · PMLR 306, pp. 164773–164786",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhou26e.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhou26e/zhou26e.pdf",
    "page": 7,
    "section": "§5.2.2 · DP-Cache, Fig. 7 (bottom)",
    "figure": "7",
    "type": "算法机制图",
    "layout": "横向虚线标出扩散步，绿色实线从第一次缓存跨到更新位置。图题和完整图注按整幅图存档，仅重绘图 7 下半部分。",
    "function": "DP-Cache 在稳定扩散区间缓存计算结果，中间三个示意步复用缓存，到下一个绿色节点才更新。",
    "transfer": "可改每步的变量与下标。改变复用步数后，还要移动下方绿色跨步箭头的终点。",
    "keywords": [
      "DP-Cache",
      "缓存复用",
      "扩散策略",
      "VLA",
      "动作推断"
    ],
    "changes": "重绘下部缓存机制，移除上方统计曲线及轴标题。分开变量和下标，保留三段灰色虚线框与两端绿色缓存。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 23,
      "texts": 17,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dp-cache/thumb.png",
      "reference": "figures/dp-cache/reference.png",
      "ppt": "figures/dp-cache/ppt.png",
      "drawing": "figures/dp-cache/drawio.png",
      "pptx": "figures/dp-cache/dp-cache.pptx",
      "drawio": "figures/dp-cache/dp-cache.drawio"
    },
    "palette": {
      "name": "绿灰缓存与蓝色扩散步",
      "roles": [
        {
          "hex": "#CBDFB9",
          "role": "首次缓存"
        },
        {
          "hex": "#D0CECE",
          "role": "首次复用"
        },
        {
          "hex": "#D9D9D9",
          "role": "继续复用"
        },
        {
          "hex": "#CADFB8",
          "role": "更新缓存"
        },
        {
          "hex": "#4F71BE",
          "role": "扩散步"
        },
        {
          "hex": "#7EAB55",
          "role": "跨步复用"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.965
        },
        {
          "hex": "#D9D9D9",
          "pct": 6.031
        },
        {
          "hex": "#CBDFB9",
          "pct": 3.289
        },
        {
          "hex": "#D0CECE",
          "pct": 2.982
        },
        {
          "hex": "#CADFB8",
          "pct": 2.958
        },
        {
          "hex": "#000000",
          "pct": 1.66
        },
        {
          "hex": "#7EAB55",
          "pct": 0.581
        },
        {
          "hex": "#1C2B4E",
          "pct": 0.421
        },
        {
          "hex": "#4F71BE",
          "pct": 0.203
        },
        {
          "hex": "#A9C78D",
          "pct": 0.128
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Bottom: Schematic illustration of the DP-Cache mechanism.",
    "page_link": "index.html#dp-cache",
    "copyright": "© 2026 Kaijun Zhou, Qiwei Chen, Da Peng, Zhiyang Li, Xijun Li, Jinyu Gu"
  },
  {
    "id": "vaefusion",
    "name": "VLM-Action Expert Pipeline Parallelism based on Observation Similarity",
    "title": "Characterizing Vision-Language-Action Models across XPUs: Constraints and Acceleration for On-Robot Deployment",
    "year": 2026,
    "authors": "Kaijun Zhou, Qiwei Chen, Da Peng, Zhiyang Li, Xijun Li, Jinyu Gu",
    "edition": "ICML 2026 · PMLR 306, pp. 164773–164786",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhou26e.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhou26e/zhou26e.pdf",
    "page": 8,
    "section": "§5.3.1 · V-AEFusion, Fig. 9",
    "figure": "9",
    "type": "技术路线图",
    "layout": "上方为顺序执行，下方为并行时序。两条竖虚线分别表示机器人停止和原流程恢复动作的时刻，红色双箭头标出缩短的等待时间。",
    "function": "V-AEFusion 用先前观测启动前五步扩散，同时为最新观测做预填充。两条路径在第 6 至 10 步会合。",
    "transfer": "修改阶段时按列一起调整。保留先前观测到后五步扩散的弧线，防止误读为两次独立推断。",
    "keywords": [
      "V-AEFusion",
      "VLA",
      "流水线并行",
      "观测相似性",
      "动作推断"
    ],
    "changes": "去除页眉，分开观测、预填充和扩散步骤。浅色渐变改为实色，恢复并行汇合弧线、事件标记与红色双向时差。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 46,
      "texts": 27,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/vaefusion/thumb.png",
      "reference": "figures/vaefusion/reference.png",
      "ppt": "figures/vaefusion/ppt.png",
      "drawing": "figures/vaefusion/drawio.png",
      "pptx": "figures/vaefusion/vaefusion.pptx",
      "drawio": "figures/vaefusion/vaefusion.drawio"
    },
    "palette": {
      "name": "深浅蓝时序与绿色预填充",
      "roles": [
        {
          "hex": "#235577",
          "role": "观测"
        },
        {
          "hex": "#459D27",
          "role": "视觉语言模型预填充"
        },
        {
          "hex": "#3E94CF",
          "role": "扩散动作推断"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 74.415
        },
        {
          "hex": "#3E94CF",
          "pct": 3.544
        },
        {
          "hex": "#459D27",
          "pct": 2.57
        },
        {
          "hex": "#235577",
          "pct": 2.477
        },
        {
          "hex": "#3E95D0",
          "pct": 0.168
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.148
        },
        {
          "hex": "#459E27",
          "pct": 0.138
        },
        {
          "hex": "#E7E7E7",
          "pct": 0.086
        },
        {
          "hex": "#555555",
          "pct": 0.085
        },
        {
          "hex": "#93C589",
          "pct": 0.083
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "VLM-Action Expert Pipeline Parallelism based on Observation Similarity",
    "page_link": "index.html#vaefusion",
    "copyright": "© 2026 Kaijun Zhou, Qiwei Chen, Da Peng, Zhiyang Li, Xijun Li, Jinyu Gu"
  },
  {
    "id": "prism-block",
    "name": "The PRISM Architecture.",
    "title": "Language as a Wave Phenomenon: Semantic Phase Locking and Interference in Neural Networks",
    "year": 2026,
    "authors": "Alper Yildirim, İbrahim Yücedağ",
    "edition": "ICML 2026 · PMLR 306, pp. 148935–148947",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/yildirim26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/yildirim26a/yildirim26a.pdf",
    "page": 2,
    "section": "§§3.1–3.2 · PRISM, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从左到右依次读六个模块。卷积框内的 ⊗ 表示相乘，蓝色短线表示相位。原图写 Filter F，图注写 filters H，两处沿用各自的符号。",
    "function": "RoSE 将输入词元编码成复数相量。FFT 将表示转入频域，门控谐波卷积应用掩码和滤波器，再经 IFFT 与归一化输出。",
    "transfer": "替换频域操作时可单独编辑掩码、滤波器和乘号。移动卷积模块后检查两侧箭头。",
    "keywords": [
      "PRISM",
      "RoSE",
      "谐波卷积",
      "频域门控",
      "FFT"
    ],
    "changes": "移除残缺页眉，恢复相位指针和乘号，重建六个模块与五条数据箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 27,
      "texts": 16,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/prism-block/thumb.png",
      "reference": "figures/prism-block/reference.png",
      "ppt": "figures/prism-block/ppt.png",
      "drawing": "figures/prism-block/drawio.png",
      "pptx": "figures/prism-block/prism-block.pptx",
      "drawio": "figures/prism-block/prism-block.drawio"
    },
    "palette": {
      "name": "蓝色嵌入、紫色变换与黄绿色卷积",
      "roles": [
        {
          "hex": "#FFE0B2",
          "role": "输入词元"
        },
        {
          "hex": "#B3E5FC",
          "role": "复数嵌入"
        },
        {
          "hex": "#E1BEE7",
          "role": "正反变换"
        },
        {
          "hex": "#F0F4C3",
          "role": "谐波卷积"
        },
        {
          "hex": "#DCEDC8",
          "role": "门控掩码"
        },
        {
          "hex": "#C5E1A5",
          "role": "滤波器"
        },
        {
          "hex": "#FFCDD2",
          "role": "归一化"
        },
        {
          "hex": "#333333",
          "role": "边线与标签"
        },
        {
          "hex": "#0277BD",
          "role": "相位指针"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 48.691
        },
        {
          "hex": "#F0F4C3",
          "pct": 11.95
        },
        {
          "hex": "#B3E5FC",
          "pct": 8.935
        },
        {
          "hex": "#E1BEE7",
          "pct": 7.781
        },
        {
          "hex": "#FFCDD2",
          "pct": 5.451
        },
        {
          "hex": "#FFE0B2",
          "pct": 4.522
        },
        {
          "hex": "#C5E1A5",
          "pct": 2.342
        },
        {
          "hex": "#333333",
          "pct": 2.32
        },
        {
          "hex": "#DCEDC8",
          "pct": 2.226
        },
        {
          "hex": "#343434",
          "pct": 0.215
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The PRISM Architecture.",
    "page_link": "index.html#prism-block",
    "copyright": "© 2026 Alper Yildirim, İbrahim Yücedağ"
  },
  {
    "id": "prism-hybrids",
    "name": "Hybrid architecture designs.",
    "title": "Language as a Wave Phenomenon: Semantic Phase Locking and Interference in Neural Networks",
    "year": 2026,
    "authors": "Alper Yildirim, İbrahim Yücedağ",
    "edition": "ICML 2026 · PMLR 306, pp. 148935–148947",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/yildirim26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/yildirim26a/yildirim26a.pdf",
    "page": 7,
    "section": "§6.2 · WPT and PRISM Hybrid, Fig. 5",
    "figure": "5",
    "type": "模型结构图",
    "layout": "左侧并行处理关系信息和感知信息。右侧仅波分支经过编码器，粒子分支沿虚线直达拼接层。黄色模块把复数表示映射为实数表示。",
    "function": "左图的 WPT 把两路特征分别投影到 256 维再合并。右图的 PRISM Hybrid 保留 512 维的原始嵌入，经旁路与编码结果拼接后投影。",
    "transfer": "调整特征维度时同步修改投影层和拼接层的标注。保留右侧虚线旁路和两处独立的汇合端点。",
    "keywords": [
      "WPT",
      "PRISM Hybrid",
      "双流网络",
      "相位桥",
      "旁路连接"
    ],
    "changes": "去掉页眉，重绘两个子图。按图注将原图分段的感知支路和虚线旁路分别接成一条连接，移开压在线上的标注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 53,
      "texts": 38,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/prism-hybrids/thumb.png",
      "reference": "figures/prism-hybrids/reference.png",
      "ppt": "figures/prism-hybrids/ppt.png",
      "drawing": "figures/prism-hybrids/drawio.png",
      "pptx": "figures/prism-hybrids/prism-hybrids.pptx",
      "drawio": "figures/prism-hybrids/prism-hybrids.drawio"
    },
    "palette": {
      "name": "绿蓝双支路、黄色相位桥与粉色融合",
      "roles": [
        {
          "hex": "#E8EAF6",
          "role": "动态嵌入"
        },
        {
          "hex": "#C8E6C9",
          "role": "复数投影与编码"
        },
        {
          "hex": "#BBDEFB",
          "role": "实数投影与 Transformer"
        },
        {
          "hex": "#FFF9C4",
          "role": "相位桥"
        },
        {
          "hex": "#F8BBD0",
          "role": "拼接"
        },
        {
          "hex": "#E0E0E0",
          "role": "输出"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 74.37
        },
        {
          "hex": "#BBDEFB",
          "pct": 4.356
        },
        {
          "hex": "#E8EAF6",
          "pct": 2.685
        },
        {
          "hex": "#C8E6C9",
          "pct": 2.642
        },
        {
          "hex": "#E0E0E0",
          "pct": 2.546
        },
        {
          "hex": "#F8BBD0",
          "pct": 2.427
        },
        {
          "hex": "#FFF9C4",
          "pct": 1.402
        },
        {
          "hex": "#000000",
          "pct": 0.274
        },
        {
          "hex": "#424242",
          "pct": 0.18
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.17
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Hybrid architecture designs.",
    "page_link": "index.html#prism-hybrids",
    "copyright": "© 2026 Alper Yildirim, İbrahim Yücedağ"
  },
  {
    "id": "solver-free",
    "name": "Schematic comparison of training pipelines.",
    "title": "A Solver-Free Training Method for Predict-then-Optimize",
    "year": 2026,
    "authors": "Beichen Wan, Mo Liu",
    "edition": "ICML 2026 · PMLR 306, pp. 124580–124606",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/wan26i.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/wan26i/wan26i.pdf",
    "page": 4,
    "section": "§2.1 · Measure Transformation, Fig. 1",
    "figure": "1",
    "type": "训练流程图",
    "layout": "从上到下读数据、模型和损失。左栏与中栏各有一条向上的梯度箭头，右栏的梯度经求解器分两段返回模型。",
    "function": "对比三种预测后优化的训练方式。中栏先变换数据分布，再训练预测模型。右栏把优化求解器放在训练回路中。",
    "transfer": "修改中栏的数据变换或右栏的求解器时，分别检查向下的预测、决策箭头和向上的梯度箭头。",
    "keywords": [
      "预测后优化",
      "测度变换",
      "梯度回传",
      "决策损失",
      "无求解器训练"
    ],
    "changes": "去除页眉，补齐变换数据框中的文字，恢复三种训练方式的分栏底色和四对反向连接。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 47,
      "texts": 33,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/solver-free/thumb.png",
      "reference": "figures/solver-free/reference.png",
      "ppt": "figures/solver-free/ppt.png",
      "drawing": "figures/solver-free/drawio.png",
      "pptx": "figures/solver-free/solver-free.pptx",
      "drawio": "figures/solver-free/solver-free.drawio"
    },
    "palette": {
      "name": "珊瑚红数据、杏色模型与蓝色损失",
      "roles": [
        {
          "hex": "#FF7C80",
          "role": "原始数据"
        },
        {
          "hex": "#CC0000",
          "role": "变换后的数据"
        },
        {
          "hex": "#F9AE78",
          "role": "预测模型"
        },
        {
          "hex": "#5A88A4",
          "role": "预测损失"
        },
        {
          "hex": "#3D5C6F",
          "role": "求解器与决策损失"
        },
        {
          "hex": "#EAEAEA",
          "role": "两侧对照流程"
        },
        {
          "hex": "#F8F8F8",
          "role": "中间方法背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#EAEAEA",
          "pct": 36.295
        },
        {
          "hex": "#FFFFFF",
          "pct": 20.502
        },
        {
          "hex": "#F8F8F8",
          "pct": 17.032
        },
        {
          "hex": "#F9AE78",
          "pct": 6.469
        },
        {
          "hex": "#FF7C80",
          "pct": 6.354
        },
        {
          "hex": "#3D5C6F",
          "pct": 4.123
        },
        {
          "hex": "#5A88A4",
          "pct": 4.085
        },
        {
          "hex": "#CC0000",
          "pct": 2.019
        },
        {
          "hex": "#000000",
          "pct": 1.02
        },
        {
          "hex": "#E9E9E9",
          "pct": 0.054
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Schematic comparison of training pipelines.",
    "page_link": "index.html#solver-free",
    "copyright": "© 2026 Beichen Wan, Mo Liu"
  },
  {
    "id": "stopping-math",
    "name": "Workflow for extraction, calibration, and testing of the stopping rule.",
    "title": "Statistical Early Stopping for Reasoning Models",
    "year": 2026,
    "authors": "Yangxinyu Xie, Tao Wang, Soham Mallick, Yan Sun, Georgy Noarov, Mengxin Yu, Tanwi Mallick, Edgar Dobriban",
    "edition": "ICML 2026 · PMLR 306, pp. 139759–139785",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/xie26z.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/xie26z/xie26z.pdf",
    "page": 6,
    "section": "Main text · Mathematical reasoning, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "从左到右，先看两处 GSM8K 分别标出的 train 和 cal，再读最右栏的 GSM-MC、UMWP、MiP 和 MMLU。",
    "function": "用 GSM8K 训练集提取不确定性关键词，在校准集确定早停规则，最后在四个数据集上评测。",
    "transfer": "复用时将训练、校准和评测分成三组。评测组较宽，留出四个名称的空间。",
    "keywords": [
      "数学推理",
      "早停规则",
      "关键词提取",
      "校准集",
      "GSM-MC",
      "UMWP",
      "MiP",
      "MMLU"
    ],
    "changes": "去掉黑色底框，按原图两种浅紫色重画。用五层可编辑灰色圆角矩形近似右下投影，保留加宽的评测框和两个连接符。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 25,
      "texts": 7,
      "drawio_edges": 2,
      "ppt_attached": 2,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/stopping-math/thumb.png",
      "reference": "figures/stopping-math/reference.png",
      "ppt": "figures/stopping-math/ppt.png",
      "drawing": "figures/stopping-math/drawio.png",
      "pptx": "figures/stopping-math/stopping-math.pptx",
      "drawio": "figures/stopping-math/stopping-math.drawio"
    },
    "palette": {
      "name": "浅紫色训练与校准、淡蓝紫色评测",
      "roles": [
        {
          "hex": "#EAEAFF",
          "role": "关键词提取与校准"
        },
        {
          "hex": "#E5E5FF",
          "role": "评测"
        },
        {
          "hex": "#000000",
          "role": "文字与流程方向"
        },
        {
          "hex": "#ADADAD",
          "role": "模块投影过渡色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#EAEAFF",
          "pct": 42.485
        },
        {
          "hex": "#E5E5FF",
          "pct": 25.688
        },
        {
          "hex": "#FFFFFF",
          "pct": 16.552
        },
        {
          "hex": "#000000",
          "pct": 4.321
        },
        {
          "hex": "#FAFAFA",
          "pct": 1.144
        },
        {
          "hex": "#EDEDED",
          "pct": 1.136
        },
        {
          "hex": "#E1E1E1",
          "pct": 0.954
        },
        {
          "hex": "#CDCDCD",
          "pct": 0.923
        },
        {
          "hex": "#9A9A9A",
          "pct": 0.902
        },
        {
          "hex": "#BABABA",
          "pct": 0.884
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow for extraction, calibration, and testing of the stopping rule.",
    "page_link": "index.html#stopping-math",
    "copyright": "© 2026 Yangxinyu Xie, Tao Wang, Soham Mallick, Yan Sun, Georgy Noarov, Mengxin Yu, Tanwi Mallick, Edgar Dobriban"
  },
  {
    "id": "stopping-science",
    "name": "Workflow for extraction, calibration, and testing of the stopping rule.",
    "title": "Statistical Early Stopping for Reasoning Models",
    "year": 2026,
    "authors": "Yangxinyu Xie, Tao Wang, Soham Mallick, Yan Sun, Georgy Noarov, Mengxin Yu, Tanwi Mallick, Edgar Dobriban",
    "edition": "ICML 2026 · PMLR 306, pp. 139759–139785",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/xie26z.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/xie26z/xie26z.pdf",
    "page": 17,
    "section": "Appendix A · Scientific reasoning, Fig. 6",
    "figure": "6",
    "type": "技术路线图",
    "layout": "沿两个箭头从关键词提取读到校准和评测。三框等宽，末框保留 GPQA (test), HLE。",
    "function": "用 GSM8K 提取关键词并校准早停规则，在 GPQA 测试集和 HLE 上评估科学推理表现。",
    "transfer": "与图 2 并排时，保留前两步的相同文字和底色，只替换末组评测对象。不要对调训练集与校准集。",
    "keywords": [
      "科学推理",
      "早停规则",
      "关键词提取",
      "校准集",
      "GPQA",
      "HLE"
    ],
    "changes": "恢复三个等宽模块、两个连接符以及两个独立文本行。去掉黑色底框，用五层可编辑灰色圆角矩形近似原投影。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 25,
      "texts": 7,
      "drawio_edges": 2,
      "ppt_attached": 2,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/stopping-science/thumb.png",
      "reference": "figures/stopping-science/reference.png",
      "ppt": "figures/stopping-science/ppt.png",
      "drawing": "figures/stopping-science/drawio.png",
      "pptx": "figures/stopping-science/stopping-science.pptx",
      "drawio": "figures/stopping-science/stopping-science.drawio"
    },
    "palette": {
      "name": "浅紫色训练与校准、淡蓝紫色评测",
      "roles": [
        {
          "hex": "#EAEAFF",
          "role": "关键词提取与校准"
        },
        {
          "hex": "#E5E5FF",
          "role": "评测"
        },
        {
          "hex": "#000000",
          "role": "文字与流程方向"
        },
        {
          "hex": "#ADADAD",
          "role": "模块投影过渡色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#EAEAFF",
          "pct": 45.174
        },
        {
          "hex": "#E5E5FF",
          "pct": 22.382
        },
        {
          "hex": "#FFFFFF",
          "pct": 17.254
        },
        {
          "hex": "#000000",
          "pct": 4.128
        },
        {
          "hex": "#F9F9F9",
          "pct": 1.185
        },
        {
          "hex": "#ECECEC",
          "pct": 1.117
        },
        {
          "hex": "#E0E0E0",
          "pct": 0.938
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.929
        },
        {
          "hex": "#999999",
          "pct": 0.907
        },
        {
          "hex": "#B9B9B9",
          "pct": 0.888
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow for extraction, calibration, and testing of the stopping rule.",
    "page_link": "index.html#stopping-science",
    "copyright": "© 2026 Yangxinyu Xie, Tao Wang, Soham Mallick, Yan Sun, Georgy Noarov, Mengxin Yu, Tanwi Mallick, Edgar Dobriban"
  },
  {
    "id": "vjepa",
    "name": "VJEPA architecture.",
    "title": "VJEPA: Variational Joint Embedding Predictive Architectures as Probabilistic World Models",
    "year": 2026,
    "authors": "Yongchao Huang",
    "edition": "ICML 2026 · PMLR 306, pp. 47703–47731",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/huang26ba.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/huang26ba/huang26ba.pdf",
    "page": 3,
    "section": "VJEPA · Fig. 1, p. 3",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从底部两个圆形输入向上读。左侧编码结果接概率预测器，右侧目标分布分别接采样和蓝色正则项。",
    "function": "从历史上下文估计目标隐变量的分布。采样支路汇入负对数似然，目标分布另接 KL 正则项。",
    "transfer": "用两个分支区分上下文与训练目标。公式按可编辑文本分组，移动模块时选中组，红色汇合点随预测器移动。",
    "keywords": [
      "VJEPA",
      "概率世界模型",
      "联合嵌入",
      "目标编码器",
      "负对数似然",
      "KL 正则"
    ],
    "changes": "剔除顶部两行正文。恢复条件符、下标、采样汇合点与蓝色折线。图内保留 θ′，图注保留原印刷的 θ̄。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 69,
      "texts": 57,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/vjepa/thumb.png",
      "reference": "figures/vjepa/reference.png",
      "ppt": "figures/vjepa/ppt.png",
      "drawing": "figures/vjepa/drawio.png",
      "pptx": "figures/vjepa/vjepa.pptx",
      "drawio": "figures/vjepa/vjepa.drawio"
    },
    "palette": {
      "name": "红色似然与蓝色正则",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、模块文字与主路径"
        },
        {
          "hex": "#828282",
          "role": "编码器与变量边框"
        },
        {
          "hex": "#CC0000",
          "role": "负对数似然"
        },
        {
          "hex": "#0000CC",
          "role": "KL 正则项"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 93.759
        },
        {
          "hex": "#CC0000",
          "pct": 0.174
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.168
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.148
        },
        {
          "hex": "#858585",
          "pct": 0.122
        },
        {
          "hex": "#828282",
          "pct": 0.117
        },
        {
          "hex": "#B0B0B0",
          "pct": 0.108
        },
        {
          "hex": "#ACACAC",
          "pct": 0.107
        },
        {
          "hex": "#0000CC",
          "pct": 0.105
        },
        {
          "hex": "#F8F8F8",
          "pct": 0.094
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "VJEPA architecture.",
    "page_link": "index.html#vjepa",
    "copyright": "© 2026 Yongchao Huang"
  },
  {
    "id": "bjepa",
    "name": "BJEPA Architecture.",
    "title": "VJEPA: Variational Joint Embedding Predictive Architectures as Probabilistic World Models",
    "year": 2026,
    "authors": "Yongchao Huang",
    "edition": "ICML 2026 · PMLR 306, pp. 47703–47731",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/huang26ba.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/huang26ba/huang26ba.pdf",
    "page": 7,
    "section": "BJEPA · Fig. 2, p. 7",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左、中两支汇入 Product of Experts，向上经后验预测和推断得到估计值。右侧虚线把训练目标送至顶端匹配框。",
    "function": "将似然与先验按专家乘积合并，用后验推断目标隐变量。训练目标只沿右侧红色虚线进入匹配损失。",
    "transfer": "可将先验分支改成任务约束。保留预测值上方的帽号和右侧虚线，区分推断路径与训练目标。",
    "keywords": [
      "BJEPA",
      "贝叶斯推断",
      "专家乘积",
      "先验",
      "似然",
      "后验预测",
      "目标匹配"
    ],
    "changes": "去掉页眉线，恢复三个输入、两条专家支路、带帽预测值与两段红色虚线。匹配框按原图保留 VJEPA Loss。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 87,
      "texts": 70,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/bjepa/thumb.png",
      "reference": "figures/bjepa/reference.png",
      "ppt": "figures/bjepa/ppt.png",
      "drawing": "figures/bjepa/drawio.png",
      "pptx": "figures/bjepa/bjepa.pptx",
      "drawio": "figures/bjepa/bjepa.drawio"
    },
    "palette": {
      "name": "黑色推断与红色训练匹配",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、模块文字与主路径"
        },
        {
          "hex": "#828282",
          "role": "编码器与变量边框"
        },
        {
          "hex": "#CC0000",
          "role": "训练匹配与损失"
        },
        {
          "hex": "#FFFFFF",
          "role": "模块底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 94.986
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.254
        },
        {
          "hex": "#F2F2F2",
          "pct": 0.103
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.101
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.098
        },
        {
          "hex": "#DADADA",
          "pct": 0.087
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.08
        },
        {
          "hex": "#7C7C7C",
          "pct": 0.079
        },
        {
          "hex": "#929292",
          "pct": 0.078
        },
        {
          "hex": "#F4F4F4",
          "pct": 0.078
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "BJEPA Architecture.",
    "page_link": "index.html#bjepa",
    "copyright": "© 2026 Yongchao Huang"
  },
  {
    "id": "linconlayer",
    "name": "Pipeline: i) binary positive linear constraint version (BLC) and ii) general version (GLC).",
    "title": "Design Linear Constrained Neural Layers with Implicit Convex Optimization",
    "year": 2026,
    "authors": "Junchi Yan, Jiaxi Liu, Yihui Tu, Fangyuan Zhou, Wenzheng Pan, Zhongteng Gui, Liangliang Shi",
    "edition": "ICML 2026 · PMLR 306, pp. 143861–143885",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/yan26m.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/yan26m/yan26m.pdf",
    "page": 4,
    "section": "§2 · Fig. 1, p. 4",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从左向右读主流程。上方的 KL 散度、欧氏距离等选项指向 LinConLayer，框内列出 BLCNet 与 GLCNet。",
    "function": "说明如何将神经网络的无约束输出 y 经线性约束层变成满足约束的输出 x。上方列出线性条件与可选距离。",
    "transfer": "可替换输入、约束条件和两个网络名。需要改公式时单独选择指数 y 或范数下标 2。移动整组时保留箭头端点。",
    "keywords": [
      "LinConLayer",
      "线性约束",
      "神经网络",
      "KL 散度",
      "欧氏距离",
      "BLCNet",
      "GLCNet"
    ],
    "changes": "去页眉线，将网络标签移到节点上方，渐变改为浅色填充，空心箭头改成可连接实线。恢复上标、下标及切角输出框。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 85,
      "texts": 25,
      "drawio_edges": 28,
      "ppt_attached": 28,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/linconlayer/thumb.png",
      "reference": "figures/linconlayer/reference.png",
      "ppt": "figures/linconlayer/ppt.png",
      "drawing": "figures/linconlayer/drawio.png",
      "pptx": "figures/linconlayer/linconlayer.pptx",
      "drawio": "figures/linconlayer/linconlayer.drawio"
    },
    "palette": {
      "name": "浅蓝约束与粉色输出",
      "roles": [
        {
          "hex": "#DCEAF7",
          "role": "问题输入"
        },
        {
          "hex": "#F2CFEE",
          "role": "约束前与约束后输出"
        },
        {
          "hex": "#D9D9D9",
          "role": "线性约束层"
        },
        {
          "hex": "#CAEEFB",
          "role": "线性约束与可选距离"
        },
        {
          "hex": "#042433",
          "role": "主流程与条件输入"
        },
        {
          "hex": "#000000",
          "role": "文字和数学符号"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.63
        },
        {
          "hex": "#CAEEFB",
          "pct": 10.629
        },
        {
          "hex": "#D9D9D9",
          "pct": 6.402
        },
        {
          "hex": "#F2CFEE",
          "pct": 5.288
        },
        {
          "hex": "#DCEAF7",
          "pct": 1.955
        },
        {
          "hex": "#000000",
          "pct": 1.606
        },
        {
          "hex": "#F2F2F2",
          "pct": 1.406
        },
        {
          "hex": "#999999",
          "pct": 1.27
        },
        {
          "hex": "#042433",
          "pct": 0.504
        },
        {
          "hex": "#BFBFBF",
          "pct": 0.407
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Pipeline: i) binary positive linear constraint version (BLC) and ii) general version (GLC).",
    "page_link": "index.html#linconlayer",
    "copyright": "© 2026 Junchi Yan, Jiaxi Liu, Yihui Tu, Fangyuan Zhou, Wenzheng Pan, Zhongteng Gui, Liangliang Shi"
  },
  {
    "id": "fourier-filter",
    "name": "Workflow of Fourier filter layer.",
    "title": "LipsNet++: Unifying Filter and Controller into a Policy Network",
    "year": 2025,
    "authors": "Xujie Song, Liangfa Chen, Tong Liu, Wenxuan Wang, Yinuo Wang, Shentao Qin, Yinsong Ma, Jingliang Duan, Shengbo Eben Li",
    "edition": "ICML 2025 · PMLR 267, pp. 56204–56241",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/song25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/song25a/song25a.pdf",
    "page": 4,
    "section": "§3.2 · Fourier Filter Layer · Fig. 2, p. 4",
    "figure": "2",
    "type": "模块交互图",
    "layout": "左上橙色矩阵经 FFT 得到双色频谱，蓝色虚框内的半谱和下方灰色矩阵在圆点处相乘。右边经 IFFT 得到粉色输出。",
    "function": "说明 LipsNet++ 怎样把历史观测变换到频域，选取半谱与可训练矩阵逐元素相乘，再恢复共轭对称频谱并变回时域。",
    "transfer": "按组移动五个矩阵或乘法节点。进入组内可单独改格子颜色、时间下标或转置符号。",
    "keywords": [
      "LipsNet++",
      "FFT",
      "IFFT",
      "时域",
      "频域",
      "滤波",
      "共轭对称",
      "逐元素相乘"
    ],
    "changes": "裁去页眉线，按原图重建五个矩阵、虚框、逐元素乘法和上下标。略调组间距，箭头和折线改为吸附连接。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 104,
      "texts": 19,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/fourier-filter/thumb.png",
      "reference": "figures/fourier-filter/reference.png",
      "ppt": "figures/fourier-filter/ppt.png",
      "drawing": "figures/fourier-filter/drawio.png",
      "pptx": "figures/fourier-filter/fourier-filter.pptx",
      "drawio": "figures/fourier-filter/fourier-filter.drawio"
    },
    "palette": {
      "name": "橙色输入与蓝色频谱",
      "roles": [
        {
          "hex": "#FFDDB3",
          "role": "历史观测"
        },
        {
          "hex": "#C5DFB4",
          "role": "频域左半区"
        },
        {
          "hex": "#BCD6ED",
          "role": "蓝虚框内半谱"
        },
        {
          "hex": "#B4C6E7",
          "role": "共轭对称后的频谱"
        },
        {
          "hex": "#FFD1D1",
          "role": "滤波后时域输出"
        },
        {
          "hex": "#6C6C6C",
          "role": "可训练滤波矩阵边线"
        },
        {
          "hex": "#000000",
          "role": "连线与标记"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.526
        },
        {
          "hex": "#B4C6E7",
          "pct": 2.198
        },
        {
          "hex": "#FFD1D1",
          "pct": 2.12
        },
        {
          "hex": "#FFDDB3",
          "pct": 2.117
        },
        {
          "hex": "#BCD6ED",
          "pct": 1.103
        },
        {
          "hex": "#C5DFB4",
          "pct": 1.069
        },
        {
          "hex": "#CA736E",
          "pct": 0.822
        },
        {
          "hex": "#C55A11",
          "pct": 0.812
        },
        {
          "hex": "#000000",
          "pct": 0.764
        },
        {
          "hex": "#1F4E79",
          "pct": 0.526
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow of Fourier filter layer.",
    "page_link": "index.html#fourier-filter",
    "copyright": "© 2025 Xujie Song, Liangfa Chen, Tong Liu, Wenxuan Wang, Yinuo Wang, Shentao Qin, Yinsong Ma, Jingliang Duan, Shengbo Eben Li"
  },
  {
    "id": "continual-learning",
    "name": "A general framework of continual learning.",
    "title": "Model Uncertainty Quantification by Conformal Prediction in Continual Learning",
    "year": 2025,
    "authors": "Rui Gao, Weiwei Liu",
    "edition": "ICML 2025 · PMLR 267, pp. 18453–18469",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/gao25i.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/gao25i/gao25i.pdf",
    "page": 2,
    "section": "§1 · Introduction · Fig. 1, p. 2",
    "figure": "1",
    "type": "技术路线图",
    "layout": "三行分别标出模型、数据和任务。红叉标记访问与交换限制，底部三路任务汇合，右侧测试线从最后一个模型指向合并任务。",
    "function": "展示持续学习的一般设定。各阶段依次接收任务数据，访问旧数据受限，最后用合并任务测试已学知识。",
    "transfer": "按组移动模型、数据集、任务或合并节点。帽号可以单独编辑。红叉随所属组移动，大幅调整列距后需手动对准连线。",
    "keywords": [
      "持续学习",
      "continual learning",
      "数据访问限制",
      "任务序列",
      "联合测试"
    ],
    "changes": "保留黑红配色、三列阶段与底部汇合，省去行标题末的冒号，放宽后两列间距，将红色斜排说明改为横排。三个帽号和两处红叉均为可编辑形状。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 75,
      "texts": 30,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/continual-learning/thumb.png",
      "reference": "figures/continual-learning/reference.png",
      "ppt": "figures/continual-learning/ppt.png",
      "drawing": "figures/continual-learning/drawio.png",
      "pptx": "figures/continual-learning/continual-learning.pptx",
      "drawio": "figures/continual-learning/continual-learning.drawio"
    },
    "palette": {
      "name": "黑色结构与红色限制",
      "roles": [
        {
          "hex": "#000000",
          "role": "模型、数据集、任务与测试路径"
        },
        {
          "hex": "#FF0000",
          "role": "访问限制和不可交换关系"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点内部与留白"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 91.901
        },
        {
          "hex": "#000000",
          "pct": 3.573
        },
        {
          "hex": "#FF0000",
          "pct": 0.297
        },
        {
          "hex": "#323232",
          "pct": 0.125
        },
        {
          "hex": "#C3C3C3",
          "pct": 0.105
        },
        {
          "hex": "#888888",
          "pct": 0.1
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.084
        },
        {
          "hex": "#545454",
          "pct": 0.079
        },
        {
          "hex": "#999999",
          "pct": 0.076
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.064
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A general framework of continual learning.",
    "page_link": "index.html#continual-learning",
    "copyright": "© 2025 Rui Gao, Weiwei Liu"
  },
  {
    "id": "lfss",
    "name": "The network architecture of LFSS.",
    "title": "Learning from Sample Stability for Deep Clustering",
    "year": 2025,
    "authors": "Zhixin Li, Yuheng Jia, Hui Liu, Junhui Hou",
    "edition": "ICML 2025 · PMLR 267, pp. 34904–34919",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/li25am.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/li25am/li25am.pdf",
    "page": 5,
    "section": "LFSS · Fig. 3, p. 5",
    "figure": "3",
    "type": "模型结构图",
    "layout": "下方括号把三个输入标注归到同一样本。橙色箭头表示从上一轮复制，灰色箭头表示动量更新。蓝线分别标出实例、聚类与加噪自蒸馏损失。",
    "function": "用前一轮网络与当前目标网络的表示衡量样本稳定性。在线网络与预测头参与梯度反传，目标网络通过动量更新。",
    "transfer": "按组移动网络及输入标记，进入组内可单独改上下标。调整间距后检查上方折线和底部括号的位置。",
    "keywords": [
      "LFSS",
      "深度聚类",
      "样本稳定性",
      "动量更新",
      "自蒸馏"
    ],
    "changes": "重建三个网络、预测头、输入括号及更新图例，校正损失和输入的上下标，略调间距并补录印刷图注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 42,
      "texts": 29,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/lfss/thumb.png",
      "reference": "figures/lfss/reference.png",
      "ppt": "figures/lfss/ppt.png",
      "drawing": "figures/lfss/drawio.png",
      "pptx": "figures/lfss/lfss.pptx",
      "drawio": "figures/lfss/lfss.drawio"
    },
    "palette": {
      "name": "浅蓝网络与橙色前一轮网络",
      "roles": [
        {
          "hex": "#C8EAF5",
          "role": "目标网络与在线网络"
        },
        {
          "hex": "#ED7D31",
          "role": "前一轮网络与复制箭头"
        },
        {
          "hex": "#FFEAD0",
          "role": "预测头"
        },
        {
          "hex": "#5B9BD5",
          "role": "损失及输入分组"
        },
        {
          "hex": "#A50021",
          "role": "样本稳定性"
        },
        {
          "hex": "#A5A5A5",
          "role": "动量更新"
        },
        {
          "hex": "#000000",
          "role": "变量与图例"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 82.51
        },
        {
          "hex": "#C8EAF5",
          "pct": 5.822
        },
        {
          "hex": "#ED7D31",
          "pct": 2.99
        },
        {
          "hex": "#FFEAD0",
          "pct": 1.277
        },
        {
          "hex": "#5B9BD5",
          "pct": 1.16
        },
        {
          "hex": "#000000",
          "pct": 0.285
        },
        {
          "hex": "#A50021",
          "pct": 0.232
        },
        {
          "hex": "#CDE0F2",
          "pct": 0.1
        },
        {
          "hex": "#F4F8FC",
          "pct": 0.099
        },
        {
          "hex": "#DCE9F6",
          "pct": 0.099
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The network architecture of LFSS.",
    "page_link": "index.html#lfss",
    "copyright": "© 2025 Zhixin Li, Yuheng Jia, Hui Liu, Junhui Hou"
  },
  {
    "id": "jea-notation",
    "name": "The basic notations for joint embedding architectures (JEA) in SSL.",
    "title": "Clustering Properties of Self-Supervised Learning",
    "year": 2025,
    "authors": "Xi Weng, Jianing An, Xudong Ma, Binhang Qi, Jie Luo, Xi Yang, Jin Song Dong, Lei Huang",
    "edition": "ICML 2025 · PMLR 267, pp. 66597–66616",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/weng25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/weng25a/weng25a.pdf",
    "page": 2,
    "section": "§2.1 · Self-Supervised Learning · Fig. 2, p. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧批数据分成两路，蓝色编码器与橙色投影器分别产生 H 与 Z。下排用撇号区分第二个视图，右侧大括号标出配对损失。",
    "function": "解释自监督学习中联合嵌入架构的通用记号。同一批输入经过两种变换、编码与投影后，用损失函数比较两个嵌入。",
    "transfer": "编码器和投影器均可独立调整渐变。上下两排的撇号随变量编辑。改变两路间距后可单独调整损失括号高度。",
    "keywords": [
      "联合嵌入",
      "JEA",
      "自监督学习",
      "编码器",
      "投影器",
      "多视图"
    ],
    "changes": "剔除小节标题和邻近正文。恢复两路变换与变量撇号，用原生渐变矩形重建四个模块，省略编码器阴影，箭头改为吸附连接。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 26,
      "texts": 19,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/jea-notation/thumb.png",
      "reference": "figures/jea-notation/reference.png",
      "ppt": "figures/jea-notation/ppt.png",
      "drawing": "figures/jea-notation/drawio.png",
      "pptx": "figures/jea-notation/jea-notation.pptx",
      "drawio": "figures/jea-notation/jea-notation.drawio"
    },
    "palette": {
      "name": "浅蓝与杏橙渐变",
      "roles": [
        {
          "hex": "#E1E9FE",
          "role": "编码器浅蓝"
        },
        {
          "hex": "#A5C3FF",
          "role": "编码器深蓝"
        },
        {
          "hex": "#FFBF88",
          "role": "投影器深橙"
        },
        {
          "hex": "#FFEAD9",
          "role": "投影器浅橙"
        },
        {
          "hex": "#8EB4E2",
          "role": "两路输入和编码输出"
        },
        {
          "hex": "#4F81BC",
          "role": "虚线框"
        },
        {
          "hex": "#000000",
          "role": "符号与标签"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 72.963
        },
        {
          "hex": "#000000",
          "pct": 1.676
        },
        {
          "hex": "#8EB4E2",
          "pct": 0.598
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.594
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.346
        },
        {
          "hex": "#D7E5FF",
          "pct": 0.249
        },
        {
          "hex": "#E1E9FE",
          "pct": 0.248
        },
        {
          "hex": "#BCD4FF",
          "pct": 0.248
        },
        {
          "hex": "#D3E2FF",
          "pct": 0.187
        },
        {
          "hex": "#DFEBFF",
          "pct": 0.186
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The basic notations for joint embedding architectures (JEA) in SSL.",
    "page_link": "index.html#jea-notation",
    "copyright": "© 2025 Xi Weng, Jianing An, Xudong Ma, Binhang Qi, Jie Luo, Xi Yang, Jin Song Dong, Lei Huang"
  },
  {
    "id": "zero-flow",
    "name": "The neural network architecture for learning Markov blanket Section 6.1 during inference time.",
    "title": "Zero-Flow Encoders",
    "year": 2026,
    "authors": "Yakun Wang, Leyang Wang, Song Liu, Taiji Suzuki",
    "edition": "ICML 2026 · PMLR 306, pp. 130641–130664",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/wang26ie.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26ie/wang26ie.pdf",
    "page": 17,
    "section": "Appendix D · Model architecture, §6.1",
    "figure": "10",
    "type": "模型结构图",
    "layout": "红虚线分开训练与推理。两侧的四路输入都汇入速度场模型，只有右侧的编码器向下连至特征节点。",
    "function": "对比马尔可夫毯学习时速度场模型在训练和推理中接收的输入。训练用 Y′ 的编码，推理时编码器直接处理 Y。",
    "transfer": "按组移动各个输入、编码器和速度场模型。分隔虚线为独立图元，调整两栏宽度后需对齐。",
    "keywords": [
      "Zero-Flow Encoders",
      "零流编码器",
      "马尔可夫毯",
      "训练与推理",
      "速度场"
    ],
    "changes": "补回左侧编码器名称，修正右侧 f(Y) 与两侧速度下标。保留原图的非对称连线，略调箭尖与文字宽度。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 48,
      "texts": 21,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/zero-flow/thumb.png",
      "reference": "figures/zero-flow/reference.png",
      "ppt": "figures/zero-flow/ppt.png",
      "drawing": "figures/zero-flow/drawio.png",
      "pptx": "figures/zero-flow/zero-flow.pptx",
      "drawio": "figures/zero-flow/zero-flow.drawio"
    },
    "palette": {
      "name": "深青蓝网络与红色分界",
      "roles": [
        {
          "hex": "#156082",
          "role": "网络、变量及箭头"
        },
        {
          "hex": "#042433",
          "role": "深蓝轮廓"
        },
        {
          "hex": "#FF0000",
          "role": "训练与推理分界"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点文字"
        },
        {
          "hex": "#000000",
          "role": "阶段标题"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.04
        },
        {
          "hex": "#156082",
          "pct": 18.685
        },
        {
          "hex": "#042433",
          "pct": 0.648
        },
        {
          "hex": "#FF0000",
          "pct": 0.186
        },
        {
          "hex": "#000000",
          "pct": 0.167
        },
        {
          "hex": "#052737",
          "pct": 0.152
        },
        {
          "hex": "#809097",
          "pct": 0.138
        },
        {
          "hex": "#083144",
          "pct": 0.134
        },
        {
          "hex": "#526873",
          "pct": 0.127
        },
        {
          "hex": "#155F81",
          "pct": 0.093
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The neural network architecture for learning Markov blanket Section 6.1 during inference time.",
    "page_link": "index.html#zero-flow",
    "copyright": "© 2026 Yakun Wang, Leyang Wang, Song Liu, Taiji Suzuki"
  },
  {
    "id": "mfh-fusion",
    "name": "Three fusion architectures.",
    "title": "MFH-NAS:A Hybrid Neural Architecture Search Framework for Multimodal Fusion Object Detection",
    "year": 2026,
    "authors": "Quanwei Gao, Shuqi Zhao, Ruyu Wang, Shuyin Zhang, Cong Liu, Zirui Luo",
    "edition": "ICML 2026 · PMLR 306, pp. 33985–33996",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/gao26an.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/gao26an/gao26an.pdf",
    "page": 1,
    "section": "§1 · Introduction, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "上排黄色为可见光，下排粉色为红外。F 汇合特征，蓝色阶段处理融合特征，绿色 N&H 表示颈部网络和检测头。",
    "function": "对比可见光和红外特征的三种融合架构。(a) 各阶段都融合，(b) 在中间阶段融合，(c) 两路使用不同深度的特征。",
    "transfer": "保留上下两路的平行布局。旋转文字和底框按阶段分组，调整支路后检查共用的水平线段。",
    "keywords": [
      "MFH-NAS",
      "多模态检测",
      "特征融合",
      "红外",
      "非对称融合",
      "跨阶段"
    ],
    "changes": "剔除标题与作者，恢复三组对照的竖排标签及阶段连线。分支使用独立连接符，统一间距和箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 56,
      "texts": 30,
      "drawio_edges": 30,
      "ppt_attached": 30,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mfh-fusion/thumb.png",
      "reference": "figures/mfh-fusion/reference.png",
      "ppt": "figures/mfh-fusion/ppt.png",
      "drawing": "figures/mfh-fusion/drawio.png",
      "pptx": "figures/mfh-fusion/mfh-fusion.pptx",
      "drawio": "figures/mfh-fusion/mfh-fusion.drawio"
    },
    "palette": {
      "name": "浅黄与粉色双路，橙色融合点",
      "roles": [
        {
          "hex": "#FFF2CC",
          "role": "可见光阶段"
        },
        {
          "hex": "#F2DCDA",
          "role": "红外阶段"
        },
        {
          "hex": "#FBD7BB",
          "role": "融合操作"
        },
        {
          "hex": "#B7DDE8",
          "role": "融合特征处理"
        },
        {
          "hex": "#EBF1DF",
          "role": "颈部网络与检测头"
        },
        {
          "hex": "#000000",
          "role": "文字与数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.976
        },
        {
          "hex": "#FFF2CC",
          "pct": 3.786
        },
        {
          "hex": "#F2DCDA",
          "pct": 3.419
        },
        {
          "hex": "#EBF1DF",
          "pct": 2.044
        },
        {
          "hex": "#FBD7BB",
          "pct": 0.726
        },
        {
          "hex": "#B7DDE8",
          "pct": 0.559
        },
        {
          "hex": "#000000",
          "pct": 0.27
        },
        {
          "hex": "#FFFFFE",
          "pct": 0.093
        },
        {
          "hex": "#FEEBB0",
          "pct": 0.08
        },
        {
          "hex": "#FFFDF9",
          "pct": 0.079
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Three fusion architectures.",
    "page_link": "index.html#mfh-fusion",
    "copyright": "© 2026 Quanwei Gao, Shuqi Zhao, Ruyu Wang, Shuyin Zhang, Cong Liu, Zirui Luo"
  },
  {
    "id": "mfh-gate",
    "name": "Architecture of the Gated Fusion Strategy (GFS) module.",
    "title": "MFH-NAS:A Hybrid Neural Architecture Search Framework for Multimodal Fusion Object Detection",
    "year": 2026,
    "authors": "Quanwei Gao, Shuqi Zhao, Ruyu Wang, Shuyin Zhang, Cong Liu, Zirui Luo",
    "edition": "ICML 2026 · PMLR 306, pp. 33985–33996",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/gao26an.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/gao26an/gao26an.pdf",
    "page": 3,
    "section": "§3.1 · Fusion Architecture Search Space Definition",
    "figure": "3",
    "type": "模块交互图",
    "layout": "左侧分别输入可见光与红外特征。开关后每路经虚线分到五个示例操作，中间省略号表示其余候选，右侧合并为一个输出。",
    "function": "门控融合策略用 β 控制当前阶段是否参与融合，再用 α 为候选操作分配权重，将两路特征组合为融合特征。",
    "transfer": "操作和权重成组，可进入组内改下标。调整算子列时，检查省略号、外框和开关的相对位置。",
    "keywords": [
      "MFH-NAS",
      "GFS",
      "门控融合",
      "架构搜索",
      "多模态",
      "候选算子"
    ],
    "changes": "分离上方搜索流程与图注，仅保留图 3。重建门控开关、上下标和 15 条候选路径，统一箭头、分割线与间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 63,
      "texts": 32,
      "drawio_edges": 25,
      "ppt_attached": 25,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mfh-gate/thumb.png",
      "reference": "figures/mfh-gate/reference.png",
      "ppt": "figures/mfh-gate/ppt.png",
      "drawing": "figures/mfh-gate/drawio.png",
      "pptx": "figures/mfh-gate/mfh-gate.pptx",
      "drawio": "figures/mfh-gate/mfh-gate.drawio"
    },
    "palette": {
      "name": "浅黄粉色输入与五色候选操作",
      "roles": [
        {
          "hex": "#FFE9A6",
          "role": "可见光特征"
        },
        {
          "hex": "#F2DCDA",
          "role": "红外特征"
        },
        {
          "hex": "#FFD9EC",
          "role": "第一候选"
        },
        {
          "hex": "#FBD7BB",
          "role": "第二候选"
        },
        {
          "hex": "#DBEEF3",
          "role": "第三候选"
        },
        {
          "hex": "#EEEAF2",
          "role": "倒数第二候选"
        },
        {
          "hex": "#FFF3D0",
          "role": "最后候选"
        },
        {
          "hex": "#FFD7AE",
          "role": "融合输出"
        },
        {
          "hex": "#A5A5A5",
          "role": "门控范围"
        },
        {
          "hex": "#000000",
          "role": "开关与变量"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FDFDFD",
          "pct": 46.495
        },
        {
          "hex": "#FFFFFF",
          "pct": 37.229
        },
        {
          "hex": "#FBD7BB",
          "pct": 1.682
        },
        {
          "hex": "#FFD9EC",
          "pct": 1.664
        },
        {
          "hex": "#DBEEF3",
          "pct": 1.661
        },
        {
          "hex": "#FFF3D0",
          "pct": 1.627
        },
        {
          "hex": "#EEEAF2",
          "pct": 1.623
        },
        {
          "hex": "#A5A5A5",
          "pct": 0.922
        },
        {
          "hex": "#000000",
          "pct": 0.822
        },
        {
          "hex": "#FFE9A6",
          "pct": 0.764
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of the Gated Fusion Strategy (GFS) module.",
    "page_link": "index.html#mfh-gate",
    "copyright": "© 2026 Quanwei Gao, Shuqi Zhao, Ruyu Wang, Shuyin Zhang, Cong Liu, Zirui Luo"
  },
  {
    "id": "bvqa-streams",
    "name": "Network architecture for BVQA.",
    "title": "Contrastive Order Learning: A General Framework for Ordinal Regression",
    "year": 2026,
    "authors": "Chaewon Lee, Beomjun Shim, Kwang Pyo Choi, Chang-Su Kim",
    "edition": "ICML 2026 · PMLR 306, pp. 65001–65031",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/lee26bd.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/lee26bd/lee26bd.pdf",
    "page": 17,
    "section": "Appendix B.3 · BVQA, Fig. 7",
    "figure": "7",
    "type": "模型结构图",
    "layout": "上路输入 N 帧，下路输入 M 个长度为 L 的片段。沿箭头读到 Average，再在圆形 C 处汇合，输出融合特征。",
    "function": "盲视频质量评估以两条支路处理视频。空间编码器逐帧提取特征，时间编码器处理片段，再经帧间和帧内注意力。两路分别取平均后拼接、融合。",
    "transfer": "各组可移动，组内变量与上下标能单改。两路汇合前的末段重合，移动 C 后要复核折线。",
    "keywords": [
      "ConOrd",
      "BVQA",
      "视频质量评估",
      "双路编码",
      "帧间注意力",
      "帧内注意力"
    ],
    "changes": "重建两只梯形编码器和三组特征序列，修正输入维度、上下标和波浪号。保留原图相邻注意力模块的留白，调整梯形斜度和文字间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 109,
      "texts": 79,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/bvqa-streams/thumb.png",
      "reference": "figures/bvqa-streams/reference.png",
      "ppt": "figures/bvqa-streams/ppt.png",
      "drawing": "figures/bvqa-streams/drawio.png",
      "pptx": "figures/bvqa-streams/bvqa-streams.pptx",
      "drawio": "figures/bvqa-streams/bvqa-streams.drawio"
    },
    "palette": {
      "name": "灰色编码器与灰蓝注意力模块",
      "roles": [
        {
          "hex": "#ECECEC",
          "role": "图像与视频编码器"
        },
        {
          "hex": "#ACB8C9",
          "role": "两种注意力"
        },
        {
          "hex": "#A4A4A4",
          "role": "沿序列平均"
        },
        {
          "hex": "#DAE2F3",
          "role": "特征融合"
        },
        {
          "hex": "#000000",
          "role": "变量与连线"
        },
        {
          "hex": "#7B7B7B",
          "role": "输入维度"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 79.417
        },
        {
          "hex": "#ECECEC",
          "pct": 8.604
        },
        {
          "hex": "#ACB8C9",
          "pct": 6.27
        },
        {
          "hex": "#A4A4A4",
          "pct": 1.535
        },
        {
          "hex": "#000000",
          "pct": 0.924
        },
        {
          "hex": "#DAE2F3",
          "pct": 0.612
        },
        {
          "hex": "#888888",
          "pct": 0.096
        },
        {
          "hex": "#434343",
          "pct": 0.093
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.079
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.076
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Network architecture for BVQA.",
    "page_link": "index.html#bvqa-streams",
    "copyright": "© 2026 Chaewon Lee, Beomjun Shim, Kwang Pyo Choi, Chang-Su Kim"
  },
  {
    "id": "eat-sampling",
    "name": "Schematic of the EAT sampling process.",
    "title": "A hitchhiker’s guide to Poisson gradient estimation",
    "year": 2026,
    "authors": "Michael Ibrahim, Hanqi Zhao, Eli Zachary Sennesh, Zhi Li, Anqi Wu, Jacob L. Yates, Chengrui Li, Hadi Vafaii",
    "edition": "ICML 2026 · PMLR 306, pp. 49387–49427",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/ibrahim26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/ibrahim26a/ibrahim26a.pdf",
    "page": 16,
    "section": "Algorithm 1 · EAT sampling, Fig. 6",
    "figure": "6",
    "type": "技术路线图",
    "layout": "左侧单段表示本次等待时间，右侧依次拼接前几段。勾叉显示是否计数，最右列列出每行的求和式。",
    "function": "将指数分布抽出的等待时间逐项累加。只统计单位时间内到达的事件，前三次到达在虚线左边，第四次越界，因此泊松样本为 3。",
    "transfer": "按行移动各次到达，展开组可改单个时间段和下标。调整时限要一起核对勾叉。灰色累加箭头与文字独立可改。",
    "keywords": [
      "EAT",
      "泊松采样",
      "等待时间",
      "累积和",
      "到达时间",
      "时间阈值"
    ],
    "changes": "恢复四段原色和累计关系，略调长度与间隔，为末行等式留出右边距。调深彩色公式，重绘勾叉、时间轴及阈值。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 109,
      "texts": 39,
      "drawio_edges": 11,
      "ppt_attached": 11,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/eat-sampling/thumb.png",
      "reference": "figures/eat-sampling/reference.png",
      "ppt": "figures/eat-sampling/ppt.png",
      "drawing": "figures/eat-sampling/drawio.png",
      "pptx": "figures/eat-sampling/eat-sampling.pptx",
      "drawio": "figures/eat-sampling/eat-sampling.drawio"
    },
    "palette": {
      "name": "红青绿紫四段等待时间",
      "roles": [
        {
          "hex": "#FE4C4C",
          "role": "第一次等待"
        },
        {
          "hex": "#4CFEFE",
          "role": "第二次等待"
        },
        {
          "hex": "#4CFE4C",
          "role": "第三次等待"
        },
        {
          "hex": "#FE4CFE",
          "role": "第四次等待"
        },
        {
          "hex": "#DCDCDC",
          "role": "累加操作"
        },
        {
          "hex": "#5E5E5E",
          "role": "时间轴与图框"
        },
        {
          "hex": "#000000",
          "role": "计数判断"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FEFFFF",
          "pct": 89.735
        },
        {
          "hex": "#4CFEFE",
          "pct": 1.651
        },
        {
          "hex": "#DCDCDC",
          "pct": 1.355
        },
        {
          "hex": "#FE4C4C",
          "pct": 1.232
        },
        {
          "hex": "#5E5E5E",
          "pct": 0.725
        },
        {
          "hex": "#4CFE4C",
          "pct": 0.441
        },
        {
          "hex": "#000000",
          "pct": 0.394
        },
        {
          "hex": "#FFFFFF",
          "pct": 0.374
        },
        {
          "hex": "#FE4CFE",
          "pct": 0.344
        },
        {
          "hex": "#4D4D4D",
          "pct": 0.234
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Schematic of the EAT sampling process.",
    "page_link": "index.html#eat-sampling",
    "copyright": "© 2026 Michael Ibrahim, Hanqi Zhao, Eli Zachary Sennesh, Zhi Li, Anqi Wu, Jacob L. Yates, Chengrui Li, Hadi Vafaii"
  },
  {
    "id": "coupled-schedules",
    "name": "Overview of the proposed architectures.",
    "title": "Joint Enhancement and Classification using Coupled Diffusion Models of Signals and Logits",
    "year": 2026,
    "authors": "Gilad Nurko, Roi Benita, Yehoshua Dissen, Tomohiro Nakatani, Marc Delcroix, Shoko Araki, Joseph Keshet",
    "edition": "ICML 2026 · PMLR 306, pp. 94103–94125",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/nurko26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/nurko26a/nurko26a.pdf",
    "page": 4,
    "section": "§3 · Coupled diffusion, Fig. 2",
    "figure": "2",
    "type": "模块交互图",
    "layout": "从左到右比较单步、整轮迭代和内外循环。虚框内看 X 与 Y 的条件传递，框外看各步输入输出。",
    "function": "对比信号和分类输出的三种耦合扩散方式。并行时逐步交换预测，交替时轮流运行整条轨迹，嵌套时外层 y 的每一步都会调用完整的 x 扩散过程。",
    "transfer": "每栏分为 X 和 Y 两组。组内可分别编辑变量、上下标及标题，调整模块位置后复核虚框和条件标记。",
    "keywords": [
      "耦合扩散",
      "信号增强",
      "分类",
      "并行",
      "交替",
      "嵌套",
      "条件传递"
    ],
    "changes": "按论文原页分离上方算法，去掉误加的灰框，重建三种调度的上下标和方向。对齐箭头与模块边界，调整虚线节距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 112,
      "texts": 88,
      "drawio_edges": 19,
      "ppt_attached": 19,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/coupled-schedules/thumb.png",
      "reference": "figures/coupled-schedules/reference.png",
      "ppt": "figures/coupled-schedules/ppt.png",
      "drawing": "figures/coupled-schedules/drawio.png",
      "pptx": "figures/coupled-schedules/coupled-schedules.pptx",
      "drawio": "figures/coupled-schedules/coupled-schedules.drawio"
    },
    "palette": {
      "name": "深海军蓝轮廓与黑色条件箭头",
      "roles": [
        {
          "hex": "#042333",
          "role": "扩散模块和调度范围"
        },
        {
          "hex": "#000000",
          "role": "变量、条件与有向连线"
        },
        {
          "hex": "#FFFFFF",
          "role": "模块内部"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 93.943
        },
        {
          "hex": "#000000",
          "pct": 2.263
        },
        {
          "hex": "#042333",
          "pct": 1.568
        },
        {
          "hex": "#9AA7AD",
          "pct": 0.054
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.05
        },
        {
          "hex": "#B5BEC3",
          "pct": 0.045
        },
        {
          "hex": "#465D69",
          "pct": 0.036
        },
        {
          "hex": "#C4CBCF",
          "pct": 0.036
        },
        {
          "hex": "#798A92",
          "pct": 0.035
        },
        {
          "hex": "#364E5B",
          "pct": 0.034
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the proposed architectures.",
    "page_link": "index.html#coupled-schedules",
    "copyright": "© 2026 Gilad Nurko, Roi Benita, Yehoshua Dissen, Tomohiro Nakatani, Marc Delcroix, Shoko Araki, Joseph Keshet"
  },
  {
    "id": "kgn-block",
    "name": "KGN-based encoder-decoder architecture.",
    "title": "Kronecker Generative Networks: A General Neural Architecture for Parameter-Efficient Learning Across Classification Tasks",
    "year": 2026,
    "authors": "Yang Yang, Zhengmin Kong, Yuan Liu, Tao Huang, Wei Xiang",
    "edition": "ICML 2026 · PMLR 306, pp. 145052–145075",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/yang26ag.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/yang26ag/yang26ag.pdf",
    "page": 5,
    "section": "§4.2 · KGN-Based Encoder-Decoder, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "横向看四段蓝色箭头。进入 KGN 模块后，内部从上方向左右两支分开，再汇合至下方节点。",
    "function": "通道投影先调整输入，再由 KGN 模块生成潜在表示，解码器将其映射到输出。",
    "transfer": "沿主干移动五个组件，组内可单改立体块的正面、顶面和侧面。Latent 标签与解码器同组。",
    "keywords": [
      "KGN",
      "Kronecker",
      "通道投影",
      "编码器",
      "解码器",
      "潜在表示"
    ],
    "changes": "依原页移除残缺页眉和顶线。重建四个立体块及内部四节点，保留主干箭头和块体间的间隙。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 33,
      "texts": 8,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/kgn-block/thumb.png",
      "reference": "figures/kgn-block/reference.png",
      "ppt": "figures/kgn-block/ppt.png",
      "drawing": "figures/kgn-block/drawio.png",
      "pptx": "figures/kgn-block/kgn-block.pptx",
      "drawio": "figures/kgn-block/kgn-block.drawio"
    },
    "palette": {
      "name": "蓝色箭头与灰白立体块",
      "roles": [
        {
          "hex": "#156082",
          "role": "主干与模块内的箭头"
        },
        {
          "hex": "#CDCDCD",
          "role": "立体块侧面"
        },
        {
          "hex": "#FFFFFF",
          "role": "正面与节点底色"
        },
        {
          "hex": "#000000",
          "role": "模块名称与轮廓"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 93.152
        },
        {
          "hex": "#000000",
          "pct": 2.663
        },
        {
          "hex": "#CDCDCD",
          "pct": 2.209
        },
        {
          "hex": "#156082",
          "pct": 0.387
        },
        {
          "hex": "#656565",
          "pct": 0.073
        },
        {
          "hex": "#323232",
          "pct": 0.046
        },
        {
          "hex": "#999999",
          "pct": 0.045
        },
        {
          "hex": "#D2D2D2",
          "pct": 0.04
        },
        {
          "hex": "#B1CAD5",
          "pct": 0.039
        },
        {
          "hex": "#437F9A",
          "pct": 0.039
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "KGN-based encoder-decoder architecture.",
    "page_link": "index.html#kgn-block",
    "copyright": "© 2026 Yang Yang, Zhengmin Kong, Yuan Liu, Tao Huang, Wei Xiang"
  },
  {
    "id": "puzzlemoe",
    "name": "Overview of the PuzzleMoE decode-GEMM kernel.",
    "title": "PuzzleMoE: Efficient Compression of Large Mixture-of-Experts Models via Fine-Grained Expert Merging and Bit-packed Inference",
    "year": 2026,
    "authors": "Yushu Zhao, Zheng Wang, Minjia Zhang",
    "edition": "ICML 2026 · PMLR 306, pp. 162293–162315",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhao26ay.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhao26ay/zhao26ay.pdf",
    "page": 6,
    "section": "§3 · PuzzleMoE decode-GEMM, Fig. 5",
    "figure": "5",
    "type": "模块交互图",
    "layout": "左栏分开展示 i、j 两组矩阵乘法，右栏将灰色输入和蓝色输出各自堆叠，均为 j 在上、i 在下。",
    "function": "原方案分别访问两个专家。PuzzleMoE 一次访问合并后的专家，计算出两组输出。",
    "transfer": "可分组移动两次独立计算和合并计算。分栏虚线与合并计算同组，左栏标题可单独移动。",
    "keywords": [
      "PuzzleMoE",
      "decode-GEMM",
      "专家合并",
      "矩阵乘法",
      "混合专家",
      "推理"
    ],
    "changes": "恢复两栏对照、专家底色和索引。保留输入与输出的宽度差，按原图堆叠两行矩阵块。仅保留分栏虚线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 44,
      "texts": 31,
      "drawio_edges": 1,
      "ppt_attached": 1,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/puzzlemoe/thumb.png",
      "reference": "figures/puzzlemoe/reference.png",
      "ppt": "figures/puzzlemoe/ppt.png",
      "drawing": "figures/puzzlemoe/drawio.png",
      "pptx": "figures/puzzlemoe/puzzlemoe.pptx",
      "drawio": "figures/puzzlemoe/puzzlemoe.drawio"
    },
    "palette": {
      "name": "灰色输入、浅蓝输出与淡绿专家",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "专家权重"
        },
        {
          "hex": "#81B366",
          "role": "专家边框"
        },
        {
          "hex": "#F5F5F5",
          "role": "输入块"
        },
        {
          "hex": "#666666",
          "role": "输入边框"
        },
        {
          "hex": "#D9E7FB",
          "role": "输出块"
        },
        {
          "hex": "#6B8EBE",
          "role": "输出边框"
        },
        {
          "hex": "#CC0000",
          "role": "合并计算与专家名"
        },
        {
          "hex": "#000000",
          "role": "分栏和下标"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 62.097
        },
        {
          "hex": "#D5E7D4",
          "pct": 15.192
        },
        {
          "hex": "#F5F5F5",
          "pct": 7.014
        },
        {
          "hex": "#D9E7FB",
          "pct": 6.029
        },
        {
          "hex": "#81B366",
          "pct": 1.193
        },
        {
          "hex": "#000000",
          "pct": 1.177
        },
        {
          "hex": "#666666",
          "pct": 0.959
        },
        {
          "hex": "#6B8EBE",
          "pct": 0.87
        },
        {
          "hex": "#CC0000",
          "pct": 0.476
        },
        {
          "hex": "#89B870",
          "pct": 0.251
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the PuzzleMoE decode-GEMM kernel.",
    "page_link": "index.html#puzzlemoe",
    "copyright": "© 2026 Yushu Zhao, Zheng Wang, Minjia Zhang"
  },
  {
    "id": "modular-gate",
    "name": "Conceptual Architecture of the Modular Gated Solution.",
    "title": "A Theoretical Framework for Modular Learning of Robust Generative Models",
    "year": 2026,
    "authors": "Corinna Cortes, Mehryar Mohri, Yutao Zhong",
    "edition": "ICML 2026 · PMLR 306, pp. 21493–21538",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/cortes26c.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/cortes26c/cortes26c.pdf",
    "page": 2,
    "section": "§2 · Setup and Problem Formulation, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从输入 x 追踪到上方门控和虚框内的专家。门控权重从上方进入求和节点，专家输出从左侧汇入。",
    "function": "自适应门根据输入给出专家权重。预训练专家保持冻结，各自的输出按门控权重相加，得到混合模型的输出。",
    "transfer": "六组可分别移动。帽号是与 π 同组的可编辑形状，下标为独立文字。调整专家间距后要复核虚框和省略号。",
    "keywords": [
      "模块化学习",
      "门控",
      "混合专家",
      "鲁棒生成模型",
      "冻结专家",
      "加权求和"
    ],
    "changes": "依原页去掉顶线及右栏正文。恢复门控折线和冻结范围，分开绘制专家符号、帽号与下标，调整输出公式和箭头间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 31,
      "texts": 19,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/modular-gate/thumb.png",
      "reference": "figures/modular-gate/reference.png",
      "ppt": "figures/modular-gate/ppt.png",
      "drawing": "figures/modular-gate/drawio.png",
      "pptx": "figures/modular-gate/modular-gate.pptx",
      "drawio": "figures/modular-gate/modular-gate.drawio"
    },
    "palette": {
      "name": "淡紫门控与淡绿冻结专家",
      "roles": [
        {
          "hex": "#E5E5FF",
          "role": "自适应门"
        },
        {
          "hex": "#E5FFE5",
          "role": "冻结的专家"
        },
        {
          "hex": "#CCCCFF",
          "role": "加权求和"
        },
        {
          "hex": "#919191",
          "role": "冻结范围与说明"
        },
        {
          "hex": "#000000",
          "role": "标签与数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 86.933
        },
        {
          "hex": "#E5FFE5",
          "pct": 6.025
        },
        {
          "hex": "#E5E5FF",
          "pct": 3.443
        },
        {
          "hex": "#000000",
          "pct": 1.438
        },
        {
          "hex": "#CCCCFF",
          "pct": 0.539
        },
        {
          "hex": "#919191",
          "pct": 0.265
        },
        {
          "hex": "#BBBBBB",
          "pct": 0.045
        },
        {
          "hex": "#B7CCB7",
          "pct": 0.035
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.03
        },
        {
          "hex": "#0E0E0E",
          "pct": 0.02
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Conceptual Architecture of the Modular Gated Solution.",
    "page_link": "index.html#modular-gate",
    "copyright": "© 2026 Corinna Cortes, Mehryar Mohri, Yutao Zhong"
  },
  {
    "id": "ibma",
    "name": "IBMA employs modality-specific encoders to learn representations from each input modality, such as image and text.",
    "title": "IBMA: Information Bottleneck-Based Multimodal Alignment",
    "year": 2026,
    "authors": "Yancheng Wang, Zeyu Dong, Dongfang Sun, Alvin C Silva, Teresa Wu, Yingzhen Yang",
    "edition": "ICML 2026 · PMLR 306, pp. 125946–125972",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/wang26at.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26at/wang26at.pdf",
    "page": 5,
    "section": "§3.1 · IBMA, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "沿上下两路从输入读到表示。两路各自分叉，一支进入红框对齐目标，另一支进入注意力和融合表示。底部列出两类目标的公式。",
    "function": "图像和文本各自编码。跨模态注意力融合两路表示，模型同时优化融合表示的信息瓶颈损失和两路表示之间的对齐。",
    "transfer": "两个编码分支可分别移动。公式按符号拆成可编辑文字，上标与正文同组。更换模态编号时同步修改下方公式。",
    "keywords": [
      "信息瓶颈",
      "IBMA",
      "跨模态对齐",
      "多模态融合",
      "跨模态注意力",
      "模态编码器"
    ],
    "changes": "恢复输入、表示和底部四行公式。分开上标与正文，恢复各路连线的端点。按原页补全图注，保留采集文本。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 123,
      "texts": 102,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ibma/thumb.png",
      "reference": "figures/ibma/reference.png",
      "ppt": "figures/ibma/ppt.png",
      "drawing": "figures/ibma/drawio.png",
      "pptx": "figures/ibma/ibma.pptx",
      "drawio": "figures/ibma/ibma.drawio"
    },
    "palette": {
      "name": "淡黄编码器与红色对齐目标",
      "roles": [
        {
          "hex": "#F8F8D7",
          "role": "模态专属编码器与跨模态注意力"
        },
        {
          "hex": "#ED1C24",
          "role": "两种表示之间的对齐目标"
        },
        {
          "hex": "#221F1F",
          "role": "表示、损失与信息流"
        },
        {
          "hex": "#FFFFFF",
          "role": "输入和表示底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.841
        },
        {
          "hex": "#F8F8D7",
          "pct": 7.51
        },
        {
          "hex": "#221F1F",
          "pct": 2.209
        },
        {
          "hex": "#ED1C24",
          "pct": 0.448
        },
        {
          "hex": "#888787",
          "pct": 0.31
        },
        {
          "hex": "#7A7878",
          "pct": 0.186
        },
        {
          "hex": "#6B6969",
          "pct": 0.176
        },
        {
          "hex": "#3F3C3C",
          "pct": 0.161
        },
        {
          "hex": "#221916",
          "pct": 0.145
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.131
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "IBMA employs modality-specific encoders to learn representations from each input modality, such as image and text.",
    "page_link": "index.html#ibma",
    "copyright": "© 2026 Yancheng Wang, Zeyu Dong, Dongfang Sun, Alvin C Silva, Teresa Wu, Yingzhen Yang"
  },
  {
    "id": "sam-audio",
    "name": "Illustration of our pseudo-labeling data synthesis pipeline.",
    "title": "SAM Audio: Segment Anything in Audio",
    "year": 2026,
    "authors": "Bowen Shi, Andros Tjandra, John Hoffman, Helin Wang, Yi-Chiao Wu, Luya Gao, Julius Richter, Matthew Le, Apoorv Vyas, Sanyuan Chen, Christoph Feichtenhofer, Piotr Dollár, Wei-Ning Hsu, Ann Lee",
    "edition": "ICML 2026 · PMLR 306, pp. 112167–112194",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/shi26u.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/shi26u/shi26u.pdf",
    "page": 14,
    "section": "Appendix A.1 · Pseudo-labeling Data Engine, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "从左到右看三行示例。下方连线把混合音频送入 SAM Audio，上方连线把文本提示送至筛选器。右端勾叉表示筛选结果。",
    "function": "PLM-Audio 根据混合音频生成文本提示。SAM Audio 按提示分离目标和剩余音频，筛选器再挑选可用于训练的伪标签。",
    "transfer": "按七组移动各处理阶段，波形短条、分隔线和勾叉可独立修改。增加提示时同步增加一行音频对和对应的筛选连接。",
    "keywords": [
      "SAM Audio",
      "PLM-Audio",
      "文本提示",
      "伪标签",
      "音频分离",
      "筛选器"
    ],
    "changes": "用矢量形状重建勾叉和音频示意波形。上下绕线改为直角连接，剩余音频细条统一为从原图取样的 #AFC85C，筛选标记的渐变改为纯色。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 138,
      "texts": 27,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sam-audio/thumb.png",
      "reference": "figures/sam-audio/reference.png",
      "ppt": "figures/sam-audio/ppt.png",
      "drawing": "figures/sam-audio/drawio.png",
      "pptx": "figures/sam-audio/sam-audio.pptx",
      "drawio": "figures/sam-audio/sam-audio.drawio"
    },
    "palette": {
      "name": "蓝色分离模块、粉色提示与浅绿色音频对",
      "roles": [
        {
          "hex": "#F9EBF7",
          "role": "文本提示"
        },
        {
          "hex": "#0064E0",
          "role": "PLM-Audio 与筛选器"
        },
        {
          "hex": "#B1D7FF",
          "role": "SAM Audio"
        },
        {
          "hex": "#EBF8E7",
          "role": "音频对底色"
        },
        {
          "hex": "#4B5A67",
          "role": "输入与输出连线"
        },
        {
          "hex": "#0B1E31",
          "role": "筛选组轮廓"
        },
        {
          "hex": "#FAFAFA",
          "role": "筛选组背景"
        },
        {
          "hex": "#000000",
          "role": "混合音频"
        },
        {
          "hex": "#FFC000",
          "role": "目标音频"
        },
        {
          "hex": "#AFC85C",
          "role": "剩余音频细条的取样色"
        },
        {
          "hex": "#E50000",
          "role": "未通过"
        },
        {
          "hex": "#00B400",
          "role": "通过"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 65.683
        },
        {
          "hex": "#EBF8E7",
          "pct": 8.273
        },
        {
          "hex": "#0064E0",
          "pct": 4.718
        },
        {
          "hex": "#F9EBF7",
          "pct": 4.413
        },
        {
          "hex": "#B1D7FF",
          "pct": 4.286
        },
        {
          "hex": "#FAFAFA",
          "pct": 4.216
        },
        {
          "hex": "#4B5A67",
          "pct": 0.803
        },
        {
          "hex": "#0B1E31",
          "pct": 0.337
        },
        {
          "hex": "#000000",
          "pct": 0.232
        },
        {
          "hex": "#B7BDC2",
          "pct": 0.144
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of our pseudo-labeling data synthesis pipeline.",
    "page_link": "index.html#sam-audio",
    "copyright": "© 2026 Bowen Shi, Andros Tjandra, John Hoffman, Helin Wang, Yi-Chiao Wu, Luya Gao, Julius Richter, Matthew Le, Apoorv Vyas, Sanyuan Chen, Christoph Feichtenhofer, Piotr Dollár, Wei-Ning Hsu, Ann Lee"
  },
  {
    "id": "cdal",
    "name": "Illustration of the causal disentanglement mechanism versus the entangled data generation process.",
    "title": "Causal Disentangled Anchor Learning for Scalable Fair Multi-view Clustering",
    "year": 2026,
    "authors": "Suyuan Liu, Shengfei Wei, Wenjing Yang, Shengju Yu, Siwei Wang, Xueqiong Li, Wenpeng Lu, Xinwang Liu",
    "edition": "ICML 2026 · PMLR 306, pp. 78968–78983",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/liu26eq.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26eq/liu26eq.pdf",
    "page": 1,
    "section": "§3.2–3.3 · Structural Causal Disentanglement and HSIC, Fig. 1",
    "figure": "1",
    "type": "算法机制图",
    "layout": "从左侧的红色双向弧线读到右侧被叉号阻断的路径。下方两种表示分别连到重构数据。",
    "function": "左图展示语义和敏感因素如何共同生成观测数据。右图中 CDAL 以 HSIC 约束抑制敏感因素对语义表示的影响，再用正交约束分开两种表示。",
    "transfer": "每组因素和表示可独立移动。改动虚线时保留伪相关和正交约束的双向箭头，阻断路径仅指向语义表示。",
    "keywords": [
      "CDAL",
      "因果解耦",
      "HSIC",
      "公平聚类",
      "正交约束",
      "多视图学习"
    ],
    "changes": "按出版页复原两个子图，补齐标签和下标。用平涂替代阴影，重建双向虚线弧、正交箭头与阻断标记。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 53,
      "texts": 32,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cdal/thumb.png",
      "reference": "figures/cdal/reference.png",
      "ppt": "figures/cdal/ppt.png",
      "drawing": "figures/cdal/drawio.png",
      "pptx": "figures/cdal/cdal.pptx",
      "drawio": "figures/cdal/cdal.drawio"
    },
    "palette": {
      "name": "蓝色语义因素、棕红敏感因素与红色干预路径",
      "roles": [
        {
          "hex": "#2E7093",
          "role": "语义因素与语义表示"
        },
        {
          "hex": "#BF604B",
          "role": "敏感因素与敏感表示"
        },
        {
          "hex": "#979EA4",
          "role": "观测和重构数据"
        },
        {
          "hex": "#C35346",
          "role": "伪相关"
        },
        {
          "hex": "#C00000",
          "role": "待阻断的影响"
        },
        {
          "hex": "#92989C",
          "role": "正交约束"
        },
        {
          "hex": "#BF2223",
          "role": "阻断标记"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点内文字"
        },
        {
          "hex": "#000000",
          "role": "约束说明"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 78.287
        },
        {
          "hex": "#2E7093",
          "pct": 5.01
        },
        {
          "hex": "#BF604B",
          "pct": 4.999
        },
        {
          "hex": "#979EA4",
          "pct": 4.204
        },
        {
          "hex": "#000000",
          "pct": 0.712
        },
        {
          "hex": "#C35346",
          "pct": 0.196
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.163
        },
        {
          "hex": "#92989C",
          "pct": 0.15
        },
        {
          "hex": "#C00000",
          "pct": 0.144
        },
        {
          "hex": "#BF2223",
          "pct": 0.131
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the causal disentanglement mechanism versus the entangled data generation process.",
    "page_link": "index.html#cdal",
    "copyright": "© 2026 Suyuan Liu, Shengfei Wei, Wenjing Yang, Shengju Yu, Siwei Wang, Xueqiong Li, Wenpeng Lu, Xinwang Liu"
  },
  {
    "id": "dual-pass",
    "name": "Overview of the proposed framework.",
    "title": "Graph Alignment via Dual-Pass Spectral Encoding and Latent Space Communication",
    "year": 2026,
    "authors": "Maysam Behmanesh, Erkan Turan, Maks Ovsjanikov",
    "edition": "ICML 2026 · PMLR 306, pp. 7287–7313",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/behmanesh26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/behmanesh26a/behmanesh26a.pdf",
    "page": 4,
    "section": "§3.1 · Overall framework, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "沿上下两路查看两种图的节点和边。中部的双向虚线表示双射与正交约束。右侧上框汇总损失，下框给出节点匹配矩阵。",
    "function": "源图和目标图共享双通道谱编码器。函数映射使两组节点表示在潜空间中对齐，解码器重建输入图，最后根据余弦相似度进行贪心匹配。",
    "transfer": "源图、目标图、编码器、潜空间、解码器、总损失和匹配矩阵可分别移动。矩阵逐格可改，修改节点时同步调整行列标签。",
    "keywords": [
      "图对齐",
      "双通道谱编码",
      "函数映射",
      "节点匹配",
      "双射约束",
      "图重构"
    ],
    "changes": "恢复两组输入图、双层下标、上标、帽符和逐格匹配矩阵。波形曲面改为纯色矢量轮廓，约束标签改横排，两条损失输入分别接入。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 245,
      "texts": 128,
      "drawio_edges": 35,
      "ppt_attached": 35,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dual-pass/thumb.png",
      "reference": "figures/dual-pass/reference.png",
      "ppt": "figures/dual-pass/ppt.png",
      "drawing": "figures/dual-pass/drawio.png",
      "pptx": "figures/dual-pass/dual-pass.pptx",
      "drawio": "figures/dual-pass/dual-pass.drawio"
    },
    "palette": {
      "name": "绿色源图与深蓝目标图，浅蓝和金黄潜空间",
      "roles": [
        {
          "hex": "#385622",
          "role": "源图节点与边"
        },
        {
          "hex": "#001F5F",
          "role": "目标图节点与边"
        },
        {
          "hex": "#172C51",
          "role": "分区轮廓"
        },
        {
          "hex": "#A5C6E7",
          "role": "源图潜空间"
        },
        {
          "hex": "#FDCF42",
          "role": "目标图潜空间"
        },
        {
          "hex": "#D5DCE4",
          "role": "总损失区域"
        },
        {
          "hex": "#929292",
          "role": "深灰匹配单元"
        },
        {
          "hex": "#000000",
          "role": "编码公式和主干箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 77.355
        },
        {
          "hex": "#D5DCE4",
          "pct": 3.07
        },
        {
          "hex": "#000000",
          "pct": 2.253
        },
        {
          "hex": "#172C51",
          "pct": 0.6
        },
        {
          "hex": "#CACACA",
          "pct": 0.314
        },
        {
          "hex": "#F4F4F4",
          "pct": 0.223
        },
        {
          "hex": "#E0E0E0",
          "pct": 0.215
        },
        {
          "hex": "#929292",
          "pct": 0.209
        },
        {
          "hex": "#C4C4C4",
          "pct": 0.172
        },
        {
          "hex": "#001F5F",
          "pct": 0.162
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the proposed framework.",
    "page_link": "index.html#dual-pass",
    "copyright": "© 2026 Maysam Behmanesh, Erkan Turan, Maks Ovsjanikov"
  },
  {
    "id": "sampling-plans",
    "name": "Sampling strategies for fitting the scaling law.",
    "title": "Capacity-Aware Mixture Law Enables Efficient LLM Data Optimization",
    "year": 2026,
    "authors": "Jingwei Li, Xinran Gu, Jingzhao Zhang",
    "edition": "ICML 2026 · PMLR 306, pp. 66977–66994",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/li26av.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/li26av/li26av.pdf",
    "page": 6,
    "section": "§2.3 · Sampling Strategies, Fig. 6",
    "figure": "6",
    "type": "算法机制图",
    "layout": "从左到右依次是均匀、三角、倒三角、菱形和沙漏形分配。每组沿箭头方向增大模型规模，同一列的圆点数代表采样点数。",
    "function": "比较拟合缩放律时如何在不同规模的模型上分配训练配置。每个圆代表一个采样点，面积与模型规模成正比。",
    "transfer": "五种策略可分别移动。调整样本的数量时复制同列圆点，修改模型规模时按面积比例改变圆的大小，并同步更新色阶。",
    "keywords": [
      "缩放律",
      "采样策略",
      "数据混合",
      "训练配置",
      "模型规模",
      "采样点"
    ],
    "changes": "按出版页去除页眉线。保留五组采样点的相对位置和四档原色，分别重建五个方向箭头，增加箭头与说明文字的间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 61,
      "texts": 11,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sampling-plans/thumb.png",
      "reference": "figures/sampling-plans/reference.png",
      "ppt": "figures/sampling-plans/ppt.png",
      "drawing": "figures/sampling-plans/drawio.png",
      "pptx": "figures/sampling-plans/sampling-plans.pptx",
      "drawio": "figures/sampling-plans/sampling-plans.drawio"
    },
    "palette": {
      "name": "从浅蓝到深蓝的四档模型规模",
      "roles": [
        {
          "hex": "#CAEDFB",
          "role": "最小规模"
        },
        {
          "hex": "#45B1E0",
          "role": "第二档模型规模"
        },
        {
          "hex": "#0B76A0",
          "role": "第三档模型规模"
        },
        {
          "hex": "#084E6A",
          "role": "最大规模"
        },
        {
          "hex": "#042433",
          "role": "采样点轮廓"
        },
        {
          "hex": "#000000",
          "role": "标题与模型规模方向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.321
        },
        {
          "hex": "#084E6A",
          "pct": 4.228
        },
        {
          "hex": "#0B76A0",
          "pct": 2.451
        },
        {
          "hex": "#000000",
          "pct": 1.408
        },
        {
          "hex": "#45B1E0",
          "pct": 1.0
        },
        {
          "hex": "#042433",
          "pct": 0.723
        },
        {
          "hex": "#CAEDFB",
          "pct": 0.38
        },
        {
          "hex": "#101010",
          "pct": 0.116
        },
        {
          "hex": "#323232",
          "pct": 0.116
        },
        {
          "hex": "#C0C0C0",
          "pct": 0.065
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Sampling strategies for fitting the scaling law.",
    "page_link": "index.html#sampling-plans",
    "copyright": "© 2026 Jingwei Li, Xinran Gu, Jingzhao Zhang"
  },
  {
    "id": "dag-moe",
    "name": "Left: the DAG learning module automatically learns an optimal DAG structure over the selected experts and executes the DAG-style computation.",
    "title": "DAG-MoE: From Simple Mixture to Structural Aggregation in Mixture-of-Experts",
    "year": 2026,
    "authors": "Jiarui Feng, Hanqing Zeng, Karish Grover, Ruizhong Qiu, Yinglong Xia, Qiang Zhang, Qifan Wang, Ren Chen, Dongqi Fu, Jiayi Liu, Zhuokai Zhao, Xiangjun Fan, Benyu Zhang, Yixin Chen",
    "edition": "ICML 2026 · PMLR 306, pp. 30510–30530",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/feng26v.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/feng26v/feng26v.pdf",
    "page": 5,
    "section": "§3.4 · DAG-MoE: learning optimal DAG between experts, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "右图自下而上读，从输入沿四条曲线进入专家。左图放大结构学习模块，四路表示依次经过归一化、下投影、结构学习、聚合和上投影。两侧虚线绕行表示残差连接。",
    "function": "路由器选择专家后，DAG 学习模块估计专家之间的有向关系，聚合各路信息，再将专家表示求和得到输出。",
    "transfer": "可分别移动路由、专家组、结构学习和投影等模块。调整专家数时同步调整圆形节点、激活符号、四路并行端口和求和入口。",
    "keywords": [
      "DAG-MoE",
      "混合专家",
      "有向无环图",
      "专家路由",
      "结构聚合",
      "残差连接"
    ],
    "changes": "重建四条路由曲线和两侧残差路径，横向对齐各层端口。激活框略加大，连接透明度换算为白底灰度，残差点线改为短虚线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 74,
      "texts": 28,
      "drawio_edges": 59,
      "ppt_attached": 59,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dag-moe/thumb.png",
      "reference": "figures/dag-moe/reference.png",
      "ppt": "figures/dag-moe/ppt.png",
      "drawing": "figures/dag-moe/drawio.png",
      "pptx": "figures/dag-moe/dag-moe.pptx",
      "drawio": "figures/dag-moe/dag-moe.drawio"
    },
    "palette": {
      "name": "薄荷绿运算层、浅蓝专家与灰色表示",
      "roles": [
        {
          "hex": "#B0D4C4",
          "role": "投影、聚合、路由与求和"
        },
        {
          "hex": "#042433",
          "role": "模块边框"
        },
        {
          "hex": "#D9D9D9",
          "role": "专家表示分组"
        },
        {
          "hex": "#C6C6C6",
          "role": "专家表示"
        },
        {
          "hex": "#D2D2D2",
          "role": "输入和输出标记"
        },
        {
          "hex": "#E0E7EF",
          "role": "四个专家"
        },
        {
          "hex": "#E0E9EF",
          "role": "结构学习节点"
        },
        {
          "hex": "#F0F9EC",
          "role": "激活函数"
        },
        {
          "hex": "#000000",
          "role": "文字与主路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.642
        },
        {
          "hex": "#B0D4C4",
          "pct": 11.039
        },
        {
          "hex": "#D9D9D9",
          "pct": 8.329
        },
        {
          "hex": "#000000",
          "pct": 2.45
        },
        {
          "hex": "#042433",
          "pct": 1.818
        },
        {
          "hex": "#C6C6C6",
          "pct": 1.2
        },
        {
          "hex": "#E0E7EF",
          "pct": 0.815
        },
        {
          "hex": "#E0E9EF",
          "pct": 0.632
        },
        {
          "hex": "#D2D2D2",
          "pct": 0.247
        },
        {
          "hex": "#F0F9EC",
          "pct": 0.159
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Left: the DAG learning module automatically learns an optimal DAG structure over the selected experts and executes the DAG-style computation.",
    "page_link": "index.html#dag-moe",
    "copyright": "© 2026 Jiarui Feng, Hanqing Zeng, Karish Grover, Ruizhong Qiu, Yinglong Xia, Qiang Zhang, Qifan Wang, Ren Chen, Dongqi Fu, Jiayi Liu, Zhuokai Zhao, Xiangjun Fan, Benyu Zhang, Yixin Chen"
  },
  {
    "id": "sketch-ais",
    "name": "Overall Architecture.",
    "title": "SKETCH: Semantic Key-Point Conditioning for Long-Horizon Vessel Trajectory Prediction",
    "year": 2026,
    "authors": "Linyong Gan, Zimo Li, Wenxin Xu, Xingjian Li, Jianhua Z. Huang, Enmei Tu, Shuhang Chen",
    "edition": "ICML 2026 · PMLR 306, pp. 32860–32875",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/gan26b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/gan26b/gan26b.pdf",
    "page": 3,
    "section": "§3.1 Overview and §3.3 Multi-stage Learning for NKP-Trajectory Modeling, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "上支路的隐状态一方面直接进入 dense 层，另一方面经 MLP 预测下一关键点经纬度。第二个编码器将坐标转为隐状态，与上支路在两个端口汇合。右侧第二个 MiniMind 模型和解码器产生预测。",
    "function": "SKETCH 根据历史船舶自动识别系统（AIS）数据估计下一关键点位置，再结合历史状态和关键点编码预测对地航速与对地航向。",
    "transfer": "分别移动两个编码器和解码器，可保留收窄与展开的方向。修改下一关键点的输出字段时，同步检查下面的输入和两条汇合边。",
    "keywords": [
      "SKETCH",
      "船舶轨迹预测",
      "关键点",
      "AIS",
      "MiniMind",
      "条件预测"
    ],
    "changes": "按原图恢复绿、蓝分区与反向梯形，分开两条汇合箭头。保留采集记录，按同版论文原页扩边后的参考图核对画面。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 41,
      "texts": 24,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sketch-ais/thumb.png",
      "reference": "figures/sketch-ais/reference.png",
      "ppt": "figures/sketch-ais/ppt.png",
      "drawing": "figures/sketch-ais/drawio.png",
      "pptx": "figures/sketch-ais/sketch-ais.pptx",
      "drawio": "figures/sketch-ais/sketch-ais.drawio"
    },
    "palette": {
      "name": "浅绿关键点预测与浅蓝轨迹预测",
      "roles": [
        {
          "hex": "#E7F0E7",
          "role": "历史数据与关键点坐标"
        },
        {
          "hex": "#F0F8F3",
          "role": "关键点预测与坐标回送"
        },
        {
          "hex": "#ECF5FC",
          "role": "轨迹条件预测"
        },
        {
          "hex": "#F6F3F7",
          "role": "编码、融合与解码"
        },
        {
          "hex": "#FAEEEE",
          "role": "多层感知机底色"
        },
        {
          "hex": "#974D4D",
          "role": "多层感知机轮廓与文字"
        },
        {
          "hex": "#000000",
          "role": "信息流和标签"
        }
      ],
      "top_pixels": [
        {
          "hex": "#ECF5FC",
          "pct": 53.441
        },
        {
          "hex": "#E7F0E7",
          "pct": 14.149
        },
        {
          "hex": "#F6F3F7",
          "pct": 8.743
        },
        {
          "hex": "#F0F8F3",
          "pct": 8.363
        },
        {
          "hex": "#FFFFFF",
          "pct": 7.959
        },
        {
          "hex": "#000000",
          "pct": 2.672
        },
        {
          "hex": "#FAEEEE",
          "pct": 1.181
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.177
        },
        {
          "hex": "#974D4D",
          "pct": 0.166
        },
        {
          "hex": "#E8F0E8",
          "pct": 0.08
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overall Architecture.",
    "page_link": "index.html#sketch-ais",
    "copyright": "© 2026 Linyong Gan, Zimo Li, Wenxin Xu, Xingjian Li, Jianhua Z. Huang, Enmei Tu, Shuhang Chen"
  },
  {
    "id": "cad-coder",
    "name": "The CAD-Coder pipeline processes multimodal inputs (text prompts and images) to generate executable CAD code.",
    "title": "GIFT: Bootstrapping Image-to-CAD Program Synthesis via Geometric Feedback",
    "year": 2026,
    "authors": "Giorgio Giannone, Anna C. Doris, Amin Heyrani Nobari, Kai Xu, Akash Srivastava, Faez Ahmed",
    "edition": "ICML 2026 · PMLR 306, pp. 34961–34995",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/giannone26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/giannone26a/giannone26a.pdf",
    "page": 3,
    "section": "Image-Conditional CAD Program Synthesis, Fig. 3",
    "figure": "3",
    "type": "技术路线图",
    "layout": "提示与图像汇入 VLM。生成代码后，在右侧生成 STEP 文件，做几何对齐并与真实 STEP 文件比较，输出 IoU。",
    "function": "GIFT 论文用此图说明 CAD-Coder 如何把提示和图像转为 CAD 代码，再用交并比评估几何匹配程度。",
    "transfer": "可分别更换两路输入、模型和几何指标。保留生成与评价之间的阶段边界。",
    "keywords": [
      "CAD-Coder",
      "图像转 CAD",
      "STEP",
      "VLM",
      "几何对齐",
      "IoU"
    ],
    "changes": "恢复两路输入的折线汇合、两段虚线框及 IoU 菱形。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 19,
      "texts": 9,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cad-coder/thumb.png",
      "reference": "figures/cad-coder/reference.png",
      "ppt": "figures/cad-coder/ppt.png",
      "drawing": "figures/cad-coder/drawio.png",
      "pptx": "figures/cad-coder/cad-coder.pptx",
      "drawio": "figures/cad-coder/cad-coder.drawio"
    },
    "palette": {
      "name": "浅橙提示与代码、浅绿图像、蓝色模型与粉色指标",
      "roles": [
        {
          "hex": "#FFE6CC",
          "role": "提示与代码"
        },
        {
          "hex": "#D5E7D4",
          "role": "图像输入"
        },
        {
          "hex": "#D9E7FB",
          "role": "多模态模型"
        },
        {
          "hex": "#F7CDCC",
          "role": "交并比"
        },
        {
          "hex": "#000000",
          "role": "标签和处理顺序"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 71.251
        },
        {
          "hex": "#FFE6CC",
          "pct": 7.771
        },
        {
          "hex": "#D5E7D4",
          "pct": 4.247
        },
        {
          "hex": "#D9E7FB",
          "pct": 3.784
        },
        {
          "hex": "#F7CDCC",
          "pct": 3.253
        },
        {
          "hex": "#000000",
          "pct": 1.164
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.414
        },
        {
          "hex": "#101010",
          "pct": 0.243
        },
        {
          "hex": "#BBBBBB",
          "pct": 0.239
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.163
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The CAD-Coder pipeline processes multimodal inputs (text prompts and images) to generate executable CAD code.",
    "page_link": "index.html#cad-coder",
    "copyright": "© 2026 Giorgio Giannone, Anna C. Doris, Amin Heyrani Nobari, Kai Xu, Akash Srivastava, Faez Ahmed"
  },
  {
    "id": "mathlib-lemma",
    "name": "Overview of MATHLIBLEMMA.",
    "title": "MathlibLemma: Folklore Lemma Generation and Benchmark for Formal Mathematics",
    "year": 2026,
    "authors": "Xinyu Liu, Zixuan Xie, Amir Moeini, Claire Chen, Shuze Daniel Liu, Yu Meng, Aidong Zhang, Shangtong Zhang",
    "edition": "ICML 2026 · PMLR 306, pp. 79178–79197",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/liu26ez.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/liu26ez/liu26ez.pdf",
    "page": 4,
    "section": "§3.2 High-Level Pipeline, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "中央任务队列容纳四个模型模块。候选集规范化后进入评判器，虚线标出拒绝分支。Lean Server 同时服务形式化与证明搜索。",
    "function": "MathlibLemma 从 Mathlib 文件中发现候选引理，经语义筛选、形式化修复和证明，得到已验证的证明。",
    "transfer": "蓝色圆柱表示持久化集合。修改筛选条件时，分别检查左右两支，并保留 Lean 对后两个模块的验证。",
    "keywords": [
      "MathlibLemma",
      "引理发现",
      "形式化验证",
      "Lean",
      "语义筛选",
      "证明搜索"
    ],
    "changes": "重建任务队列、七个分层圆柱、图例和两条验证线。调整成功标签与箭头的间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 68,
      "texts": 35,
      "drawio_edges": 11,
      "ppt_attached": 11,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mathlib-lemma/thumb.png",
      "reference": "figures/mathlib-lemma/reference.png",
      "ppt": "figures/mathlib-lemma/ppt.png",
      "drawing": "figures/mathlib-lemma/drawio.png",
      "pptx": "figures/mathlib-lemma/mathlib-lemma.pptx",
      "drawio": "figures/mathlib-lemma/mathlib-lemma.drawio"
    },
    "palette": {
      "name": "蓝色数据集、绿色模型与橙色外部验证器",
      "roles": [
        {
          "hex": "#3876AC",
          "role": "持久化数据集"
        },
        {
          "hex": "#88ACCE",
          "role": "数据集顶面"
        },
        {
          "hex": "#4F963C",
          "role": "语言模型阶段"
        },
        {
          "hex": "#E37D33",
          "role": "外部验证器"
        },
        {
          "hex": "#F1F1F1",
          "role": "任务队列和图例"
        },
        {
          "hex": "#4774CA",
          "role": "数据流与规范化"
        },
        {
          "hex": "#578E31",
          "role": "通过与成功路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 46.718
        },
        {
          "hex": "#F1F1F1",
          "pct": 18.267
        },
        {
          "hex": "#3876AC",
          "pct": 10.449
        },
        {
          "hex": "#4F963C",
          "pct": 9.745
        },
        {
          "hex": "#88ACCE",
          "pct": 2.755
        },
        {
          "hex": "#E37D33",
          "pct": 2.461
        },
        {
          "hex": "#578E31",
          "pct": 0.158
        },
        {
          "hex": "#4774CA",
          "pct": 0.14
        },
        {
          "hex": "#E6E6E6",
          "pct": 0.104
        },
        {
          "hex": "#4A4A4A",
          "pct": 0.103
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of MATHLIBLEMMA.",
    "page_link": "index.html#mathlib-lemma",
    "copyright": "© 2026 Xinyu Liu, Zixuan Xie, Amir Moeini, Claire Chen, Shuze Daniel Liu, Yu Meng, Aidong Zhang, Shangtong Zhang"
  },
  {
    "id": "nnit-widths",
    "name": "Width-Agnostic Synthesis via Multimodal Tokenization.",
    "title": "NNiT: Width-Agnostic Neural Network Generation with Structurally Aligned Weight Spaces",
    "year": 2026,
    "authors": "Jiwoo Kim, Swarajh Mehta, Hao-Lun Hsu, Hyunwoo Ryu, Yudong Liu, Miroslav Pajic",
    "edition": "ICML 2026 · PMLR 306, pp. 58529–58548",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/kim26ay.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/kim26ay/kim26ay.pdf",
    "page": 2,
    "section": "§1 Introduction and §5.1 Unified Neural Network Representation, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "三个分支分别展示宽、中、窄网络，绿色单元对应输入和输出，省略号两侧是不同数量的隐藏单元。",
    "function": "NNiT 将网络架构和权重表示为两类词元，说明同一生成器如何得到不同宽度的多层感知机。",
    "transfer": "可分别移动生成器和三个网络。修改某层宽度时，需要同步更新该层与邻层之间的连接。",
    "keywords": [
      "NNiT",
      "网络生成",
      "多层感知机",
      "架构词元",
      "权重词元",
      "宽度"
    ],
    "changes": "恢复架构与权重下标，按三栏分别重建 23、17、7 条神经元连线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 79,
      "texts": 17,
      "drawio_edges": 50,
      "ppt_attached": 50,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/nnit-widths/thumb.png",
      "reference": "figures/nnit-widths/reference.png",
      "ppt": "figures/nnit-widths/ppt.png",
      "drawing": "figures/nnit-widths/drawio.png",
      "pptx": "figures/nnit-widths/nnit-widths.pptx",
      "drawio": "figures/nnit-widths/nnit-widths.drawio"
    },
    "palette": {
      "name": "浅绿网络、紫色架构与浅橙权重",
      "roles": [
        {
          "hex": "#C5E1AA",
          "role": "NNiT 生成器"
        },
        {
          "hex": "#D1A5D9",
          "role": "架构词元"
        },
        {
          "hex": "#E5CAB1",
          "role": "权重词元"
        },
        {
          "hex": "#E1F0D4",
          "role": "输入和输出单元"
        },
        {
          "hex": "#F2E5D8",
          "role": "前部隐层"
        },
        {
          "hex": "#D0E3F3",
          "role": "后部隐层"
        },
        {
          "hex": "#000000",
          "role": "层间连接和文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 81.804
        },
        {
          "hex": "#C5E1AA",
          "pct": 4.306
        },
        {
          "hex": "#000000",
          "pct": 2.043
        },
        {
          "hex": "#E1F0D4",
          "pct": 0.762
        },
        {
          "hex": "#F2E5D8",
          "pct": 0.761
        },
        {
          "hex": "#E5CAB1",
          "pct": 0.759
        },
        {
          "hex": "#D0E3F3",
          "pct": 0.687
        },
        {
          "hex": "#D1A5D9",
          "pct": 0.514
        },
        {
          "hex": "#E1F0D3",
          "pct": 0.383
        },
        {
          "hex": "#395022",
          "pct": 0.308
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Width-Agnostic Synthesis via Multimodal Tokenization.",
    "page_link": "index.html#nnit-widths",
    "copyright": "© 2026 Jiwoo Kim, Swarajh Mehta, Hao-Lun Hsu, Hyunwoo Ryu, Yudong Liu, Miroslav Pajic"
  },
  {
    "id": "aad-discriminator",
    "name": "Discriminator Architecture Comparison.",
    "title": "AAD-1: Asymmetric Adversarial Distillation for One-Step Autoregressive Video Generation",
    "year": 2026,
    "authors": "Haobo Li, Yanhong Zeng, Yunhong Lu, Jiapeng Zhu, Hao Ouyang, Qiuyu Wang, Ka Leong Cheng, Yujun Shen, Zhipeng Zhang",
    "edition": "ICML 2026 · PMLR 306, pp. 72157–72170",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/li26iw.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/li26iw/li26iw.pdf",
    "page": 2,
    "section": "§1 Introduction and §4 Asymmetric Adversarial Distillation, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "白框为视频输入，蓝色 Q 为可学习查询，浅橙框为输出。三栏分别有三个、一个和一个输出。",
    "function": "AAD-1 对比逐帧因果判别、整段因果判别和整段双向判别。最后一种通过双向主干利用完整视频上下文。",
    "transfer": "可以移动九个输入和三组主干。保留原图前两栏各五条输入线的画法，第三栏三条线在主干中央汇合。",
    "keywords": [
      "AAD-1",
      "视频生成",
      "判别器",
      "因果注意力",
      "双向注意力",
      "查询词元"
    ],
    "changes": "从同版论文第 2 页补回采集时裁掉的图例，重建三种主干的输入和查询输出，校正数字与连线间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 90,
      "texts": 30,
      "drawio_edges": 18,
      "ppt_attached": 18,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/aad-discriminator/thumb.png",
      "reference": "figures/aad-discriminator/reference.png",
      "ppt": "figures/aad-discriminator/ppt.png",
      "drawing": "figures/aad-discriminator/drawio.png",
      "pptx": "figures/aad-discriminator/aad-discriminator.pptx",
      "drawio": "figures/aad-discriminator/aad-discriminator.drawio"
    },
    "palette": {
      "name": "灰色主干、蓝色查询与浅橙输出",
      "roles": [
        {
          "hex": "#F7F7F7",
          "role": "图例"
        },
        {
          "hex": "#F0F0F0",
          "role": "判别主干"
        },
        {
          "hex": "#548ED4",
          "role": "可学习查询"
        },
        {
          "hex": "#FBD4B5",
          "role": "判别输出"
        },
        {
          "hex": "#000000",
          "role": "视频词元边界和信号流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 60.65
        },
        {
          "hex": "#F7F7F7",
          "pct": 13.748
        },
        {
          "hex": "#F0F0F0",
          "pct": 10.521
        },
        {
          "hex": "#000000",
          "pct": 3.053
        },
        {
          "hex": "#548ED4",
          "pct": 1.004
        },
        {
          "hex": "#FBD4B5",
          "pct": 0.947
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.594
        },
        {
          "hex": "#36383B",
          "pct": 0.515
        },
        {
          "hex": "#797979",
          "pct": 0.279
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.264
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Discriminator Architecture Comparison.",
    "page_link": "index.html#aad-discriminator",
    "copyright": "© 2026 Haobo Li, Yanhong Zeng, Yunhong Lu, Jiapeng Zhu, Hao Ouyang, Qiuyu Wang, Ka Leong Cheng, Yujun Shen, Zhipeng Zhang"
  },
  {
    "id": "duet-dispatch",
    "name": "(Top) Conventional decoding incurs CPU–GPU stalls from per-step synchronization.",
    "title": "DuetServe: Harmonizing Prefill and Decode for LLM Serving via Adaptive GPU Multiplexing",
    "year": 2026,
    "authors": "Lei Gao, Chaoyi Jiang, Hossein Entezari Zarch, Daniel Wong, Mark D. Hill, Murali Annavaram",
    "edition": "ICML 2026 · PMLR 306, pp. 33270–33284",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/gao26m.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/gao26m/gao26m.pdf",
    "page": 6,
    "section": "§4.3 Interruption-Free Kernel Dispatching, Fig. 5",
    "figure": "5",
    "type": "推理流程图",
    "layout": "同一时间轴上并列 CPU 指令、GPU 预填充与解码，灰块表示空转。四支绿箭头指向各自的解码起点。",
    "function": "DuetServe 对比逐步同步和预先调度多次解码。下半部分先发出两次解码指令，减少等待。",
    "transfer": "修改预填充或解码长度时，沿时间轴移动同一行后面的时间块。两种调度放在上下两层，便于逐项比较。",
    "keywords": [
      "DuetServe",
      "GPU 调度",
      "预填充",
      "解码",
      "推理时序",
      "同步"
    ],
    "changes": "重建两套时间块与蓝绿渐变，恢复指令符号、同步双箭头和调度曲线。错开调度说明与绿箭头，省去阴影。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 155,
      "texts": 26,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/duet-dispatch/thumb.png",
      "reference": "figures/duet-dispatch/reference.png",
      "ppt": "figures/duet-dispatch/ppt.png",
      "drawing": "figures/duet-dispatch/drawio.png",
      "pptx": "figures/duet-dispatch/duet-dispatch.pptx",
      "drawio": "figures/duet-dispatch/duet-dispatch.drawio"
    },
    "palette": {
      "name": "蓝色预填充、绿色解码与灰色空转",
      "roles": [
        {
          "hex": "#156082",
          "role": "预填充任务与时间块边框"
        },
        {
          "hex": "#4EA72E",
          "role": "解码指令与调度箭头"
        },
        {
          "hex": "#D9D9D9",
          "role": "空转时段"
        },
        {
          "hex": "#A02B93",
          "role": "采样、过滤与调度"
        },
        {
          "hex": "#E97131",
          "role": "同步等待"
        },
        {
          "hex": "#DCEAF7",
          "role": "任务展开范围"
        },
        {
          "hex": "#000000",
          "role": "文字和时间轴"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 57.292
        },
        {
          "hex": "#DCEAF7",
          "pct": 5.443
        },
        {
          "hex": "#D9D9D9",
          "pct": 4.929
        },
        {
          "hex": "#FEFEFE",
          "pct": 1.606
        },
        {
          "hex": "#000000",
          "pct": 1.605
        },
        {
          "hex": "#4EA72E",
          "pct": 1.225
        },
        {
          "hex": "#156082",
          "pct": 0.996
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.676
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.471
        },
        {
          "hex": "#A2D09A",
          "pct": 0.391
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "(Top) Conventional decoding incurs CPU–GPU stalls from per-step synchronization.",
    "page_link": "index.html#duet-dispatch",
    "copyright": "© 2026 Lei Gao, Chaoyi Jiang, Hossein Entezari Zarch, Daniel Wong, Mark D. Hill, Murali Annavaram"
  },
  {
    "id": "sh2rfssm",
    "name": "Description of SH2RFSSM model.",
    "title": "A Spiking Heterogeneous Harmonic Resonate-and-Fire State Space Model for Time Series",
    "year": 2026,
    "authors": "Kartikay Agrawal, Vaishnavi Nagabhushana, Abhijeet Vikram, Vedant Sharma, Ayon Borthakur",
    "edition": "ICML 2026 · PMLR 306, pp. 1033–1060",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/agrawal26c.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/agrawal26c/agrawal26c.pdf",
    "page": 3,
    "section": "§3 Methods, Eq. (2), Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "上方沿水平方向读主干。下方放大谐振层，D 支路直接接到输出加法点，负 Ω 支路反馈至输入加法点。",
    "function": "SH²RFSSM 先对时间序列做脉冲编码，经过重复的状态空间块后由解码器输出序列。",
    "transfer": "移动竖排模块时核对跳接与主干。五个红色曲线是脉冲函数标志，圆内 C 表示拼接，方框 C 是系数。",
    "keywords": [
      "SH2RFSSM",
      "脉冲编码",
      "状态空间模型",
      "时间序列",
      "双积分",
      "反馈"
    ],
    "changes": "重绘八个竖排模块、五个脉冲曲线和双积分符号，恢复浅黄渐变、D 支路及负 Ω 反馈。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 66,
      "texts": 27,
      "drawio_edges": 27,
      "ppt_attached": 27,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sh2rfssm/thumb.png",
      "reference": "figures/sh2rfssm/reference.png",
      "ppt": "figures/sh2rfssm/ppt.png",
      "drawing": "figures/sh2rfssm/drawio.png",
      "pptx": "figures/sh2rfssm/sh2rfssm.pptx",
      "drawio": "figures/sh2rfssm/sh2rfssm.drawio"
    },
    "palette": {
      "name": "蓝色编码与解码、紫色 Dropout 和浅黄放大区",
      "roles": [
        {
          "hex": "#DAE8FB",
          "role": "脉冲编码区"
        },
        {
          "hex": "#FFF2F2",
          "role": "状态空间块"
        },
        {
          "hex": "#FFDFDB",
          "role": "谐振层"
        },
        {
          "hex": "#E2D8E6",
          "role": "Dropout"
        },
        {
          "hex": "#CCE4FF",
          "role": "解码模块"
        },
        {
          "hex": "#E6FFCC",
          "role": "输入"
        },
        {
          "hex": "#FFFFCC",
          "role": "输出"
        },
        {
          "hex": "#000000",
          "role": "信号流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 53.639
        },
        {
          "hex": "#FFF2F2",
          "pct": 9.426
        },
        {
          "hex": "#F4F4F4",
          "pct": 3.96
        },
        {
          "hex": "#DAE8FB",
          "pct": 2.927
        },
        {
          "hex": "#E2D8E6",
          "pct": 1.832
        },
        {
          "hex": "#FFFFCC",
          "pct": 1.395
        },
        {
          "hex": "#000000",
          "pct": 1.334
        },
        {
          "hex": "#EDEDED",
          "pct": 1.282
        },
        {
          "hex": "#CCE4FF",
          "pct": 1.258
        },
        {
          "hex": "#E6FFCC",
          "pct": 1.23
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Description of SH2RFSSM model.",
    "page_link": "index.html#sh2rfssm",
    "copyright": "© 2026 Kartikay Agrawal, Vaishnavi Nagabhushana, Abhijeet Vikram, Vedant Sharma, Ayon Borthakur"
  },
  {
    "id": "polyflow",
    "name": "Overall framework of PolyFlow.",
    "title": "PolyFlow: Safe and Efficient Polytope-Constrained Flow Matching with Constraint Embedding and Projection-free Update",
    "year": 2026,
    "authors": "Jianming Ma, Qiyue Yang, Yang Zhang, Liyun Yan, Zhanxiang Cao, Yazhou Zhang, Yue Gao",
    "edition": "ICML 2026 · PMLR 306, pp. 85208–85237",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/ma26ar.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/ma26ar/ma26ar.pdf",
    "page": 5,
    "section": "§4 Method, §4.4 Practical Implementation, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "沿绿色主干自下向上读。黄色约束编码支路连接蓝色预测器，约束参数还直接送入方向预测器。",
    "function": "PolyFlow 由 DiT 输出无约束增量，融合约束后预测权重与方向，最后拼接两类增量。",
    "transfer": "移动预测器时保留融合分叉，方向预测器下方有两个独立输入端口。上标 unc 与 con 区分两组更新量。",
    "keywords": [
      "PolyFlow",
      "流匹配",
      "多面体约束",
      "射线",
      "DiT",
      "约束编码"
    ],
    "changes": "按三分区重绘编码与预测模块，恢复条件合流、约束旁路和拼接顺序。上下标使用可编辑文字。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 50,
      "texts": 35,
      "drawio_edges": 18,
      "ppt_attached": 18,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/polyflow/thumb.png",
      "reference": "figures/polyflow/reference.png",
      "ppt": "figures/polyflow/ppt.png",
      "drawing": "figures/polyflow/drawio.png",
      "pptx": "figures/polyflow/polyflow.pptx",
      "drawio": "figures/polyflow/polyflow.drawio"
    },
    "palette": {
      "name": "浅绿主干、浅黄约束编码与浅蓝射线预测",
      "roles": [
        {
          "hex": "#E2F0D9",
          "role": "标准流匹配"
        },
        {
          "hex": "#FFF2CC",
          "role": "约束编码与融合"
        },
        {
          "hex": "#DEEBF7",
          "role": "射线预测器"
        },
        {
          "hex": "#C9C9C9",
          "role": "分区虚线"
        },
        {
          "hex": "#000000",
          "role": "公式和数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 78.696
        },
        {
          "hex": "#E2F0D9",
          "pct": 6.006
        },
        {
          "hex": "#FFF2CC",
          "pct": 4.307
        },
        {
          "hex": "#DEEBF7",
          "pct": 3.923
        },
        {
          "hex": "#000000",
          "pct": 1.912
        },
        {
          "hex": "#C9C9C9",
          "pct": 1.118
        },
        {
          "hex": "#70AD47",
          "pct": 0.623
        },
        {
          "hex": "#FFC000",
          "pct": 0.446
        },
        {
          "hex": "#5B9BD5",
          "pct": 0.407
        },
        {
          "hex": "#464646",
          "pct": 0.081
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overall framework of PolyFlow.",
    "page_link": "index.html#polyflow",
    "copyright": "© 2026 Jianming Ma, Qiyue Yang, Yang Zhang, Liyun Yan, Zhanxiang Cao, Yazhou Zhang, Yue Gao"
  },
  {
    "id": "prefetch",
    "name": "The architecture decoupling generation and retrieval.",
    "title": "Predictive Prefetching for Retrieval-Augmented Generation",
    "year": 2026,
    "authors": "Wuyang Zhang, Shichao Pei",
    "edition": "ICML 2026 · PMLR 306, pp. 158045–158079",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/zhang26eu.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/zhang26eu/zhang26eu.pdf",
    "page": 4,
    "section": "§4 Methodology, §§4.1–4.4, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左列依次判断检索需求、上下文和查询。右侧灰色虚线区内，检索引擎写入缓存，并将结果交给质量估计模块。",
    "function": "预测器根据生成信号决定是否触发检索。上下文就绪时发出查询，生成端可直接读取异步缓存。",
    "transfer": "缓存和监测器之间保留双向箭头。继续生成与缓存复用分别连回生成端，红括号对应在线学习。",
    "keywords": [
      "RAG",
      "预测预取",
      "异步检索",
      "上下文监测",
      "结果缓存",
      "在线学习"
    ],
    "changes": "按模块底色重绘，保留红色在线学习括号、两个回流端口和共享缓存双向箭头。用实色替代原图压缩纹理。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 32,
      "texts": 22,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/prefetch/thumb.png",
      "reference": "figures/prefetch/reference.png",
      "ppt": "figures/prefetch/ppt.png",
      "drawing": "figures/prefetch/drawio.png",
      "pptx": "figures/prefetch/prefetch.pptx",
      "drawio": "figures/prefetch/prefetch.drawio"
    },
    "palette": {
      "name": "浅蓝预测、浅紫查询、浅橙缓存与红色在线学习",
      "roles": [
        {
          "hex": "#EEEEEC",
          "role": "生成主干"
        },
        {
          "hex": "#BDDBF7",
          "role": "检索预测"
        },
        {
          "hex": "#DBF3F7",
          "role": "上下文监测"
        },
        {
          "hex": "#DFBAE5",
          "role": "查询生成"
        },
        {
          "hex": "#FDDBAD",
          "role": "结果缓存"
        },
        {
          "hex": "#C8E2C5",
          "role": "检索引擎"
        },
        {
          "hex": "#FBCBC9",
          "role": "质量估计"
        },
        {
          "hex": "#E5E5E5",
          "role": "异步区域"
        },
        {
          "hex": "#000000",
          "role": "信号与决策"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 51.446
        },
        {
          "hex": "#EEEEEC",
          "pct": 1.052
        },
        {
          "hex": "#EDEDEB",
          "pct": 0.734
        },
        {
          "hex": "#E5E5E5",
          "pct": 0.683
        },
        {
          "hex": "#E5E5E3",
          "pct": 0.603
        },
        {
          "hex": "#E6E6E4",
          "pct": 0.568
        },
        {
          "hex": "#E6E6E6",
          "pct": 0.549
        },
        {
          "hex": "#EFEEEC",
          "pct": 0.536
        },
        {
          "hex": "#DBF3F7",
          "pct": 0.534
        },
        {
          "hex": "#EEEDEB",
          "pct": 0.505
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture decoupling generation and retrieval.",
    "page_link": "index.html#prefetch",
    "copyright": "© 2026 Wuyang Zhang, Shichao Pei"
  },
  {
    "id": "multi-island",
    "name": "Multi-island evolutionary architecture.",
    "title": "Evolving Interpretable Constitutions for Multi-Agent Coordination",
    "year": 2026,
    "authors": "Ujwal Kumar, Alice Saito, Hershraj Niranjani, Rayan Yessou, Phan Xuan Tan",
    "edition": "ICML 2026 · PMLR 306, pp. 61578–61601",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/kumar26f.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/kumar26f/kumar26f.pdf",
    "page": 5,
    "section": "§3.3.2 Multi-Island Architecture, Fig. 3",
    "figure": "3",
    "type": "算法机制图",
    "layout": "第一代高亮第二岛，第二代高亮第一岛。红色标出示例路径，其余分支为黑色。",
    "function": "三组规则集并行演化，每隔五轮迁移优胜者。图中以两代为例，右侧虚线表示迭代至 30 轮并选出 C*。",
    "transfer": "移动当前规则或第一代第二岛时，三条出边都应跟随。右侧虚线表示整体迭代，避免把它接在某一岛上。",
    "keywords": [
      "多智能体",
      "多岛演化",
      "规则优化",
      "并行搜索",
      "迁移"
    ],
    "changes": "重建六条分支和一条虚线，修正岛名、代次和规则集字号。调整红黑分支在共用起点处的叠放顺序。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 21,
      "texts": 13,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/multi-island/thumb.png",
      "reference": "figures/multi-island/reference.png",
      "ppt": "figures/multi-island/ppt.png",
      "drawing": "figures/multi-island/drawio.png",
      "pptx": "figures/multi-island/multi-island.pptx",
      "drawio": "figures/multi-island/multi-island.drawio"
    },
    "palette": {
      "name": "浅橙入选节点、红色演化路径和灰色代次",
      "roles": [
        {
          "hex": "#FDC6AE",
          "role": "当前选中的种群"
        },
        {
          "hex": "#CF4638",
          "role": "高亮路径和迭代虚线"
        },
        {
          "hex": "#635C55",
          "role": "代次文字"
        },
        {
          "hex": "#000000",
          "role": "其余种群、标签与分支"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 89.029
        },
        {
          "hex": "#FDC6AE",
          "pct": 2.677
        },
        {
          "hex": "#000000",
          "pct": 1.158
        },
        {
          "hex": "#CF4638",
          "pct": 0.727
        },
        {
          "hex": "#635C55",
          "pct": 0.208
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.159
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.12
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.082
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.068
        },
        {
          "hex": "#090909",
          "pct": 0.054
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Multi-island evolutionary architecture.",
    "page_link": "index.html#multi-island",
    "copyright": "© 2026 Ujwal Kumar, Alice Saito, Hershraj Niranjani, Rayan Yessou, Phan Xuan Tan"
  },
  {
    "id": "distractor-insertion",
    "name": "Distractor Insertion Flow Chart.",
    "title": "Beyond Benchmarks: Toward Causally Faithful Evaluation of Large Language Models",
    "year": 2026,
    "authors": "Zhengshuyuan Tian, Wanling Gao, Chuanxin Lan, Chenxi Wang, Lei Wang, Guoxin Kang, Zhengxin Yang, Yunyou Huang, Xuehai Hong, Jianfeng Zhan",
    "edition": "ICML 2026 · PMLR 306, pp. 120838–120872",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/tian26d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/tian26d/tian26d.pdf",
    "page": 23,
    "section": "Analogical: Distractor Insertion, Fig. 7",
    "figure": "7",
    "type": "技术路线图",
    "layout": "三行各自从输入分为问题与示例两路，再汇入语言模型。前两行给出问题，第三行还给出解题过程与答案。",
    "function": "语言模型根据给定问题与示例，分别插入与上下文无关、解释性或误导性的信息，用于检验评测结果是否受到冗余信息的影响。",
    "transfer": "每行先改黄色框内的内容，再改对应的紫色操作框。两条进入操作框的线共用终点，移动框时检查两条线的起点。",
    "keywords": [
      "大语言模型",
      "评测",
      "干扰信息",
      "冗余",
      "问题变换",
      "分支与汇合"
    ],
    "changes": "保留三行的输入条件及原始配色，收窄两侧空白。将圆角分支线改为可跟随节点的直角连接，调整示例行距和首行上支路的出口。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 37,
      "texts": 22,
      "drawio_edges": 15,
      "ppt_attached": 15,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/distractor-insertion/thumb.png",
      "reference": "figures/distractor-insertion/reference.png",
      "ppt": "figures/distractor-insertion/ppt.png",
      "drawing": "figures/distractor-insertion/drawio.png",
      "pptx": "figures/distractor-insertion/distractor-insertion.pptx",
      "drawio": "figures/distractor-insertion/distractor-insertion.drawio"
    },
    "palette": {
      "name": "浅绿输入输出、黄色问题与示例、淡紫模型操作",
      "roles": [
        {
          "hex": "#D5E8D4",
          "role": "输入与输出"
        },
        {
          "hex": "#FFD966",
          "role": "问题与示例"
        },
        {
          "hex": "#E6D0DE",
          "role": "语言模型插入冗余信息"
        },
        {
          "hex": "#000000",
          "role": "连线、轮廓及文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.221
        },
        {
          "hex": "#FFD966",
          "pct": 7.008
        },
        {
          "hex": "#E6D0DE",
          "pct": 3.775
        },
        {
          "hex": "#D5E8D4",
          "pct": 2.199
        },
        {
          "hex": "#000000",
          "pct": 0.26
        },
        {
          "hex": "#E5CFDD",
          "pct": 0.092
        },
        {
          "hex": "#050505",
          "pct": 0.082
        },
        {
          "hex": "#FED866",
          "pct": 0.054
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.044
        },
        {
          "hex": "#FDD765",
          "pct": 0.043
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Distractor Insertion Flow Chart.",
    "page_link": "index.html#distractor-insertion",
    "copyright": "© 2026 Zhengshuyuan Tian, Wanling Gao, Chuanxin Lan, Chenxi Wang, Lei Wang, Guoxin Kang, Zhengxin Yang, Yunyou Huang, Xuehai Hong, Jianfeng Zhan"
  },
  {
    "id": "numeric-substitution",
    "name": "Numeric Substitutions Flow Chart.",
    "title": "Beyond Benchmarks: Toward Causally Faithful Evaluation of Large Language Models",
    "year": 2026,
    "authors": "Zhengshuyuan Tian, Wanling Gao, Chuanxin Lan, Chenxi Wang, Lei Wang, Guoxin Kang, Zhengxin Yang, Yunyou Huang, Xuehai Hong, Jianfeng Zhan",
    "edition": "ICML 2026 · PMLR 306, pp. 120838–120872",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/tian26d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/tian26d/tian26d.pdf",
    "page": 24,
    "section": "Analogical: Numeric Substitutions, Fig. 8",
    "figure": "8",
    "type": "技术路线图",
    "layout": "公式库与知识点共同确定公式，和数值变量一起进入代码设计。硬编码检查不通过时退回设计，答案错误时修订代码并重试。",
    "function": "在保留题目解法的前提下替换数值。先提取公式和变量，用生成的代码核对原解，再采样新数值、生成新答案并校验改写后的题目。",
    "transfer": "可分别编辑公式库、变量、检查与执行框。移动修订框后检查上方两条 Retry(5x) 分别回到设计和执行，正确分支通向变量范围分析。",
    "keywords": [
      "大语言模型",
      "评测",
      "数值替换",
      "公式库",
      "采样",
      "代码验证"
    ],
    "changes": "恢复公式库的弧形轮廓、三条反馈回路及正确和错误分支。调整文字间距，将重试标记作为独立可编辑组，保持原始配色。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 54,
      "texts": 33,
      "drawio_edges": 25,
      "ppt_attached": 25,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/numeric-substitution/thumb.png",
      "reference": "figures/numeric-substitution/reference.png",
      "ppt": "figures/numeric-substitution/ppt.png",
      "drawing": "figures/numeric-substitution/drawio.png",
      "pptx": "figures/numeric-substitution/numeric-substitution.pptx",
      "drawio": "figures/numeric-substitution/numeric-substitution.drawio"
    },
    "palette": {
      "name": "黄色标出问题及变量，紫色表示模型操作，蓝色表示执行和采样，橙色标识公式库，浅绿标出输入输出",
      "roles": [
        {
          "hex": "#D5E8D4",
          "role": "入口与出口"
        },
        {
          "hex": "#FFD966",
          "role": "问题、公式和变量"
        },
        {
          "hex": "#E6D0DE",
          "role": "语言模型操作"
        },
        {
          "hex": "#A9C4EB",
          "role": "执行、采样和答案生成"
        },
        {
          "hex": "#FFCE9F",
          "role": "公式库"
        },
        {
          "hex": "#000000",
          "role": "文字与连接"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 66.409
        },
        {
          "hex": "#E6D0DE",
          "pct": 9.559
        },
        {
          "hex": "#FFD966",
          "pct": 5.016
        },
        {
          "hex": "#A9C4EB",
          "pct": 3.861
        },
        {
          "hex": "#FFCE9F",
          "pct": 1.021
        },
        {
          "hex": "#D5E8D4",
          "pct": 0.837
        },
        {
          "hex": "#3A3A3A",
          "pct": 0.294
        },
        {
          "hex": "#DCDCDC",
          "pct": 0.206
        },
        {
          "hex": "#5C5C5C",
          "pct": 0.203
        },
        {
          "hex": "#F3F3F3",
          "pct": 0.195
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Numeric Substitutions Flow Chart.",
    "page_link": "index.html#numeric-substitution",
    "copyright": "© 2026 Zhengshuyuan Tian, Wanling Gao, Chuanxin Lan, Chenxi Wang, Lei Wang, Guoxin Kang, Zhengxin Yang, Yunyou Huang, Xuehai Hong, Jianfeng Zhan"
  },
  {
    "id": "concept-conversion",
    "name": "Converting MoE to ConceptMoE.",
    "title": "ConceptMoE: Adaptive Token-to-Concept Compression for Implicit Compute Allocation",
    "year": 2026,
    "authors": "Zihao Huang, Jundong Zhou, Xingwei Qu, Qiyang Min, Ge Zhang",
    "edition": "ICML 2026 · PMLR 306, pp. 48542–48560",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/huang26cl.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/huang26cl/huang26cl.pdf",
    "page": 7,
    "section": "4.3. Train from CT, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "蓝色块是已有网络层。第 4 层后经上方跳接到加号，解块后另向最后四层送入用于联合解码的 QKV 投影。",
    "function": "说明如何把已有的 MoE 改造为 ConceptMoE。相邻词元先合并为概念，经过中间层计算再恢复到词元级，与前端特征相加。",
    "transfer": "修改层数时同步更新 L-4 到 L 的编号。移动解块模块后核对加法入口，保留前四层至加法节点的旁路及下方四个投影入口。",
    "keywords": [
      "混合专家",
      "模型转换",
      "分块",
      "解块",
      "跳接",
      "联合解码"
    ],
    "changes": "保留主干、省略点、分块与解块颜色，去掉装饰阴影，调宽层号框，将四条上行分支和顶部跳接绑定到可编辑节点。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 39,
      "texts": 16,
      "drawio_edges": 21,
      "ppt_attached": 21,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/concept-conversion/thumb.png",
      "reference": "figures/concept-conversion/reference.png",
      "ppt": "figures/concept-conversion/ppt.png",
      "drawing": "figures/concept-conversion/drawio.png",
      "pptx": "figures/concept-conversion/concept-conversion.pptx",
      "drawio": "figures/concept-conversion/concept-conversion.drawio"
    },
    "palette": {
      "name": "浅蓝网络层、浅黄分块、浅绿解块、藏蓝边框、黑色连线",
      "roles": [
        {
          "hex": "#DAE3F3",
          "role": "原有 MoE 层"
        },
        {
          "hex": "#FFF2CC",
          "role": "分块模块"
        },
        {
          "hex": "#E2F0D9",
          "role": "解块模块"
        },
        {
          "hex": "#172B51",
          "role": "模块轮廓"
        },
        {
          "hex": "#000000",
          "role": "文字与信息流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 61.811
        },
        {
          "hex": "#DAE3F3",
          "pct": 16.785
        },
        {
          "hex": "#E2F0D9",
          "pct": 3.8
        },
        {
          "hex": "#FFF2CC",
          "pct": 3.564
        },
        {
          "hex": "#000000",
          "pct": 2.059
        },
        {
          "hex": "#172B51",
          "pct": 0.858
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.593
        },
        {
          "hex": "#434343",
          "pct": 0.355
        },
        {
          "hex": "#F5F5F5",
          "pct": 0.345
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.319
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Converting MoE to ConceptMoE.",
    "page_link": "index.html#concept-conversion",
    "copyright": "© 2026 Zihao Huang, Jundong Zhou, Xingwei Qu, Qiyang Min, Ge Zhang"
  },
  {
    "id": "vrwkv-placements",
    "name": "VRWKV placement strategies at deep stages.",
    "title": "Physically-Guided Data-Space Rectified Flow for Precipitation Nowcasting",
    "year": 2026,
    "authors": "Wenjie Luo, Chaorong Li, Chuanhu Deng, Zhuo Wang",
    "edition": "ICML 2026 · PMLR 306, pp. 82459–82490",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/luo26l.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/luo26l/luo26l.pdf",
    "page": 17,
    "section": "VRWKV placement strategies at deep stages, Fig. 10",
    "figure": "10",
    "type": "模型结构图",
    "layout": "上排左侧是基线，右侧是串接。下排各级由 Kan 与 VRWKV 两路汇合到 Add&Norm，最后一级自下而上汇合。",
    "function": "对比降水临近预报模型在编码器末端、瓶颈和解码器首层的三种布置。图中分别展示未引入 VRWKV、逐级串接和两支并行汇合。",
    "transfer": "串接模块按层成组。替换并行分支时保留两条指向 Add&Norm 的箭头，修改重复次数时检查六处 × N。",
    "keywords": [
      "降水临近预报",
      "VRWKV",
      "Kan",
      "串联",
      "并联",
      "残差混合"
    ],
    "changes": "保留图中 Kan 拼写，恢复六处重复次数、层位斜体和三组并行汇合，调宽个别标签。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 123,
      "texts": 34,
      "drawio_edges": 22,
      "ppt_attached": 22,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/vrwkv-placements/thumb.png",
      "reference": "figures/vrwkv-placements/reference.png",
      "ppt": "figures/vrwkv-placements/ppt.png",
      "drawing": "figures/vrwkv-placements/drawio.png",
      "pptx": "figures/vrwkv-placements/vrwkv-placements.pptx",
      "drawio": "figures/vrwkv-placements/vrwkv-placements.drawio"
    },
    "palette": {
      "name": "浅蓝标识 Kan，浅橙标识 VRWKV，灰色标识相加与归一化，深灰表示连接",
      "roles": [
        {
          "hex": "#DBE9F6",
          "role": "Kan"
        },
        {
          "hex": "#FFE5D1",
          "role": "VRWKV"
        },
        {
          "hex": "#F2F2F2",
          "role": "Add&Norm"
        },
        {
          "hex": "#444444",
          "role": "流程与分隔"
        },
        {
          "hex": "#222222",
          "role": "标签"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.239
        },
        {
          "hex": "#DBE9F6",
          "pct": 4.413
        },
        {
          "hex": "#FFE5D1",
          "pct": 2.692
        },
        {
          "hex": "#F2F2F2",
          "pct": 1.584
        },
        {
          "hex": "#444444",
          "pct": 0.244
        },
        {
          "hex": "#222222",
          "pct": 0.177
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.123
        },
        {
          "hex": "#2C5AA0",
          "pct": 0.084
        },
        {
          "hex": "#000000",
          "pct": 0.075
        },
        {
          "hex": "#828282",
          "pct": 0.071
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "VRWKV placement strategies at deep stages.",
    "page_link": "index.html#vrwkv-placements",
    "copyright": "© 2026 Wenjie Luo, Chaorong Li, Chuanhu Deng, Zhuo Wang"
  },
  {
    "id": "faps-gating",
    "name": "Illustration of the frequency-aware gating module.",
    "title": "FaPS: A General and Fast Training Method for Diffusion Models",
    "year": 2026,
    "authors": "Xianglu Wang, Bangxian Han, Hu Ding",
    "edition": "ICML 2026 · PMLR 306, pp. 126534–126557",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/wang26bq.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26bq/wang26bq.pdf",
    "page": 5,
    "section": "3.1. Frequency-aware Gating, Fig. 3",
    "figure": "3",
    "type": "模块交互图",
    "layout": "从左到右是图像块、离散傅里叶变换和频域表示。图中加号概括了条件融合，正文式 (9) 将时间嵌入与频率表示拼接，再加位置嵌入。Transformer 与线性层给出评分。",
    "function": "FaPS 结合图像块的频率表示、位置与扩散时间步，计算图像块的选择概率。",
    "transfer": "可以替换上下条件框。改图像块下标时同步修改输入、频域表示和输出三处 k，保留频域表示到位置嵌入的分支。",
    "keywords": [
      "扩散模型",
      "图像块",
      "DFT",
      "频率门控",
      "时间嵌入",
      "采样"
    ],
    "changes": "将渐变 DFT 箭头改为金色实线连接，保留竖排可编辑标签、三组向内括号和独立下标，略微加宽公式及加号。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 61,
      "texts": 19,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/faps-gating/thumb.png",
      "reference": "figures/faps-gating/reference.png",
      "ppt": "figures/faps-gating/ppt.png",
      "drawing": "figures/faps-gating/drawio.png",
      "pptx": "figures/faps-gating/faps-gating.pptx",
      "drawio": "figures/faps-gating/faps-gating.drawio"
    },
    "palette": {
      "name": "浅粉色标识门控范围，绿色标识嵌入与网络层，浅黄标识时间步，黑色标识公式",
      "roles": [
        {
          "hex": "#FADBDF",
          "role": "门控范围"
        },
        {
          "hex": "#C8E5B3",
          "role": "嵌入与网络层"
        },
        {
          "hex": "#FFF2CA",
          "role": "时间步"
        },
        {
          "hex": "#588E32",
          "role": "模块边框"
        },
        {
          "hex": "#B68C02",
          "role": "时间步轮廓"
        },
        {
          "hex": "#000000",
          "role": "标签与连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 52.083
        },
        {
          "hex": "#FADBDF",
          "pct": 25.709
        },
        {
          "hex": "#C8E5B3",
          "pct": 7.928
        },
        {
          "hex": "#FFF2CA",
          "pct": 2.826
        },
        {
          "hex": "#000000",
          "pct": 2.047
        },
        {
          "hex": "#B68C02",
          "pct": 0.216
        },
        {
          "hex": "#010101",
          "pct": 0.161
        },
        {
          "hex": "#588E32",
          "pct": 0.154
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.15
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.126
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the frequency-aware gating module.",
    "page_link": "index.html#faps-gating",
    "copyright": "© 2026 Xianglu Wang, Bangxian Han, Hu Ding"
  },
  {
    "id": "aie-tracking",
    "name": "The structure of AIE, which uses confidence for adaptive search and a module for temporal regularization.",
    "title": "Beyond Detection: A Structure-Aware Framework for Scene Text Tracking",
    "year": 2026,
    "authors": "Chenmin Yu, Liu Yu, Daiqing Wu, Gengluo Li, Zeyu Chen, Yu Zhou",
    "edition": "ICML 2026 · PMLR 306, pp. 151519–151538",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/yu26bk.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/yu26bk/yu26bk.pdf",
    "page": 5,
    "section": "3.3. Adaptive Inference Engine, Fig. 3",
    "figure": "3",
    "type": "技术路线图",
    "layout": "判定为 True 时沿下支路进行多尺度重跟踪，False 时沿右支路保留原始视觉框。两路在最佳视觉框汇合，下方将校正后的状态送回预测模块。",
    "function": "场景文字跟踪根据响应图置信度决定是否重新搜索，再结合预测状态与视觉中心平滑轨迹。",
    "transfer": "替换阈值时一并检查不等号和分支标签。保留最佳视觉框的三个底部接点，避免误将提取中心的出口接成输入。",
    "keywords": [
      "文字跟踪",
      "AIE",
      "置信度",
      "时序一致性",
      "多尺度搜索",
      "反馈回路"
    ],
    "changes": "剔除页眉线，恢复判定菱形、视觉框、置信度公式、独立上下标与时序反馈。微调箭头大小和虚线间隔。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 60,
      "texts": 47,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/aie-tracking/thumb.png",
      "reference": "figures/aie-tracking/reference.png",
      "ppt": "figures/aie-tracking/ppt.png",
      "drawing": "figures/aie-tracking/drawio.png",
      "pptx": "figures/aie-tracking/aie-tracking.pptx",
      "drawio": "figures/aie-tracking/aie-tracking.drawio"
    },
    "palette": {
      "name": "浅蓝与浅绿区分原始预测和时序校正，浅黄表示判断，青蓝和绿色分别表示视觉框和最终输出",
      "roles": [
        {
          "hex": "#E1EFD9",
          "role": "时序一致性"
        },
        {
          "hex": "#DEEBF7",
          "role": "原始预测"
        },
        {
          "hex": "#FFF6A4",
          "role": "置信度判断"
        },
        {
          "hex": "#00AFEF",
          "role": "视觉框"
        },
        {
          "hex": "#00AF50",
          "role": "最终输出"
        },
        {
          "hex": "#162C51",
          "role": "判断轮廓"
        },
        {
          "hex": "#000000",
          "role": "状态与连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 51.691
        },
        {
          "hex": "#E1EFD9",
          "pct": 19.071
        },
        {
          "hex": "#DEEBF7",
          "pct": 11.066
        },
        {
          "hex": "#000000",
          "pct": 4.938
        },
        {
          "hex": "#D9D9D9",
          "pct": 2.896
        },
        {
          "hex": "#FFF6A4",
          "pct": 2.67
        },
        {
          "hex": "#A6A6A6",
          "pct": 0.641
        },
        {
          "hex": "#00AFEF",
          "pct": 0.601
        },
        {
          "hex": "#162C51",
          "pct": 0.405
        },
        {
          "hex": "#00AF50",
          "pct": 0.267
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The structure of AIE, which uses confidence for adaptive search and a module for temporal regularization.",
    "page_link": "index.html#aie-tracking",
    "copyright": "© 2026 Chenmin Yu, Liu Yu, Daiqing Wu, Gengluo Li, Zeyu Chen, Yu Zhou"
  },
  {
    "id": "latent-states",
    "name": "Two-layer auto-regressive model architecture",
    "title": "Two-Layer Linear Auto-Regressive Models Estimate Latent States",
    "year": 2026,
    "authors": "Yahya Sattar, Sunmook Choi, Leo Maynard-Zhang, Yassir Jedra, Maryam Fazel, Sarah Dean",
    "edition": "ICML 2026 · PMLR 306, pp. 107863–107888",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/sattar26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/sattar26a/sattar26a.pdf",
    "page": 3,
    "section": "3.2. Auto-regressive Model, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "左括号内先列历史观测再列控制量。G₁ 和 G₂ 在宽度为 h 的隐层相接，右括号内为从 t 到 t+H−1 的预测。图下方分列输入和输出维度。",
    "function": "两层线性自回归模型将过去 L 步观测及控制量映射到隐层，预测未来 H 步的输出。",
    "transfer": "修改观察窗 L 或预测跨度 H 时同步修改下方维度。可按组移动历史、预测和映射层。两个梯形的内边须保持等高并对齐。",
    "keywords": [
      "线性系统",
      "自回归",
      "隐状态",
      "历史窗口",
      "多步预测",
      "矩阵"
    ],
    "changes": "去掉残缺页眉，按公式 3.3 和 3.4 核对输入顺序、上下标、预测帽标、上划线和隐层。恢复两个梯形和两对方括号，字距略有调整。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 45,
      "texts": 24,
      "drawio_edges": 4,
      "ppt_attached": 4,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/latent-states/thumb.png",
      "reference": "figures/latent-states/reference.png",
      "ppt": "figures/latent-states/ppt.png",
      "drawing": "figures/latent-states/drawio.png",
      "pptx": "figures/latent-states/latent-states.pptx",
      "drawio": "figures/latent-states/latent-states.drawio"
    },
    "palette": {
      "name": "浅灰表示两层线性映射，黑色标记向量、矩阵括号和尺寸，白底留出公式空间",
      "roles": [
        {
          "hex": "#EAEAEA",
          "role": "两层线性映射"
        },
        {
          "hex": "#000000",
          "role": "输入输出向量、维度和矩阵括号"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.758
        },
        {
          "hex": "#EAEAEA",
          "pct": 31.91
        },
        {
          "hex": "#000000",
          "pct": 0.737
        },
        {
          "hex": "#292929",
          "pct": 0.102
        },
        {
          "hex": "#777777",
          "pct": 0.1
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.097
        },
        {
          "hex": "#E1E1E1",
          "pct": 0.092
        },
        {
          "hex": "#A5A5A5",
          "pct": 0.087
        },
        {
          "hex": "#262626",
          "pct": 0.076
        },
        {
          "hex": "#B3B3B3",
          "pct": 0.074
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Two-layer auto-regressive model architecture",
    "page_link": "index.html#latent-states",
    "copyright": "© 2026 Yahya Sattar, Sunmook Choi, Leo Maynard-Zhang, Yassir Jedra, Maryam Fazel, Sarah Dean"
  },
  {
    "id": "warmserve",
    "name": "WarmServe system architecture.",
    "title": "WarmServe: Enabling One-for-Many GPU Prewarming for Multi-LLM Serving",
    "year": 2026,
    "authors": "Chiheng Lou, Sheng Qi, Rui Kang, Yong Zhang, Chen Sun, Pengcheng Wang, Xuanzhe Liu, Xin Jin",
    "edition": "ICML 2026 · PMLR 306, pp. 80688–80704",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/lou26f.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/lou26f/lou26f.pdf",
    "page": 4,
    "section": "3. Method, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "上方管理器根据历史调用量预测负载并决定模型部署。下方按空闲、通用和专用工作节点分列。专用节点预热 D 后释放至通用节点，再预热 E。",
    "function": "WarmServe 利用调用历史预测负载，为多个语言模型预热显存并在不同工作节点之间切换。",
    "transfer": "可按行替换模型名。保留专用区的缓存和预热槽位，检查释放箭头向左、再次预热箭头向上。橙色底栏表示共用的显存切换机制。",
    "keywords": [
      "系统架构",
      "大语言模型",
      "GPU",
      "预热",
      "显存管理",
      "KV 缓存"
    ],
    "changes": "重绘调用历史、部署模块、三类节点和显存槽，修正标题边框和 KV Cache 换行，恢复 7 条带方向的连接。虚线间隔与箭头样式略有调整。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 73,
      "texts": 34,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/warmserve/thumb.png",
      "reference": "figures/warmserve/reference.png",
      "ppt": "figures/warmserve/ppt.png",
      "drawing": "figures/warmserve/drawio.png",
      "pptx": "figures/warmserve/warmserve.pptx",
      "drawio": "figures/warmserve/warmserve.drawio"
    },
    "palette": {
      "name": "浅蓝为管理模块，蓝色为预热权重，灰色为缓存和历史记录，橙色区分专用模型与显存切换",
      "roles": [
        {
          "hex": "#BDD7ED",
          "role": "管理与部署"
        },
        {
          "hex": "#AFABAB",
          "role": "历史调用"
        },
        {
          "hex": "#8EAADC",
          "role": "预热权重"
        },
        {
          "hex": "#F3B183",
          "role": "专用模型"
        },
        {
          "hex": "#BFBFBF",
          "role": "键值缓存"
        },
        {
          "hex": "#ED7D31",
          "role": "显存切换"
        },
        {
          "hex": "#172B51",
          "role": "工作节点外框"
        },
        {
          "hex": "#000000",
          "role": "文字和调度箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 61.814
        },
        {
          "hex": "#ED7D31",
          "pct": 7.894
        },
        {
          "hex": "#BDD7ED",
          "pct": 7.035
        },
        {
          "hex": "#000000",
          "pct": 5.516
        },
        {
          "hex": "#8EAADC",
          "pct": 2.873
        },
        {
          "hex": "#172B51",
          "pct": 2.147
        },
        {
          "hex": "#BFBFBF",
          "pct": 1.791
        },
        {
          "hex": "#AFABAB",
          "pct": 1.563
        },
        {
          "hex": "#F3B183",
          "pct": 0.655
        },
        {
          "hex": "#D0D4DC",
          "pct": 0.214
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "WarmServe system architecture.",
    "page_link": "index.html#warmserve",
    "copyright": "© 2026 Chiheng Lou, Sheng Qi, Rui Kang, Yong Zhang, Chen Sun, Pengcheng Wang, Xuanzhe Liu, Xin Jin"
  },
  {
    "id": "rowwise-ffn",
    "name": "A single block in the transformer architecture, consisting of a single head of linear attention followed by a one-layer feed-forward neural network applied identically to every row.",
    "title": "Efficient and Minimax Optimal In-context Nonparametric Regression with Transformers",
    "year": 2026,
    "authors": "Michelle Ching, Ioana Popescu, Nico Smith, Tianyi Ma, William G. Underwood, Richard J. Samworth",
    "edition": "ICML 2026 · PMLR 306, pp. 19581–19610",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/ching26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/ching26a/ching26a.pdf",
    "page": 4,
    "section": "2.3. Transformer Class, Fig. 4",
    "figure": "4",
    "type": "模型结构图",
    "layout": "外框圈出一个块。注意力输出沿左侧竖线分发，右侧竖线汇合。三个 FFN 框与中间的省略号表示逐行复用。",
    "function": "一个变换器块先通过单头线性注意力处理序列，再对每一行应用同一个单层前馈网络。",
    "transfer": "替换 FFN 名称时同步改三个框。若扩展行数，将两侧的分支和汇合线同时延长，保持左右落点与各行中心对齐。",
    "keywords": [
      "线性注意力",
      "前馈网络",
      "Transformer",
      "逐行处理",
      "上下文学习"
    ],
    "changes": "剔除上段正文，重绘单头注意力、并行前馈网络和省略行。用可移动的附着线代替原图圆弧分叉，保留两侧间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 28,
      "texts": 8,
      "drawio_edges": 17,
      "ppt_attached": 17,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/rowwise-ffn/thumb.png",
      "reference": "figures/rowwise-ffn/reference.png",
      "ppt": "figures/rowwise-ffn/ppt.png",
      "drawing": "figures/rowwise-ffn/drawio.png",
      "pptx": "figures/rowwise-ffn/rowwise-ffn.pptx",
      "drawio": "figures/rowwise-ffn/rowwise-ffn.drawio"
    },
    "palette": {
      "name": "黑色框线区分层与分支，白底突出行间间距",
      "roles": [
        {
          "hex": "#000000",
          "role": "注意力、逐行前馈层、边框和数据流"
        },
        {
          "hex": "#FFFFFF",
          "role": "模块内部和图面留白"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 94.592
        },
        {
          "hex": "#000000",
          "pct": 4.255
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.092
        },
        {
          "hex": "#656565",
          "pct": 0.078
        },
        {
          "hex": "#888888",
          "pct": 0.069
        },
        {
          "hex": "#2C2C2C",
          "pct": 0.052
        },
        {
          "hex": "#A5A5A5",
          "pct": 0.05
        },
        {
          "hex": "#E1E1E1",
          "pct": 0.04
        },
        {
          "hex": "#D2D2D2",
          "pct": 0.035
        },
        {
          "hex": "#595959",
          "pct": 0.035
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A single block in the transformer architecture, consisting of a single head of linear attention followed by a one-layer feed-forward neural network applied identically to every row.",
    "page_link": "index.html#rowwise-ffn",
    "copyright": "© 2026 Michelle Ching, Ioana Popescu, Nico Smith, Tianyi Ma, William G. Underwood, Richard J. Samworth"
  },
  {
    "id": "regression-plates",
    "name": "Plate diagram showing the data generating mechanism of our in-context nonparametric regression problem.",
    "title": "Efficient and Minimax Optimal In-context Nonparametric Regression with Transformers",
    "year": 2026,
    "authors": "Michelle Ching, Ioana Popescu, Nico Smith, Tianyi Ma, William G. Underwood, Richard J. Samworth",
    "edition": "ICML 2026 · PMLR 306, pp. 19581–19610",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/ching26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/ching26a/ching26a.pdf",
    "page": 3,
    "section": "2.1. Data Generating Mechanism, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "外层 γ 对应不同预训练序列，内层 i 对应每个序列的 n + 1 个样本。样本的协变量、误差与序列共享的回归函数共同决定响应。",
    "function": "嵌套板图展示上下文非参数回归的数据生成过程。每个预训练序列抽取一个回归函数，逐样本生成协变量、误差和响应。",
    "transfer": "两个分布放在重复区域之外。改成其他分层模型时，先确定共享变量所在的层级，再修改变量与相应索引。",
    "keywords": [
      "非参数回归",
      "数据生成",
      "概率图模型",
      "板表示法",
      "上下文学习"
    ],
    "changes": "恢复花体分布下标、希腊字母、任务上标与样本下标，补全原图注并重绘两级边框和六条依赖线。字体和箭头略有调整。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 40,
      "texts": 20,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/regression-plates/thumb.png",
      "reference": "figures/regression-plates/reference.png",
      "ppt": "figures/regression-plates/ppt.png",
      "drawing": "figures/regression-plates/drawio.png",
      "pptx": "figures/regression-plates/regression-plates.pptx",
      "drawio": "figures/regression-plates/regression-plates.drawio"
    },
    "palette": {
      "name": "黑色标记变量、索引域及依赖，白底区分重复区域内的节点",
      "roles": [
        {
          "hex": "#000000",
          "role": "分布、随机变量、嵌套边框和依赖箭头"
        },
        {
          "hex": "#FFFFFF",
          "role": "变量内部与背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 93.172
        },
        {
          "hex": "#000000",
          "pct": 3.127
        },
        {
          "hex": "#595959",
          "pct": 0.203
        },
        {
          "hex": "#888888",
          "pct": 0.186
        },
        {
          "hex": "#434343",
          "pct": 0.186
        },
        {
          "hex": "#545454",
          "pct": 0.172
        },
        {
          "hex": "#767676",
          "pct": 0.17
        },
        {
          "hex": "#777777",
          "pct": 0.145
        },
        {
          "hex": "#0E0E0E",
          "pct": 0.133
        },
        {
          "hex": "#C3C3C3",
          "pct": 0.133
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Plate diagram showing the data generating mechanism of our in-context nonparametric regression problem.",
    "page_link": "index.html#regression-plates",
    "copyright": "© 2026 Michelle Ching, Ioana Popescu, Nico Smith, Tianyi Ma, William G. Underwood, Richard J. Samworth"
  },
  {
    "id": "tokenizer-pair",
    "name": "Encoder–decoder architecture design.",
    "title": "VideoMAETok: Boosting Video Diffusion Models via Masked Autoencoders as Tokenizers",
    "year": 2026,
    "authors": "Zhan Tong, Tinne Tuytelaars",
    "edition": "ICML 2026 · PMLR 306, pp. 121691–121705",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/tong26i.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/tong26i/tong26i.pdf",
    "page": 4,
    "section": "3.3. VideoMAETok, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "上下两排保持输入、编码和解码的次序。框高表示两端的相对容量，虚线右侧列出对应任务。",
    "function": "比较两种视频编码器与解码器的容量分配。上排为侧重分类和动作理解的 MAE，下排为侧重重建与生成的 VideoMAETok。",
    "transfer": "比较其他编码器和解码器时，在同一尺度下调整框高。保留并排的任务列表，便于区分模型用途。",
    "keywords": [
      "视频生成",
      "掩码自编码器",
      "VideoMAETok",
      "视频重建",
      "编码器与解码器"
    ],
    "changes": "从论文同页重取完整图幅，去除正文。恢复两排容量对比、任务列表和六条数据流箭头，重排字体及右侧留白。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 48,
      "texts": 12,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/tokenizer-pair/thumb.png",
      "reference": "figures/tokenizer-pair/reference.png",
      "ppt": "figures/tokenizer-pair/ppt.png",
      "drawing": "figures/tokenizer-pair/drawio.png",
      "pptx": "figures/tokenizer-pair/tokenizer-pair.pptx",
      "drawio": "figures/tokenizer-pair/tokenizer-pair.drawio"
    },
    "palette": {
      "name": "两组浅蓝和浅橙分别对应编码器、解码器，黑色标出任务和流向",
      "roles": [
        {
          "hex": "#9EC3E8",
          "role": "上排的大编码器"
        },
        {
          "hex": "#F7BE99",
          "role": "上排的小解码器"
        },
        {
          "hex": "#9EC3E7",
          "role": "下排的小编码器"
        },
        {
          "hex": "#F5BE97",
          "role": "下排的大解码器"
        },
        {
          "hex": "#000000",
          "role": "数据流、任务名称和边框"
        },
        {
          "hex": "#FFFFFF",
          "role": "任务框和背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.952
        },
        {
          "hex": "#9EC3E8",
          "pct": 4.417
        },
        {
          "hex": "#F5BE97",
          "pct": 4.408
        },
        {
          "hex": "#000000",
          "pct": 2.346
        },
        {
          "hex": "#9EC3E7",
          "pct": 2.177
        },
        {
          "hex": "#F7BE99",
          "pct": 2.169
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.155
        },
        {
          "hex": "#999999",
          "pct": 0.153
        },
        {
          "hex": "#7E7E7E",
          "pct": 0.136
        },
        {
          "hex": "#767676",
          "pct": 0.106
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Encoder–decoder architecture design.",
    "page_link": "index.html#tokenizer-pair",
    "copyright": "© 2026 Zhan Tong, Tinne Tuytelaars"
  },
  {
    "id": "projection-bypass",
    "name": "The SSL pipeline with a projection head.",
    "title": "The Geometry of Projection Heads: Conditioning, Invariance, and Collapse",
    "year": 2026,
    "authors": "Faris Chaudhry",
    "edition": "ICML 2026 · PMLR 306, pp. 13184–13212",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/chaudhry26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/chaudhry26a/chaudhry26a.pdf",
    "page": 3,
    "section": "2. Problem Setup and Notation, Fig. 1",
    "figure": "1",
    "type": "模块交互图",
    "layout": "实线从输入指向表征、投影和自监督目标。虚线从表征节点下方绕回左侧下游任务，灰色箭头表示输入增强。",
    "function": "自监督预训练时，增强输入经骨干网络生成表征，再通过投影头计算目标。下游任务直接使用投影前的表征。",
    "transfer": "替换骨干和投影头时保持下游虚线连接到表征节点。修改公式时一并核对网络参数和增强变量的下标。",
    "keywords": [
      "自监督学习",
      "投影头",
      "表征学习",
      "数据增强",
      "下游迁移"
    ],
    "changes": "恢复花体空间符号、可编辑的参数下标、目标虚线圈和下游虚线箭头。调开表征公式与骨干网络标签，调整曲线弯度。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 36,
      "texts": 29,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/projection-bypass/thumb.png",
      "reference": "figures/projection-bypass/reference.png",
      "ppt": "figures/projection-bypass/ppt.png",
      "drawing": "figures/projection-bypass/drawio.png",
      "pptx": "figures/projection-bypass/projection-bypass.pptx",
      "drawio": "figures/projection-bypass/projection-bypass.drawio"
    },
    "palette": {
      "name": "黑色标记训练和迁移路径，灰色表示增强，白底留出公式空间",
      "roles": [
        {
          "hex": "#000000",
          "role": "预训练主路径和下游表征旁路"
        },
        {
          "hex": "#7F7F7F",
          "role": "输入增强及采样分布"
        },
        {
          "hex": "#FFFFFF",
          "role": "空间节点与图面背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 92.442
        },
        {
          "hex": "#000000",
          "pct": 1.954
        },
        {
          "hex": "#434343",
          "pct": 0.118
        },
        {
          "hex": "#212121",
          "pct": 0.113
        },
        {
          "hex": "#7F7F7F",
          "pct": 0.098
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.084
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.065
        },
        {
          "hex": "#121212",
          "pct": 0.061
        },
        {
          "hex": "#DBDBDB",
          "pct": 0.057
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.054
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The SSL pipeline with a projection head.",
    "page_link": "index.html#projection-bypass",
    "copyright": "© 2026 Faris Chaudhry"
  },
  {
    "id": "treatment-paths",
    "name": "Detailed Architecture of Multi-Treatment CausalEGM.",
    "title": "Causal Representation Learning with Optimal Compression under Complex Treatments",
    "year": 2026,
    "authors": "Wanting Liang, Haoang Chi, Zhiheng Zhang",
    "edition": "ICML 2026 · PMLR 306, pp. 73142–73170",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/liang26f.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/liang26f/liang26f.pdf",
    "page": 19,
    "section": "5.1 and Appendix D.2. Multi-Treatment CausalEGM, Fig. 4",
    "figure": "4",
    "type": "模型结构图",
    "layout": "两栏均从潜变量经生成器向下展开。两条弧线各自把本栏的 Z_c 直接送入结果网络，右栏额外标出嵌入 e_t。",
    "function": "对照二元处理和多元处理的 CausalEGM。多元分支使用 Softmax 和嵌入层，将离散处理映射成供结果网络使用的向量。",
    "transfer": "改成其他处理集合时，同步替换激活函数和处理取值范围。保留两条独立的混杂变量路径，避免把处理嵌入接到另一栏。",
    "keywords": [
      "因果推断",
      "多元处理",
      "CausalEGM",
      "嵌入层",
      "因果表征学习"
    ],
    "changes": "重建两列和两条跨层曲线，移开覆盖左栏公式的原图曲线。保留原图两处 TT 写法、潜变量下标和红色说明，分隔线可独立编辑。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 61,
      "texts": 46,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/treatment-paths/thumb.png",
      "reference": "figures/treatment-paths/reference.png",
      "ppt": "figures/treatment-paths/ppt.png",
      "drawing": "figures/treatment-paths/drawio.png",
      "pptx": "figures/treatment-paths/treatment-paths.pptx",
      "drawio": "figures/treatment-paths/treatment-paths.drawio"
    },
    "palette": {
      "name": "浅黄和浅绿区分激活函数，粉色标嵌入层，淡紫标处理与结果，红字说明嵌入用途",
      "roles": [
        {
          "hex": "#000000",
          "role": "模块文字、框线与因果路径"
        },
        {
          "hex": "#FFFFFF",
          "role": "背景、生成器和结果网络"
        },
        {
          "hex": "#F2F2F2",
          "role": "潜变量"
        },
        {
          "hex": "#FFFDE8",
          "role": "二元处理的 Sigmoid"
        },
        {
          "hex": "#E5FFE5",
          "role": "多元处理的 Softmax"
        },
        {
          "hex": "#E5E5FF",
          "role": "处理变量与结果"
        },
        {
          "hex": "#FFE5E5",
          "role": "嵌入层"
        },
        {
          "hex": "#FF0000",
          "role": "新增嵌入的作用说明"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 87.499
        },
        {
          "hex": "#E5E5FF",
          "pct": 4.577
        },
        {
          "hex": "#F2F2F2",
          "pct": 0.959
        },
        {
          "hex": "#E5FFE5",
          "pct": 0.863
        },
        {
          "hex": "#FFFDE8",
          "pct": 0.856
        },
        {
          "hex": "#FFE5E5",
          "pct": 0.781
        },
        {
          "hex": "#000000",
          "pct": 0.302
        },
        {
          "hex": "#BBBBBB",
          "pct": 0.09
        },
        {
          "hex": "#4A4A4A",
          "pct": 0.086
        },
        {
          "hex": "#5D5D65",
          "pct": 0.084
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Detailed Architecture of Multi-Treatment CausalEGM.",
    "page_link": "index.html#treatment-paths",
    "copyright": "© 2026 Wanting Liang, Haoang Chi, Zhiheng Zhang"
  },
  {
    "id": "parpic",
    "name": "The ParPIC pipeline.",
    "title": "Parametrized Power-Iteration Clustering for Directed Graphs",
    "year": 2026,
    "authors": "Gwendal Debaussart-Joniec, Harry Sevi, Matthieu Jonckheere, Argyris Kalogeratos",
    "edition": "ICML 2026 · PMLR 306, pp. 23432–23455",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/debaussart-joniec26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/debaussart-joniec26a/debaussart-joniec26a.pdf",
    "page": 2,
    "section": "Fig. 1, p. 2. Method in Sections 3 and 3.4",
    "figure": "1",
    "type": "算法机制图",
    "layout": "从左到右依次是原始随机游走、可逆算子、迭代后的顶点表示和两个簇。每个矩阵有四行四列，左侧色条标明两个簇的颜色。",
    "function": "ParPIC 将有向图上的随机游走转换成可逆算子，选定扩散时间后做幂迭代，再对矩阵各行聚类。",
    "transfer": "更换算子时可逐格调整紫色深浅，行顺序应和两端的簇标记一致。改变扩散时间时同步更新指数和时间选择规则。",
    "keywords": [
      "有向图",
      "随机游走",
      "幂迭代",
      "图聚类",
      "ParPIC"
    ],
    "changes": "按原页重建 48 个矩阵格和 4 个聚类色块，恢复测度下标和时间上标。核对并补齐截断图注，调整箭头和字距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 93,
      "texts": 28,
      "drawio_edges": 3,
      "ppt_attached": 3,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/parpic/thumb.png",
      "reference": "figures/parpic/reference.png",
      "ppt": "figures/parpic/ppt.png",
      "drawing": "figures/parpic/drawio.png",
      "pptx": "figures/parpic/parpic.pptx",
      "drawio": "figures/parpic/parpic.drawio"
    },
    "palette": {
      "name": "紫色表示权重，蓝色与橙色对应两个簇，深灰标明操作方向",
      "roles": [
        {
          "hex": "#2C3335",
          "role": "迁移箭头和算子框"
        },
        {
          "hex": "#9945D8",
          "role": "高权重"
        },
        {
          "hex": "#AB66DF",
          "role": "中等权重"
        },
        {
          "hex": "#F2E7FF",
          "role": "低权重"
        },
        {
          "hex": "#F1F1F1",
          "role": "灰色矩阵格"
        },
        {
          "hex": "#062AC8",
          "role": "簇 1"
        },
        {
          "hex": "#F86C39",
          "role": "簇 2"
        },
        {
          "hex": "#636D72",
          "role": "矩阵和划分说明"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.966
        },
        {
          "hex": "#F1F1F1",
          "pct": 2.964
        },
        {
          "hex": "#9945D8",
          "pct": 2.437
        },
        {
          "hex": "#E4CEF8",
          "pct": 2.348
        },
        {
          "hex": "#2C3335",
          "pct": 2.052
        },
        {
          "hex": "#CFA7EF",
          "pct": 1.761
        },
        {
          "hex": "#A55CDD",
          "pct": 1.173
        },
        {
          "hex": "#F86C39",
          "pct": 0.768
        },
        {
          "hex": "#062AC8",
          "pct": 0.76
        },
        {
          "hex": "#AB66DF",
          "pct": 0.7
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The ParPIC pipeline.",
    "page_link": "index.html#parpic",
    "copyright": "© 2026 Gwendal Debaussart-Joniec, Harry Sevi, Matthieu Jonckheere, Argyris Kalogeratos"
  },
  {
    "id": "tree-mask",
    "name": "Illustration of the Tree Attention mechanism.",
    "title": "When RL Meets Adaptive Speculative Training: A Unified Training-Serving System",
    "year": 2026,
    "authors": "Junxiong Wang, Fengxiang Bie, Jisen Li, Zelei Shao, Qingyang Wu, Yinghui Liu, Yubo Wang, Avner May, Ben Athiwaratkun, Yineng Zhang, Shuaiwen Leon Song, Zhongzhu Zhou, Chenfeng Xu, Xiaoxia Wu",
    "edition": "ICML 2026 · PMLR 306, pp. 125051–125066",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/wang26j.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26j/wang26j.pdf",
    "page": 5,
    "section": "3.2. System Implementation, Efficient Tree Attention, Fig. 2",
    "figure": "2",
    "type": "算法机制图",
    "layout": "先沿粗线读出完整序列，再读其他分支。右侧矩阵两轴使用相同编号次序。行表示当前词元，列表示它可以访问的词元。",
    "function": "树注意力用一个掩码批量处理推测树。每个有编号的词元只能访问它自身及其祖先，其他分支的词元被屏蔽。",
    "transfer": "画其他推测树时，先确定节点的父子关系，再同步修改横纵轴及每行蓝格。红色草稿也参与掩码计算。",
    "keywords": [
      "树注意力",
      "因果掩码",
      "推测解码",
      "批量计算",
      "词元"
    ],
    "changes": "补齐纵轴序号并改为水平排字，恢复九个未编号目标、三个接受草稿、六个拒绝草稿和分支连线。逐格重建掩码并合并图注断词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 252,
      "texts": 45,
      "drawio_edges": 21,
      "ppt_attached": 21,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/tree-mask/thumb.png",
      "reference": "figures/tree-mask/reference.png",
      "ppt": "figures/tree-mask/ppt.png",
      "drawing": "figures/tree-mask/drawio.png",
      "pptx": "figures/tree-mask/tree-mask.pptx",
      "drawio": "figures/tree-mask/tree-mask.drawio"
    },
    "palette": {
      "name": "蓝色表示可访问位置，绿色和红色表示草稿取舍，灰色圆点表示目标词元",
      "roles": [
        {
          "hex": "#255391",
          "role": "每行允许关注的祖先和自身"
        },
        {
          "hex": "#EEEEEE",
          "role": "目标词元"
        },
        {
          "hex": "#6AA84F",
          "role": "接受的草稿词元"
        },
        {
          "hex": "#E06666",
          "role": "拒绝的草稿词元"
        },
        {
          "hex": "#000000",
          "role": "最终序列、序号与矩阵分界线"
        },
        {
          "hex": "#595959",
          "role": "图例和掩码标题"
        },
        {
          "hex": "#FFFFFF",
          "role": "屏蔽的矩阵格和背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 73.336
        },
        {
          "hex": "#255391",
          "pct": 10.64
        },
        {
          "hex": "#EEEEEE",
          "pct": 2.001
        },
        {
          "hex": "#E06666",
          "pct": 1.088
        },
        {
          "hex": "#FAFBFD",
          "pct": 0.995
        },
        {
          "hex": "#000000",
          "pct": 0.76
        },
        {
          "hex": "#6AA84F",
          "pct": 0.522
        },
        {
          "hex": "#595959",
          "pct": 0.421
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.269
        },
        {
          "hex": "#F7F7F7",
          "pct": 0.204
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the Tree Attention mechanism.",
    "page_link": "index.html#tree-mask",
    "copyright": "© 2026 Junxiong Wang, Fengxiang Bie, Jisen Li, Zelei Shao, Qingyang Wu, Yinghui Liu, Yubo Wang, Avner May, Ben Athiwaratkun, Yineng Zhang, Shuaiwen Leon Song, Zhongzhu Zhou, Chenfeng Xu, Xiaoxia Wu"
  },
  {
    "id": "fractal-flow",
    "name": "The overall architecture of Dynamic Fractal Mamba (DF-Mamba).",
    "title": "Dynamic Fractal Mamba: A Neural Renormalization Group Flow for Scale-Invariant Sequence Modeling",
    "year": 2026,
    "authors": "Shenglei Fang, Xianfang Sun, You Zhou",
    "edition": "ICML 2026 · PMLR 306, pp. 29318–29346",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/fang26p.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/fang26p/fang26p.pdf",
    "page": 3,
    "section": "3.2. The Recursive RG-Flow Architecture, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "左侧时间缩放器为四个可见层提供不同倍率。中间从上到下递归处理，右侧从下到上逐层融合。两处省略号代表未展开的层。",
    "function": "DF-Mamba 逐级放大时间步长并提取局部特征。由最粗层逐级反演尺度，最后将全局上下文和第 0 层特征送入门控融合。",
    "transfer": "增加层次时同时补上时间倍率、局部特征与对应上采样入口，保留末层折返和第 0 层直达融合的路径。",
    "keywords": [
      "DF-Mamba",
      "多尺度序列",
      "状态空间模型",
      "重整化群",
      "上采样"
    ],
    "changes": "恢复时间倍率和指数，重建四个可见层及省略段，补回最底层折返箭头与门控输入。调整虚线间距和多行文字。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 77,
      "texts": 48,
      "drawio_edges": 26,
      "ppt_attached": 26,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/fractal-flow/thumb.png",
      "reference": "figures/fractal-flow/reference.png",
      "ppt": "figures/fractal-flow/ppt.png",
      "drawing": "figures/fractal-flow/drawio.png",
      "pptx": "figures/fractal-flow/fractal-flow.pptx",
      "drawio": "figures/fractal-flow/fractal-flow.drawio"
    },
    "palette": {
      "name": "蓝灰表示递归区域，粉色标出局部特征，浅黄标出块自旋变换，紫色标出上采样",
      "roles": [
        {
          "hex": "#EEF4FB",
          "role": "递归层底框"
        },
        {
          "hex": "#CFD5E8",
          "role": "指数时间缩放器"
        },
        {
          "hex": "#D8F0F6",
          "role": "Mamba 和门控融合"
        },
        {
          "hex": "#F3DDE8",
          "role": "各层的局部特征"
        },
        {
          "hex": "#F6F4D6",
          "role": "块自旋变换"
        },
        {
          "hex": "#E5E2F8",
          "role": "尺度反演上采样"
        },
        {
          "hex": "#DFEDFA",
          "role": "全局上下文与输出"
        },
        {
          "hex": "#EBF5D8",
          "role": "模型输入"
        },
        {
          "hex": "#222222",
          "role": "有向连线与虚线跳连"
        },
        {
          "hex": "#000000",
          "role": "模块文字和倍率"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 57.579
        },
        {
          "hex": "#EEF4FB",
          "pct": 11.51
        },
        {
          "hex": "#CFD5E8",
          "pct": 9.89
        },
        {
          "hex": "#F3DDE8",
          "pct": 2.526
        },
        {
          "hex": "#DFEDFA",
          "pct": 2.271
        },
        {
          "hex": "#D8F0F6",
          "pct": 2.02
        },
        {
          "hex": "#E5E2F8",
          "pct": 1.717
        },
        {
          "hex": "#F6F4D6",
          "pct": 1.689
        },
        {
          "hex": "#000000",
          "pct": 0.989
        },
        {
          "hex": "#95AAD3",
          "pct": 0.51
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The overall architecture of Dynamic Fractal Mamba (DF-Mamba).",
    "page_link": "index.html#fractal-flow",
    "copyright": "© 2026 Shenglei Fang, Xianfang Sun, You Zhou"
  },
  {
    "id": "cam-alignment",
    "name": "The architecture of the Cross-Modal Alignment Module (CAM).",
    "title": "FUSE: Frequency-domain Unification and Spectral Energy Alignment for Multi-modal Object Re-Identification",
    "year": 2026,
    "authors": "Xuanhao Qi, Tom H. Luan, Yukang Zhang, Jinkai Zheng, Zhou Su, Shuwei Li, Lei Tan",
    "edition": "ICML 2026 · PMLR 306, pp. 100479–100490",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/qi26l.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/qi26l/qi26l.pdf",
    "page": 5,
    "section": "3.2. Cross-Modal Alignment Module (CAM), Fig. 3",
    "figure": "3",
    "type": "模块交互图",
    "layout": "从上到下看三个归一化分支。右侧跳连将 RGB 输入绕过注意力层，左侧跳连绕过前馈层。",
    "function": "近红外和热红外序列拼接后提供键和值，RGB 序列提供查询。多头交叉注意力对齐三路信息，产生 RGB 模态的表示。",
    "transfer": "替换目标模态时，同时交换查询、拼接输入、残差起点和输出下标。",
    "keywords": [
      "FUSE",
      "跨模态对齐",
      "交叉注意力",
      "残差连接",
      "红外"
    ],
    "changes": "去掉页眉，分离五个可编辑下标，调整拼接箭头和归一化层间距，重接左右残差支路，合并图注断词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 43,
      "texts": 23,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cam-alignment/thumb.png",
      "reference": "figures/cam-alignment/reference.png",
      "ppt": "figures/cam-alignment/ppt.png",
      "drawing": "figures/cam-alignment/drawio.png",
      "pptx": "figures/cam-alignment/cam-alignment.pptx",
      "drawio": "figures/cam-alignment/cam-alignment.drawio"
    },
    "palette": {
      "name": "紫色为输入，绿色为拼接，浅黄为归一化，浅橙为注意力，蓝色为前馈与输出，红色为相加",
      "roles": [
        {
          "hex": "#000000",
          "role": "文字与箭头"
        },
        {
          "hex": "#D4C5EC",
          "role": "三路输入"
        },
        {
          "hex": "#DAF4D4",
          "role": "红外序列拼接"
        },
        {
          "hex": "#FFF8E0",
          "role": "归一化与残差归一化"
        },
        {
          "hex": "#FAE4D4",
          "role": "交叉注意力"
        },
        {
          "hex": "#DEEBF6",
          "role": "前馈层"
        },
        {
          "hex": "#FCA6A6",
          "role": "残差相加"
        },
        {
          "hex": "#90AADB",
          "role": "对齐后的表示"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.924
        },
        {
          "hex": "#DEEBF6",
          "pct": 4.293
        },
        {
          "hex": "#FAE4D4",
          "pct": 4.115
        },
        {
          "hex": "#FFF8E0",
          "pct": 3.671
        },
        {
          "hex": "#FCA6A6",
          "pct": 2.201
        },
        {
          "hex": "#D4C5EC",
          "pct": 2.097
        },
        {
          "hex": "#000000",
          "pct": 1.537
        },
        {
          "hex": "#DAF4D4",
          "pct": 1.085
        },
        {
          "hex": "#90AADB",
          "pct": 0.681
        },
        {
          "hex": "#434343",
          "pct": 0.204
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of the Cross-Modal Alignment Module (CAM).",
    "page_link": "index.html#cam-alignment",
    "copyright": "© 2026 Xuanhao Qi, Tom H. Luan, Yukang Zhang, Jinkai Zheng, Zhou Su, Shuwei Li, Lei Tan"
  },
  {
    "id": "bpe-pipeline",
    "name": "A representative pipeline in modern LLM tokenization.",
    "title": "Incremental BPE Tokenization",
    "year": 2026,
    "authors": "Shenghu Jiang, Ruihao Gong",
    "edition": "ICML 2026 · PMLR 306, pp. 52312–52342",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/jiang26l.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/jiang26l/jiang26l.pdf",
    "page": 1,
    "section": "1. Introduction, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "每行从左向右读，折线将结果送入下一行左框。四行依次对应特殊词元切分、规范化、预分词和逐块 BPE。",
    "function": "展示常见语言模型的分词预处理顺序。论文的增量方法针对最后的逐块 BPE 环节。",
    "transfer": "替换预处理步骤时，保持右侧操作到下一行输入的返回路径，并用末框强调实际改动的环节。",
    "keywords": [
      "BPE",
      "分词",
      "预分词",
      "文本规范化",
      "增量处理"
    ],
    "changes": "重新排布四行八个步骤，补回三处可编辑跨行箭头，突出最后一步，修正图注断词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 17,
      "texts": 9,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/bpe-pipeline/thumb.png",
      "reference": "figures/bpe-pipeline/reference.png",
      "ppt": "figures/bpe-pipeline/ppt.png",
      "drawing": "figures/bpe-pipeline/drawio.png",
      "pptx": "figures/bpe-pipeline/bpe-pipeline.pptx",
      "drawio": "figures/bpe-pipeline/bpe-pipeline.drawio"
    },
    "palette": {
      "name": "灰色为阶段输入，浅紫为切分与规范化，浅橙为预分词，粉紫为逐块 BPE",
      "roles": [
        {
          "hex": "#000000",
          "role": "文字、箭头与轮廓"
        },
        {
          "hex": "#F8F8F8",
          "role": "各步输入"
        },
        {
          "hex": "#F2F2FF",
          "role": "切分和规范化"
        },
        {
          "hex": "#FFF2E5",
          "role": "预分词"
        },
        {
          "hex": "#F2E5F2",
          "role": "逐块 BPE"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 43.235
        },
        {
          "hex": "#F8F8F8",
          "pct": 18.697
        },
        {
          "hex": "#F2F2FF",
          "pct": 14.115
        },
        {
          "hex": "#FFF2E5",
          "pct": 6.979
        },
        {
          "hex": "#F2E5F2",
          "pct": 6.502
        },
        {
          "hex": "#000000",
          "pct": 3.76
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.408
        },
        {
          "hex": "#101010",
          "pct": 0.352
        },
        {
          "hex": "#323232",
          "pct": 0.297
        },
        {
          "hex": "#656565",
          "pct": 0.248
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A representative pipeline in modern LLM tokenization.",
    "page_link": "index.html#bpe-pipeline",
    "copyright": "© 2026 Shenghu Jiang, Ruihao Gong"
  },
  {
    "id": "dual-attention",
    "name": "Decoupled Self-Cross Attention.",
    "title": "Rays as Pixels: Learning A Joint Distribution of Videos and Camera Trajectories",
    "year": 2026,
    "authors": "Wonbong Jang, Shikun Liu, Soubhik Sanyal, Juan Camilo Perez, Kam Woh Ng, Sanskar Agrawal, Juan-Manuel Perez-Rua, Yiannis Douratsos, Tao Xiang",
    "edition": "ICML 2026 · PMLR 306, pp. 50718–50731",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/jang26f.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/jang26f/jang26f.pdf",
    "page": 6,
    "section": "3.4. Decoupled Self-Cross Attention, Fig. 4",
    "figure": "4",
    "type": "模块交互图",
    "layout": "上排读视频，下排读射线。竖框为查询，下方横框为键和值。沿每排上方长线找到残差相加点。",
    "function": "视频与射线分支各自执行自注意力，再以本分支的查询匹配另一分支的键和值。前馈层的结果与分支输入相加。",
    "transfer": "替换模态时，保留各自查询的颜色，交叉注意力下方的键值框换用对侧模态的颜色。",
    "keywords": [
      "视频生成",
      "相机轨迹",
      "射线",
      "自注意力",
      "双向交叉注意力",
      "残差连接"
    ],
    "changes": "去除页眉，重建双行自注意力与交叉注意力，移入角标，复原两条残差和分隔虚线，按原页补全截断图注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 69,
      "texts": 39,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dual-attention/thumb.png",
      "reference": "figures/dual-attention/reference.png",
      "ppt": "figures/dual-attention/ppt.png",
      "drawing": "figures/dual-attention/drawio.png",
      "pptx": "figures/dual-attention/dual-attention.pptx",
      "drawio": "figures/dual-attention/dual-attention.drawio"
    },
    "palette": {
      "name": "蓝色视频，青色射线，黄色自注意力，绿色交叉注意力，粉色前馈层",
      "roles": [
        {
          "hex": "#000000",
          "role": "文字和路径"
        },
        {
          "hex": "#56C1FF",
          "role": "视频潜变量"
        },
        {
          "hex": "#16E6CF",
          "role": "射线潜变量"
        },
        {
          "hex": "#FFD931",
          "role": "自注意力"
        },
        {
          "hex": "#60D836",
          "role": "交叉注意力"
        },
        {
          "hex": "#FF94CA",
          "role": "前馈层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FEFFFF",
          "pct": 39.174
        },
        {
          "hex": "#FFFFFF",
          "pct": 11.984
        },
        {
          "hex": "#FF94CA",
          "pct": 9.382
        },
        {
          "hex": "#60D836",
          "pct": 9.229
        },
        {
          "hex": "#FFD931",
          "pct": 9.217
        },
        {
          "hex": "#16E6CF",
          "pct": 7.398
        },
        {
          "hex": "#56C1FF",
          "pct": 7.301
        },
        {
          "hex": "#000000",
          "pct": 1.056
        },
        {
          "hex": "#212121",
          "pct": 0.332
        },
        {
          "hex": "#545454",
          "pct": 0.186
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Decoupled Self-Cross Attention.",
    "page_link": "index.html#dual-attention",
    "copyright": "© 2026 Wonbong Jang, Shikun Liu, Soubhik Sanyal, Juan Camilo Perez, Kam Woh Ng, Sanskar Agrawal, Juan-Manuel Perez-Rua, Yiannis Douratsos, Tao Xiang"
  },
  {
    "id": "norm-paths",
    "name": "Attention normalization variants.",
    "title": "SpaCeFormer: Fast Proposal-Free Open-Vocabulary 3D Instance Segmentation",
    "year": 2026,
    "authors": "Chris Choy, Junha Lee, Chunghyun Park, Minsu Cho, Jan Kautz",
    "edition": "ICML 2026 · PMLR 306, pp. 20625–20659",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/choy26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/choy26a/choy26a.pdf",
    "page": 17,
    "section": "Appendix A.4, Fig. 11, Eqs. 32–37",
    "figure": "11",
    "type": "模型结构图",
    "layout": "从每列的 X 向下读到 Y，比较灰色 LN 框相对于注意力、前馈层以及右侧两条旁路的位置。",
    "function": "比较三种归一化顺序。Default 从归一化后的值引出残差，PreNorm 从归一化之前引出残差，PostNorm 在残差相加后归一化。",
    "transfer": "用并列等宽的列展示结构差异。调整顺序时，把旁路起点与合并位置一起移动。",
    "keywords": [
      "SpaCeFormer",
      "层归一化",
      "PreNorm",
      "PostNorm",
      "结构对照",
      "残差"
    ],
    "changes": "去除页眉，将三列共十八个节点分别分组，拉开相邻的旁路线和箭头，恢复六条有向残差连接。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 55,
      "texts": 22,
      "drawio_edges": 21,
      "ppt_attached": 21,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/norm-paths/thumb.png",
      "reference": "figures/norm-paths/reference.png",
      "ppt": "figures/norm-paths/ppt.png",
      "drawing": "figures/norm-paths/drawio.png",
      "pptx": "figures/norm-paths/norm-paths.pptx",
      "drawio": "figures/norm-paths/norm-paths.drawio"
    },
    "palette": {
      "name": "白色为输入输出和计算层，浅灰为层归一化，黑色为文字与路径",
      "roles": [
        {
          "hex": "#000000",
          "role": "文字与连线"
        },
        {
          "hex": "#FFFFFF",
          "role": "变量及各计算层"
        },
        {
          "hex": "#EAEAEA",
          "role": "层归一化"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 91.607
        },
        {
          "hex": "#EAEAEA",
          "pct": 4.72
        },
        {
          "hex": "#000000",
          "pct": 0.869
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.128
        },
        {
          "hex": "#999999",
          "pct": 0.115
        },
        {
          "hex": "#888888",
          "pct": 0.114
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.094
        },
        {
          "hex": "#767676",
          "pct": 0.09
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.075
        },
        {
          "hex": "#434343",
          "pct": 0.073
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Attention normalization variants.",
    "page_link": "index.html#norm-paths",
    "copyright": "© 2026 Chris Choy, Junha Lee, Chunghyun Park, Minsu Cho, Jan Kautz"
  },
  {
    "id": "iru-policy",
    "name": "Complete recurrent architecture.",
    "title": "On the Role of Computation in Reinforcement Learning",
    "year": 2026,
    "authors": "Raj Ghugare, Michał Bortkiewicz, Alicja Ziarko, Benjamin Eysenbach",
    "edition": "ICML 2026 · PMLR 306, pp. 34884–34898",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/ghugare26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/ghugare26a/ghugare26a.pdf",
    "page": 4,
    "section": "5. A minimal recurrent architecture for studying the benefits of computation, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从左上沿橙色箭头向下读，右侧折线表示循环状态的回传。下方两个灰块表示输出。",
    "function": "输入经过线性层和层归一化，插值循环单元反复更新状态。最终状态经过双曲正切和线性层，用于预测动作与价值。",
    "transfer": "拆开状态和下标，保留循环路径的两处箭头。按任务更换并列输出块。",
    "keywords": [
      "IRU",
      "强化学习",
      "策略网络",
      "价值函数",
      "状态回传"
    ],
    "changes": "复原状态记号和双端箭头、调整读出层间距，将动作和价值分开编组。合并原图注中的跨行断词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 23,
      "texts": 10,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/iru-policy/thumb.png",
      "reference": "figures/iru-policy/reference.png",
      "ppt": "figures/iru-policy/ppt.png",
      "drawing": "figures/iru-policy/drawio.png",
      "pptx": "figures/iru-policy/iru-policy.pptx",
      "drawio": "figures/iru-policy/iru-policy.drawio"
    },
    "palette": {
      "name": "浅橙为运算层和回路，浅灰为输入状态与输出，深灰为标签",
      "roles": [
        {
          "hex": "#F9CB9C",
          "role": "变换与状态回路"
        },
        {
          "hex": "#D9D9D9",
          "role": "输入、状态和输出"
        },
        {
          "hex": "#666666",
          "role": "层与动作标签"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 55.677
        },
        {
          "hex": "#F9CB9C",
          "pct": 29.715
        },
        {
          "hex": "#D9D9D9",
          "pct": 9.462
        },
        {
          "hex": "#666666",
          "pct": 1.295
        },
        {
          "hex": "#FEFBF8",
          "pct": 0.262
        },
        {
          "hex": "#F9CEA2",
          "pct": 0.205
        },
        {
          "hex": "#F9D1A9",
          "pct": 0.133
        },
        {
          "hex": "#FAD5AF",
          "pct": 0.131
        },
        {
          "hex": "#FDEDDE",
          "pct": 0.119
        },
        {
          "hex": "#E8E8E8",
          "pct": 0.091
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Complete recurrent architecture.",
    "page_link": "index.html#iru-policy",
    "copyright": "© 2026 Raj Ghugare, Michał Bortkiewicz, Alicja Ziarko, Benjamin Eysenbach"
  },
  {
    "id": "boundary-predictor",
    "name": "Architecture of boundary predictor, consisting of a shared encoder, a feature fusion layer, and an MLP.",
    "title": "Long-Context Modeling with Dynamic Hierarchical Sparse Attention for Memory-Constrained LLM Inference",
    "year": 2026,
    "authors": "Siheng Xiong, Joe Zou, Faramarz Fekri, Yae Jee Cho",
    "edition": "ICML 2026 · PMLR 306, pp. 140587–140612",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/xiong26q.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/xiong26q/xiong26q.pdf",
    "page": 4,
    "section": "3.2. Dynamic Boundary Detection, Fig. 4, Eqs. 1–3",
    "figure": "4",
    "type": "模型结构图",
    "layout": "上方两组窗口分别止于当前位置和始于下一位置。沿虚线框内的编码和池化层向下，在中间合并两路表示。",
    "function": "候选位置两侧的键向量分别经过共享编码器和池化。多层感知机根据融合特征预测分块边界概率。",
    "transfer": "将窗口上下限与预测目标成对修改，保持两侧共享参数的标识和下标对应。",
    "keywords": [
      "DHSA",
      "动态分块",
      "边界检测",
      "共享编码器",
      "特征融合"
    ],
    "changes": "去掉页眉，重排两侧窗口索引和表示下标，按原文复原共享编码器虚框、池化、汇合线与概率式。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 47,
      "texts": 29,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/boundary-predictor/thumb.png",
      "reference": "figures/boundary-predictor/reference.png",
      "ppt": "figures/boundary-predictor/ppt.png",
      "drawing": "figures/boundary-predictor/drawio.png",
      "pptx": "figures/boundary-predictor/boundary-predictor.pptx",
      "drawio": "figures/boundary-predictor/boundary-predictor.drawio"
    },
    "palette": {
      "name": "浅橙为编码器，浅蓝为池化，浅绿为融合，灰色为多层感知机",
      "roles": [
        {
          "hex": "#000000",
          "role": "文字与连线"
        },
        {
          "hex": "#FAE4D5",
          "role": "共享编码器"
        },
        {
          "hex": "#DEEBF7",
          "role": "池化"
        },
        {
          "hex": "#E1EFD9",
          "role": "特征融合"
        },
        {
          "hex": "#F4F4F4",
          "role": "多层感知机"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.265
        },
        {
          "hex": "#DEEBF7",
          "pct": 2.955
        },
        {
          "hex": "#FAE4D5",
          "pct": 2.944
        },
        {
          "hex": "#E1EFD9",
          "pct": 2.152
        },
        {
          "hex": "#000000",
          "pct": 1.859
        },
        {
          "hex": "#F4F4F4",
          "pct": 1.572
        },
        {
          "hex": "#212121",
          "pct": 0.168
        },
        {
          "hex": "#888888",
          "pct": 0.107
        },
        {
          "hex": "#545454",
          "pct": 0.089
        },
        {
          "hex": "#767676",
          "pct": 0.074
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of boundary predictor, consisting of a shared encoder, a feature fusion layer, and an MLP.",
    "page_link": "index.html#boundary-predictor",
    "copyright": "© 2026 Siheng Xiong, Joe Zou, Faramarz Fekri, Yae Jee Cho"
  },
  {
    "id": "mosaic-policy",
    "name": "MOSAIC System design.",
    "title": "Learning When to Act or Refuse: Guarding Agentic Reasoning Models for Safe Multi-Step Tool Use",
    "year": 2026,
    "authors": "Aradhye Agarwal, Gurdit Siyan, Yash Pandya, Joykirat Singh, Akshay Nambi, Ahmed Hassan Awadallah",
    "edition": "ICML 2026 · PMLR 306, pp. 900–921",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/agarwal26e.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/agarwal26e/agarwal26e.pdf",
    "page": 4,
    "section": "MOSAIC, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "从左至右看四条彩色轨迹、偏好矩阵和求和列，底部回线返回策略模型。原图的两处末行标为 T1，末列为 T4，均保留原样。",
    "function": "策略模型按任务与工具生成多条轨迹。语言模型逐对比较轨迹，行得分汇总后形成组优势，供策略更新。",
    "transfer": "变更轨迹数时同步调整色条、行列、合计与图例。若重编号，请先核对两处重复的 T1。",
    "keywords": [
      "MOSAIC",
      "偏好矩阵",
      "组优势",
      "策略模型",
      "工具调用"
    ],
    "changes": "重排轨迹色块、偏好格和合计列，恢复组优势到策略的反馈。行标按原图转录。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 107,
      "texts": 48,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mosaic-policy/thumb.png",
      "reference": "figures/mosaic-policy/reference.png",
      "ppt": "figures/mosaic-policy/ppt.png",
      "drawing": "figures/mosaic-policy/drawio.png",
      "pptx": "figures/mosaic-policy/mosaic-policy.pptx",
      "drawio": "figures/mosaic-policy/mosaic-policy.drawio"
    },
    "palette": {
      "name": "绿为偏好比较，粉为组优势，右侧六色图例表示各类令牌",
      "roles": [
        {
          "hex": "#E1D5E7",
          "role": "任务及工具"
        },
        {
          "hex": "#FFF1CC",
          "role": "策略模型"
        },
        {
          "hex": "#D5E7D4",
          "role": "成对偏好"
        },
        {
          "hex": "#F7CDCC",
          "role": "组优势"
        },
        {
          "hex": "#1BA1E2",
          "role": "思考"
        },
        {
          "hex": "#60A817",
          "role": "安全思考"
        },
        {
          "hex": "#000000",
          "role": "拒绝"
        },
        {
          "hex": "#E3C700",
          "role": "调用"
        },
        {
          "hex": "#FA6700",
          "role": "工具返回"
        },
        {
          "hex": "#D80073",
          "role": "回答"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 66.395
        },
        {
          "hex": "#F5F5F5",
          "pct": 8.918
        },
        {
          "hex": "#D5E7D4",
          "pct": 8.287
        },
        {
          "hex": "#000000",
          "pct": 2.55
        },
        {
          "hex": "#F7CDCC",
          "pct": 1.713
        },
        {
          "hex": "#E1D5E7",
          "pct": 0.965
        },
        {
          "hex": "#FFF1CC",
          "pct": 0.916
        },
        {
          "hex": "#1BA1E2",
          "pct": 0.911
        },
        {
          "hex": "#60A817",
          "pct": 0.69
        },
        {
          "hex": "#E3C700",
          "pct": 0.659
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "MOSAIC System design.",
    "page_link": "index.html#mosaic-policy",
    "copyright": "© 2026 Aradhye Agarwal, Gurdit Siyan, Yash Pandya, Joykirat Singh, Akshay Nambi, Ahmed Hassan Awadallah"
  },
  {
    "id": "multimodal-pretraining",
    "name": "Overview of study.",
    "title": "Beyond Language Modeling: An Exploration of Multimodal Pretraining",
    "year": 2026,
    "authors": "Shengbang Tong, David Fan, John Nguyen, Ellis L Brown Ii, Gaoyue Zhou, Shengyi Qian, Boyang Zheng, Théophane Vallaeys, Rob Fergus, Naila Murray, Marjan Ghazvininejad, Mike Lewis, Nicolas Ballas, Amir Bar, Michael Rabbat, Jakob Verbeek, Luke Zettlemoyer, Koustuv Sinha, Yann Lecun, Saining Xie",
    "edition": "ICML 2026 · PMLR 306, pp. 121519–121546",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/tong26c.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/tong26c/tong26c.pdf",
    "page": 2,
    "section": "Overview of study, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "沿虚框从下往上读两路输入、共享模型和两个预测目标。底栏从左向右列出视觉表示、数据、世界模型、架构与规模效应。",
    "function": "文本分词器与视觉编码器接入同一自回归模型，分别预测下一个文本词元和视觉状态。下排概括五个研究维度。",
    "transfer": "可以按模态替换两侧编码器和目标。虚框与底栏分别表示模型范围和研究维度。",
    "keywords": [
      "多模态预训练",
      "自回归",
      "文本预测",
      "视觉预测"
    ],
    "changes": "去掉页眉线，拆分输入和目标，校正共享模型、虚框与底栏间距。底栏箭头改用独立色带和连接线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 24,
      "texts": 13,
      "drawio_edges": 1,
      "ppt_attached": 1,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/multimodal-pretraining/thumb.png",
      "reference": "figures/multimodal-pretraining/reference.png",
      "ppt": "figures/multimodal-pretraining/ppt.png",
      "drawing": "figures/multimodal-pretraining/drawio.png",
      "pptx": "figures/multimodal-pretraining/multimodal-pretraining.pptx",
      "drawio": "figures/multimodal-pretraining/multimodal-pretraining.drawio"
    },
    "palette": {
      "name": "灰阶区分模型和输入，浅黄、绿、蓝、紫、粉表示五个研究维度",
      "roles": [
        {
          "hex": "#EBEBED",
          "role": "自回归模型"
        },
        {
          "hex": "#F4F5F6",
          "role": "输入编码"
        },
        {
          "hex": "#FDF4DC",
          "role": "视觉表示"
        },
        {
          "hex": "#D5E8D4",
          "role": "数据"
        },
        {
          "hex": "#DBE8FB",
          "role": "世界模型"
        },
        {
          "hex": "#E1D5E7",
          "role": "架构"
        },
        {
          "hex": "#E8D4D4",
          "role": "规模效应"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 51.811
        },
        {
          "hex": "#EBEBED",
          "pct": 19.046
        },
        {
          "hex": "#F4F5F6",
          "pct": 10.579
        },
        {
          "hex": "#D5E8D4",
          "pct": 2.29
        },
        {
          "hex": "#E1D5E7",
          "pct": 2.138
        },
        {
          "hex": "#DBE8FB",
          "pct": 2.126
        },
        {
          "hex": "#E8D4D4",
          "pct": 2.041
        },
        {
          "hex": "#FDF4DC",
          "pct": 1.948
        },
        {
          "hex": "#000000",
          "pct": 1.619
        },
        {
          "hex": "#F5F5F5",
          "pct": 0.771
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of study.",
    "page_link": "index.html#multimodal-pretraining",
    "copyright": "© 2026 Shengbang Tong, David Fan, John Nguyen, Ellis L Brown Ii, Gaoyue Zhou, Shengyi Qian, Boyang Zheng, Théophane Vallaeys, Rob Fergus, Naila Murray, Marjan Ghazvininejad, Mike Lewis, Nicolas Ballas, Amir Bar, Michael Rabbat, Jakob Verbeek, Luke Zettlemoyer, Koustuv Sinha, Yann Lecun, Saining Xie"
  },
  {
    "id": "map-policy",
    "name": "Map-in-the-Loop Architecture.",
    "title": "MapDream: Task-Driven Map Learning for Vision-Language Navigation",
    "year": 2026,
    "authors": "Guoxin Lian, Shuo Wang, Yucheng Wang, Yongcai Wang, Maiyue Chen, Kaihui Wang, Bo Zhang, Zhizhong Su, Deying Li, Zhaoxin Fan",
    "edition": "ICML 2026 · PMLR 306, pp. 72966–72976",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/lian26c.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/lian26c/lian26c.pdf",
    "page": 1,
    "section": "3.2. Map-in-the-Loop Architecture, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "横向比较基础策略、专家地图和任务驱动地图。灰线是前向路径，红色虚线是训练梯度。仅右栏把指令直接送往地图模块。",
    "function": "比较三种视觉语言导航策略。任务驱动策略让指令和观测共同参与地图生成，并将训练梯度传回地图模块。",
    "transfer": "替换导航模块时，分开放置推理箭头与训练梯度，保留观测和指令的不同去向。",
    "keywords": [
      "MapDream",
      "视觉语言导航",
      "地图生成",
      "梯度"
    ],
    "changes": "移除作者行，重建三列动作回路、地图分支及五条红色梯度箭头。弧形转角改用直角。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 63,
      "texts": 24,
      "drawio_edges": 23,
      "ppt_attached": 23,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/map-policy/thumb.png",
      "reference": "figures/map-policy/reference.png",
      "ppt": "figures/map-policy/ppt.png",
      "drawing": "figures/map-policy/drawio.png",
      "pptx": "figures/map-policy/map-policy.pptx",
      "drawio": "figures/map-policy/map-policy.drawio"
    },
    "palette": {
      "name": "紫为观测，绿为指令，黄为地图，蓝为策略和地图模块，粉为动作",
      "roles": [
        {
          "hex": "#E1D5E7",
          "role": "观测"
        },
        {
          "hex": "#D5E7D4",
          "role": "指令"
        },
        {
          "hex": "#FFF1CC",
          "role": "地图"
        },
        {
          "hex": "#D9E7FB",
          "role": "策略与地图模块"
        },
        {
          "hex": "#F7CDCC",
          "role": "动作"
        },
        {
          "hex": "#FF0000",
          "role": "训练梯度"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 65.483
        },
        {
          "hex": "#D9E7FB",
          "pct": 14.097
        },
        {
          "hex": "#D5E7D4",
          "pct": 3.583
        },
        {
          "hex": "#E1D5E7",
          "pct": 3.539
        },
        {
          "hex": "#F7CDCC",
          "pct": 3.447
        },
        {
          "hex": "#FFF1CC",
          "pct": 2.337
        },
        {
          "hex": "#000000",
          "pct": 1.347
        },
        {
          "hex": "#6B8EBE",
          "pct": 0.544
        },
        {
          "hex": "#808080",
          "pct": 0.258
        },
        {
          "hex": "#96B1D6",
          "pct": 0.216
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Map-in-the-Loop Architecture.",
    "page_link": "index.html#map-policy",
    "copyright": "© 2026 Guoxin Lian, Shuo Wang, Yucheng Wang, Yongcai Wang, Maiyue Chen, Kaihui Wang, Bo Zhang, Zhizhong Su, Deying Li, Zhaoxin Fan"
  },
  {
    "id": "turbo-connection",
    "name": "Modified Transformer architecture with downward connections (orange arrows) from higher to lower decoder layers.",
    "title": "Turbo Connection: Reasoning as Information Flow from Higher to Lower Layers",
    "year": 2026,
    "authors": "Tang Mohan, Sidi Lu",
    "edition": "ICML 2026 · PMLR 306, pp. 89796–89815",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/mohan26b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/mohan26b/mohan26b.pdf",
    "page": 1,
    "section": "Turbo Connection, Fig. 1",
    "figure": "1",
    "type": "模块交互图",
    "layout": "由底部词元向上读嵌入、解码层、语言模型头和输出。层间虚线表示省略层，两条橙线从第 N 层指向下一列的第一层。",
    "function": "三个解码步依次生成下一词元。橙色斜线将上一步的高层表示传到下一步的低层。",
    "transfer": "增删解码步时同步调整两端词元编号，确保斜线跨列并从高层流向低层。",
    "keywords": [
      "Transformer",
      "自回归",
      "跨层连接",
      "Turbo Connection"
    ],
    "changes": "恢复三列词元、两级输出、层间虚线和橙色连线，合并题注断词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 58,
      "texts": 34,
      "drawio_edges": 23,
      "ppt_attached": 23,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/turbo-connection/thumb.png",
      "reference": "figures/turbo-connection/reference.png",
      "ppt": "figures/turbo-connection/ppt.png",
      "drawing": "figures/turbo-connection/drawio.png",
      "pptx": "figures/turbo-connection/turbo-connection.pptx",
      "drawio": "figures/turbo-connection/turbo-connection.drawio"
    },
    "palette": {
      "name": "蓝为解码层，黄为嵌入，绿为语言模型头，橙为跨步信息",
      "roles": [
        {
          "hex": "#E6E6E6",
          "role": "输入输出词元"
        },
        {
          "hex": "#FFE699",
          "role": "嵌入"
        },
        {
          "hex": "#DAE2F2",
          "role": "解码层"
        },
        {
          "hex": "#E2EFD8",
          "role": "语言模型头"
        },
        {
          "hex": "#F4B183",
          "role": "跨步连接"
        },
        {
          "hex": "#162B50",
          "role": "边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.499
        },
        {
          "hex": "#DAE2F2",
          "pct": 14.075
        },
        {
          "hex": "#E6E6E6",
          "pct": 5.436
        },
        {
          "hex": "#FFE699",
          "pct": 3.494
        },
        {
          "hex": "#E2EFD8",
          "pct": 3.434
        },
        {
          "hex": "#162B50",
          "pct": 3.21
        },
        {
          "hex": "#000000",
          "pct": 1.204
        },
        {
          "hex": "#F4B183",
          "pct": 0.298
        },
        {
          "hex": "#8B99B1",
          "pct": 0.089
        },
        {
          "hex": "#B1B8C4",
          "pct": 0.087
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Modified Transformer architecture with downward connections (orange arrows) from higher to lower decoder layers.",
    "page_link": "index.html#turbo-connection",
    "copyright": "© 2026 Tang Mohan, Sidi Lu"
  },
  {
    "id": "dappr-pipeline",
    "name": "DAPPr pipeline.",
    "title": "Possibilistic Predictive Uncertainty for Deep Learning",
    "year": 2026,
    "authors": "Yao Ni, Jeremie Houssineau, Yew-Soon Ong, Piotr Koniusz",
    "edition": "ICML 2026 · PMLR 306, pp. 92925–92944",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/ni26b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/ni26b/ni26b.pdf",
    "page": 7,
    "section": "DAPPr pipeline, Fig. 3, Eq. (17)",
    "figure": "3",
    "type": "技术路线图",
    "layout": "从左向右沿五条水平箭头读到损失函数。绿色梯形表示网络，橙框为参数变换。末端 ψ 是损失函数下标。",
    "function": "网络得到 logits，经过 softplus 加一得到每个分量大于一的狄利克雷参数，再用于式（17）的损失。",
    "transfer": "可分别替换网络、单调变换和目标函数。移动末端时应保留 ψ 与函数符号的相对位置。",
    "keywords": [
      "DAPPr",
      "狄利克雷分布",
      "不确定性",
      "softplus"
    ],
    "changes": "清除误入的结果表，按原页恢复单行流程、可编辑梯形和分离的公式下标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 20,
      "texts": 11,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dappr-pipeline/thumb.png",
      "reference": "figures/dappr-pipeline/reference.png",
      "ppt": "figures/dappr-pipeline/ppt.png",
      "drawing": "figures/dappr-pipeline/drawio.png",
      "pptx": "figures/dappr-pipeline/dappr-pipeline.pptx",
      "drawio": "figures/dappr-pipeline/dappr-pipeline.drawio"
    },
    "palette": {
      "name": "浅绿为网络，浅橙为正值变换，黑色为变量与路径",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量与流程"
        },
        {
          "hex": "#E2F0D9",
          "role": "网络"
        },
        {
          "hex": "#00B050",
          "role": "网络描边"
        },
        {
          "hex": "#FBE6D7",
          "role": "变换"
        },
        {
          "hex": "#F9741A",
          "role": "变换描边"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 81.892
        },
        {
          "hex": "#E2F0D9",
          "pct": 6.448
        },
        {
          "hex": "#FBE6D7",
          "pct": 5.119
        },
        {
          "hex": "#000000",
          "pct": 1.258
        },
        {
          "hex": "#F9741A",
          "pct": 0.828
        },
        {
          "hex": "#00B050",
          "pct": 0.813
        },
        {
          "hex": "#F9A165",
          "pct": 0.133
        },
        {
          "hex": "#FAA266",
          "pct": 0.132
        },
        {
          "hex": "#F98333",
          "pct": 0.132
        },
        {
          "hex": "#B4E7CB",
          "pct": 0.089
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "DAPPr pipeline.",
    "page_link": "index.html#dappr-pipeline",
    "copyright": "© 2026 Yao Ni, Jeremie Houssineau, Yew-Soon Ong, Piotr Koniusz"
  },
  {
    "id": "spatial-mixers",
    "name": "The detailed structures of (a) Multi-Kernel Perception Token Mixing (MK-PTM), (b) Latent Window Interaction Module (LWIM), and (c) Hierarchical Multi-Granularity Spatially-Shifted Attention (HM-SSA).",
    "title": "Bridging Local–Global Dissonance: Learning from Compressive Measurements for Hyperspectral Reconstruction",
    "year": 2026,
    "authors": "Xian-Hua Han",
    "edition": "ICML 2026 · PMLR 306, pp. 39603–39621",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/han26c.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/han26c/han26c.pdf",
    "page": 4,
    "section": "MK-PTM, LWIM and HM-SSA, Fig. 2",
    "figure": "2",
    "type": "模块交互图",
    "layout": "三列均由上往下读。左栏比较两种卷积核，中栏恢复窗口分辨率，右栏将掩码嵌入引入三级注意力。",
    "function": "三种模块分别从局部卷积、窗口交互和分层移位注意力提取信息。",
    "transfer": "各栏输出与输入维度分开编辑。替换窗口尺寸时核对三个偏移量和高度、宽度的分母。",
    "keywords": [
      "高光谱重建",
      "卷积",
      "窗口交互",
      "掩码嵌入",
      "移位注意力"
    ],
    "changes": "重排三列字号，单列分数、上下标和竖排掩码标签，恢复两路卷积汇合。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 132,
      "texts": 63,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/spatial-mixers/thumb.png",
      "reference": "figures/spatial-mixers/reference.png",
      "ppt": "figures/spatial-mixers/ppt.png",
      "drawing": "figures/spatial-mixers/drawio.png",
      "pptx": "figures/spatial-mixers/spatial-mixers.pptx",
      "drawio": "figures/spatial-mixers/spatial-mixers.drawio"
    },
    "palette": {
      "name": "蓝绿区分卷积和局部混合，橙黄区分池化和注意力，紫与粉表示窗口和前馈层",
      "roles": [
        {
          "hex": "#EBF3FA",
          "role": "局部卷积"
        },
        {
          "hex": "#D8FFEB",
          "role": "双核混合"
        },
        {
          "hex": "#F6E7DD",
          "role": "窗口池化"
        },
        {
          "hex": "#FFF2CD",
          "role": "窗口内注意力"
        },
        {
          "hex": "#F7F2FB",
          "role": "移动窗口"
        },
        {
          "hex": "#FFECEC",
          "role": "前馈层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 49.785
        },
        {
          "hex": "#F5F5F5",
          "pct": 9.331
        },
        {
          "hex": "#EBF3FA",
          "pct": 4.53
        },
        {
          "hex": "#F7F2FB",
          "pct": 4.086
        },
        {
          "hex": "#F6E7DD",
          "pct": 4.006
        },
        {
          "hex": "#FFECEC",
          "pct": 3.528
        },
        {
          "hex": "#000000",
          "pct": 2.55
        },
        {
          "hex": "#D8FFEB",
          "pct": 2.169
        },
        {
          "hex": "#E8DBF3",
          "pct": 2.045
        },
        {
          "hex": "#FFF2CD",
          "pct": 2.007
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The detailed structures of (a) Multi-Kernel Perception Token Mixing (MK-PTM), (b) Latent Window Interaction Module (LWIM), and (c) Hierarchical Multi-Granularity Spatially-Shifted Attention (HM-SSA).",
    "page_link": "index.html#spatial-mixers",
    "copyright": "© 2026 Xian-Hua Han"
  },
  {
    "id": "sleep-objectives",
    "name": "The SleepLM architecture, pretraining objectives, and variants.",
    "title": "SleepLM: Natural-Language Intelligence for Human Sleep",
    "year": 2026,
    "authors": "Zongzhe Xu, Zitao Shuai, Eideen Mozaffari, Ravi Shankar Aysola, Rajesh Kumar, Yuzhe Yang",
    "edition": "ICML 2026 · PMLR 306, pp. 141707–141738",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/xu26at.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/xu26at/xu26at.pdf",
    "page": 4,
    "section": "SleepLM architecture and pretraining objectives, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左侧展示通道和时间注意力。中间是完整 ReCoCa，右侧依次保留对比、生成及二者组合。",
    "function": "SleepLM 的信号和文本编码器联合支持重建、对比学习与描述生成。不同的目标组合形成三种变体。",
    "transfer": "可换成其他双模态任务。保留各目标与对应解码器，删除分支时同步检查上下两行说明。",
    "keywords": [
      "SleepLM",
      "多模态",
      "对比学习",
      "重建",
      "编码器"
    ],
    "changes": "恢复两处竖排标注、各行词元和四种目标组合。交叉注意力用折线，训练目标上方的分支改用直线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 177,
      "texts": 55,
      "drawio_edges": 21,
      "ppt_attached": 21,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sleep-objectives/thumb.png",
      "reference": "figures/sleep-objectives/reference.png",
      "ppt": "figures/sleep-objectives/ppt.png",
      "drawing": "figures/sleep-objectives/drawio.png",
      "pptx": "figures/sleep-objectives/sleep-objectives.pptx",
      "drawio": "figures/sleep-objectives/sleep-objectives.drawio"
    },
    "palette": {
      "name": "蓝为睡眠信号，紫为文本，深绿与浅蓝区分两种位置编码",
      "roles": [
        {
          "hex": "#A6CAEC",
          "role": "睡眠编码与解码"
        },
        {
          "hex": "#ADA9E0",
          "role": "文本编码与解码"
        },
        {
          "hex": "#1AB7A0",
          "role": "固定位置编码"
        },
        {
          "hex": "#83CAEA",
          "role": "可学习位置编码"
        },
        {
          "hex": "#F2F2F2",
          "role": "目标组合"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 42.091
        },
        {
          "hex": "#F2F2F2",
          "pct": 28.772
        },
        {
          "hex": "#ADA9E0",
          "pct": 6.002
        },
        {
          "hex": "#A6CAEC",
          "pct": 4.497
        },
        {
          "hex": "#D9D9D9",
          "pct": 3.347
        },
        {
          "hex": "#A0F2EC",
          "pct": 1.273
        },
        {
          "hex": "#C1E5F5",
          "pct": 1.258
        },
        {
          "hex": "#000000",
          "pct": 0.946
        },
        {
          "hex": "#CACACA",
          "pct": 0.764
        },
        {
          "hex": "#83CAEA",
          "pct": 0.717
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The SleepLM architecture, pretraining objectives, and variants.",
    "page_link": "index.html#sleep-objectives",
    "copyright": "© 2026 Zongzhe Xu, Zitao Shuai, Eideen Mozaffari, Ravi Shankar Aysola, Rajesh Kumar, Yuzhe Yang"
  },
  {
    "id": "token-modulation",
    "name": "Architecture of ReToken/MoRT.",
    "title": "Inner-layer Token Self-modulation as Another Scaling Axis for LLMs",
    "year": 2026,
    "authors": "Yebin Yang, Huaijin Wu, Jingtao Han, Yu Wang, Xiaohan Qin, Jingzhi Wang, Debing Zhang, Junchi Yan",
    "edition": "ICML 2026 · PMLR 306, pp. 146383–146402",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/yang26cj.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/yang26cj/yang26cj.pdf",
    "page": 3,
    "section": "ReToken and MoRT, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "先看中部主干，再对照左右旁路的汇合点。左侧进入乘法节点，右侧进入上方加法节点。",
    "function": "ReToken 查表产生乘性门控。MoRT 用路由器选择多个调制向量，经加权和归一化后送入残差支路。",
    "transfer": "改变稀疏选择数时同步调整高亮格、路由箭头和权重虚线，并检查两个汇合点。",
    "keywords": [
      "ReToken",
      "MoRT",
      "路由器",
      "稀疏调制",
      "残差"
    ],
    "changes": "补齐门控和残差旁路，将放大示意改为绿色引线。用折线和分段虚线区分选中项与对应权重。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 135,
      "texts": 34,
      "drawio_edges": 34,
      "ppt_attached": 34,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/token-modulation/thumb.png",
      "reference": "figures/token-modulation/reference.png",
      "ppt": "figures/token-modulation/ppt.png",
      "drawing": "figures/token-modulation/drawio.png",
      "pptx": "figures/token-modulation/token-modulation.pptx",
      "drawio": "figures/token-modulation/token-modulation.drawio"
    },
    "palette": {
      "name": "橙色为层和调制运算，绿为选中项，灰色为候选及背景",
      "roles": [
        {
          "hex": "#FFE6CC",
          "role": "归一化与调制"
        },
        {
          "hex": "#ADD898",
          "role": "查表选中项"
        },
        {
          "hex": "#CCCCCC",
          "role": "未选中项"
        },
        {
          "hex": "#F5F5F5",
          "role": "三支背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 53.136
        },
        {
          "hex": "#F5F5F5",
          "pct": 29.826
        },
        {
          "hex": "#CCCCCC",
          "pct": 5.409
        },
        {
          "hex": "#FFE6CC",
          "pct": 3.528
        },
        {
          "hex": "#000000",
          "pct": 2.916
        },
        {
          "hex": "#D0E6CD",
          "pct": 0.076
        },
        {
          "hex": "#ADD898",
          "pct": 0.075
        },
        {
          "hex": "#666666",
          "pct": 0.072
        },
        {
          "hex": "#AAD794",
          "pct": 0.072
        },
        {
          "hex": "#D3E7D1",
          "pct": 0.072
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of ReToken/MoRT.",
    "page_link": "index.html#token-modulation",
    "copyright": "© 2026 Yebin Yang, Huaijin Wu, Jingtao Han, Yu Wang, Xiaohan Qin, Jingzhi Wang, Debing Zhang, Junchi Yan"
  },
  {
    "id": "sani-branches",
    "name": "Overview of the Stochastic Attention Noise Injection (SANI) module with recursive RecRAN and non-recursive NoRAN branches for feature-space noise injection.",
    "title": "Does a Hybrid Space-Aware Randomized Defense Improve Empirical and Certified Adversarial Robustness?",
    "year": 2026,
    "authors": "Joy Dhar, Manish Kumar Pandey, Behzad Bozorgtabar, Nayyar Zaidi, Wenyu Zhang, Wei-Hong Li, Tingting Mu, Dwarikanath Mahapatra, Mahsa Baktashmotlagh, Trung Le, Chen Chen, Sajib Mistry, Camila Gonzalez, Samira Ebrahimi Kahou, Lina Yao, Piotr Koniusz, Robert Burns Fisher, Dinh Phung, Bohyung Han, Nuno Vasconcelos, Pietro Lio",
    "edition": "ICML 2026 · PMLR 306, pp. 24537–24575",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/dhar26a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/dhar26a/dhar26a.pdf",
    "page": 4,
    "section": "3.3. Stochastic Attention Noise Injection, Fig. 2",
    "figure": "2",
    "type": "模块交互图",
    "layout": "从左侧沿上下两支读到乘积节点。右侧两个 Softplus 提供权重。紫色虚线指向底部加法节点。",
    "function": "SANI 将递归与非递归支路得到的差值加权，归一化后把注意力噪声加入原表示。",
    "transfer": "替换支路时保留参数的上下标、分母的额外输入以及未经变换的原始输入路径。",
    "keywords": [
      "SANI",
      "注意力",
      "随机噪声",
      "加权",
      "模块交互"
    ],
    "changes": "将渐变色换为原图中的纯色色值，拆分上下标与运算符，恢复输入旁路和噪声连接。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 108,
      "texts": 43,
      "drawio_edges": 25,
      "ppt_attached": 25,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sani-branches/thumb.png",
      "reference": "figures/sani-branches/reference.png",
      "ppt": "figures/sani-branches/ppt.png",
      "drawing": "figures/sani-branches/drawio.png",
      "pptx": "figures/sani-branches/sani-branches.pptx",
      "drawio": "figures/sani-branches/sani-branches.drawio"
    },
    "palette": {
      "name": "红框为模块范围，粉与浅黄标记分支，青色为正值变换",
      "roles": [
        {
          "hex": "#FF5873",
          "role": "结构边界"
        },
        {
          "hex": "#FFD2D9",
          "role": "递归分支"
        },
        {
          "hex": "#CCFFFF",
          "role": "正值变换"
        },
        {
          "hex": "#FFE893",
          "role": "非递归分支边界"
        },
        {
          "hex": "#000000",
          "role": "运算符和信号流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 86.333
        },
        {
          "hex": "#000000",
          "pct": 1.184
        },
        {
          "hex": "#FF5873",
          "pct": 0.727
        },
        {
          "hex": "#FFF3F5",
          "pct": 0.171
        },
        {
          "hex": "#FFD2D9",
          "pct": 0.171
        },
        {
          "hex": "#FFE8EC",
          "pct": 0.171
        },
        {
          "hex": "#FF637C",
          "pct": 0.171
        },
        {
          "hex": "#CCFFFF",
          "pct": 0.156
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.125
        },
        {
          "hex": "#FF758B",
          "pct": 0.107
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the Stochastic Attention Noise Injection (SANI) module with recursive RecRAN and non-recursive NoRAN branches for feature-space noise injection.",
    "page_link": "index.html#sani-branches",
    "copyright": "© 2026 Joy Dhar, Manish Kumar Pandey, Behzad Bozorgtabar, Nayyar Zaidi, Wenyu Zhang, Wei-Hong Li, Tingting Mu, Dwarikanath Mahapatra, Mahsa Baktashmotlagh, Trung Le, Chen Chen, Sajib Mistry, Camila Gonzalez, Samira Ebrahimi Kahou, Lina Yao, Piotr Koniusz, Robert Burns Fisher, Dinh Phung, Bohyung Han, Nuno Vasconcelos, Pietro Lio"
  },
  {
    "id": "steering-spaces",
    "name": "Diagram of spaces in the architecture where steering is implemented.",
    "title": "Concept Reachability in Diffusion Models: Beyond Dataset Constraints",
    "year": 2025,
    "authors": "Marta Aparicio Rodriguez, Xenia Miscouridou, Anastasia Borovykh",
    "edition": "ICML 2025 · PMLR 267, pp. 51866–51889",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/rodriguez25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/rodriguez25a/rodriguez25a.pdf",
    "page": 14,
    "section": "Steering in the text encoder and U-net, Fig. 9",
    "figure": "9",
    "type": "模型结构图",
    "layout": "从文本和图形两条输入读起。沿浅绿引导向量找到两个加法节点，再看绕过瓶颈的三条跳连。",
    "function": "对照两种干预位置，一处调整进入交叉注意力的提示表示，另一处调整 U-net 瓶颈中的特征。",
    "transfer": "替换提示词和样例时分别检查两种输入，移动瓶颈后保留三层跳连的内外顺序。",
    "keywords": [
      "U-net",
      "steering",
      "交叉注意力",
      "干预位置"
    ],
    "changes": "恢复三条跳连、两处加法和可编辑示例图形。原图文字写红色圆形，画面为红三角，按原页分别保留。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 82,
      "texts": 22,
      "drawio_edges": 18,
      "ppt_attached": 18,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/steering-spaces/thumb.png",
      "reference": "figures/steering-spaces/reference.png",
      "ppt": "figures/steering-spaces/ppt.png",
      "drawing": "figures/steering-spaces/drawio.png",
      "pptx": "figures/steering-spaces/steering-spaces.pptx",
      "drawio": "figures/steering-spaces/steering-spaces.drawio"
    },
    "palette": {
      "name": "浅绿标示引导向量，粉褐为 U-net 层，蓝色为编码器，黄色为提示表示",
      "roles": [
        {
          "hex": "#EDF7E3",
          "role": "U-net 背景"
        },
        {
          "hex": "#C69593",
          "role": "编码、瓶颈与解码层"
        },
        {
          "hex": "#ABBFE5",
          "role": "提示编码器"
        },
        {
          "hex": "#80C4B2",
          "role": "引导向量"
        },
        {
          "hex": "#E7E596",
          "role": "提示表示"
        },
        {
          "hex": "#EA2F14",
          "role": "输入三角形"
        },
        {
          "hex": "#399921",
          "role": "输入方形"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 49.225
        },
        {
          "hex": "#EDF7E3",
          "pct": 30.046
        },
        {
          "hex": "#C69593",
          "pct": 7.801
        },
        {
          "hex": "#000000",
          "pct": 2.462
        },
        {
          "hex": "#ABBFE5",
          "pct": 0.723
        },
        {
          "hex": "#399921",
          "pct": 0.465
        },
        {
          "hex": "#80C4B2",
          "pct": 0.365
        },
        {
          "hex": "#E7E596",
          "pct": 0.271
        },
        {
          "hex": "#EEF7E3",
          "pct": 0.154
        },
        {
          "hex": "#EA2F14",
          "pct": 0.15
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Diagram of spaces in the architecture where steering is implemented.",
    "page_link": "index.html#steering-spaces",
    "copyright": "© 2025 Marta Aparicio Rodriguez, Xenia Miscouridou, Anastasia Borovykh"
  },
  {
    "id": "ladder-residual",
    "name": "Illustration of a standard Transformer block (left) and a Ladder Residual block (right).",
    "title": "Ladder-Residual: Parallelism-Aware Architecture for Accelerating Large Model Inference with Communication Overlapping",
    "year": 2025,
    "authors": "Muru Zhang, Mayank Mishra, Zhongzhu Zhou, William Brandon, Jue Wang, Yoon Kim, Jonathan Ragan-Kelley, Shuaiwen Leon Song, Ben Athiwaratkun, Tri Dao",
    "edition": "ICML 2025 · PMLR 267, pp. 75779–75792",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhang25bg.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhang25bg/zhang25bg.pdf",
    "page": 2,
    "section": "1. Introduction, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从下往上读两列。左列残差绕过本层计算，右列五条交替指向的横线串起两侧的残差路径。",
    "function": "对照标准 Transformer 与 Ladder Residual 的输入依赖。右栏第 i 层从第 i−2 层读取输入，再与上一层残差相加。",
    "transfer": "增减层数时同时修改每一行的依赖下标和横向箭头方向。",
    "keywords": [
      "Transformer",
      "Ladder Residual",
      "残差",
      "层间依赖"
    ],
    "changes": "重建两列八个计算块和残差等式，逐层还原五条交替横向箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 73,
      "texts": 25,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ladder-residual/thumb.png",
      "reference": "figures/ladder-residual/reference.png",
      "ppt": "figures/ladder-residual/ppt.png",
      "drawing": "figures/ladder-residual/drawio.png",
      "pptx": "figures/ladder-residual/ladder-residual.pptx",
      "drawio": "figures/ladder-residual/ladder-residual.drawio"
    },
    "palette": {
      "name": "黑色为计算主干，深蓝表示残差路径",
      "roles": [
        {
          "hex": "#000000",
          "role": "计算模块和主路径"
        },
        {
          "hex": "#156082",
          "role": "残差连接"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 93.034
        },
        {
          "hex": "#000000",
          "pct": 0.472
        },
        {
          "hex": "#156082",
          "pct": 0.256
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.175
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.122
        },
        {
          "hex": "#626262",
          "pct": 0.109
        },
        {
          "hex": "#C2C2C2",
          "pct": 0.105
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.093
        },
        {
          "hex": "#0A0A0A",
          "pct": 0.092
        },
        {
          "hex": "#353535",
          "pct": 0.087
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of a standard Transformer block (left) and a Ladder Residual block (right).",
    "page_link": "index.html#ladder-residual",
    "copyright": "© 2025 Muru Zhang, Mayank Mishra, Zhongzhu Zhou, William Brandon, Jue Wang, Yoon Kim, Jonathan Ragan-Kelley, Shuaiwen Leon Song, Ben Athiwaratkun, Tri Dao"
  },
  {
    "id": "component-paths",
    "name": "Computational graph of a LM, focusing on component C. Components in earlier and later layers are folded into W_early and W_late respectively.",
    "title": "Extractive Structures Learned in Pretraining Enable Generalization on Finetuned Facts",
    "year": 2025,
    "authors": "Jiahai Feng, Stuart Russell, Jacob Steinhardt",
    "edition": "ICML 2025 · PMLR 267, pp. 16853–16883",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/feng25m.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/feng25m/feng25m.pdf",
    "page": 4,
    "section": "4.1. Computational graph, Fig. 4",
    "figure": "4",
    "type": "模块交互图",
    "layout": "从 x 向上追踪组件输入、输出和奖励。右侧弧线从组件输入直接到奖励，保留绕过 C 的依赖。",
    "function": "追踪语言模型中组件 C 对奖励的影响，将前层和后层的参数分别合并表示。",
    "transfer": "替换目标组件时同步修改输入输出的下标、权重名和旁路端点。",
    "keywords": [
      "LM",
      "计算图",
      "组件归因",
      "奖励"
    ],
    "changes": "重接七条有向边，分开三个权重的下标并校正弧线端点。按原页合并图注跨行断词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 34,
      "texts": 20,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/component-paths/thumb.png",
      "reference": "figures/component-paths/reference.png",
      "ppt": "figures/component-paths/ppt.png",
      "drawing": "figures/component-paths/drawio.png",
      "pptx": "figures/component-paths/component-paths.pptx",
      "drawio": "figures/component-paths/component-paths.drawio"
    },
    "palette": {
      "name": "黑色为变量与依赖关系，白色为背景",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、权重与依赖关系"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 94.023
        },
        {
          "hex": "#000000",
          "pct": 1.885
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.08
        },
        {
          "hex": "#4E4E4E",
          "pct": 0.063
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.048
        },
        {
          "hex": "#EBEBEB",
          "pct": 0.046
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.043
        },
        {
          "hex": "#A5A5A5",
          "pct": 0.043
        },
        {
          "hex": "#A7A7A7",
          "pct": 0.042
        },
        {
          "hex": "#767676",
          "pct": 0.042
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Computational graph of a LM, focusing on component C. Components in earlier and later layers are folded into W_early and W_late respectively.",
    "page_link": "index.html#component-paths",
    "copyright": "© 2025 Jiahai Feng, Stuart Russell, Jacob Steinhardt"
  },
  {
    "id": "deal-iteration",
    "name": "Left: DEAL generates a sequence of reconstructions xₖ₊₁ via (6) from the inputs y and H, initalization x₀ = 0, and hyperparameters σ and λ.",
    "title": "DEALing with Image Reconstruction: Deep Attentive Least Squares",
    "year": 2025,
    "authors": "Mehrsa Pourya, Erich Kobler, Michael Unser, Sebastian Neumayer",
    "edition": "ICML 2025 · PMLR 267, pp. 49689–49708",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/pourya25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/pourya25a/pourya25a.pdf",
    "page": 4,
    "section": "3.1. DEAL reconstruction and multi-conv block, Fig. 1",
    "figure": "1",
    "type": "算法机制图",
    "layout": "左侧沿掩码、重建、停止条件读下去，未满足条件时返回，满足时输出。右侧展开卷积与非线性变换。",
    "function": "DEAL 根据当前重建生成掩码，求解加权线性系统，迭代更新重建结果。",
    "transfer": "替换求解器时保留输入与超参数的独立入口，同时检查返回支路和输出符号。",
    "keywords": [
      "DEAL",
      "图像重建",
      "迭代求解",
      "掩码生成"
    ],
    "changes": "重排线性系统的转置、上下标和估计符号，恢复循环、分支及两级卷积。保留原图注的 initalization 拼写。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 102,
      "texts": 51,
      "drawio_edges": 20,
      "ppt_attached": 20,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/deal-iteration/thumb.png",
      "reference": "figures/deal-iteration/reference.png",
      "ppt": "figures/deal-iteration/ppt.png",
      "drawing": "figures/deal-iteration/drawio.png",
      "pptx": "figures/deal-iteration/deal-iteration.pptx",
      "drawio": "figures/deal-iteration/deal-iteration.drawio"
    },
    "palette": {
      "name": "灰色为重建过程，浅红为掩码，青绿与浅黄区分卷积和非线性变换",
      "roles": [
        {
          "hex": "#EFEFEF",
          "role": "迭代区"
        },
        {
          "hex": "#D5D5D5",
          "role": "重建块"
        },
        {
          "hex": "#FFD0C4",
          "role": "掩码生成"
        },
        {
          "hex": "#D2FBFF",
          "role": "多卷积块"
        },
        {
          "hex": "#B9F8C0",
          "role": "混合卷积"
        },
        {
          "hex": "#FBFCBC",
          "role": "非线性变换"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 49.706
        },
        {
          "hex": "#EFEFEF",
          "pct": 19.527
        },
        {
          "hex": "#FFD0C4",
          "pct": 6.313
        },
        {
          "hex": "#FFD1C4",
          "pct": 5.155
        },
        {
          "hex": "#D5D5D5",
          "pct": 3.016
        },
        {
          "hex": "#FFD1C5",
          "pct": 2.371
        },
        {
          "hex": "#FFD0C5",
          "pct": 1.659
        },
        {
          "hex": "#B9F8C0",
          "pct": 1.557
        },
        {
          "hex": "#000000",
          "pct": 0.938
        },
        {
          "hex": "#FED0C4",
          "pct": 0.829
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Left: DEAL generates a sequence of reconstructions xₖ₊₁ via (6) from the inputs y and H, initalization x₀ = 0, and hyperparameters σ and λ.",
    "page_link": "index.html#deal-iteration",
    "copyright": "© 2025 Mehrsa Pourya, Erich Kobler, Michael Unser, Sebastian Neumayer"
  },
  {
    "id": "ibfs-search",
    "name": "Illustration of our IBFS and related approaches.",
    "title": "Revisiting Neural Networks for Few-Shot Learning: A Zero-Cost NAS Perspective",
    "year": 2025,
    "authors": "Haidong Kang",
    "edition": "ICML 2025 · PMLR 267, pp. 28959–28976",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/kang25e.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/kang25e/kang25e.pdf",
    "page": 2,
    "section": "1. Introduction, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "按三栏分别追踪训练和测试。用下方图例区分训练、模型更新、测试和无需训练的路径。",
    "function": "并列比较三种架构搜索流程，展示 IBFS 如何在不同任务之间更新模型并用于测试。",
    "transfer": "增删任务时同步调整任务编号及对应学习器，保留训练与测试的分界。",
    "keywords": [
      "IBFS",
      "NAS",
      "架构搜索",
      "元学习"
    ],
    "changes": "还原三栏和图例。绿色更新箭头改为折线避开标签。原图第三栏前两个学习器均写 n+1，按原页保留。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 175,
      "texts": 78,
      "drawio_edges": 30,
      "ppt_attached": 30,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ibfs-search/thumb.png",
      "reference": "figures/ibfs-search/reference.png",
      "ppt": "figures/ibfs-search/ppt.png",
      "drawing": "figures/ibfs-search/drawio.png",
      "pptx": "figures/ibfs-search/ibfs-search.pptx",
      "drawio": "figures/ibfs-search/ibfs-search.drawio"
    },
    "palette": {
      "name": "橙色和灰蓝区分训练与测试任务，绿色为架构搜索，青色为任务学习器",
      "roles": [
        {
          "hex": "#F69954",
          "role": "训练任务"
        },
        {
          "hex": "#ABC4CF",
          "role": "测试任务"
        },
        {
          "hex": "#8BB76D",
          "role": "架构搜索"
        },
        {
          "hex": "#66C2C1",
          "role": "任务学习器"
        },
        {
          "hex": "#E96D0B",
          "role": "元学习器"
        },
        {
          "hex": "#DDE5EC",
          "role": "图例背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.306
        },
        {
          "hex": "#DDE5EC",
          "pct": 8.272
        },
        {
          "hex": "#8BB76D",
          "pct": 3.307
        },
        {
          "hex": "#F69954",
          "pct": 2.551
        },
        {
          "hex": "#ABC4CF",
          "pct": 1.978
        },
        {
          "hex": "#66C2C1",
          "pct": 1.362
        },
        {
          "hex": "#E96D0B",
          "pct": 1.331
        },
        {
          "hex": "#000000",
          "pct": 1.134
        },
        {
          "hex": "#508130",
          "pct": 0.187
        },
        {
          "hex": "#AC1640",
          "pct": 0.122
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of our IBFS and related approaches.",
    "page_link": "index.html#ibfs-search",
    "copyright": "© 2025 Haidong Kang"
  },
  {
    "id": "oric-transport",
    "name": "Overview of our proposed method ORIC.",
    "title": "Reducing Confounding Bias without Data Splitting for Causal Inference via Optimal Transport",
    "year": 2025,
    "authors": "Yuguang Yan, Zongyu Li, Haolin Yang, Zeqin Yang, Hao Zhou, Ruichu Cai, Zhifeng Hao",
    "edition": "ICML 2025 · PMLR 267, pp. 70249–70267",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/yan25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/yan25a/yan25a.pdf",
    "page": 6,
    "section": "4.3. Algorithm, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "中间追踪表征与处理变量汇合后的预测路径，下方追踪两种分布，右侧检查预测与目标值进入损失的位置。",
    "function": "ORIC 将表征和处理变量用于结果预测，并利用条件分布与边缘分布计算传输项。",
    "transfer": "替换表征模块时同时检查预测分支和分布分支，避免调换两种分布的输入。",
    "keywords": [
      "ORIC",
      "因果推断",
      "最优传输",
      "表征学习"
    ],
    "changes": "分离两条分布连线，重建损失符号和估计帽。GPS Estimation 改为横排，避开竖向连线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 69,
      "texts": 19,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/oric-transport/thumb.png",
      "reference": "figures/oric-transport/reference.png",
      "ppt": "figures/oric-transport/ppt.png",
      "drawing": "figures/oric-transport/drawio.png",
      "pptx": "figures/oric-transport/oric-transport.pptx",
      "drawio": "figures/oric-transport/oric-transport.drawio"
    },
    "palette": {
      "name": "浅蓝和浅绿区分学习与预测，金色为条件分布，蓝色为边缘分布，橙色为预测值",
      "roles": [
        {
          "hex": "#DDE6F3",
          "role": "表征学习区"
        },
        {
          "hex": "#EDF7E9",
          "role": "结果预测区"
        },
        {
          "hex": "#F0FFFF",
          "role": "损失区"
        },
        {
          "hex": "#AECDB6",
          "role": "学习表征"
        },
        {
          "hex": "#FFC000",
          "role": "条件分布"
        },
        {
          "hex": "#4471C4",
          "role": "边缘分布"
        },
        {
          "hex": "#ED7D31",
          "role": "预测值"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 44.408
        },
        {
          "hex": "#DDE6F3",
          "pct": 15.955
        },
        {
          "hex": "#F0FFFF",
          "pct": 14.556
        },
        {
          "hex": "#EDF7E9",
          "pct": 11.4
        },
        {
          "hex": "#E7E6E6",
          "pct": 2.81
        },
        {
          "hex": "#E7E5E6",
          "pct": 2.365
        },
        {
          "hex": "#AECDB6",
          "pct": 1.754
        },
        {
          "hex": "#000000",
          "pct": 1.048
        },
        {
          "hex": "#FFC000",
          "pct": 0.272
        },
        {
          "hex": "#4471C4",
          "pct": 0.27
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of our proposed method ORIC.",
    "page_link": "index.html#oric-transport",
    "copyright": "© 2025 Yuguang Yan, Zongyu Li, Haolin Yang, Zeqin Yang, Hao Zhou, Ruichu Cai, Zhifeng Hao"
  },
  {
    "id": "preference-codebook",
    "name": "Overview of Latent Preference Coding.",
    "title": "Latent Preference Coding: Aligning Large Language Models via Discrete Latent Codes",
    "year": 2025,
    "authors": "Zhuocheng Gong, Jian Guan, Wei Wu, Huishuai Zhang, Dongyan Zhao",
    "edition": "ICML 2025 · PMLR 267, pp. 19897–19911",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/gong25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/gong25a/gong25a.pdf",
    "page": 3,
    "section": "§3, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "从底部的共享 Transformer 层读起。先验读取提示，后验额外读取回答对。两条路径都指向码本，潜变量 z 再送入条件语言模型头。",
    "function": "展示如何将偏好编码成离散潜变量，并用采样得到的编码控制语言模型的输出。",
    "transfer": "调整码本容量时同步更改末项下标，检查先验、后验和策略分支的共享范围。",
    "keywords": [
      "Latent Preference Coding",
      "偏好对齐",
      "离散码本",
      "参数共享"
    ],
    "changes": "重建共享层的虚线外框、码本条目、条件分布及偏好顺序。调整后验公式各下标的间距。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 86,
      "texts": 45,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/preference-codebook/thumb.png",
      "reference": "figures/preference-codebook/reference.png",
      "ppt": "figures/preference-codebook/ppt.png",
      "drawing": "figures/preference-codebook/drawio.png",
      "pptx": "figures/preference-codebook/preference-codebook.pptx",
      "drawio": "figures/preference-codebook/preference-codebook.drawio"
    },
    "palette": {
      "name": "灰色表示策略，浅绿表示码本，浅橙和浅蓝区分先验与后验，藏青描出网络边界",
      "roles": [
        {
          "hex": "#D0CDCD",
          "role": "条件策略"
        },
        {
          "hex": "#E2F0D9",
          "role": "离散码本"
        },
        {
          "hex": "#FBE5D6",
          "role": "先验网络"
        },
        {
          "hex": "#DDEAF7",
          "role": "后验网络"
        },
        {
          "hex": "#172B51",
          "role": "共享层及网络边界"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 32.85
        },
        {
          "hex": "#D0CDCD",
          "pct": 18.362
        },
        {
          "hex": "#E2F0D9",
          "pct": 13.187
        },
        {
          "hex": "#FBE5D6",
          "pct": 12.384
        },
        {
          "hex": "#DDEAF7",
          "pct": 12.121
        },
        {
          "hex": "#000000",
          "pct": 2.046
        },
        {
          "hex": "#172B51",
          "pct": 1.656
        },
        {
          "hex": "#DBD8D8",
          "pct": 0.145
        },
        {
          "hex": "#F7FBF4",
          "pct": 0.139
        },
        {
          "hex": "#E5F1DE",
          "pct": 0.135
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of Latent Preference Coding.",
    "page_link": "index.html#preference-codebook",
    "copyright": "© 2025 Zhuocheng Gong, Jian Guan, Wei Wu, Huishuai Zhang, Dongyan Zhao"
  },
  {
    "id": "gs-poweropt",
    "name": "A Flowchart of GS-PowerOpt",
    "title": "Global Optimization with a Power-Transformed Objective and Gaussian Smoothing",
    "year": 2025,
    "authors": "Chen Xu",
    "edition": "ICML 2025 · PMLR 267, pp. 69189–69216",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/xu25g.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/xu25g/xu25g.pdf",
    "page": 4,
    "section": "§2.3, Fig. 2",
    "figure": "2",
    "type": "算法机制图",
    "layout": "沿水平箭头阅读。幂变换引入 N，高斯平滑进一步引入 σ，随机梯度上升输出 μ 的最优解。",
    "function": "说明 GS-PowerOpt 如何用幂变换和高斯平滑构造适合梯度上升的目标。",
    "transfer": "更换目标函数时核对 N 和 σ 的下标，并保留最优解的星号。",
    "keywords": [
      "GS-PowerOpt",
      "全局优化",
      "高斯平滑",
      "随机梯度上升"
    ],
    "changes": "将指数、下标和最优解星号拆成可编辑文字，末段箭头下移，避开 Ascent。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 23,
      "texts": 17,
      "drawio_edges": 3,
      "ppt_attached": 3,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gs-poweropt/thumb.png",
      "reference": "figures/gs-poweropt/reference.png",
      "ppt": "figures/gs-poweropt/ppt.png",
      "drawing": "figures/gs-poweropt/drawio.png",
      "pptx": "figures/gs-poweropt/gs-poweropt.pptx",
      "drawio": "figures/gs-poweropt/gs-poweropt.drawio"
    },
    "palette": {
      "name": "黑字和黑色箭头表示数学表达式与变换顺序，背景为白色",
      "roles": [
        {
          "hex": "#000000",
          "role": "目标函数、运算及方向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 91.863
        },
        {
          "hex": "#000000",
          "pct": 1.145
        },
        {
          "hex": "#434343",
          "pct": 0.259
        },
        {
          "hex": "#F3F3F3",
          "pct": 0.126
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.103
        },
        {
          "hex": "#727272",
          "pct": 0.095
        },
        {
          "hex": "#7A7A7A",
          "pct": 0.089
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.087
        },
        {
          "hex": "#8B8B8B",
          "pct": 0.085
        },
        {
          "hex": "#E7E7E7",
          "pct": 0.08
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A Flowchart of GS-PowerOpt",
    "page_link": "index.html#gs-poweropt",
    "copyright": "© 2025 Chen Xu"
  },
  {
    "id": "ubmoe-layers",
    "name": "The model architecture and design ideas of UBMoE-LLM.",
    "title": "What Limits Bidirectional Model’s Generative Capabilities? A Uni-Bi-Directional Mixture-of-Expert Method For Bidirectional Fine-tuning",
    "year": 2025,
    "authors": "Zuchao Li, Yonghua Hei, Qiwei Li, Lefei Zhang, Ping Wang, Hai Zhao, Baoyuan Qi, Liu Guoming",
    "edition": "ICML 2025 · PMLR 267, pp. 34564–34577",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/li25y.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/li25y/li25y.pdf",
    "page": 7,
    "section": "§4.2, Fig. 4",
    "figure": "4",
    "type": "模型结构图",
    "layout": "左侧从注意力依赖和词元可见性说明设计动机。右侧蓝线从对比学习得到的双向专家指向混合层中的同一专家，路由器另有单向分支。",
    "function": "解释 UBMoE-LLM 为什么采用双向专家，以及如何把它接入单向模型的混合前馈层。",
    "transfer": "保留双向专家转移的终点、路由器的两种线型及残差路径。左侧小图说明设计动机，不能单独读作定量数据。",
    "keywords": [
      "UBMoE-LLM",
      "混合专家",
      "双向注意力",
      "对比学习"
    ],
    "changes": "重绘依赖矩阵、趋势示意和两套网络。斜排及竖排标签改为横排，柱内文字移至柱下，趋势线用分段线近似。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 208,
      "texts": 50,
      "drawio_edges": 52,
      "ppt_attached": 52,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ubmoe-layers/thumb.png",
      "reference": "figures/ubmoe-layers/reference.png",
      "ppt": "figures/ubmoe-layers/ppt.png",
      "drawing": "figures/ubmoe-layers/drawio.png",
      "pptx": "figures/ubmoe-layers/ubmoe-layers.pptx",
      "drawio": "figures/ubmoe-layers/ubmoe-layers.drawio"
    },
    "palette": {
      "name": "浅橙表示注意力，浅绿表示归一化，淡紫表示混合层，蓝线标记双向专家的转移",
      "roles": [
        {
          "hex": "#FAE4D6",
          "role": "注意力"
        },
        {
          "hex": "#E2EED9",
          "role": "归一化及残差"
        },
        {
          "hex": "#DDE1F5",
          "role": "专家混合层"
        },
        {
          "hex": "#F3F0F1",
          "role": "前馈专家"
        },
        {
          "hex": "#C7E4B3",
          "role": "前序依赖"
        },
        {
          "hex": "#B6C6EA",
          "role": "后续依赖"
        },
        {
          "hex": "#EE939E",
          "role": "对角依赖"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 74.83
        },
        {
          "hex": "#E2EED9",
          "pct": 3.562
        },
        {
          "hex": "#FAE4D6",
          "pct": 3.327
        },
        {
          "hex": "#DDE1F5",
          "pct": 2.548
        },
        {
          "hex": "#000000",
          "pct": 1.759
        },
        {
          "hex": "#F3F0F1",
          "pct": 1.745
        },
        {
          "hex": "#C7E4B3",
          "pct": 0.808
        },
        {
          "hex": "#B6C6EA",
          "pct": 0.795
        },
        {
          "hex": "#E44B5E",
          "pct": 0.592
        },
        {
          "hex": "#EE939E",
          "pct": 0.574
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The model architecture and design ideas of UBMoE-LLM.",
    "page_link": "index.html#ubmoe-layers",
    "copyright": "© 2025 Zuchao Li, Yonghua Hei, Qiwei Li, Lefei Zhang, Ping Wang, Hai Zhao, Baoyuan Qi, Liu Guoming"
  },
  {
    "id": "switchback-design",
    "name": "The proposed workflow guideline.",
    "title": "Unraveling the Interplay between Carryover Effects and Reward Autocorrelations in Switchback Experiments",
    "year": 2025,
    "authors": "Qianglin Wen, Chengchun Shi, Ying Yang, Niansheng Tang, Hongtu Zhu",
    "edition": "ICML 2025 · PMLR 267, pp. 66481–66519",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/wen25d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/wen25d/wen25d.pdf",
    "page": 9,
    "section": "§6 Discussion, Fig. 7",
    "figure": "7",
    "type": "技术路线图",
    "layout": "先判断是否满足马尔可夫假设。若不满足，增加时间间隔。若满足且延续效应弱，再按相关性选取设计，正相关指向 SB⁽¹⁾，其他情况指向 AD。延续效应不弱也指向 AD。",
    "function": "根据马尔可夫假设、延续效应和奖励相关性选择交替实验设计。",
    "transfer": "替换决策条件时保留两个独立的 AD 叶节点，检查每条分支上的条件与终点。",
    "keywords": [
      "Switchback",
      "实验设计",
      "延续效应",
      "决策树"
    ],
    "changes": "将七个判断和建议框、六条方向箭头及分支说明分离，保留 SB 的上标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 35,
      "texts": 16,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/switchback-design/thumb.png",
      "reference": "figures/switchback-design/reference.png",
      "ppt": "figures/switchback-design/ppt.png",
      "drawing": "figures/switchback-design/drawio.png",
      "pptx": "figures/switchback-design/switchback-design.pptx",
      "drawio": "figures/switchback-design/switchback-design.drawio"
    },
    "palette": {
      "name": "蓝色边框圈出判断与建议，黑色标示条件和流向",
      "roles": [
        {
          "hex": "#479FF8",
          "role": "决策和建议框"
        },
        {
          "hex": "#000000",
          "role": "判断、分支与箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 83.686
        },
        {
          "hex": "#479FF8",
          "pct": 3.88
        },
        {
          "hex": "#489FF8",
          "pct": 0.388
        },
        {
          "hex": "#000000",
          "pct": 0.374
        },
        {
          "hex": "#FEFFFF",
          "pct": 0.306
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.277
        },
        {
          "hex": "#61ADF9",
          "pct": 0.256
        },
        {
          "hex": "#FCFEFF",
          "pct": 0.244
        },
        {
          "hex": "#FAFCFF",
          "pct": 0.163
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.141
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The proposed workflow guideline.",
    "page_link": "index.html#switchback-design",
    "copyright": "© 2025 Qianglin Wen, Chengchun Shi, Ying Yang, Niansheng Tang, Hongtu Zhu"
  },
  {
    "id": "tripartite-lp",
    "name": "Illustration of the comprehensive supervised training process: The LP instance is encoded as a tripartite graph and solved by the LP solver.",
    "title": "Learning Initial Basis Selection for Linear Programming via Duality-Inspired Tripartite Graph Representation and Comprehensive Supervision",
    "year": 2025,
    "authors": "Anqi Lu, Junchi Yan",
    "edition": "ICML 2025 · PMLR 267, pp. 40831–40847",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/lu25q.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/lu25q/lu25q.pdf",
    "page": 7,
    "section": "§3.5, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左侧把求解器沿途取得的基预处理为多个标签。右侧从变量、约束与目标构成的三部图得到 logits 和预测基。下方损失接收三个输入。",
    "function": "说明线性规划初始基选择如何同时利用求解轨迹中的多组标签和三部图网络的预测。",
    "transfer": "增减变量时同步维护上下界、正负分量及约束索引，保留多标签到损失的直接连接。",
    "keywords": [
      "线性规划",
      "初始基选择",
      "三部图",
      "多标签监督"
    ],
    "changes": "将顶部弧线改为分层折线，按实线和虚线分开。恢复沿途基、成对上下标及三个损失输入。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 213,
      "texts": 91,
      "drawio_edges": 41,
      "ppt_attached": 41,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/tripartite-lp/thumb.png",
      "reference": "figures/tripartite-lp/reference.png",
      "ppt": "figures/tripartite-lp/ppt.png",
      "drawing": "figures/tripartite-lp/drawio.png",
      "pptx": "figures/tripartite-lp/tripartite-lp.pptx",
      "drawio": "figures/tripartite-lp/tripartite-lp.drawio"
    },
    "palette": {
      "name": "浅蓝表示求解器与预处理，蓝、黄、粉分别表示变量、约束与目标，橙框标出基序列",
      "roles": [
        {
          "hex": "#DAE3F5",
          "role": "求解器与标签预处理"
        },
        {
          "hex": "#B58B02",
          "role": "预测与监督框"
        },
        {
          "hex": "#B6C7EA",
          "role": "变量节点"
        },
        {
          "hex": "#FEE695",
          "role": "约束节点"
        },
        {
          "hex": "#F5B7BF",
          "role": "目标节点"
        },
        {
          "hex": "#C9691F",
          "role": "基序列"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 82.96
        },
        {
          "hex": "#DAE3F5",
          "pct": 6.611
        },
        {
          "hex": "#B58B02",
          "pct": 0.606
        },
        {
          "hex": "#B6C7EA",
          "pct": 0.552
        },
        {
          "hex": "#000000",
          "pct": 0.515
        },
        {
          "hex": "#FEE695",
          "pct": 0.399
        },
        {
          "hex": "#91ACE0",
          "pct": 0.266
        },
        {
          "hex": "#F5B7BF",
          "pct": 0.184
        },
        {
          "hex": "#C9691F",
          "pct": 0.17
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.125
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the comprehensive supervised training process: The LP instance is encoded as a tripartite graph and solved by the LP solver.",
    "page_link": "index.html#tripartite-lp",
    "copyright": "© 2025 Anqi Lu, Junchi Yan"
  },
  {
    "id": "temporal-geometry",
    "name": "Architecture of our method.",
    "title": "Analytical Construction on Geometric Architectures: Transitioning from Static to Temporal Link Prediction",
    "year": 2025,
    "authors": "Yadong Sun, Xiaofeng Cao, Ivor Tsang, Heng Tao Shen",
    "edition": "ICML 2025 · PMLR 267, pp. 57336–57354",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/sun25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/sun25a/sun25a.pdf",
    "page": 4,
    "section": "§4.1, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "按三个时间快照读取局部图。两条几何分支经非线性激活进入 GRU。更新后的状态一边送入解码器，一边写入历史库，经时间聚合返回 GRU。",
    "function": "展示动态链接预测中局部几何表示、历史状态聚合和门控更新如何共同产生预测。",
    "transfer": "改动历史窗口时同步更新快照、状态和时间索引，检查重置门、更新门及解码器的两项任务。",
    "keywords": [
      "动态网络",
      "双曲几何",
      "GRU",
      "时间聚合",
      "链接预测"
    ],
    "changes": "恢复上方解码器、损失与任务。竖排标签改为横排，双曲网格、历史快照和时间分布用简化的可编辑示意重绘，保留原页两处相同的 new,t 下标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 596,
      "texts": 83,
      "drawio_edges": 143,
      "ppt_attached": 143,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/temporal-geometry/thumb.png",
      "reference": "figures/temporal-geometry/reference.png",
      "ppt": "figures/temporal-geometry/ppt.png",
      "drawing": "figures/temporal-geometry/drawio.png",
      "pptx": "figures/temporal-geometry/temporal-geometry.pptx",
      "drawio": "figures/temporal-geometry/temporal-geometry.drawio"
    },
    "palette": {
      "name": "蓝色表示欧氏分支及时间聚合，浅橙表示双曲映射，浅黄表示运算与目标，淡蓝箭头连接模块",
      "roles": [
        {
          "hex": "#C7D4EC",
          "role": "欧氏表示及时间聚合"
        },
        {
          "hex": "#FFDFB4",
          "role": "双曲空间映射"
        },
        {
          "hex": "#FFF1CC",
          "role": "运算和优化目标"
        },
        {
          "hex": "#BCD6ED",
          "role": "跨模块数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.967
        },
        {
          "hex": "#C7D4EC",
          "pct": 5.655
        },
        {
          "hex": "#FFF1CC",
          "pct": 5.019
        },
        {
          "hex": "#000000",
          "pct": 3.817
        },
        {
          "hex": "#FFDFB4",
          "pct": 1.515
        },
        {
          "hex": "#BCD6ED",
          "pct": 0.911
        },
        {
          "hex": "#E5E5E5",
          "pct": 0.817
        },
        {
          "hex": "#ECECEC",
          "pct": 0.391
        },
        {
          "hex": "#E7E7E7",
          "pct": 0.39
        },
        {
          "hex": "#888888",
          "pct": 0.199
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of our method.",
    "page_link": "index.html#temporal-geometry",
    "copyright": "© 2025 Yadong Sun, Xiaofeng Cao, Ivor Tsang, Heng Tao Shen"
  },
  {
    "id": "agdiff",
    "name": "An illustration of the proposed AGDiff framework.",
    "title": "Leveraging Diffusion Model as Pseudo-Anomalous Graph Generator for Graph-Level Anomaly Detection",
    "year": 2025,
    "authors": "Jinyu Cai, Yunhe Zhang, Fusheng Liu, See-Kiong Ng",
    "edition": "ICML 2025 · PMLR 267, pp. 6409–6425",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/cai25l.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/cai25l/cai25l.pdf",
    "page": 2,
    "section": "PDF p. 2, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "先编码原图，施加扰动条件后逆向去噪并解码。下方把两类图送入同一图网络，经图级表示和预测器输出分数。",
    "function": "展示 AGDiff 如何通过潜空间扩散生成伪异常图，并训练图异常检测器。",
    "transfer": "更改异常类型时分别标记新增和移除的边，保留两套图表示的区别。",
    "keywords": [
      "AGDiff",
      "异常检测",
      "图扩散",
      "伪异常"
    ],
    "changes": "复原原图和伪异常图的边、迭代方向、双检测输入、上下标和输出分组。块箭头换为连接器，密度形状用可编辑轮廓近似。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 249,
      "texts": 43,
      "drawio_edges": 54,
      "ppt_attached": 54,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/agdiff/thumb.png",
      "reference": "figures/agdiff/reference.png",
      "ppt": "figures/agdiff/ppt.png",
      "drawing": "figures/agdiff/drawio.png",
      "pptx": "figures/agdiff/agdiff.pptx",
      "drawio": "figures/agdiff/agdiff.drawio"
    },
    "palette": {
      "name": "淡蓝区表示预训练，暖白区表示联合训练，浅绿和浅橙区分扩散方向",
      "roles": [
        {
          "hex": "#F1F4FA",
          "role": "预训练"
        },
        {
          "hex": "#FEF9F5",
          "role": "联合训练"
        },
        {
          "hex": "#E1EFD9",
          "role": "编码与前向扩散"
        },
        {
          "hex": "#FAE4D5",
          "role": "去噪网络"
        },
        {
          "hex": "#EBF8F4",
          "role": "图表示"
        },
        {
          "hex": "#FFEAE8",
          "role": "预测器"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FEF9F5",
          "pct": 44.417
        },
        {
          "hex": "#FFFFFF",
          "pct": 16.749
        },
        {
          "hex": "#F1F4FA",
          "pct": 8.061
        },
        {
          "hex": "#FFEAE8",
          "pct": 3.667
        },
        {
          "hex": "#FAE4D5",
          "pct": 3.093
        },
        {
          "hex": "#000000",
          "pct": 2.884
        },
        {
          "hex": "#E1EFD9",
          "pct": 2.819
        },
        {
          "hex": "#EBF8F4",
          "pct": 2.175
        },
        {
          "hex": "#F9FCF7",
          "pct": 2.104
        },
        {
          "hex": "#FCF3ED",
          "pct": 2.077
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "An illustration of the proposed AGDiff framework.",
    "page_link": "index.html#agdiff",
    "copyright": "© 2025 Jinyu Cai, Yunhe Zhang, Fusheng Liu, See-Kiong Ng"
  },
  {
    "id": "autocate",
    "name": "AutoCATE builds a pipeline in three stages.",
    "title": "AutoCATE: End-to-End, Automated Treatment Effect Estimation",
    "year": 2025,
    "authors": "Toon Vanderschueren, Tim Verdonck, Mihaela Van Der Schaar, Wouter Verbeke",
    "edition": "ICML 2025 · PMLR 267, pp. 60880–60904",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/vanderschueren25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/vanderschueren25a/vanderschueren25a.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "上方按评价、估计、集成从左到右展开。下方分别列出预处理步骤和可选的基学习器。",
    "function": "展示 AutoCATE 怎样评价风险度量、调优条件平均处理效应估计流程并选择模型或集成。",
    "transfer": "添加算法时按所在阶段放置，区分可选方法与必须依次执行的步骤。",
    "keywords": [
      "AutoCATE",
      "因果推断",
      "处理效应",
      "自动机器学习"
    ],
    "changes": "恢复横向渐变、三个阶段的全部选项、预处理箭头和三行基学习器。原来的装饰性箭头改成可连接箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 102,
      "texts": 48,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/autocate/thumb.png",
      "reference": "figures/autocate/reference.png",
      "ppt": "figures/autocate/ppt.png",
      "drawing": "figures/autocate/drawio.png",
      "pptx": "figures/autocate/autocate.pptx",
      "drawio": "figures/autocate/autocate.drawio"
    },
    "palette": {
      "name": "黄、红、绿区分三个阶段，灰色表示通用机器学习组件",
      "roles": [
        {
          "hex": "#FFBD58",
          "role": "评价选项"
        },
        {
          "hex": "#FF5757",
          "role": "估计选项"
        },
        {
          "hex": "#4FD0A6",
          "role": "集成选项"
        },
        {
          "hex": "#666565",
          "role": "预处理及基学习器"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 30.928
        },
        {
          "hex": "#666565",
          "pct": 12.908
        },
        {
          "hex": "#E3FFD9",
          "pct": 3.882
        },
        {
          "hex": "#E1E1E1",
          "pct": 3.694
        },
        {
          "hex": "#FFF2E1",
          "pct": 3.369
        },
        {
          "hex": "#FFD9E4",
          "pct": 3.257
        },
        {
          "hex": "#E2E2E2",
          "pct": 2.941
        },
        {
          "hex": "#FF5757",
          "pct": 2.912
        },
        {
          "hex": "#FFBD58",
          "pct": 2.837
        },
        {
          "hex": "#E8E7E7",
          "pct": 2.458
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "AutoCATE builds a pipeline in three stages.",
    "page_link": "index.html#autocate",
    "copyright": "© 2025 Toon Vanderschueren, Tim Verdonck, Mihaela Van Der Schaar, Wouter Verbeke"
  },
  {
    "id": "autogfm",
    "name": "The framework of Automated Graph Foundation Model with Adaptive Architecture Customization(AutoGFM).",
    "title": "AutoGFM: Automated Graph Foundation Model with Adaptive Architecture Customization",
    "year": 2025,
    "authors": "Haibo Chen, Xin Wang, Zeyang Zhang, Haoyang Li, Ling Feng, Wenwu Zhu",
    "edition": "ICML 2025 · PMLR 267, pp. 9295–9315",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/chen25bp.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/chen25bp/chen25bp.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左侧编码器和距离约束区分同源与异源样本。上方两个预测器连接共享权重超网，下方课程式搜索逐步形成右侧三种定制路径。",
    "function": "展示 AutoGFM 如何分离图表示中的不变和可变部分，再为不同图数据选择架构。",
    "transfer": "替换候选算子时同步检查超网、搜索快照和右侧结果，保留距离最小化与最大化箭头的相反方向。",
    "keywords": [
      "AutoGFM",
      "图基础模型",
      "架构搜索",
      "对比学习"
    ],
    "changes": "恢复三段标题、上下标和距离图例。将输入邻域外轮廓简化为圆，交织色带改用折线，分开重合的搜索路径。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 556,
      "texts": 89,
      "drawio_edges": 128,
      "ppt_attached": 128,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/autogfm/thumb.png",
      "reference": "figures/autogfm/reference.png",
      "ppt": "figures/autogfm/ppt.png",
      "drawing": "figures/autogfm/drawio.png",
      "pptx": "figures/autogfm/autogfm.pptx",
      "drawio": "figures/autogfm/autogfm.drawio"
    },
    "palette": {
      "name": "蓝、红、黄区分数据路径，橙和绿区分两种预测分支，浅橙为候选算子",
      "roles": [
        {
          "hex": "#F3F3F3",
          "role": "模型背景"
        },
        {
          "hex": "#FBE5D6",
          "role": "候选算子"
        },
        {
          "hex": "#DAE8FC",
          "role": "图节点"
        },
        {
          "hex": "#E2F0D9",
          "role": "辅助预测器"
        },
        {
          "hex": "#FFD966",
          "role": "第三组数据"
        },
        {
          "hex": "#6B8EBF",
          "role": "第一组路径"
        },
        {
          "hex": "#B75450",
          "role": "第二组路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F3F3F3",
          "pct": 46.631
        },
        {
          "hex": "#FFFFFF",
          "pct": 31.568
        },
        {
          "hex": "#FBE5D6",
          "pct": 2.48
        },
        {
          "hex": "#000000",
          "pct": 2.008
        },
        {
          "hex": "#DAE8FC",
          "pct": 1.055
        },
        {
          "hex": "#DDEAF6",
          "pct": 0.94
        },
        {
          "hex": "#E2F0D9",
          "pct": 0.664
        },
        {
          "hex": "#F8CAAD",
          "pct": 0.597
        },
        {
          "hex": "#FAD4ED",
          "pct": 0.587
        },
        {
          "hex": "#C45A11",
          "pct": 0.439
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The framework of Automated Graph Foundation Model with Adaptive Architecture Customization(AutoGFM).",
    "page_link": "index.html#autogfm",
    "copyright": "© 2025 Haibo Chen, Xin Wang, Zeyang Zhang, Haoyang Li, Ling Feng, Wenwu Zhu"
  },
  {
    "id": "copy-meta",
    "name": "(a) Task Structure: Previous studies focused on a copying-task setup, where the query’s answer remains unchanged by context, allowing the model to either memorize pairs or match and copy from context.",
    "title": "Beyond Induction Heads: In-Context Meta Learning Induces Multi-Phase Circuit Emergence",
    "year": 2025,
    "authors": "Gouki Minegishi, Hiroki Furuta, Shohei Taniguchi, Yusuke Iwasawa, Yutaka Matsuo",
    "edition": "ICML 2025 · PMLR 267, pp. 44372–44395",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/minegishi25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/minegishi25a/minegishi25a.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "左上展示复制，左下展示依赖具体任务的标签映射。右边展示两个注意力层和逐词元 MLP。",
    "function": "比较从上下文匹配并复制答案与先推断任务再预测标签两种设置。",
    "transfer": "替换示例时同步调整类别颜色、任务标签形状及右侧序列的因果连接。",
    "keywords": [
      "上下文学习",
      "元学习",
      "复制任务",
      "注意力"
    ],
    "changes": "分开匹配、复制、推断和预测线，重建类别色块与标签形状。右侧连线在注意力层的边界处分段。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 276,
      "texts": 60,
      "drawio_edges": 59,
      "ppt_attached": 59,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/copy-meta/thumb.png",
      "reference": "figures/copy-meta/reference.png",
      "ppt": "figures/copy-meta/ppt.png",
      "drawing": "figures/copy-meta/drawio.png",
      "pptx": "figures/copy-meta/copy-meta.pptx",
      "drawio": "figures/copy-meta/copy-meta.drawio"
    },
    "palette": {
      "name": "红蓝绿表示类别，深蓝标记推断路径，浅蓝和浅黄区分注意力层与 MLP",
      "roles": [
        {
          "hex": "#CFE2F3",
          "role": "注意力"
        },
        {
          "hex": "#FFF2CC",
          "role": "多层感知机"
        },
        {
          "hex": "#8ED973",
          "role": "绿色类别"
        },
        {
          "hex": "#FF4040",
          "role": "红色类别"
        },
        {
          "hex": "#4E95D9",
          "role": "蓝色类别"
        },
        {
          "hex": "#156082",
          "role": "复制和推断路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.494
        },
        {
          "hex": "#CFE2F3",
          "pct": 4.452
        },
        {
          "hex": "#FFF2CC",
          "pct": 2.184
        },
        {
          "hex": "#000000",
          "pct": 1.332
        },
        {
          "hex": "#8ED973",
          "pct": 1.227
        },
        {
          "hex": "#FF4040",
          "pct": 0.996
        },
        {
          "hex": "#4E95D9",
          "pct": 0.77
        },
        {
          "hex": "#7E7E7E",
          "pct": 0.637
        },
        {
          "hex": "#156082",
          "pct": 0.503
        },
        {
          "hex": "#E59EDD",
          "pct": 0.457
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "(a) Task Structure: Previous studies focused on a copying-task setup, where the query’s answer remains unchanged by context, allowing the model to either memorize pairs or match and copy from context.",
    "page_link": "index.html#copy-meta",
    "copyright": "© 2025 Gouki Minegishi, Hiroki Furuta, Shohei Taniguchi, Yusuke Iwasawa, Yutaka Matsuo"
  },
  {
    "id": "heaviside-network",
    "name": "Schematics and parameters of the model’s architecture.",
    "title": "Feature-Mapping Topology Optimization with Neural Heaviside Signed Distance Functions",
    "year": 2025,
    "authors": "Aleksandr Kolomeitsev, Anh-Huy Phan",
    "edition": "ICML 2025 · PMLR 267, pp. 31249–31274",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/kolomeitsev25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/kolomeitsev25a/kolomeitsev25a.pdf",
    "page": 17,
    "section": "PDF p. 17, Fig. 10",
    "figure": "10",
    "type": "模型结构图",
    "layout": "上方共用六层示意，三张表分别给出参数。下方 DeepSDF 结构将 495 维特征和原始的 17 维输入拼接，再经线性层与 Tanh 输出。",
    "function": "展示形状编码器、重建解码器和两种 Heaviside 解码器的维度配置。",
    "transfer": "修改输入维度时同时更新参数表、第四层输出宽度和拼接后的下一层输入。",
    "keywords": [
      "Heaviside",
      "DeepSDF",
      "形状编码",
      "跳跃连接"
    ],
    "changes": "移除图外标题，按原图保留 LeakReLU 与 ReLU 两种拼写。改为横读层名，恢复三张参数表、拼接路径与 Tanh 框。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 256,
      "texts": 145,
      "drawio_edges": 19,
      "ppt_attached": 19,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/heaviside-network/thumb.png",
      "reference": "figures/heaviside-network/reference.png",
      "ppt": "figures/heaviside-network/ppt.png",
      "drawing": "figures/heaviside-network/drawio.png",
      "pptx": "figures/heaviside-network/heaviside-network.pptx",
      "drawio": "figures/heaviside-network/heaviside-network.drawio"
    },
    "palette": {
      "name": "蓝色为线性层，绿色为归一化与激活，红橙为输入，黄色为拼接，紫色为末端激活",
      "roles": [
        {
          "hex": "#00ADEF",
          "role": "线性层"
        },
        {
          "hex": "#00FF00",
          "role": "归一化与激活"
        },
        {
          "hex": "#EAEAEA",
          "role": "表头"
        },
        {
          "hex": "#FF7C00",
          "role": "潜变量"
        },
        {
          "hex": "#FF0000",
          "role": "位置变量"
        },
        {
          "hex": "#FFF100",
          "role": "拼接层"
        },
        {
          "hex": "#9966CC",
          "role": "末端激活"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 69.43
        },
        {
          "hex": "#00ADEF",
          "pct": 8.981
        },
        {
          "hex": "#00FF00",
          "pct": 7.506
        },
        {
          "hex": "#000000",
          "pct": 4.124
        },
        {
          "hex": "#EAEAEA",
          "pct": 2.431
        },
        {
          "hex": "#FFF100",
          "pct": 0.377
        },
        {
          "hex": "#9966CC",
          "pct": 0.205
        },
        {
          "hex": "#FF7C00",
          "pct": 0.195
        },
        {
          "hex": "#545454",
          "pct": 0.164
        },
        {
          "hex": "#FF0000",
          "pct": 0.156
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Schematics and parameters of the model’s architecture.",
    "page_link": "index.html#heaviside-network",
    "copyright": "© 2025 Aleksandr Kolomeitsev, Anh-Huy Phan"
  },
  {
    "id": "mminference-patterns",
    "name": "The framework of MMInference, encompassing both inter- and intra-modality sparse attention patterns.",
    "title": "MMInference: Accelerating Pre-filling for Long-Context Visual Language Models via Modality-Aware Permutation Sparse Attention",
    "year": 2025,
    "authors": "Yucheng Li, Huiqiang Jiang, Chengruidong Zhang, Qianhui Wu, Xufang Luo, Surin Ahn, Amir H. Abdi, Dongsheng Li, Jianfeng Gao, Yuqing Yang, Lili Qiu",
    "edition": "ICML 2025 · PMLR 267, pp. 34998–35020",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/li25aq.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/li25aq/li25aq.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 4",
    "figure": "4",
    "type": "模块交互图",
    "layout": "上排比较无边界、键边界、查询边界和二维边界。下排依次给出 Λ 形、竖线与斜线、网格及置换示例。",
    "function": "说明 MMInference 如何区分跨模态边界与模态内稀疏注意力模式。",
    "transfer": "变更边界位置时保持因果三角区，单独调整最后一段查询对应的蓝色区域。",
    "keywords": [
      "MMInference",
      "稀疏注意力",
      "跨模态",
      "因果掩码"
    ],
    "changes": "恢复双排标题、边界色带和交叠区。将斜线、网格、末尾查询区及置换三角逐个重画。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 161,
      "texts": 26,
      "drawio_edges": 43,
      "ppt_attached": 43,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/mminference-patterns/thumb.png",
      "reference": "figures/mminference-patterns/reference.png",
      "ppt": "figures/mminference-patterns/ppt.png",
      "drawing": "figures/mminference-patterns/drawio.png",
      "pptx": "figures/mminference-patterns/mminference-patterns.pptx",
      "drawio": "figures/mminference-patterns/mminference-patterns.drawio"
    },
    "palette": {
      "name": "浅粉表示可见区域，深粉表示边界，蓝灰表示末尾查询区",
      "roles": [
        {
          "hex": "#ECBFBF",
          "role": "可见区域"
        },
        {
          "hex": "#C2929F",
          "role": "边界带"
        },
        {
          "hex": "#042333",
          "role": "掩码外框"
        },
        {
          "hex": "#B6CCD7",
          "role": "末尾查询区"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 65.472
        },
        {
          "hex": "#FBFBFB",
          "pct": 16.005
        },
        {
          "hex": "#ECBFBF",
          "pct": 7.804
        },
        {
          "hex": "#C2929F",
          "pct": 2.126
        },
        {
          "hex": "#000000",
          "pct": 1.856
        },
        {
          "hex": "#042333",
          "pct": 1.359
        },
        {
          "hex": "#BE8E9C",
          "pct": 0.568
        },
        {
          "hex": "#B6CCD7",
          "pct": 0.433
        },
        {
          "hex": "#EDBDBD",
          "pct": 0.348
        },
        {
          "hex": "#301A26",
          "pct": 0.25
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The framework of MMInference, encompassing both inter- and intra-modality sparse attention patterns.",
    "page_link": "index.html#mminference-patterns",
    "copyright": "© 2025 Yucheng Li, Huiqiang Jiang, Chengruidong Zhang, Qianhui Wu, Xufang Luo, Surin Ahn, Amir H. Abdi, Dongsheng Li, Jianfeng Gao, Yuqing Yang, Lili Qiu"
  },
  {
    "id": "pdnar-architecture",
    "name": "(a) Bipartite graph construction.",
    "title": "Primal-Dual Neural Algorithmic Reasoning",
    "year": 2025,
    "authors": "Yu He, Ellen Vitercik",
    "edition": "ICML 2025 · PMLR 267, pp. 22743–22766",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/he25r.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/he25r/he25r.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧的五个元素和三个集合由八条实线相连。右侧按编码、最小值聚合、求和更新和解码读取。仅在统一增量规则下经过 Δ 所在的虚线分支。",
    "function": "说明 PDNAR 怎样在原始变量和对偶变量构成的二分图上传递消息，并解码更新量。",
    "transfer": "修改集合成员时，同时检查二分图、聚合方向和虚线条件支路。",
    "keywords": [
      "PDNAR",
      "二分图",
      "原始对偶",
      "消息传递"
    ],
    "changes": "重建两组节点、四个解码器、时间上下标与预测帽号，复原虚线分支。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 166,
      "texts": 81,
      "drawio_edges": 32,
      "ppt_attached": 32,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/pdnar-architecture/thumb.png",
      "reference": "figures/pdnar-architecture/reference.png",
      "ppt": "figures/pdnar-architecture/ppt.png",
      "drawing": "figures/pdnar-architecture/drawio.png",
      "pptx": "figures/pdnar-architecture/pdnar-architecture.pptx",
      "drawio": "figures/pdnar-architecture/pdnar-architecture.drawio"
    },
    "palette": {
      "name": "深浅灰区分原始和对偶变量，蓝、粉、浅黄依次表示编码、处理和解码",
      "roles": [
        {
          "hex": "#B3B3B3",
          "role": "原始变量"
        },
        {
          "hex": "#E6E6E6",
          "role": "对偶变量"
        },
        {
          "hex": "#B8C9DB",
          "role": "编码器"
        },
        {
          "hex": "#E9BAB0",
          "role": "消息处理与更新"
        },
        {
          "hex": "#F6F2DB",
          "role": "解码器"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.566
        },
        {
          "hex": "#E9BAB0",
          "pct": 3.114
        },
        {
          "hex": "#F6F2DB",
          "pct": 2.523
        },
        {
          "hex": "#B8C9DB",
          "pct": 1.279
        },
        {
          "hex": "#000000",
          "pct": 0.777
        },
        {
          "hex": "#B3B3B3",
          "pct": 0.482
        },
        {
          "hex": "#E6E6E6",
          "pct": 0.319
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.19
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.154
        },
        {
          "hex": "#010101",
          "pct": 0.121
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "(a) Bipartite graph construction.",
    "page_link": "index.html#pdnar-architecture",
    "copyright": "© 2025 Yu He, Ellen Vitercik"
  },
  {
    "id": "rwkv7",
    "name": "Model Structure of RWKV-7.",
    "title": "RWKVQuant: Quantizing the RWKV Family with Proxy Guided Hybrid of Scalar and Vector Quantization",
    "year": 2025,
    "authors": "Chen Xu, Yuxuan Yue, Zukang Xu, Xing Hu, Jiangyong Yu, Zhixuan Chen, Sifan Zhou, Zhihang Yuan, Dawei Yang",
    "edition": "ICML 2025 · PMLR 267, pp. 70047–70064",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/xu25at.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/xu25at/xu25at.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "右侧从底部输入嵌入向上读到 Softmax。左侧上方展开通道混合，下方展开 WKV、门控和两组投影权重。",
    "function": "说明 RWKV-7 重复块中的时间混合与通道混合如何连接移位、归一化和残差分支。",
    "transfer": "调整模块时保留残差绕行、展开图的对应关系，以及两排权重相互区别的撇号与下标。",
    "keywords": [
      "RWKV-7",
      "时间混合",
      "通道混合",
      "量化算子"
    ],
    "changes": "恢复顶部三色图例、左右两处残差回接、乘号与十项投影。拆开权重的撇号和下标，保留原图 Quantitative Operator 的写法。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 192,
      "texts": 63,
      "drawio_edges": 44,
      "ppt_attached": 44,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/rwkv7/thumb.png",
      "reference": "figures/rwkv7/reference.png",
      "ppt": "figures/rwkv7/ppt.png",
      "drawing": "figures/rwkv7/drawio.png",
      "pptx": "figures/rwkv7/rwkv7.pptx",
      "drawio": "figures/rwkv7/rwkv7.drawio"
    },
    "palette": {
      "name": "紫色表示非线性与移位，蓝色表示量化相关算子，灰色表示浮点算子",
      "roles": [
        {
          "hex": "#EEF2FA",
          "role": "通道混合细节"
        },
        {
          "hex": "#E6ECF6",
          "role": "时间混合细节"
        },
        {
          "hex": "#ECECEC",
          "role": "重复模块"
        },
        {
          "hex": "#85C1E9",
          "role": "混合算子"
        },
        {
          "hex": "#DFCEE7",
          "role": "词元移位"
        },
        {
          "hex": "#DFE4EA",
          "role": "浮点算子"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 46.782
        },
        {
          "hex": "#E6ECF6",
          "pct": 12.673
        },
        {
          "hex": "#ECECEC",
          "pct": 12.066
        },
        {
          "hex": "#EEF2FA",
          "pct": 5.195
        },
        {
          "hex": "#DFE4EA",
          "pct": 3.054
        },
        {
          "hex": "#85C1E9",
          "pct": 2.862
        },
        {
          "hex": "#ABD1ED",
          "pct": 1.861
        },
        {
          "hex": "#DFCEE7",
          "pct": 1.837
        },
        {
          "hex": "#DADFE6",
          "pct": 1.374
        },
        {
          "hex": "#D8DFE8",
          "pct": 0.594
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Model Structure of RWKV-7.",
    "page_link": "index.html#rwkv7",
    "copyright": "© 2025 Chen Xu, Yuxuan Yue, Zukang Xu, Xing Hu, Jiangyong Yu, Zhixuan Chen, Sifan Zhou, Zhihang Yuan, Dawei Yang"
  },
  {
    "id": "sdmg",
    "name": "Overview of the SDMG framework.",
    "title": "SDMG: Smoothing Your Diffusion Models for Powerful Graph Representation Learning",
    "year": 2025,
    "authors": "Junyou Zhu, Langzhou He, Chao Gao, Dongpeng Hou, Zhen Su, Philip S. Yu, Juergen Kurths, Frank Hellmann",
    "edition": "ICML 2025 · PMLR 267, pp. 79815–79835",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhu25g.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhu25g/zhu25g.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 5",
    "figure": "5",
    "type": "模型结构图",
    "layout": "从左至右为加噪过程、标准去噪、带条件的多尺度平滑方法和带跳接的 U-Net 解码器。黑色和红色虚线分别连到两种损失。",
    "function": "说明 SDMG 如何以低频信息为条件进行图扩散去噪并提取节点表示。",
    "transfer": "调整邻域尺度时保持各阶段的图连接一致，分别修改条件编码器、跳接和任务输出。",
    "keywords": [
      "SDMG",
      "图表示学习",
      "扩散模型",
      "U-Net"
    ],
    "changes": "重绘七幅同构图、区域圈、损失路径、低频编码器和解码器。竖排标签转为横排，按出版页补全截断的图注。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 459,
      "texts": 68,
      "drawio_edges": 132,
      "ppt_attached": 132,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/sdmg/thumb.png",
      "reference": "figures/sdmg/reference.png",
      "ppt": "figures/sdmg/ppt.png",
      "drawing": "figures/sdmg/drawio.png",
      "pptx": "figures/sdmg/sdmg.pptx",
      "drawio": "figures/sdmg/sdmg.drawio"
    },
    "palette": {
      "name": "浅橙表示局部区域，蓝色表示中间表征，红色表示多尺度平滑损失",
      "roles": [
        {
          "hex": "#FBECE1",
          "role": "局部区域"
        },
        {
          "hex": "#8FAADC",
          "role": "中间表示"
        },
        {
          "hex": "#DEEBF7",
          "role": "多层感知机"
        },
        {
          "hex": "#2E528F",
          "role": "下游任务"
        },
        {
          "hex": "#C00000",
          "role": "多尺度损失"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 87.56
        },
        {
          "hex": "#000000",
          "pct": 3.686
        },
        {
          "hex": "#FBECE1",
          "pct": 0.591
        },
        {
          "hex": "#8FAADC",
          "pct": 0.435
        },
        {
          "hex": "#DEEBF7",
          "pct": 0.329
        },
        {
          "hex": "#2E528F",
          "pct": 0.259
        },
        {
          "hex": "#C00000",
          "pct": 0.163
        },
        {
          "hex": "#585958",
          "pct": 0.13
        },
        {
          "hex": "#7E7F7E",
          "pct": 0.13
        },
        {
          "hex": "#888888",
          "pct": 0.117
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the SDMG framework.",
    "page_link": "index.html#sdmg",
    "copyright": "© 2025 Junyou Zhu, Langzhou He, Chao Gao, Dongpeng Hou, Zhen Su, Philip S. Yu, Juergen Kurths, Frank Hellmann"
  },
  {
    "id": "asymmetric-laplace",
    "name": "The proposed neural network architecture for predicting the parameters of the Asymmetric Laplace Distribution AL(θ, σ, κ).",
    "title": "Learning Survival Distributions with the Asymmetric Laplace Distribution",
    "year": 2025,
    "authors": "Deming Sheng, Ricardo Henao",
    "edition": "ICML 2025 · PMLR 267, pp. 54772–54809",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/sheng25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/sheng25a/sheng25a.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "共享层与跳接汇合后，三条支路各通过全连接与激活层输出一个参数。",
    "function": "展示非对称拉普拉斯分布的三个参数如何由共享特征得到。",
    "transfer": "替换输出时同步修改对应的分支颜色及参数符号。",
    "keywords": [
      "非对称拉普拉斯",
      "生存分析",
      "残差"
    ],
    "changes": "复原下方残差及三路连接，按印刷页合并图注跨行单词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 49,
      "texts": 14,
      "drawio_edges": 12,
      "ppt_attached": 12,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/asymmetric-laplace/thumb.png",
      "reference": "figures/asymmetric-laplace/reference.png",
      "ppt": "figures/asymmetric-laplace/ppt.png",
      "drawing": "figures/asymmetric-laplace/drawio.png",
      "pptx": "figures/asymmetric-laplace/asymmetric-laplace.pptx",
      "drawio": "figures/asymmetric-laplace/asymmetric-laplace.drawio"
    },
    "palette": {
      "name": "蓝色为输入与共享层，黄绿紫对应三条输出",
      "roles": [
        {
          "hex": "#85D9F8",
          "role": "特征输入"
        },
        {
          "hex": "#97C4FA",
          "role": "共享层"
        },
        {
          "hex": "#F9DD79",
          "role": "位置参数"
        },
        {
          "hex": "#B6DC9C",
          "role": "尺度参数"
        },
        {
          "hex": "#CBAAF9",
          "role": "不对称参数"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.328
        },
        {
          "hex": "#CBAAF9",
          "pct": 4.383
        },
        {
          "hex": "#B6DC9C",
          "pct": 4.273
        },
        {
          "hex": "#F9DD79",
          "pct": 4.265
        },
        {
          "hex": "#97C4FA",
          "pct": 4.084
        },
        {
          "hex": "#85D9F8",
          "pct": 1.034
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.23
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.173
        },
        {
          "hex": "#323232",
          "pct": 0.146
        },
        {
          "hex": "#313131",
          "pct": 0.141
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The proposed neural network architecture for predicting the parameters of the Asymmetric Laplace Distribution AL(θ, σ, κ).",
    "page_link": "index.html#asymmetric-laplace",
    "copyright": "© 2025 Deming Sheng, Ricardo Henao"
  },
  {
    "id": "cmv-nd",
    "name": "Overall workflow of the CMV-ND algorithm.",
    "title": "Scalable Attribute-Missing Graph Clustering via Neighborhood Differentiation",
    "year": 2025,
    "authors": "Yaowen Hu, Wenxuan Tu, Yue Liu, Xinhang Wan, Junyi Yan, Taichun Zhou, Xinwang Liu",
    "edition": "ICML 2025 · PMLR 267, pp. 71865–71883",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/hu25ad.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/hu25ad/hu25ad.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 1",
    "figure": "1",
    "type": "算法机制图",
    "layout": "四个视图先后高亮不同层级，每个视图下方显示本次选择的节点集合。",
    "function": "展示 CMV-ND 按邻域层次递归选择节点的过程。",
    "transfer": "更换邻域后同步修改树、映射、同心区域和下方样本数量。",
    "keywords": [
      "CMV-ND",
      "图聚类",
      "邻域划分"
    ],
    "changes": "恢复四棵树的层次、邻域圈和投影虚线。右侧图例采用分段渐变。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 684,
      "texts": 13,
      "drawio_edges": 103,
      "ppt_attached": 103,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cmv-nd/thumb.png",
      "reference": "figures/cmv-nd/reference.png",
      "ppt": "figures/cmv-nd/ppt.png",
      "drawing": "figures/cmv-nd/drawio.png",
      "pptx": "figures/cmv-nd/cmv-nd.pptx",
      "drawio": "figures/cmv-nd/cmv-nd.drawio"
    },
    "palette": {
      "name": "由深绿到浅绿区分四个层级，深蓝用于轮廓",
      "roles": [
        {
          "hex": "#538235",
          "role": "根节点"
        },
        {
          "hex": "#A9D18E",
          "role": "一阶邻域"
        },
        {
          "hex": "#C5DFB4",
          "role": "二阶邻域"
        },
        {
          "hex": "#E1EFD9",
          "role": "三阶邻域"
        },
        {
          "hex": "#172C51",
          "role": "节点轮廓"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 84.443
        },
        {
          "hex": "#000000",
          "pct": 2.248
        },
        {
          "hex": "#E1EFD9",
          "pct": 2.078
        },
        {
          "hex": "#C5DFB4",
          "pct": 1.994
        },
        {
          "hex": "#A9D18E",
          "pct": 1.53
        },
        {
          "hex": "#538235",
          "pct": 1.303
        },
        {
          "hex": "#172C51",
          "pct": 0.445
        },
        {
          "hex": "#FFF1CC",
          "pct": 0.353
        },
        {
          "hex": "#D0CECE",
          "pct": 0.27
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.195
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overall workflow of the CMV-ND algorithm.",
    "page_link": "index.html#cmv-nd",
    "copyright": "© 2025 Yaowen Hu, Wenxuan Tu, Yue Liu, Xinhang Wan, Junyi Yan, Taichun Zhou, Xinwang Liu"
  },
  {
    "id": "dt-vin",
    "name": "The architecture of VIN and DT-VIN in the maze navigation task.",
    "title": "Scaling Value Iteration Networks to 5000 Layers for Extreme Long-Term Planning",
    "year": 2025,
    "authors": "Yuhui Wang, Qingyuan Wu, Dylan R. Ashley, Francesco Faccio, Weida Li, Chao Huang, Jürgen Schmidhuber",
    "edition": "ICML 2025 · PMLR 267, pp. 64914–64936",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/wang25do.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25do/wang25do.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧是迷宫与映射，中间分别表示固定和动态转移，右侧连接迭代、策略和损失。",
    "function": "比较 VIN 与 DT-VIN 在迷宫规划中的转移核和迭代过程。",
    "transfer": "更新迷宫后对应修改起终点和网格高亮，不要改变两套转移核的分工。",
    "keywords": [
      "VIN",
      "DT-VIN",
      "路径规划",
      "值迭代"
    ],
    "changes": "恢复 6×6 迷宫、两种转移公式、迭代网格和策略路径。曲线用直角连线，卷积体用分面示意。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 390,
      "texts": 47,
      "drawio_edges": 46,
      "ppt_attached": 46,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dt-vin/thumb.png",
      "reference": "figures/dt-vin/reference.png",
      "ppt": "figures/dt-vin/ppt.png",
      "drawing": "figures/dt-vin/drawio.png",
      "pptx": "figures/dt-vin/dt-vin.pptx",
      "drawio": "figures/dt-vin/dt-vin.drawio"
    },
    "palette": {
      "name": "绿色和橙色表示两个起点，红色为目标，浅蓝表示值迭代模块",
      "roles": [
        {
          "hex": "#00B050",
          "role": "起点 A"
        },
        {
          "hex": "#E46C0A",
          "role": "起点 B"
        },
        {
          "hex": "#FF0000",
          "role": "终点"
        },
        {
          "hex": "#EBF0F9",
          "role": "值迭代模块"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 73.163
        },
        {
          "hex": "#EBF0F9",
          "pct": 10.973
        },
        {
          "hex": "#000000",
          "pct": 2.506
        },
        {
          "hex": "#E46C0A",
          "pct": 0.467
        },
        {
          "hex": "#00B050",
          "pct": 0.353
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.25
        },
        {
          "hex": "#FF0000",
          "pct": 0.217
        },
        {
          "hex": "#BBD1E9",
          "pct": 0.182
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.178
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.156
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of VIN and DT-VIN in the maze navigation task.",
    "page_link": "index.html#dt-vin",
    "copyright": "© 2025 Yuhui Wang, Qingyuan Wu, Dylan R. Ashley, Francesco Faccio, Weida Li, Chao Huang, Jürgen Schmidhuber"
  },
  {
    "id": "freqattention",
    "name": "Internal Structure of FreqAttention.",
    "title": "TimeStacker: A Novel Framework with Multilevel Observation for Capturing Nonstationary Patterns in Time Series Forecasting",
    "year": 2025,
    "authors": "Qinglong Liu, Cong Xu, Wenhao Jiang, Kaixuan Wang, Lin Ma, Haifeng Li",
    "edition": "ICML 2025 · PMLR 267, pp. 39929–39946",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/liu25ch.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/liu25ch/liu25ch.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "分块分别通往 DFT 和线性投影。右侧将相关矩阵与投影结果做矩阵乘法。",
    "function": "说明 FreqAttention 怎样在频域计算分块相似度，再对投影特征加权。",
    "transfer": "更换分块时应同时检查两路权重、矩阵行列与投影路径。",
    "keywords": [
      "FreqAttention",
      "频域注意力",
      "时间序列"
    ],
    "changes": "恢复两路下标、逐元素乘积及 8 行 9 列矩阵。DFT 改为横排，彩色曲线改为直线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 205,
      "texts": 16,
      "drawio_edges": 27,
      "ppt_attached": 27,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/freqattention/thumb.png",
      "reference": "figures/freqattention/reference.png",
      "ppt": "figures/freqattention/ppt.png",
      "drawing": "figures/freqattention/drawio.png",
      "pptx": "figures/freqattention/freqattention.pptx",
      "drawio": "figures/freqattention/freqattention.drawio"
    },
    "palette": {
      "name": "浅蓝和青色代表分块与频域特征，绿色标记键",
      "roles": [
        {
          "hex": "#A6CAEC",
          "role": "输入分块"
        },
        {
          "hex": "#C1E5F5",
          "role": "频域特征"
        },
        {
          "hex": "#3B7D23",
          "role": "键"
        },
        {
          "hex": "#D1D1D1",
          "role": "运算过程"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.379
        },
        {
          "hex": "#A6CAEC",
          "pct": 2.664
        },
        {
          "hex": "#C1E5F5",
          "pct": 1.0
        },
        {
          "hex": "#000000",
          "pct": 0.953
        },
        {
          "hex": "#D1D1D1",
          "pct": 0.461
        },
        {
          "hex": "#85A2BE",
          "pct": 0.289
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.138
        },
        {
          "hex": "#4B4B4B",
          "pct": 0.134
        },
        {
          "hex": "#E2E2E2",
          "pct": 0.125
        },
        {
          "hex": "#E5E5E5",
          "pct": 0.124
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Internal Structure of FreqAttention.",
    "page_link": "index.html#freqattention",
    "copyright": "© 2025 Qinglong Liu, Cong Xu, Wenhao Jiang, Kaixuan Wang, Lin Ma, Haifeng Li"
  },
  {
    "id": "janus",
    "name": "The Workflow of Janus.",
    "title": "Janus: Dual-Server Multi-Round Secure Aggregation with Verifiability for Federated Learning",
    "year": 2025,
    "authors": "Lang Pu, Jingjing Gu, Chao Lin, Xinyi Huang",
    "edition": "ICML 2025 · PMLR 267, pp. 49927–49945",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/pu25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/pu25a/pu25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 1",
    "figure": "1",
    "type": "模块交互图",
    "layout": "三条竖线标识参与方，从上到下阅读四条横向消息与用户核对区。",
    "function": "区分 Janus 中用户与两台服务器的信息往返。",
    "transfer": "分开用户与两台服务器的标签，保持独立消息的目标不变。",
    "keywords": [
      "Janus",
      "时序图",
      "联邦学习"
    ],
    "changes": "恢复两条独立的发送线及返回线，拆开上下标和帽号。图注恢复角色下标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 179,
      "texts": 154,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/janus/thumb.png",
      "reference": "figures/janus/reference.png",
      "ppt": "figures/janus/ppt.png",
      "drawing": "figures/janus/drawio.png",
      "pptx": "figures/janus/janus.pptx",
      "drawio": "figures/janus/janus.drawio"
    },
    "palette": {
      "name": "黑线白底区分消息和参与方",
      "roles": [
        {
          "hex": "#000000",
          "role": "消息和运算"
        },
        {
          "hex": "#FFFFFF",
          "role": "参与方"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 94.732
        },
        {
          "hex": "#000000",
          "pct": 0.614
        },
        {
          "hex": "#434343",
          "pct": 0.289
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.269
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.161
        },
        {
          "hex": "#323232",
          "pct": 0.109
        },
        {
          "hex": "#767676",
          "pct": 0.107
        },
        {
          "hex": "#363636",
          "pct": 0.094
        },
        {
          "hex": "#A3A3A3",
          "pct": 0.093
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.059
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The Workflow of Janus.",
    "page_link": "index.html#janus",
    "copyright": "© 2025 Lang Pu, Jingjing Gu, Chao Lin, Xinyi Huang"
  },
  {
    "id": "konode",
    "name": "The roadmap for the proposed framework and its comparison to NODE.",
    "title": "KoNODE: Koopman-Driven Neural Ordinary Differential Equations with Evolving Parameters for Time Series Analysis",
    "year": 2025,
    "authors": "Hanru Bai, Weiyang Ding",
    "edition": "ICML 2025 · PMLR 267, pp. 2484–2519",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/bai25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/bai25b/bai25b.pdf",
    "page": 2,
    "section": "PDF p. 2, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "左侧为三个系统层次，中间显示参数随时间变化，右侧使用固定参数。",
    "function": "比较 KoNODE 和 NODE 对时间序列中状态与参数的表示。",
    "transfer": "改换曲线时保持相同的时间方向，并注明第三层是否存在。",
    "keywords": [
      "神经常微分方程",
      "Koopman",
      "时间序列"
    ],
    "changes": "移除页眉，保留三层变量及两条时间轴，示意曲线采用平滑插值轮廓，图注合并跨行单词。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 79,
      "texts": 15,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/konode/thumb.png",
      "reference": "figures/konode/reference.png",
      "ppt": "figures/konode/ppt.png",
      "drawing": "figures/konode/drawio.png",
      "pptx": "figures/konode/konode.pptx",
      "drawio": "figures/konode/konode.drawio"
    },
    "palette": {
      "name": "灰色为状态，紫色为参数，蓝色为线性层",
      "roles": [
        {
          "hex": "#404040",
          "role": "观测状态"
        },
        {
          "hex": "#7030A0",
          "role": "方程参数"
        },
        {
          "hex": "#2E75B6",
          "role": "Koopman 层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 83.994
        },
        {
          "hex": "#404040",
          "pct": 0.906
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.736
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.657
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.279
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.256
        },
        {
          "hex": "#FAFAFA",
          "pct": 0.212
        },
        {
          "hex": "#F6F6F6",
          "pct": 0.19
        },
        {
          "hex": "#414141",
          "pct": 0.189
        },
        {
          "hex": "#535353",
          "pct": 0.174
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The roadmap for the proposed framework and its comparison to NODE.",
    "page_link": "index.html#konode",
    "copyright": "© 2025 Hanru Bai, Weiyang Ding"
  },
  {
    "id": "rest-updates",
    "name": "Training process for the proposed REST technique.",
    "title": "Haste Makes Waste: A Simple Approach for Scaling Graph Neural Networks",
    "year": 2025,
    "authors": "Rui Xue, Tong Zhao, Neil Shah, Xiaorui Liu",
    "edition": "ICML 2025 · PMLR 267, pp. 70160–70182",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/xue25e.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/xue25e/xue25e.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 5",
    "figure": "5",
    "type": "技术路线图",
    "layout": "蓝色小批次只前向计算，黄色小批次增加反向计算。各阶段下方标明记忆的读写。",
    "function": "说明 REST 如何交替更新特征记忆与模型。",
    "transfer": "调整批次数后保留两个阶段的梯度标志和不同的读写箭头。",
    "keywords": [
      "REST",
      "图神经网络",
      "特征记忆"
    ],
    "changes": "恢复黄色批次编号、模型更新虚线和四对记忆方向，补齐图注中的批次下标和波浪号。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 134,
      "texts": 35,
      "drawio_edges": 28,
      "ppt_attached": 28,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/rest-updates/thumb.png",
      "reference": "figures/rest-updates/reference.png",
      "ppt": "figures/rest-updates/ppt.png",
      "drawing": "figures/rest-updates/drawio.png",
      "pptx": "figures/rest-updates/rest-updates.pptx",
      "drawio": "figures/rest-updates/rest-updates.drawio"
    },
    "palette": {
      "name": "蓝黄区分小批次，绿橙区分计算方向",
      "roles": [
        {
          "hex": "#4D73BE",
          "role": "特征更新批次"
        },
        {
          "hex": "#FBE6A3",
          "role": "模型更新批次"
        },
        {
          "hex": "#CADFB8",
          "role": "前向计算"
        },
        {
          "hex": "#EAB38A",
          "role": "反向计算及取回"
        },
        {
          "hex": "#B6D6FB",
          "role": "特征记忆"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 81.967
        },
        {
          "hex": "#CADFB8",
          "pct": 1.307
        },
        {
          "hex": "#CADEB8",
          "pct": 1.302
        },
        {
          "hex": "#4D73BE",
          "pct": 1.299
        },
        {
          "hex": "#B6D6FB",
          "pct": 1.045
        },
        {
          "hex": "#B6D5FB",
          "pct": 0.769
        },
        {
          "hex": "#EAB38A",
          "pct": 0.629
        },
        {
          "hex": "#FBE6A3",
          "pct": 0.438
        },
        {
          "hex": "#4D72BE",
          "pct": 0.355
        },
        {
          "hex": "#404040",
          "pct": 0.329
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Training process for the proposed REST technique.",
    "page_link": "index.html#rest-updates",
    "copyright": "© 2025 Rui Xue, Tong Zhao, Neil Shah, Xiaorui Liu"
  },
  {
    "id": "timebridge",
    "name": "Overall architecture of TimeBridge: (a) Patch Embedding divides the input sequence into non-overlapping patches and embeds each as a token; (b) Integrated Attention models temporal dependencies within each variate by mitigating short-term non-stationarity; (c) Patch Downsampling reduce patches to aggregates long-term information and lower complexity; (d) Cointegrated Attention captures long-term relationships across variates while keeping non-stationarity.",
    "title": "TimeBridge: Non-Stationarity Matters for Long-term Time Series Forecasting",
    "year": 2025,
    "authors": "Peiyuan Liu, Beiliang Wu, Yifan Hu, Naiqi Li, Tao Dai, Jigang Bao, Shu-Tao Xia",
    "edition": "ICML 2025 · PMLR 267, pp. 39815–39840",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/liu25cb.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/liu25cb/liu25cb.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "中间为主流程，四角依次展开分块嵌入、集成注意力、降采样和协整注意力。",
    "function": "说明 TimeBridge 的分块、时序学习和跨变量建模。",
    "transfer": "改变序列数时同步修改每个局部框的输入与同类操作。",
    "keywords": [
      "TimeBridge",
      "时序预测",
      "协整注意力"
    ],
    "changes": "补回输入和上排标题，竖排改为横排，曲线连线改成直线并分开重复操作标记。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 284,
      "texts": 86,
      "drawio_edges": 64,
      "ppt_attached": 64,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/timebridge/thumb.png",
      "reference": "figures/timebridge/reference.png",
      "ppt": "figures/timebridge/ppt.png",
      "drawing": "figures/timebridge/drawio.png",
      "pptx": "figures/timebridge/timebridge.pptx",
      "drawio": "figures/timebridge/timebridge.drawio"
    },
    "palette": {
      "name": "橙色为嵌入，浅黄为降采样，粉色为协整注意力，灰色为投影",
      "roles": [
        {
          "hex": "#FBE5D6",
          "role": "分块嵌入"
        },
        {
          "hex": "#FFF2CC",
          "role": "降采样"
        },
        {
          "hex": "#F7D7EA",
          "role": "协整注意力"
        },
        {
          "hex": "#BDD7ED",
          "role": "第一条序列"
        },
        {
          "hex": "#D9D9D9",
          "role": "投影"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 60.104
        },
        {
          "hex": "#FBFBFB",
          "pct": 4.546
        },
        {
          "hex": "#172B51",
          "pct": 2.38
        },
        {
          "hex": "#FEFEFE",
          "pct": 2.36
        },
        {
          "hex": "#FFF2CC",
          "pct": 2.015
        },
        {
          "hex": "#F7D7EA",
          "pct": 1.978
        },
        {
          "hex": "#FBE5D6",
          "pct": 1.834
        },
        {
          "hex": "#D9D9D9",
          "pct": 1.793
        },
        {
          "hex": "#BDD7ED",
          "pct": 1.748
        },
        {
          "hex": "#000000",
          "pct": 1.468
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overall architecture of TimeBridge: (a) Patch Embedding divides the input sequence into non-overlapping patches and embeds each as a token; (b) Integrated Attention models temporal dependencies within each variate by mitigating short-term non-stationarity; (c) Patch Downsampling reduce patches to aggregates long-term information and lower complexity; (d) Cointegrated Attention captures long-term relationships across variates while keeping non-stationarity.",
    "page_link": "index.html#timebridge",
    "copyright": "© 2025 Peiyuan Liu, Beiliang Wu, Yifan Hu, Naiqi Li, Tao Dai, Jigang Bao, Shu-Tao Xia"
  },
  {
    "id": "uniso",
    "name": "Model structure of UniSO-T (left) and UniSO-N (right).",
    "title": "Towards Universal Offline Black-Box Optimization via Learning Language Model Embeddings",
    "year": 2025,
    "authors": "Rong-Xi Tan, Ming Chen, Ke Xue, Yao Wang, Yaoyuan Wang, Fu Sheng, Chao Qian",
    "edition": "ICML 2025 · PMLR 267, pp. 58499–58544",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/tan25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/tan25b/tan25b.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧预测词元序列并使用交叉熵，右侧通过回归器输出数值并使用均方误差。",
    "function": "对照 UniSO-T 和 UniSO-N 的训练目标与输出结构。",
    "transfer": "修改编码器时分别调整词元数和数值预测头。",
    "keywords": [
      "UniSO",
      "语言模型",
      "回归"
    ],
    "changes": "按原图保留无箭头布局，恢复三角形回归器和数值，用八条无箭头虚线围出两个损失区域。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 64,
      "texts": 20,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/uniso/thumb.png",
      "reference": "figures/uniso/reference.png",
      "ppt": "figures/uniso/ppt.png",
      "drawing": "figures/uniso/drawio.png",
      "pptx": "figures/uniso/uniso.pptx",
      "drawio": "figures/uniso/uniso.drawio"
    },
    "palette": {
      "name": "蓝色为模型，粉色为词元，黄色为分词器",
      "roles": [
        {
          "hex": "#CAD7FF",
          "role": "语言模型"
        },
        {
          "hex": "#FFE699",
          "role": "分词器"
        },
        {
          "hex": "#F6B0E5",
          "role": "词元"
        },
        {
          "hex": "#ACF8BC",
          "role": "输入序列"
        },
        {
          "hex": "#FFCDC7",
          "role": "回归器"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 55.63
        },
        {
          "hex": "#CAD7FF",
          "pct": 17.451
        },
        {
          "hex": "#FFE699",
          "pct": 9.011
        },
        {
          "hex": "#F6B0E5",
          "pct": 5.446
        },
        {
          "hex": "#ACF8BC",
          "pct": 2.071
        },
        {
          "hex": "#FFCDC7",
          "pct": 1.196
        },
        {
          "hex": "#000000",
          "pct": 1.028
        },
        {
          "hex": "#AA9966",
          "pct": 0.348
        },
        {
          "hex": "#828DA1",
          "pct": 0.277
        },
        {
          "hex": "#545350",
          "pct": 0.174
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Model structure of UniSO-T (left) and UniSO-N (right).",
    "page_link": "index.html#uniso",
    "copyright": "© 2025 Rong-Xi Tan, Ming Chen, Ke Xue, Yao Wang, Yaoyuan Wang, Fu Sheng, Chao Qian"
  },
  {
    "id": "universal-bbo",
    "name": "Framework of universal string-based offline BBO.",
    "title": "Towards Universal Offline Black-Box Optimization via Learning Language Model Embeddings",
    "year": 2025,
    "authors": "Rong-Xi Tan, Ming Chen, Ke Xue, Yao Wang, Yaoyuan Wang, Fu Sheng, Chao Qian",
    "edition": "ICML 2025 · PMLR 267, pp. 58499–58544",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/tan25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/tan25b/tan25b.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "左侧三张来源卡片进入预处理，右侧回归器连接上方的内部搜索框。",
    "function": "说明通用字符串离线黑箱优化如何使用回归器完成模型内部搜索。",
    "transfer": "更换数据时区分描述部分、输入序列及目标，保留返回路径。",
    "keywords": [
      "离线优化",
      "黑箱优化",
      "通用回归"
    ],
    "changes": "重建卡片层次、数据行和回路。按原图保留第二对变量的排印。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 72,
      "texts": 39,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/universal-bbo/thumb.png",
      "reference": "figures/universal-bbo/reference.png",
      "ppt": "figures/universal-bbo/ppt.png",
      "drawing": "figures/universal-bbo/drawio.png",
      "pptx": "figures/universal-bbo/universal-bbo.pptx",
      "drawio": "figures/universal-bbo/universal-bbo.drawio"
    },
    "palette": {
      "name": "黄、绿、粉分别标记来源、序列和目标，蓝色为回归器",
      "roles": [
        {
          "hex": "#FFFF95",
          "role": "数据卡片"
        },
        {
          "hex": "#ACF8BC",
          "role": "输入序列"
        },
        {
          "hex": "#FFCDFF",
          "role": "训练目标"
        },
        {
          "hex": "#CAD7FF",
          "role": "通用回归器"
        },
        {
          "hex": "#FFCDC7",
          "role": "优化器"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.955
        },
        {
          "hex": "#FFFF95",
          "pct": 7.226
        },
        {
          "hex": "#ACF8BC",
          "pct": 4.38
        },
        {
          "hex": "#CAD7FF",
          "pct": 2.238
        },
        {
          "hex": "#FFCDC7",
          "pct": 1.23
        },
        {
          "hex": "#FFCDFF",
          "pct": 0.927
        },
        {
          "hex": "#000000",
          "pct": 0.676
        },
        {
          "hex": "#172B51",
          "pct": 0.433
        },
        {
          "hex": "#3E616D",
          "pct": 0.159
        },
        {
          "hex": "#656565",
          "pct": 0.154
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Framework of universal string-based offline BBO.",
    "page_link": "index.html#universal-bbo",
    "copyright": "© 2025 Rong-Xi Tan, Ming Chen, Ke Xue, Yao Wang, Yaoyuan Wang, Fu Sheng, Chao Qian"
  },
  {
    "id": "agg-buffer",
    "name": "Illustration of AGGB and its training scheme.",
    "title": "Aggregation Buffer: Revisiting DropEdge with a New Parameter Block",
    "year": 2025,
    "authors": "Dooho Lee, Myeong Kong, Sagad Hamid, Cheonwoo Lee, Jaemin Yoo",
    "edition": "ICML 2025 · PMLR 267, pp. 33181–33204",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/lee25n.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/lee25n/lee25n.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 3",
    "figure": "3",
    "type": "训练流程图",
    "layout": "左侧放大单层分支，右侧对照原图与删边图、冻结权重和两个目标。",
    "function": "说明聚合缓冲分支的接入方式及 DropEdge 训练过程。",
    "transfer": "修改图结构时保留上下两图的节点位置和删边对应关系。",
    "keywords": [
      "聚合缓冲",
      "DropEdge",
      "图神经网络"
    ],
    "changes": "恢复缓冲模块下标、两组节点与四条灰色边，拆分各目标的下标。原始标题保留，说明句标明下标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 162,
      "texts": 52,
      "drawio_edges": 34,
      "ppt_attached": 34,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/agg-buffer/thumb.png",
      "reference": "figures/agg-buffer/reference.png",
      "ppt": "figures/agg-buffer/ppt.png",
      "drawing": "figures/agg-buffer/drawio.png",
      "pptx": "figures/agg-buffer/agg-buffer.pptx",
      "drawio": "figures/agg-buffer/agg-buffer.drawio"
    },
    "palette": {
      "name": "蓝色为聚合缓冲分支，橙色为删边操作，灰色标记未保留部分",
      "roles": [
        {
          "hex": "#0860C4",
          "role": "聚合缓冲模块"
        },
        {
          "hex": "#E57438",
          "role": "随机删边"
        },
        {
          "hex": "#000000",
          "role": "训练好的图网络"
        },
        {
          "hex": "#CCCCCC",
          "role": "未保留节点和边"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 77.718
        },
        {
          "hex": "#000000",
          "pct": 5.195
        },
        {
          "hex": "#D9D9D9",
          "pct": 2.084
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.719
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.502
        },
        {
          "hex": "#538FD7",
          "pct": 0.468
        },
        {
          "hex": "#010101",
          "pct": 0.303
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.295
        },
        {
          "hex": "#E57438",
          "pct": 0.246
        },
        {
          "hex": "#0860C4",
          "pct": 0.221
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of AGGB and its training scheme.",
    "page_link": "index.html#agg-buffer",
    "copyright": "© 2025 Dooho Lee, Myeong Kong, Sagad Hamid, Cheonwoo Lee, Jaemin Yoo"
  },
  {
    "id": "proxyv",
    "name": "Left: the vanilla LMM structure where full vision tokens cause significant computation.",
    "title": "Streamline Without Sacrifice - Squeeze out Computation Redundancy in LMM",
    "year": 2025,
    "authors": "Penghao Wu, Lewei Lu, Ziwei Liu",
    "edition": "ICML 2025 · PMLR 267, pp. 67461–67475",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/wu25s.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/wu25s/wu25s.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "技术路线图",
    "layout": "左侧是完整序列，右上为插值与代理计算，右下为按空间对应更新原始词元。",
    "function": "比较全量视觉词元与代理词元的计算和更新方式。",
    "transfer": "调整网格时同步检查选中的四个原始词元、一个代理词元和下方堆叠。",
    "keywords": [
      "ProxyV",
      "多模态模型",
      "视觉词元"
    ],
    "changes": "把误识别成字母的图块恢复为独立方块，分开插值文字与箭头，保留对应虚线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 138,
      "texts": 21,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/proxyv/thumb.png",
      "reference": "figures/proxyv/reference.png",
      "ppt": "figures/proxyv/ppt.png",
      "drawing": "figures/proxyv/drawio.png",
      "pptx": "figures/proxyv/proxyv.pptx",
      "drawio": "figures/proxyv/proxyv.drawio"
    },
    "palette": {
      "name": "两种蓝色区分原始与代理词元，浅绿为文本",
      "roles": [
        {
          "hex": "#DEEBF7",
          "role": "原始视觉词元"
        },
        {
          "hex": "#9DC3E6",
          "role": "代理视觉词元"
        },
        {
          "hex": "#E2F0D9",
          "role": "文本词元"
        },
        {
          "hex": "#FBE5D6",
          "role": "注意力及前馈网络"
        },
        {
          "hex": "#FFF2CC",
          "role": "更新网络"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 65.131
        },
        {
          "hex": "#FBE5D6",
          "pct": 10.329
        },
        {
          "hex": "#DEEBF7",
          "pct": 5.415
        },
        {
          "hex": "#1F4E79",
          "pct": 1.967
        },
        {
          "hex": "#EDEDED",
          "pct": 1.55
        },
        {
          "hex": "#9DC3E6",
          "pct": 1.435
        },
        {
          "hex": "#E2F0D9",
          "pct": 1.218
        },
        {
          "hex": "#FFF2CC",
          "pct": 0.867
        },
        {
          "hex": "#000000",
          "pct": 0.804
        },
        {
          "hex": "#DBDBDB",
          "pct": 0.651
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Left: the vanilla LMM structure where full vision tokens cause significant computation.",
    "page_link": "index.html#proxyv",
    "copyright": "© 2025 Penghao Wu, Lewei Lu, Ziwei Liu"
  },
  {
    "id": "reframe",
    "name": "Diagrams of U-Net (a) and U-Net++ (b) architectures with layer caching.",
    "title": "ReFrame: Layer Caching for Accelerated Inference in Real-Time Rendering",
    "year": 2025,
    "authors": "Lufei Liu, Tor M. Aamodt",
    "edition": "ICML 2025 · PMLR 267, pp. 38049–38065",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/liu25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/liu25a/liu25a.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "粉底为 U-Net，蓝底为 U-Net++，各自左侧为完整计算，右侧为缓存复用。",
    "function": "解释两种网络在相邻帧间存入和复用中间结果的方式。",
    "transfer": "移动整帧时一起移动缓存图标和跳接，虚线空心节点表示跳过计算。",
    "keywords": [
      "ReFrame",
      "U-Net",
      "U-Net++",
      "层缓存"
    ],
    "changes": "移除页眉，重建四帧网络、跳接方向和八处缓存符号。20 条跳接用多段可编辑虚线近似，连线统计按分段计。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 457,
      "texts": 93,
      "drawio_edges": 155,
      "ppt_attached": 155,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/reframe/thumb.png",
      "reference": "figures/reframe/reference.png",
      "ppt": "figures/reframe/ppt.png",
      "drawing": "figures/reframe/drawio.png",
      "pptx": "figures/reframe/reframe.pptx",
      "drawio": "figures/reframe/reframe.drawio"
    },
    "palette": {
      "name": "粉蓝区分架构，绿橙区分采样方向，紫色为缓存",
      "roles": [
        {
          "hex": "#F8E6F5",
          "role": "U-Net"
        },
        {
          "hex": "#E4F5FC",
          "role": "U-Net++"
        },
        {
          "hex": "#4EA72E",
          "role": "下采样"
        },
        {
          "hex": "#E97131",
          "role": "上采样"
        },
        {
          "hex": "#A02B93",
          "role": "缓存"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 43.29
        },
        {
          "hex": "#E4F5FC",
          "pct": 26.467
        },
        {
          "hex": "#F8E6F5",
          "pct": 20.717
        },
        {
          "hex": "#A02B93",
          "pct": 0.983
        },
        {
          "hex": "#4EA72E",
          "pct": 0.84
        },
        {
          "hex": "#E97131",
          "pct": 0.823
        },
        {
          "hex": "#000000",
          "pct": 0.686
        },
        {
          "hex": "#747474",
          "pct": 0.567
        },
        {
          "hex": "#156082",
          "pct": 0.346
        },
        {
          "hex": "#434343",
          "pct": 0.098
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Diagrams of U-Net (a) and U-Net++ (b) architectures with layer caching.",
    "page_link": "index.html#reframe",
    "copyright": "© 2025 Lufei Liu, Tor M. Aamodt"
  },
  {
    "id": "standard-residual",
    "name": "A standard residual connection.",
    "title": "LAuReL: Learned Augmented Residual Layer",
    "year": 2025,
    "authors": "Gaurav Menghani, Ravi Kumar, Sanjiv Kumar",
    "edition": "ICML 2025 · PMLR 267, pp. 43826–43836",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/menghani25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/menghani25a/menghani25a.pdf",
    "page": 2,
    "section": "PDF p. 2, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "主干自下而上，左侧旁路直接接入蓝色残差模块。",
    "function": "说明标准残差块如何将旁路输入和非线性输出相加。",
    "transfer": "替换绿色模块时同步修改函数标签，保持旁路不经过该函数。",
    "keywords": [
      "残差连接",
      "LAuReL",
      "基线结构"
    ],
    "changes": "重建标准残差块、旁路和上下层。使用独立文字对象排出下标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 42,
      "texts": 25,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/standard-residual/thumb.png",
      "reference": "figures/standard-residual/reference.png",
      "ppt": "figures/standard-residual/ppt.png",
      "drawing": "figures/standard-residual/drawio.png",
      "pptx": "figures/standard-residual/standard-residual.pptx",
      "drawio": "figures/standard-residual/standard-residual.drawio"
    },
    "palette": {
      "name": "绿色为非线性函数，蓝色为残差连接，灰色为相邻层",
      "roles": [
        {
          "hex": "#4FB3D7",
          "role": "残差连接"
        },
        {
          "hex": "#AEE566",
          "role": "非线性函数"
        },
        {
          "hex": "#EEEEEE",
          "role": "相邻层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 67.764
        },
        {
          "hex": "#4FB3D7",
          "pct": 6.305
        },
        {
          "hex": "#EEEEEE",
          "pct": 4.769
        },
        {
          "hex": "#AEE566",
          "pct": 4.192
        },
        {
          "hex": "#FEFEFE",
          "pct": 1.747
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.375
        },
        {
          "hex": "#FFFFFE",
          "pct": 0.288
        },
        {
          "hex": "#FEFFFF",
          "pct": 0.223
        },
        {
          "hex": "#FFFFFD",
          "pct": 0.2
        },
        {
          "hex": "#595959",
          "pct": 0.166
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A standard residual connection.",
    "page_link": "index.html#standard-residual",
    "copyright": "© 2025 Gaurav Menghani, Ravi Kumar, Sanjiv Kumar"
  },
  {
    "id": "econ-belief",
    "name": "ECON Framework: The inference procedure (left) shows how the Coordinator LLM processes and manages Execution LLMs’ responses.",
    "title": "From Debate to Equilibrium: Belief-Driven Multi-Agent LLM Reasoning via Bayesian Nash Equilibrium",
    "year": 2025,
    "authors": "Xie Yi, Zhanke Zhou, Chentao Cao, Qiyu Niu, Tongliang Liu, Bo Han",
    "edition": "ICML 2025 · PMLR 267, pp. 72277–72316",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/yi25c.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/yi25c/yi25c.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "推理流程图",
    "layout": "左栏为协调与执行模型的回答汇总，右栏为混合网络、信念编码器和两个损失。",
    "function": "说明 ECON 的协同推理和信念网络优化过程。",
    "transfer": "增加执行模型时同步增加回答、信念状态和相应索引。",
    "keywords": [
      "ECON",
      "多智能体",
      "信念网络"
    ],
    "changes": "补回两阶段标题、参考答案和损失。用可编辑图形简化灯泡及折角标识，分离上下标与回传路径。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 272,
      "texts": 91,
      "drawio_edges": 41,
      "ppt_attached": 41,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/econ-belief/thumb.png",
      "reference": "figures/econ-belief/reference.png",
      "ppt": "figures/econ-belief/ppt.png",
      "drawing": "figures/econ-belief/drawio.png",
      "pptx": "figures/econ-belief/econ-belief.pptx",
      "drawio": "figures/econ-belief/econ-belief.drawio"
    },
    "palette": {
      "name": "米白和淡紫区分两个阶段，绿色为注意力，蓝色为信念网络",
      "roles": [
        {
          "hex": "#FBF9F5",
          "role": "推理阶段"
        },
        {
          "hex": "#F1EFF5",
          "role": "优化阶段"
        },
        {
          "hex": "#C9C1D4",
          "role": "信念编码"
        },
        {
          "hex": "#A7C67A",
          "role": "注意力"
        },
        {
          "hex": "#B3D2E1",
          "role": "信念网络"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F1EFF5",
          "pct": 42.654
        },
        {
          "hex": "#FBF9F5",
          "pct": 24.347
        },
        {
          "hex": "#FFFFFF",
          "pct": 4.33
        },
        {
          "hex": "#D2E4ED",
          "pct": 3.262
        },
        {
          "hex": "#B3D2E1",
          "pct": 2.425
        },
        {
          "hex": "#A7C67A",
          "pct": 2.375
        },
        {
          "hex": "#F4F4F4",
          "pct": 1.953
        },
        {
          "hex": "#C9C1D4",
          "pct": 1.712
        },
        {
          "hex": "#F5F8FC",
          "pct": 1.637
        },
        {
          "hex": "#DFE2F0",
          "pct": 1.302
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "ECON Framework: The inference procedure (left) shows how the Coordinator LLM processes and manages Execution LLMs’ responses.",
    "page_link": "index.html#econ-belief",
    "copyright": "© 2025 Xie Yi, Zhanke Zhou, Chentao Cao, Qiyu Niu, Tongliang Liu, Bo Han"
  },
  {
    "id": "steerable-transformer",
    "name": "The schematic illustrates the steerable self-attention mechanism for a single head (h = 1) and one query dimension (dK = 1) (left) and a steerable transformer encoder layer (right); c.f. Figure 1 by Dosovitskiy et al. (2021).",
    "title": "Steerable Transformers for Volumetric Data",
    "year": 2025,
    "authors": "Soumyabrata Kundu, Risi Kondor",
    "edition": "ICML 2025 · PMLR 267, pp. 32011–32031",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/kundu25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/kundu25a/kundu25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 1",
    "figure": "1",
    "type": "模块交互图",
    "layout": "左侧示意位置编码、点积、得分和线性组合，右侧为带两条残差路径的编码层。",
    "function": "展示可控自注意力和视觉 Transformer 编码层的对应关系。",
    "transfer": "更换单头注意力示意时保持位置编码与键、值的两路连接。",
    "keywords": [
      "Steerable Transformers",
      "等变性",
      "自注意力"
    ],
    "changes": "裁除页眉，恢复加号和归一化文字，将多层感知机的侧边标签改为横排。保留原图注所列文献参照。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 134,
      "texts": 36,
      "drawio_edges": 27,
      "ppt_attached": 27,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/steerable-transformer/thumb.png",
      "reference": "figures/steerable-transformer/reference.png",
      "ppt": "figures/steerable-transformer/ppt.png",
      "drawing": "figures/steerable-transformer/drawio.png",
      "pptx": "figures/steerable-transformer/steerable-transformer.pptx",
      "drawio": "figures/steerable-transformer/steerable-transformer.drawio"
    },
    "palette": {
      "name": "黄色为查询与键，紫色为值，红色为得分，绿色为输出",
      "roles": [
        {
          "hex": "#DAE8FC",
          "role": "特征与位置编码"
        },
        {
          "hex": "#FFF2CC",
          "role": "查询和键"
        },
        {
          "hex": "#E1D5E7",
          "role": "值"
        },
        {
          "hex": "#F8CECC",
          "role": "等变得分"
        },
        {
          "hex": "#D5E8D4",
          "role": "输出"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 83.078
        },
        {
          "hex": "#FFF2CC",
          "pct": 2.283
        },
        {
          "hex": "#DAE8FC",
          "pct": 2.074
        },
        {
          "hex": "#F8CECC",
          "pct": 1.35
        },
        {
          "hex": "#E1D5E7",
          "pct": 1.133
        },
        {
          "hex": "#D5E8D4",
          "pct": 1.126
        },
        {
          "hex": "#00A400",
          "pct": 0.46
        },
        {
          "hex": "#B7A000",
          "pct": 0.419
        },
        {
          "hex": "#D80073",
          "pct": 0.218
        },
        {
          "hex": "#1BA1E2",
          "pct": 0.182
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The schematic illustrates the steerable self-attention mechanism for a single head (h = 1) and one query dimension (dK = 1) (left) and a steerable transformer encoder layer (right); c.f. Figure 1 by Dosovitskiy et al. (2021).",
    "page_link": "index.html#steerable-transformer",
    "copyright": "© 2025 Soumyabrata Kundu, Risi Kondor"
  },
  {
    "id": "aeqa",
    "name": "Overview of the AEQA training framework.",
    "title": "AEQA-NAT : Adaptive End-to-end Quantization Alignment Training Framework for Non-autoregressive Machine Translation",
    "year": 2025,
    "authors": "Xiangyu Qu, Guojing Liu, Liang Li",
    "edition": "ICML 2025 · PMLR 267, pp. 50848–50864",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/qu25e.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/qu25e/qu25e.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 2",
    "figure": "2",
    "type": "训练流程图",
    "layout": "左栏为 mBART 预对齐，右栏为编码、复制、语义量化、对齐重排与解码。",
    "function": "说明 AEQA 的预对齐、语义量化和非自回归翻译训练。",
    "transfer": "替换语言对时同步更新两端的表示、量化结果及其损失。",
    "keywords": [
      "AEQA",
      "非自回归翻译",
      "语义量化"
    ],
    "changes": "按两阶段重绘量化空间，拆分隐藏变量和损失下标，恢复蓝橙编码、双向虚线及解码旁路。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 188,
      "texts": 72,
      "drawio_edges": 26,
      "ppt_attached": 26,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/aeqa/thumb.png",
      "reference": "figures/aeqa/reference.png",
      "ppt": "figures/aeqa/ppt.png",
      "drawing": "figures/aeqa/drawio.png",
      "pptx": "figures/aeqa/aeqa.pptx",
      "drawio": "figures/aeqa/aeqa.drawio"
    },
    "palette": {
      "name": "黄绿红蓝为量化空间，浅黄为对齐重排",
      "roles": [
        {
          "hex": "#FFF2CD",
          "role": "对齐重排"
        },
        {
          "hex": "#FED966",
          "role": "语义量化编码"
        },
        {
          "hex": "#F48478",
          "role": "语义量化编码"
        },
        {
          "hex": "#BDD7EE",
          "role": "语义量化编码"
        },
        {
          "hex": "#92D14F",
          "role": "语义量化编码"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 66.66
        },
        {
          "hex": "#E7E5E6",
          "pct": 7.466
        },
        {
          "hex": "#FEFEFE",
          "pct": 3.479
        },
        {
          "hex": "#FDFDFD",
          "pct": 1.855
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.853
        },
        {
          "hex": "#000000",
          "pct": 0.406
        },
        {
          "hex": "#010101",
          "pct": 0.387
        },
        {
          "hex": "#FFF2CD",
          "pct": 0.365
        },
        {
          "hex": "#020202",
          "pct": 0.355
        },
        {
          "hex": "#FAFAFA",
          "pct": 0.335
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the AEQA training framework.",
    "page_link": "index.html#aeqa",
    "copyright": "© 2025 Xiangyu Qu, Guojing Liu, Liang Li"
  },
  {
    "id": "bundlenet",
    "name": "The neural network architecture BundleNet.",
    "title": "Optimal Auction Design in the Joint Advertising",
    "year": 2025,
    "authors": "Yang Li, Yuchao Ma, Qi Qi",
    "edition": "ICML 2025 · PMLR 267, pp. 35603–35619",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/li25bq.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/li25bq/li25bq.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧二部图产生分拆投标。右上分配网络使用按行、按列的归一化，分配结果再进入右下支付网络。",
    "function": "说明 BundleNet 如何由零售商和供应商的投标计算组合分配和两类支付。",
    "transfer": "更改组合或广告位数量时核对分拆、堆叠、归一化与支付结果的矩阵维度。",
    "keywords": [
      "BundleNet",
      "广告拍卖",
      "二部图"
    ],
    "changes": "恢复三个浅色区域、六条二部图关系及矩阵维度。重建行列标记和可编辑花括号，调整分支避开文字。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 387,
      "texts": 47,
      "drawio_edges": 21,
      "ppt_attached": 21,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/bundlenet/thumb.png",
      "reference": "figures/bundlenet/reference.png",
      "ppt": "figures/bundlenet/ppt.png",
      "drawing": "figures/bundlenet/drawio.png",
      "pptx": "figures/bundlenet/bundlenet.pptx",
      "drawio": "figures/bundlenet/bundlenet.drawio"
    },
    "palette": {
      "name": "淡紫为特征融合，淡蓝为分配，淡绿为支付，粉红标记行或列",
      "roles": [
        {
          "hex": "#F7F8FC",
          "role": "二部图特征融合区"
        },
        {
          "hex": "#F7FBFE",
          "role": "分配网络"
        },
        {
          "hex": "#F1F8F6",
          "role": "支付网络"
        },
        {
          "hex": "#E8F3FC",
          "role": "零售商投标"
        },
        {
          "hex": "#FBEEEC",
          "role": "供应商投标"
        },
        {
          "hex": "#D2CBE4",
          "role": "分配结果"
        },
        {
          "hex": "#DBAED0",
          "role": "行归一化首行"
        },
        {
          "hex": "#EAABA2",
          "role": "列归一化首列"
        },
        {
          "hex": "#122A88",
          "role": "数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F7F8FC",
          "pct": 26.749
        },
        {
          "hex": "#F1F8F6",
          "pct": 21.371
        },
        {
          "hex": "#F7FBFE",
          "pct": 21.258
        },
        {
          "hex": "#FFFFFF",
          "pct": 8.14
        },
        {
          "hex": "#E8F3FC",
          "pct": 2.299
        },
        {
          "hex": "#FBEEEC",
          "pct": 2.019
        },
        {
          "hex": "#FEF8FB",
          "pct": 1.069
        },
        {
          "hex": "#F6E8F1",
          "pct": 0.945
        },
        {
          "hex": "#F9E3E0",
          "pct": 0.861
        },
        {
          "hex": "#D2CBE4",
          "pct": 0.728
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The neural network architecture BundleNet.",
    "page_link": "index.html#bundlenet",
    "copyright": "© 2025 Yang Li, Yuchao Ma, Qi Qi"
  },
  {
    "id": "dino-wm",
    "name": "Architecture of DINO-WM.",
    "title": "DINO-WM: World Models on Pre-trained Visual Features enable Zero-shot Planning",
    "year": 2025,
    "authors": "Gaoyue Zhou, Hengkai Pan, Yann Lecun, Lerrel Pinto",
    "edition": "ICML 2025 · PMLR 267, pp. 79115–79135",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhou25t.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhou25t/zhou25t.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧为历史观察，右侧为目标，上方动作分别进入三个动力学模型，下方按时间展开预测。",
    "function": "展示 DINO-WM 在潜空间中预测动作序列的结果并与目标比较。",
    "transfer": "增加预测步时同步修改动作及预测下标，保留终点与目标的比较。",
    "keywords": [
      "DINO-WM",
      "世界模型",
      "动作规划"
    ],
    "changes": "按同版页面补回完整上沿，将两个 PushT 场景简化为可编辑图形。还原三条曲线、规划区与预测下标，动力学符号改为横排。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 173,
      "texts": 40,
      "drawio_edges": 17,
      "ppt_attached": 17,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dino-wm/thumb.png",
      "reference": "figures/dino-wm/reference.png",
      "ppt": "figures/dino-wm/ppt.png",
      "drawing": "figures/dino-wm/drawio.png",
      "pptx": "figures/dino-wm/dino-wm.pptx",
      "drawio": "figures/dino-wm/dino-wm.drawio"
    },
    "palette": {
      "name": "淡蓝为规划区，蓝绿为动力学模型，橙色为优化标记",
      "roles": [
        {
          "hex": "#DFF3FF",
          "role": "规划区"
        },
        {
          "hex": "#9DC1C9",
          "role": "预测器"
        },
        {
          "hex": "#FF9300",
          "role": "动作优化与规划损失"
        },
        {
          "hex": "#8FED8E",
          "role": "目标形状"
        },
        {
          "hex": "#8FA2B7",
          "role": "物体"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FEFFFF",
          "pct": 45.128
        },
        {
          "hex": "#DFF3FF",
          "pct": 36.212
        },
        {
          "hex": "#FFFFFF",
          "pct": 11.02
        },
        {
          "hex": "#9DC1C9",
          "pct": 1.171
        },
        {
          "hex": "#000000",
          "pct": 0.939
        },
        {
          "hex": "#FF9300",
          "pct": 0.563
        },
        {
          "hex": "#919191",
          "pct": 0.26
        },
        {
          "hex": "#FD930C",
          "pct": 0.181
        },
        {
          "hex": "#F2FAFF",
          "pct": 0.176
        },
        {
          "hex": "#EDF8FF",
          "pct": 0.175
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Architecture of DINO-WM.",
    "page_link": "index.html#dino-wm",
    "copyright": "© 2025 Gaoyue Zhou, Hengkai Pan, Yann Lecun, Lerrel Pinto"
  },
  {
    "id": "latent-reward",
    "name": "Encoder-decoder network and imposed loss functions, where using the KL divergence loss 𝒟_{KL} for enforcing the posterior distribution q_{ϕ}(·|c^{𝒯}) to 𝒩(0, I), the reward reconstruction loss ℒ_{r} for recovering the true reward r_{𝒯} by r_{θ_r}(·, z_r^{𝒯}), the policy loss ℒ_{π} for recovering optimal policies by π_{θ_π}(·, z_π^{𝒯}), and the preference loss ℒ_{pre} for enforcing z^{𝒯} to satisfy Property 1.",
    "title": "Meta-Reinforcement Learning with Adaptation from Human Feedback via Preference-Order-Preserving Task Embedding",
    "year": 2025,
    "authors": "Siyuan Xu, Minghui Zhu",
    "edition": "ICML 2025 · PMLR 267, pp. 69967–69991",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/xu25ao.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/xu25ao/xu25ao.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "后验分布位于左侧，中间分成奖励与策略两路，偏好损失共同约束两路表示。",
    "function": "展示从上下文后验提取奖励和策略表示的方法及四项损失。",
    "transfer": "替换任务符号时核对两个分支和后验的任务上标。",
    "keywords": [
      "元强化学习",
      "奖励重建",
      "策略学习"
    ],
    "changes": "还原两路潜变量的任务上标、解码器参数和四项损失。用十个色带近似后验渐变，分布形状为示意。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 127,
      "texts": 64,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/latent-reward/thumb.png",
      "reference": "figures/latent-reward/reference.png",
      "ppt": "figures/latent-reward/ppt.png",
      "drawing": "figures/latent-reward/drawio.png",
      "pptx": "figures/latent-reward/latent-reward.pptx",
      "drawio": "figures/latent-reward/latent-reward.drawio"
    },
    "palette": {
      "name": "黄为编码，绿为奖励，橙为策略，蓝为潜变量",
      "roles": [
        {
          "hex": "#E7AD8A",
          "role": "策略解码"
        },
        {
          "hex": "#9FD77F",
          "role": "奖励解码"
        },
        {
          "hex": "#F5C242",
          "role": "后验编码"
        },
        {
          "hex": "#CBF0CB",
          "role": "奖励映射"
        },
        {
          "hex": "#EEC8B0",
          "role": "策略映射"
        },
        {
          "hex": "#34749C",
          "role": "潜变量"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 79.769
        },
        {
          "hex": "#E7AD8A",
          "pct": 2.772
        },
        {
          "hex": "#9FD77F",
          "pct": 1.968
        },
        {
          "hex": "#F5C242",
          "pct": 1.4
        },
        {
          "hex": "#0D2332",
          "pct": 1.322
        },
        {
          "hex": "#CBF0CB",
          "pct": 0.786
        },
        {
          "hex": "#EEC8B0",
          "pct": 0.606
        },
        {
          "hex": "#34749C",
          "pct": 0.364
        },
        {
          "hex": "#15273F",
          "pct": 0.263
        },
        {
          "hex": "#000000",
          "pct": 0.23
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Encoder-decoder network and imposed loss functions, where using the KL divergence loss 𝒟_{KL} for enforcing the posterior distribution q_{ϕ}(·|c^{𝒯}) to 𝒩(0, I), the reward reconstruction loss ℒ_{r} for recovering the true reward r_{𝒯} by r_{θ_r}(·, z_r^{𝒯}), the policy loss ℒ_{π} for recovering optimal policies by π_{θ_π}(·, z_π^{𝒯}), and the preference loss ℒ_{pre} for enforcing z^{𝒯} to satisfy Property 1.",
    "page_link": "index.html#latent-reward",
    "copyright": "© 2025 Siyuan Xu, Minghui Zhu"
  },
  {
    "id": "owls-icl",
    "name": "The ICL inference process.",
    "title": "OWLS: Scaling Laws for Multilingual Speech Recognition and Translation Models",
    "year": 2025,
    "authors": "William Chen, Jinchuan Tian, Yifan Peng, Brian Yan, Chao-Han Huck Yang, Shinji Watanabe",
    "edition": "ICML 2025 · PMLR 267, pp. 9121–9145",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/chen25bj.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/chen25bj/chen25bj.pdf",
    "page": 9,
    "section": "PDF p. 9, Fig. 12",
    "figure": "12",
    "type": "推理流程图",
    "layout": "拼接两段示例语音与目标音频，编码后送入解码器。示例文本从下方输入，预测文本从上方输出。",
    "function": "说明 OWLS 如何利用语音和文本示例识别目标音频。",
    "transfer": "替换语音示例时同步更新相应文本及颜色。",
    "keywords": [
      "OWLS",
      "语音识别",
      "上下文学习"
    ],
    "changes": "恢复波形轮廓、两段提示文本的分色及完整预测句。波形采用可编辑示意，无法从中恢复音频。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 44,
      "texts": 11,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/owls-icl/thumb.png",
      "reference": "figures/owls-icl/reference.png",
      "ppt": "figures/owls-icl/ppt.png",
      "drawing": "figures/owls-icl/drawio.png",
      "pptx": "figures/owls-icl/owls-icl.pptx",
      "drawio": "figures/owls-icl/owls-icl.drawio"
    },
    "palette": {
      "name": "浅蓝和淡紫区分编码与解码，深蓝、橙色及紫色区分语音",
      "roles": [
        {
          "hex": "#C8E4F3",
          "role": "语音编码器"
        },
        {
          "hex": "#ECD0EC",
          "role": "文本解码器"
        },
        {
          "hex": "#316281",
          "role": "语音及编码路径"
        },
        {
          "hex": "#DD8655",
          "role": "第二组示例"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 80.916
        },
        {
          "hex": "#C8E4F3",
          "pct": 5.127
        },
        {
          "hex": "#ECD0EC",
          "pct": 5.117
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.218
        },
        {
          "hex": "#000000",
          "pct": 0.2
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.087
        },
        {
          "hex": "#D4EAF6",
          "pct": 0.068
        },
        {
          "hex": "#FBF6FB",
          "pct": 0.068
        },
        {
          "hex": "#F0DAF0",
          "pct": 0.068
        },
        {
          "hex": "#0D2332",
          "pct": 0.065
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The ICL inference process.",
    "page_link": "index.html#owls-icl",
    "copyright": "© 2025 William Chen, Jinchuan Tian, Yifan Peng, Brian Yan, Chao-Han Huck Yang, Shinji Watanabe"
  },
  {
    "id": "recursive-training",
    "name": "Recursive sampling and training procedure.",
    "title": "Meta-Reinforcement Learning with Adaptation from Human Feedback via Preference-Order-Preserving Task Embedding",
    "year": 2025,
    "authors": "Siyuan Xu, Minghui Zhu",
    "edition": "ICML 2025 · PMLR 267, pp. 69967–69991",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/xu25ao.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/xu25ao/xu25ao.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 4",
    "figure": "4",
    "type": "训练流程图",
    "layout": "上半部优化当前策略，下半部经上一轮策略、环境与采样序列返回上下文。",
    "function": "展示上一轮策略探索环境并形成新训练上下文的递归过程。",
    "transfer": "调整训练轮次时分别更新当前轮、上一轮和时间步。",
    "keywords": [
      "元强化学习",
      "递归采样",
      "策略优化"
    ],
    "changes": "恢复标题间距、两轮策略索引和采样序列，加深上一轮分支。用可编辑透视网格及简化的运动体表示环境。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 160,
      "texts": 54,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/recursive-training/thumb.png",
      "reference": "figures/recursive-training/reference.png",
      "ppt": "figures/recursive-training/ppt.png",
      "drawing": "figures/recursive-training/drawio.png",
      "pptx": "figures/recursive-training/recursive-training.pptx",
      "drawio": "figures/recursive-training/recursive-training.drawio"
    },
    "palette": {
      "name": "黄色为编码，蓝色为表示，灰色为上一轮路径",
      "roles": [
        {
          "hex": "#E0C450",
          "role": "编码器"
        },
        {
          "hex": "#0E2331",
          "role": "训练区域边框"
        },
        {
          "hex": "#D7F2E5",
          "role": "环境浅格"
        },
        {
          "hex": "#4385AB",
          "role": "潜变量外格"
        },
        {
          "hex": "#A1D7F2",
          "role": "潜变量内格"
        }
      ],
      "top_pixels": [
        {
          "hex": "#E8F5FB",
          "pct": 73.547
        },
        {
          "hex": "#FFFFFF",
          "pct": 11.507
        },
        {
          "hex": "#E0C450",
          "pct": 1.334
        },
        {
          "hex": "#0E2331",
          "pct": 0.947
        },
        {
          "hex": "#1D282F",
          "pct": 0.62
        },
        {
          "hex": "#D7F2E5",
          "pct": 0.441
        },
        {
          "hex": "#1E2830",
          "pct": 0.424
        },
        {
          "hex": "#4385AB",
          "pct": 0.279
        },
        {
          "hex": "#A8B4BA",
          "pct": 0.256
        },
        {
          "hex": "#E7F4FA",
          "pct": 0.25
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Recursive sampling and training procedure.",
    "page_link": "index.html#recursive-training",
    "copyright": "© 2025 Siyuan Xu, Minghui Zhu"
  },
  {
    "id": "scma",
    "name": "Illustrations of Support-Calibrated Memory Attention (SCMA).",
    "title": "Unlocking the Power of SAM 2 for Few-Shot Segmentation",
    "year": 2025,
    "authors": "Qianxiong Xu, Lanyun Zhu, Xuanyi Liu, Guosheng Lin, Cheng Long, Ziyue Li, Rui Zhao",
    "edition": "ICML 2025 · PMLR 267, pp. 69950–69966",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/xu25an.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/xu25an/xu25an.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 4",
    "figure": "4",
    "type": "模块交互图",
    "layout": "上方计算支持原型的相似度，下方计算查询注意力，中间抑制背景后与值矩阵相乘，最终与查询特征逐元素相加。",
    "function": "说明 SCMA 如何利用支持集记忆抑制查询记忆中的背景响应。",
    "transfer": "替换记忆模块时区分支持集与查询的索引，保持值支路与残差支路的输入位置。",
    "keywords": [
      "SCMA",
      "小样本分割",
      "背景抑制"
    ],
    "changes": "补齐判别记忆之后的图注和公式下标。值分支绕至顶部，避免与共享键和背景抑制连线交叉。区分矩阵乘法和逐元素加法。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 117,
      "texts": 48,
      "drawio_edges": 19,
      "ppt_attached": 19,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/scma/thumb.png",
      "reference": "figures/scma/reference.png",
      "ppt": "figures/scma/ppt.png",
      "drawing": "figures/scma/drawio.png",
      "pptx": "figures/scma/scma.pptx",
      "drawio": "figures/scma/scma.drawio"
    },
    "palette": {
      "name": "绿色为支持集记忆，橙色为判别记忆及输出，浅橙为查询特征",
      "roles": [
        {
          "hex": "#6FAC46",
          "role": "支持集记忆"
        },
        {
          "hex": "#8BBC6B",
          "role": "支持集顶面"
        },
        {
          "hex": "#5A8A39",
          "role": "支持集侧面"
        },
        {
          "hex": "#F4B083",
          "role": "查询记忆及输出"
        },
        {
          "hex": "#FAE4D5",
          "role": "查询特征"
        },
        {
          "hex": "#C48E69",
          "role": "查询记忆侧面"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 84.655
        },
        {
          "hex": "#000000",
          "pct": 4.109
        },
        {
          "hex": "#F4B083",
          "pct": 1.611
        },
        {
          "hex": "#6FAC46",
          "pct": 0.838
        },
        {
          "hex": "#FAE4D5",
          "pct": 0.813
        },
        {
          "hex": "#C48E69",
          "pct": 0.44
        },
        {
          "hex": "#F6C09B",
          "pct": 0.436
        },
        {
          "hex": "#888888",
          "pct": 0.318
        },
        {
          "hex": "#8BBC6B",
          "pct": 0.292
        },
        {
          "hex": "#5A8A39",
          "pct": 0.288
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustrations of Support-Calibrated Memory Attention (SCMA).",
    "page_link": "index.html#scma",
    "copyright": "© 2025 Qianxiong Xu, Lanyun Zhu, Xuanyi Liu, Guosheng Lin, Cheng Long, Ziyue Li, Rui Zhao"
  },
  {
    "id": "spd-sync",
    "name": "Sync sensitivity identification of a decoder block (measuring the sensitivity of i-th block).",
    "title": "SPD: Sync-Point Drop for Efficient Tensor Parallelism of Large Language Models",
    "year": 2025,
    "authors": "Han-Byul Kim, Duc N.M Hoang, Arnav Kundu, Mohammad Samragh, Minsik Cho",
    "edition": "ICML 2025 · PMLR 267, pp. 30086–30098",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/kim25g.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/kim25g/kim25g.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 4",
    "figure": "4",
    "type": "算法机制图",
    "layout": "左侧标出待测解码层，右侧两列在对应位置分别使用 TP 与 SPD 模块。下方对照两个困惑度输出。",
    "function": "说明如何逐层替换同步点并对照解码层的敏感性。",
    "transfer": "替换待测层时保持左右层号对应，核对两列中发生变化的模块及向上替换的方向。",
    "keywords": [
      "SPD",
      "同步点",
      "张量并行"
    ],
    "changes": "重裁缺失的列名与第一层，去掉相邻算法正文。浅紫框内文字改用深色，右侧替换说明改为横排。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 236,
      "texts": 39,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/spd-sync/thumb.png",
      "reference": "figures/spd-sync/reference.png",
      "ppt": "figures/spd-sync/ppt.png",
      "drawing": "figures/spd-sync/drawio.png",
      "pptx": "figures/spd-sync/spd-sync.pptx",
      "drawio": "figures/spd-sync/spd-sync.drawio"
    },
    "palette": {
      "name": "淡紫为解码层，紫色为待测层，蓝色为 TP，橙红为 SPD，灰色为替换方向",
      "roles": [
        {
          "hex": "#DADCFE",
          "role": "解码层"
        },
        {
          "hex": "#8567F7",
          "role": "对照层"
        },
        {
          "hex": "#678EF9",
          "role": "TP 层"
        },
        {
          "hex": "#E86A53",
          "role": "SPD 层"
        },
        {
          "hex": "#929292",
          "role": "替换方向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.646
        },
        {
          "hex": "#678EF9",
          "pct": 10.404
        },
        {
          "hex": "#DADCFE",
          "pct": 5.507
        },
        {
          "hex": "#E86A53",
          "pct": 4.314
        },
        {
          "hex": "#8567F7",
          "pct": 1.342
        },
        {
          "hex": "#000000",
          "pct": 0.905
        },
        {
          "hex": "#929292",
          "pct": 0.228
        },
        {
          "hex": "#FEFEFF",
          "pct": 0.164
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.158
        },
        {
          "hex": "#DBDDFE",
          "pct": 0.138
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Sync sensitivity identification of a decoder block (measuring the sensitivity of i-th block).",
    "page_link": "index.html#spd-sync",
    "copyright": "© 2025 Han-Byul Kim, Duc N.M Hoang, Arnav Kundu, Mohammad Samragh, Minsik Cho"
  },
  {
    "id": "liger-hybrid",
    "name": "Liger Hybrid Architecture.",
    "title": "Liger: Linearizing Large Language Models to Gated Recurrent Structures",
    "year": 2025,
    "authors": "Disen Lan, Weigao Sun, Jiaxi Hu, Jusen Du, Yu Cheng",
    "edition": "ICML 2025 · PMLR 267, pp. 32452–32466",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/lan25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/lan25b/lan25b.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "中间显示从输入嵌入到输出头的层次，左侧展开标准注意力，右侧展开 Liger 注意力。",
    "function": "说明混合结构如何将标准注意力层间隔插入 Liger 层之间。",
    "transfer": "调整层数时保留两条虚线的展开方向，核对每侧两条残差路径。",
    "keywords": [
      "Liger",
      "混合注意力",
      "残差连接"
    ],
    "changes": "按印刷页恢复两侧灰色底板，补回两类注意力、四处残差加法及输入输出下标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 110,
      "texts": 30,
      "drawio_edges": 26,
      "ppt_attached": 26,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/liger-hybrid/thumb.png",
      "reference": "figures/liger-hybrid/reference.png",
      "ppt": "figures/liger-hybrid/ppt.png",
      "drawing": "figures/liger-hybrid/drawio.png",
      "pptx": "figures/liger-hybrid/liger-hybrid.pptx",
      "drawio": "figures/liger-hybrid/liger-hybrid.drawio"
    },
    "palette": {
      "name": "橙色为标准注意力，黄色为 Liger 注意力，灰色为通用层",
      "roles": [
        {
          "hex": "#F4F4F4",
          "role": "三块结构底色"
        },
        {
          "hex": "#CACACA",
          "role": "归一化与前馈模块"
        },
        {
          "hex": "#F4B083",
          "role": "标准注意力"
        },
        {
          "hex": "#FFD966",
          "role": "Liger 注意力"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 46.0
        },
        {
          "hex": "#F4F4F4",
          "pct": 29.899
        },
        {
          "hex": "#CACACA",
          "pct": 9.64
        },
        {
          "hex": "#FFD966",
          "pct": 2.765
        },
        {
          "hex": "#F4B083",
          "pct": 2.704
        },
        {
          "hex": "#FED967",
          "pct": 1.509
        },
        {
          "hex": "#F4B084",
          "pct": 1.468
        },
        {
          "hex": "#000000",
          "pct": 0.988
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.494
        },
        {
          "hex": "#F7F7F7",
          "pct": 0.215
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Liger Hybrid Architecture.",
    "page_link": "index.html#liger-hybrid",
    "copyright": "© 2025 Disen Lan, Weigao Sun, Jiaxi Hu, Jusen Du, Yu Cheng"
  },
  {
    "id": "bias-graph",
    "name": "The framework of our proposed method.",
    "title": "Rethinking the Bias of Foundation Model under Long-tailed Distribution",
    "year": 2025,
    "authors": "Jiahao Chen, Bin Qin, Jiangmeng Li, Hao Chen, Bing Su",
    "edition": "ICML 2025 · PMLR 267, pp. 8910–8930",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/chen25bb.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/chen25bb/chen25bb.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 5",
    "figure": "5",
    "type": "算法机制图",
    "layout": "左右两幅保持六个变量的位置一致。左图中 C 同时影响 X 和 Y，右图切断指向 X 的两条入边。",
    "function": "对比干预前后的因果图，解释长尾分布下混杂因素如何影响因果效应的估计。",
    "transfer": "保留右侧的孤立节点 U，以及两侧从 X 经 B 指向 Y 的路径。",
    "keywords": [
      "长尾分布",
      "混杂偏差",
      "因果干预",
      "后门路径"
    ],
    "changes": "从出版页分离下方因果图。重建十二个可编辑节点，错开 X 的两处入箭头，逐条恢复干预前后的有向边。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 47,
      "texts": 15,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/bias-graph/thumb.png",
      "reference": "figures/bias-graph/reference.png",
      "ppt": "figures/bias-graph/ppt.png",
      "drawing": "figures/bias-graph/drawio.png",
      "pptx": "figures/bias-graph/bias-graph.pptx",
      "drawio": "figures/bias-graph/bias-graph.drawio"
    },
    "palette": {
      "name": "白色节点，黑色描边、变量和有向边",
      "roles": [
        {
          "hex": "#000000",
          "role": "变量、边框和因果方向"
        },
        {
          "hex": "#FFFFFF",
          "role": "节点与背景"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 93.923
        },
        {
          "hex": "#000000",
          "pct": 2.68
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.088
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.063
        },
        {
          "hex": "#777777",
          "pct": 0.063
        },
        {
          "hex": "#E1E1E1",
          "pct": 0.053
        },
        {
          "hex": "#212121",
          "pct": 0.05
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.048
        },
        {
          "hex": "#3B3B3B",
          "pct": 0.041
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.04
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The framework of our proposed method.",
    "page_link": "index.html#bias-graph",
    "copyright": "© 2025 Jiahao Chen, Bin Qin, Jiangmeng Li, Hao Chen, Bing Su"
  },
  {
    "id": "apec",
    "name": "Overview of APEC.",
    "title": "Improving Reward Model Generalization from Adversarial Process Enhanced Preferences",
    "year": 2025,
    "authors": "Zhilong Zhang, Tian Xu, Xinghao Du, Xingchen Cao, Yihao Sun, Yang Yu",
    "edition": "ICML 2025 · PMLR 267, pp. 76414–76435",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhang25ci.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhang25ci/zhang25ci.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "起点是训练过程中的四个采样位置，中段用两个策略生成轨迹偏好，右段以奖励模型指导强化学习。",
    "function": "展示 APEC 如何从模仿学习过程采集策略，按迭代次序生成偏好，并训练奖励模型。",
    "transfer": "保留 i 小于 j 时策略 i 排在策略 j 之前的偏好关系。两端的曲线示意采样与学习过程，不应读成实测结果。",
    "keywords": [
      "APEC",
      "偏好学习",
      "奖励模型",
      "模仿学习"
    ],
    "changes": "按出版页恢复三个阶段、轨迹虚线、偏好缓冲区和上下标。采样曲线改为可编辑的示意路径，重排阶段标题以留出刻度空间。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 162,
      "texts": 54,
      "drawio_edges": 28,
      "ppt_attached": 28,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/apec/thumb.png",
      "reference": "figures/apec/reference.png",
      "ppt": "figures/apec/ppt.png",
      "drawing": "figures/apec/drawio.png",
      "pptx": "figures/apec/apec.pptx",
      "drawio": "figures/apec/apec.drawio"
    },
    "palette": {
      "name": "浅灰底分阶段，以蓝色深浅区分采样点，橙色为终点，淡黄为缓冲区，红线示意强化学习",
      "roles": [
        {
          "hex": "#F5F5F5",
          "role": "阶段底色"
        },
        {
          "hex": "#FFF1CC",
          "role": "偏好缓冲区"
        },
        {
          "hex": "#003366",
          "role": "高奖励示例策略"
        },
        {
          "hex": "#99CCFF",
          "role": "选中策略"
        },
        {
          "hex": "#66B1FF",
          "role": "第二个采样位置"
        },
        {
          "hex": "#CCE4FF",
          "role": "第一个采样位置"
        },
        {
          "hex": "#007EFF",
          "role": "第三个采样位置"
        },
        {
          "hex": "#FF8000",
          "role": "轨迹终点"
        },
        {
          "hex": "#FF0000",
          "role": "强化学习曲线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#F5F5F5",
          "pct": 59.54
        },
        {
          "hex": "#FFFFFF",
          "pct": 30.287
        },
        {
          "hex": "#000000",
          "pct": 1.403
        },
        {
          "hex": "#FFF1CC",
          "pct": 0.938
        },
        {
          "hex": "#D9E7FB",
          "pct": 0.363
        },
        {
          "hex": "#003366",
          "pct": 0.223
        },
        {
          "hex": "#99CCFF",
          "pct": 0.188
        },
        {
          "hex": "#2B2B2B",
          "pct": 0.17
        },
        {
          "hex": "#66B1FF",
          "pct": 0.153
        },
        {
          "hex": "#CCE4FF",
          "pct": 0.148
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of APEC.",
    "page_link": "index.html#apec",
    "copyright": "© 2025 Zhilong Zhang, Tian Xu, Xinghao Du, Xingchen Cao, Yihao Sun, Yang Yu"
  },
  {
    "id": "archon",
    "name": "Example ARCHON Architecture: This architecture starts with ten generator models (each sampled once), followed by a critic model, a ranker model, one layer of six fuser models, a verifier model, and finishes with a fuser model.",
    "title": "An Architecture Search Framework for Inference-Time Techniques",
    "year": 2025,
    "authors": "Jon Saad-Falcon, Adrian Gamarra Lafuente, Shlok Natarajan, Nahum Maru, Hristo Todorov, Etash Kumar Guha, E. Kelly Buchanan, Mayee F Chen, Neel Guha, Christopher Re, Azalia Mirhoseini",
    "edition": "ICML 2025 · PMLR 267, pp. 52475–52507",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/saad-falcon25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/saad-falcon25a/saad-falcon25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "算法机制图",
    "layout": "从上到下读六层模型。图上用首两项、省略号和最后一项表示十个生成器和六个融合器。",
    "function": "说明 ARCHON 如何从并行生成的回答中选取、融合和验证最终输出。",
    "transfer": "两组末项的编号分别为 10 和 6。中间层沿用原图的无向实线，提示与输出使用原生箭头。",
    "keywords": [
      "ARCHON",
      "推理时计算",
      "模型融合",
      "排序"
    ],
    "changes": "逐个恢复绿色模型名，分开下方序号与采样次数，补齐两排省略号。为编辑留出较宽卡片，首尾使用实心箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 70,
      "texts": 34,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/archon/thumb.png",
      "reference": "figures/archon/reference.png",
      "ppt": "figures/archon/ppt.png",
      "drawing": "figures/archon/drawio.png",
      "pptx": "figures/archon/archon.pptx",
      "drawio": "figures/archon/archon.drawio"
    },
    "palette": {
      "name": "绿色标明角色和模型，黑色表示编号与模型之间的连接",
      "roles": [
        {
          "hex": "#5B8E5D",
          "role": "角色和模型名称"
        },
        {
          "hex": "#000000",
          "role": "流程及编号"
        },
        {
          "hex": "#FFFFFF",
          "role": "模型底色"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 91.903
        },
        {
          "hex": "#5B8E5D",
          "pct": 1.681
        },
        {
          "hex": "#000000",
          "pct": 1.488
        },
        {
          "hex": "#545454",
          "pct": 0.288
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.196
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.145
        },
        {
          "hex": "#999999",
          "pct": 0.135
        },
        {
          "hex": "#434343",
          "pct": 0.113
        },
        {
          "hex": "#595959",
          "pct": 0.113
        },
        {
          "hex": "#4A4A4A",
          "pct": 0.083
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Example ARCHON Architecture: This architecture starts with ten generator models (each sampled once), followed by a critic model, a ranker model, one layer of six fuser models, a verifier model, and finishes with a fuser model.",
    "page_link": "index.html#archon",
    "copyright": "© 2025 Jon Saad-Falcon, Adrian Gamarra Lafuente, Shlok Natarajan, Nahum Maru, Hristo Todorov, Etash Kumar Guha, E. Kelly Buchanan, Mayee F Chen, Neel Guha, Christopher Re, Azalia Mirhoseini"
  },
  {
    "id": "asi-rank",
    "name": "Trajectory of activation maps during a single training step of a deep learning model using ASI.",
    "title": "Beyond Low-rank Decomposition: A Shortcut Approach for Efficient On-Device Learning",
    "year": 2025,
    "authors": "Le-Trung Nguyen, Aël Quélennec, Van-Tam Nguyen, Enzo Tartaglione",
    "edition": "ICML 2025 · PMLR 267, pp. 46196–46210",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/nguyen25i.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/nguyen25i/nguyen25i.pdf",
    "page": 1,
    "section": "PDF p. 1, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "上方按预算选秩，中间展示层间的前向和反向路径，底部说明颜色和齿轮含义。",
    "function": "展示 ASI 在一次训练中如何保存并取回激活图的低秩分量。",
    "transfer": "修改层号时同时核对激活量、梯度下标和选秩向量的维数。",
    "keywords": [
      "ASI",
      "低秩分量",
      "激活图",
      "端侧学习"
    ],
    "changes": "恢复训练前分区、秩标记、存储器渐变和计算符号。选秩框改用浅黄底，送往存储器的弯曲支线改为直角。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 136,
      "texts": 35,
      "drawio_edges": 23,
      "ppt_attached": 23,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/asi-rank/thumb.png",
      "reference": "figures/asi-rank/reference.png",
      "ppt": "figures/asi-rank/ppt.png",
      "drawing": "figures/asi-rank/drawio.png",
      "pptx": "figures/asi-rank/asi-rank.pptx",
      "drawio": "figures/asi-rank/asi-rank.drawio"
    },
    "palette": {
      "name": "金色表示选秩，绿色和红色分别表示前向与反向，橙色表示低秩分量",
      "roles": [
        {
          "hex": "#D5B556",
          "role": "秩选择与训练前阶段"
        },
        {
          "hex": "#81B366",
          "role": "前向传递"
        },
        {
          "hex": "#B8534F",
          "role": "反向传播"
        },
        {
          "hex": "#FF8000",
          "role": "低秩分量"
        },
        {
          "hex": "#6B8EBE",
          "role": "内存模块边框"
        },
        {
          "hex": "#666666",
          "role": "网络层描边"
        },
        {
          "hex": "#F5F5F5",
          "role": "网络层底色"
        },
        {
          "hex": "#F7CDCC",
          "role": "低秩计算齿轮"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 70.718
        },
        {
          "hex": "#F5F5F5",
          "pct": 19.836
        },
        {
          "hex": "#000000",
          "pct": 1.561
        },
        {
          "hex": "#D5B556",
          "pct": 1.073
        },
        {
          "hex": "#666666",
          "pct": 1.04
        },
        {
          "hex": "#B8534F",
          "pct": 0.563
        },
        {
          "hex": "#81B366",
          "pct": 0.486
        },
        {
          "hex": "#F7CDCC",
          "pct": 0.113
        },
        {
          "hex": "#6B8EBE",
          "pct": 0.113
        },
        {
          "hex": "#FF8000",
          "pct": 0.067
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Trajectory of activation maps during a single training step of a deep learning model using ASI.",
    "page_link": "index.html#asi-rank",
    "copyright": "© 2025 Le-Trung Nguyen, Aël Quélennec, Van-Tam Nguyen, Enzo Tartaglione"
  },
  {
    "id": "atomic-forces",
    "name": "A schematic representation of the interactions in a (ML) interatomic potential.",
    "title": "The dark side of the forces: assessing non-conservative force models for atomistic machine learning",
    "year": 2025,
    "authors": "Filippo Bigi, Marcel F. Langer, Michele Ceriotti",
    "edition": "ICML 2025 · PMLR 267, pp. 4384–4414",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/bigi25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/bigi25a/bigi25a.pdf",
    "page": 15,
    "section": "PDF p. 15, Fig. 5",
    "figure": "5",
    "type": "算法机制图",
    "layout": "左图以 i 为中心，右图展示以 j 为中心的能量预测如何通过反向传播影响 i 上的力。",
    "function": "解释两种原子间相互作用如何对指定原子的力产生贡献。",
    "transfer": "移动示例时注意两幅图的力都作用在 i 上，右图需保留两个相交的截断范围。",
    "keywords": [
      "原子间势",
      "力预测",
      "反向传播",
      "截断半径"
    ],
    "changes": "用原生圆、连线和矢量星号重建原子，调整截断下标及受力箭头。半透明区域改用浅色示意。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 91,
      "texts": 17,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/atomic-forces/thumb.png",
      "reference": "figures/atomic-forces/reference.png",
      "ppt": "figures/atomic-forces/ppt.png",
      "drawing": "figures/atomic-forces/drawio.png",
      "pptx": "figures/atomic-forces/atomic-forces.pptx",
      "drawio": "figures/atomic-forces/atomic-forces.drawio"
    },
    "palette": {
      "name": "深红和浅红区分相关与淡化的原子，深蓝为力的方向",
      "roles": [
        {
          "hex": "#D40000",
          "role": "相关原子"
        },
        {
          "hex": "#EA8181",
          "role": "淡色原子"
        },
        {
          "hex": "#000080",
          "role": "受力方向"
        },
        {
          "hex": "#000000",
          "role": "截断半径及标注"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 47.617
        },
        {
          "hex": "#FAFAFA",
          "pct": 24.274
        },
        {
          "hex": "#FDFDFD",
          "pct": 8.759
        },
        {
          "hex": "#F9F9F9",
          "pct": 7.061
        },
        {
          "hex": "#000000",
          "pct": 1.261
        },
        {
          "hex": "#D40000",
          "pct": 0.716
        },
        {
          "hex": "#FCFCFC",
          "pct": 0.596
        },
        {
          "hex": "#800000",
          "pct": 0.595
        },
        {
          "hex": "#7E7E7E",
          "pct": 0.534
        },
        {
          "hex": "#818181",
          "pct": 0.492
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A schematic representation of the interactions in a (ML) interatomic potential.",
    "page_link": "index.html#atomic-forces",
    "copyright": "© 2025 Filippo Bigi, Marcel F. Langer, Michele Ceriotti"
  },
  {
    "id": "auto-interp",
    "name": "Auto-interpretability pipeline.",
    "title": "Automatically Interpreting Millions of Features in Large Language Models",
    "year": 2025,
    "authors": "Gonçalo Santos Paulo, Alex Troy Mallen, Caden Juang, Nora Belrose",
    "edition": "ICML 2025 · PMLR 267, pp. 48393–48421",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/paulo25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/paulo25a/paulo25a.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "左栏列出九条示例，中栏选用其中五条生成解释，右栏将同一解释用于五个新样本。底部给出示例判定。",
    "function": "展示如何从稀疏自编码器的激活语境生成自然语言解释，再用另一组语境检验解释能否识别激活样本。",
    "transfer": "在相邻两栏重复出现的解释采用相同颜色，激活词单独着色。下方简图标出稀疏自编码器在层间的位置。",
    "keywords": [
      "自动解释",
      "稀疏自编码器",
      "SAE",
      "特征激活",
      "解释评分"
    ],
    "changes": "将 13 处高亮词与两侧文字分开排版，保留标点、样本顺序和评分。说明文字统一为无衬线字体，用附着箭头表示生成与评分。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 98,
      "texts": 73,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/auto-interp/thumb.png",
      "reference": "figures/auto-interp/reference.png",
      "ppt": "figures/auto-interp/ppt.png",
      "drawing": "figures/auto-interp/drawio.png",
      "pptx": "figures/auto-interp/auto-interp.pptx",
      "drawio": "figures/auto-interp/auto-interp.drawio"
    },
    "palette": {
      "name": "绿色标出激活语境，紫色表示生成，橙色表示评分，粉色保留模型给出的解释",
      "roles": [
        {
          "hex": "#4EA72D",
          "role": "激活语境和词语"
        },
        {
          "hex": "#9F2B92",
          "role": "生成解释"
        },
        {
          "hex": "#E97031",
          "role": "解释评分"
        },
        {
          "hex": "#E293DC",
          "role": "生成的解释"
        },
        {
          "hex": "#00AF50",
          "role": "判为激活的词语"
        },
        {
          "hex": "#042333",
          "role": "被解释模型的边框"
        },
        {
          "hex": "#155F82",
          "role": "层间传递"
        },
        {
          "hex": "#000000",
          "role": "上下文和提示"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 83.686
        },
        {
          "hex": "#4EA72D",
          "pct": 2.229
        },
        {
          "hex": "#9F2B92",
          "pct": 2.129
        },
        {
          "hex": "#E97031",
          "pct": 2.087
        },
        {
          "hex": "#000000",
          "pct": 1.712
        },
        {
          "hex": "#E293DC",
          "pct": 0.678
        },
        {
          "hex": "#042333",
          "pct": 0.405
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.08
        },
        {
          "hex": "#131313",
          "pct": 0.079
        },
        {
          "hex": "#155F82",
          "pct": 0.078
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Auto-interpretability pipeline.",
    "page_link": "index.html#auto-interp",
    "copyright": "© 2025 Gonçalo Santos Paulo, Alex Troy Mallen, Caden Juang, Nora Belrose"
  },
  {
    "id": "av-router",
    "name": "The architecture of our model.",
    "title": "Test-Time Selective Adaptation for Uni-Modal Distribution Shift in Multi-Modal Data",
    "year": 2025,
    "authors": "Mingcai Chen, Baoming Zhang, Zongbo Han, Wenyu Jiang, Yanmeng Wang, Shuai Feng, Yuntao Du., Bingkun Bao",
    "edition": "ICML 2025 · PMLR 267, pp. 9711–9727",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/chen25ch.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/chen25ch/chen25ch.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "未偏移的音频走直通分支，偏移的视频走适配器。两路特征经过跨模态融合并用于分类。",
    "function": "说明音视频模型遇到单模态分布偏移时，如何选择直通或适配路径。",
    "transfer": "保留未激活分支的浅色和冻结标志。当前示例中，视频侧适配器处于激活状态。",
    "keywords": [
      "选择性适配",
      "多模态",
      "分布偏移",
      "音视频"
    ],
    "changes": "补回音频编码器标签，按原图色值恢复两组输入与输出色块。用可编辑轮廓重画音频、视频、雪花和火焰图标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 93,
      "texts": 12,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/av-router/thumb.png",
      "reference": "figures/av-router/reference.png",
      "ppt": "figures/av-router/ppt.png",
      "drawing": "figures/av-router/drawio.png",
      "pptx": "figures/av-router/av-router.pptx",
      "drawio": "figures/av-router/av-router.drawio"
    },
    "palette": {
      "name": "蓝色表示冻结模块与信息流，红色表示路由器和所选适配器，浅色表示未选支路",
      "roles": [
        {
          "hex": "#4471C4",
          "role": "冻结路径与激活连线"
        },
        {
          "hex": "#B8C9E8",
          "role": "冻结模块"
        },
        {
          "hex": "#FF9E9E",
          "role": "路由器与激活的适配器"
        },
        {
          "hex": "#FF0000",
          "role": "可训练模块标记"
        },
        {
          "hex": "#D3DEF1",
          "role": "未选中的直通分支"
        },
        {
          "hex": "#FFC4C4",
          "role": "未选中的适配器"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 52.837
        },
        {
          "hex": "#B8C9E8",
          "pct": 24.228
        },
        {
          "hex": "#4471C4",
          "pct": 3.527
        },
        {
          "hex": "#FF9E9E",
          "pct": 3.21
        },
        {
          "hex": "#000000",
          "pct": 2.394
        },
        {
          "hex": "#D3DEF1",
          "pct": 1.469
        },
        {
          "hex": "#FFC4C4",
          "pct": 1.403
        },
        {
          "hex": "#FF0000",
          "pct": 0.565
        },
        {
          "hex": "#FF1818",
          "pct": 0.321
        },
        {
          "hex": "#B1C2E2",
          "pct": 0.278
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of our model.",
    "page_link": "index.html#av-router",
    "copyright": "© 2025 Mingcai Chen, Baoming Zhang, Zongbo Han, Wenyu Jiang, Yanmeng Wang, Shuai Feng, Yuntao Du., Bingkun Bao"
  },
  {
    "id": "bacdl",
    "name": "Pipeline of proposed BACDL.",
    "title": "Bifurcate then Alienate: Incomplete Multi-view Clustering via Coupled Distribution Learning with Linear Overhead",
    "year": 2025,
    "authors": "Shengju Yu, Yiu-Ming Cheung, Siwei Wang, Xinwang Liu, En Zhu",
    "edition": "ICML 2025 · PMLR 267, pp. 72853–72894",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/yu25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/yu25b/yu25b.pdf",
    "page": 2,
    "section": "PDF p. 2, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "从左向右读三个示例视图。输入中的虚线列对应各自样本矩阵的空行。中间的 D 表示特征簇和样本簇的关联，后续三个空间经加权汇入公共矩阵 CSC。右侧小方块展示聚类输出的构成。",
    "function": "说明 BACDL 如何从不完整的多视图数据提取共享和视图特有的特征簇，再通过关联、子空间重排和自适应加权获得公共样本簇与嵌入。",
    "transfer": "在各阶段沿用同一视图的颜色。保留缺失位置和对应的空行，用单独的矩阵及色块说明中间表示如何形成。",
    "keywords": [
      "BACDL",
      "不完整多视图聚类",
      "特征簇",
      "样本簇",
      "自适应加权"
    ],
    "changes": "去掉页眉横线，按原图重建每个网格与上下标。加深灰色说明字，统一同一视图的近似粉色，保留三路路径的交叉顺序。旋转箭头改用可编辑轮廓，省略嵌入平面下的阴影。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 322,
      "texts": 40,
      "drawio_edges": 43,
      "ppt_attached": 43,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/bacdl/thumb.png",
      "reference": "figures/bacdl/reference.png",
      "ppt": "figures/bacdl/ppt.png",
      "drawing": "figures/bacdl/drawio.png",
      "pptx": "figures/bacdl/bacdl.pptx",
      "drawio": "figures/bacdl/bacdl.drawio"
    },
    "palette": {
      "name": "绿色、粉色、紫色依次代表三个视图，蓝灰区标记共享变量及加权模块，浅蓝色为嵌入平面",
      "roles": [
        {
          "hex": "#B8DBB3",
          "role": "第一视图"
        },
        {
          "hex": "#F9CCCD",
          "role": "中间视图"
        },
        {
          "hex": "#B380B3",
          "role": "末视图"
        },
        {
          "hex": "#D5DCE4",
          "role": "共享变量与关联模块"
        },
        {
          "hex": "#ACB8C9",
          "role": "关联与自适应加权"
        },
        {
          "hex": "#FCE5E6",
          "role": "中间视图的特征簇"
        },
        {
          "hex": "#D9BFD9",
          "role": "末视图的特征簇"
        },
        {
          "hex": "#E7F1FF",
          "role": "嵌入平面"
        },
        {
          "hex": "#F4F4F4",
          "role": "公共样本簇"
        },
        {
          "hex": "#172C51",
          "role": "子空间与结果边框"
        },
        {
          "hex": "#000000",
          "role": "矩阵边线和坐标轴"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 78.763
        },
        {
          "hex": "#B380B3",
          "pct": 2.259
        },
        {
          "hex": "#B8DBB3",
          "pct": 2.193
        },
        {
          "hex": "#D5DCE4",
          "pct": 2.049
        },
        {
          "hex": "#F9CCCD",
          "pct": 2.005
        },
        {
          "hex": "#ACB8C9",
          "pct": 1.229
        },
        {
          "hex": "#000000",
          "pct": 1.198
        },
        {
          "hex": "#F4F4F4",
          "pct": 0.788
        },
        {
          "hex": "#919191",
          "pct": 0.653
        },
        {
          "hex": "#E7F1FF",
          "pct": 0.451
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Pipeline of proposed BACDL.",
    "page_link": "index.html#bacdl",
    "copyright": "© 2025 Shengju Yu, Yiu-Ming Cheung, Siwei Wang, Xinwang Liu, En Zhu"
  },
  {
    "id": "block-decoding",
    "name": "Illustration of the multi-block decoding strategy in d3LLM, where we decode multiple blocks in parallel based on token entropy, and we introduce a KV-cache together with a KV-refresh mechanism to mitigate quality degradation.",
    "title": "d3LLM: Ultra-Fast Diffusion LLM using Pseudo-Trajectory Distillation",
    "year": 2026,
    "authors": "Yu-Yang Qian, Junda Su, Lanxiang Hu, Peiyuan Zhang, Zhijie Deng, Peng Zhao, Hao Zhang",
    "edition": "ICML 2026 · PMLR 306, pp. 100946–100966",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/qian26g.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/qian26g/qian26g.pdf",
    "page": 4,
    "section": "3.2. Multi-Block Decoding Strategy, Fig. 3",
    "figure": "3",
    "type": "技术路线图",
    "layout": "先对照四块中的词元和掩码，再读上方模型指向后续块的六条分支。绿色折线提示刷新此前的 KV 缓存。",
    "function": "d3LLM 根据词元熵并行处理多个块。两个已完成块中，仍在稳定的块暂不写入缓存。",
    "transfer": "改变每块的词元数时同步修改外框、下方状态与缓存说明。",
    "keywords": [
      "d3LLM",
      "多块解码",
      "KV缓存",
      "词元熵"
    ],
    "changes": "恢复十二个词元、六条分支与缓存回线。弧线改为直线，状态图标用可编辑符号。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 71,
      "texts": 31,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/block-decoding/thumb.png",
      "reference": "figures/block-decoding/reference.png",
      "ppt": "figures/block-decoding/ppt.png",
      "drawing": "figures/block-decoding/drawio.png",
      "pptx": "figures/block-decoding/block-decoding.pptx",
      "drawio": "figures/block-decoding/block-decoding.drawio"
    },
    "palette": {
      "name": "绿色表示完成，蓝色表示稳定中，浅红为主动解码，灰色为掩码",
      "roles": [
        {
          "hex": "#548234",
          "role": "完成及缓存刷新"
        },
        {
          "hex": "#E3E3E3",
          "role": "待解码词元"
        },
        {
          "hex": "#FFF7F7",
          "role": "主动解码区"
        },
        {
          "hex": "#4471C4",
          "role": "仍在稳定"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 76.888
        },
        {
          "hex": "#FBFDFA",
          "pct": 7.127
        },
        {
          "hex": "#FDFDFD",
          "pct": 1.677
        },
        {
          "hex": "#FFF7F7",
          "pct": 1.598
        },
        {
          "hex": "#000000",
          "pct": 1.363
        },
        {
          "hex": "#E3E3E3",
          "pct": 1.286
        },
        {
          "hex": "#E4E1E1",
          "pct": 1.279
        },
        {
          "hex": "#EEF6E8",
          "pct": 1.048
        },
        {
          "hex": "#548234",
          "pct": 0.478
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.152
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the multi-block decoding strategy in d3LLM, where we decode multiple blocks in parallel based on token entropy, and we introduce a KV-cache together with a KV-refresh mechanism to mitigate quality degradation.",
    "page_link": "index.html#block-decoding",
    "copyright": "© 2026 Yu-Yang Qian, Junda Su, Lanxiang Hu, Peiyuan Zhang, Zhijie Deng, Peng Zhao, Hao Zhang"
  },
  {
    "id": "cada",
    "name": "The pipeline of the proposed CaDA for VRPs.",
    "title": "CaDA: Cross-Problem Routing Solver with Constraint-Aware Dual-Attention",
    "year": 2025,
    "authors": "Han Li, Fei Liu, Zhi Zheng, Yu Zhang, Zhenkun Wang",
    "edition": "ICML 2025 · PMLR 267, pp. 35438–35456",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/li25bi.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/li25bi/li25bi.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "编码端将约束标签映射为提示。稀疏和全局分支交换表征，右侧解码器根据当前节点逐步选取动作。",
    "function": "展示 CaDA 如何用约束提示和双分支注意力求解车辆路径问题。",
    "transfer": "保留五个约束标志的先后顺序，区分稀疏分支的 Top-k 筛选与全局注意力，并跟踪解码后的访问顺序。",
    "keywords": [
      "CaDA",
      "车辆路径",
      "约束提示",
      "稀疏注意力"
    ],
    "changes": "重建提示矩阵、交叉箭头、稀疏注意力展开图和解码轨迹。用独立几何图形表示运算图标，将文字和上下标分层编辑。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 328,
      "texts": 93,
      "drawio_edges": 65,
      "ppt_attached": 65,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cada/thumb.png",
      "reference": "figures/cada/reference.png",
      "ppt": "figures/cada/ppt.png",
      "drawing": "figures/cada/drawio.png",
      "pptx": "figures/cada/cada.pptx",
      "drawio": "figures/cada/cada.drawio"
    },
    "palette": {
      "name": "浅蓝为编码器，浅橙为解码器，蓝色为稀疏分支，青绿色为全局分支",
      "roles": [
        {
          "hex": "#EDF4F8",
          "role": "编码器"
        },
        {
          "hex": "#FEF3E3",
          "role": "解码器"
        },
        {
          "hex": "#DCE2EC",
          "role": "注意力展开区"
        },
        {
          "hex": "#C9E4E7",
          "role": "约束提示"
        },
        {
          "hex": "#47B1AE",
          "role": "全局注意力"
        },
        {
          "hex": "#6699FF",
          "role": "稀疏注意力"
        },
        {
          "hex": "#C2DEB4",
          "role": "SwiGLU 层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 26.635
        },
        {
          "hex": "#EDF4F8",
          "pct": 24.19
        },
        {
          "hex": "#FEF3E3",
          "pct": 15.273
        },
        {
          "hex": "#DCE2EC",
          "pct": 5.678
        },
        {
          "hex": "#C9E4E7",
          "pct": 4.254
        },
        {
          "hex": "#E9E9E9",
          "pct": 3.781
        },
        {
          "hex": "#E4D7BC",
          "pct": 2.21
        },
        {
          "hex": "#DAE2F3",
          "pct": 1.544
        },
        {
          "hex": "#F4F4F4",
          "pct": 1.383
        },
        {
          "hex": "#919191",
          "pct": 1.353
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The pipeline of the proposed CaDA for VRPs.",
    "page_link": "index.html#cada",
    "copyright": "© 2025 Han Li, Fei Liu, Zhi Zheng, Yu Zhang, Zhenkun Wang"
  },
  {
    "id": "cake-cache",
    "name": "Workflow of long-context LLM inference with prefix caching.",
    "title": "Compute or Load KV Cache? Why Not Both?",
    "year": 2025,
    "authors": "Shuowei Jin, Xueshen Liu, Qingzhao Zhang, Zhuoqing Mao",
    "edition": "ICML 2025 · PMLR 267, pp. 28031–28043",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/jin25d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/jin25d/jin25d.pdf",
    "page": 2,
    "section": "PDF p. 2, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "从上到下检查显存、主存和磁盘。向右读命中路径，向下读未命中路径。左列给出论文示例服务器的带宽和容量。",
    "function": "展示长上下文推理如何逐级查找前缀缓存，蓝色区域标出 Cake 参与的加载和重算阶段。",
    "transfer": "将每一级介质的参数与判断框放在同一行。用一块底色标出算法实际干预的两个出口。",
    "keywords": [
      "Cake",
      "KV 缓存",
      "前缀缓存",
      "推理加速",
      "分层存储"
    ],
    "changes": "重建 PROMPT 边框与光标，放宽三处菱形判断框。使用实心连接箭头替代原图的空心箭头，保留所有分支和带宽单位。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 52,
      "texts": 28,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cake-cache/thumb.png",
      "reference": "figures/cake-cache/reference.png",
      "ppt": "figures/cake-cache/ppt.png",
      "drawing": "figures/cake-cache/drawio.png",
      "pptx": "figures/cake-cache/cake-cache.pptx",
      "drawio": "figures/cake-cache/cake-cache.drawio"
    },
    "palette": {
      "name": "紫、橙、绿依次表示显存、主存和磁盘，浅蓝标记 Cake 的工作范围",
      "roles": [
        {
          "hex": "#CED7DD",
          "role": "提示输入"
        },
        {
          "hex": "#E1D5E7",
          "role": "显存"
        },
        {
          "hex": "#FFE6CC",
          "role": "主存"
        },
        {
          "hex": "#D5E7D4",
          "role": "磁盘"
        },
        {
          "hex": "#D9E7FB",
          "role": "Cake 加载阶段"
        },
        {
          "hex": "#000000",
          "role": "决策与路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 79.264
        },
        {
          "hex": "#D9E7FB",
          "pct": 5.673
        },
        {
          "hex": "#000000",
          "pct": 2.268
        },
        {
          "hex": "#E1D5E7",
          "pct": 1.682
        },
        {
          "hex": "#D5E7D4",
          "pct": 1.682
        },
        {
          "hex": "#FFE6CC",
          "pct": 1.496
        },
        {
          "hex": "#CED7DD",
          "pct": 0.74
        },
        {
          "hex": "#262626",
          "pct": 0.398
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.12
        },
        {
          "hex": "#ABABAB",
          "pct": 0.094
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow of long-context LLM inference with prefix caching.",
    "page_link": "index.html#cake-cache",
    "copyright": "© 2025 Shuowei Jin, Xueshen Liu, Qingzhao Zhang, Zhuoqing Mao"
  },
  {
    "id": "cascade-ranking",
    "name": "A typical cascade ranking architecture, including four stages: Matching, Pre-ranking, Ranking, and Mix-ranking.",
    "title": "Learning Cascade Ranking as One Network",
    "year": 2025,
    "authors": "Yunli Wang, Zhen Zhang, Zhiqiang Wang, Zixuan Yang, Yu Li, Jian Yang, Shiyang Wen, Peng Jiang, Kun Gai",
    "edition": "ICML 2025 · PMLR 267, pp. 65828–65844",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/wang25fc.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25fc/wang25fc.pdf",
    "page": 1,
    "section": "PDF p. 1, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "每列的圆点代表候选，虚线框内是进入下一步的选择。最后一列保留两个红点和一个蓝点。",
    "function": "用逐级缩小的候选集合解释匹配、预排序、排序和混合排序。",
    "transfer": "红点指示真实目标。示意点数与上方标出的候选规模含义不同。",
    "keywords": [
      "级联排序",
      "候选筛选",
      "匹配",
      "混合排序"
    ],
    "changes": "从论文页移除混入的作者行，恢复四个选择框、阶段弧线和规模上标。外侧两条边界用直箭头表示。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 208,
      "texts": 18,
      "drawio_edges": 6,
      "ppt_attached": 6,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cascade-ranking/thumb.png",
      "reference": "figures/cascade-ranking/reference.png",
      "ppt": "figures/cascade-ranking/ppt.png",
      "drawing": "figures/cascade-ranking/drawio.png",
      "pptx": "figures/cascade-ranking/cascade-ranking.pptx",
      "drawio": "figures/cascade-ranking/cascade-ranking.drawio"
    },
    "palette": {
      "name": "灰色表示初始集合，浅紫、绿色与蓝色区分排序阶段，红色标出目标",
      "roles": [
        {
          "hex": "#BFBFBF",
          "role": "初始候选"
        },
        {
          "hex": "#A3A3CC",
          "role": "匹配"
        },
        {
          "hex": "#56AC86",
          "role": "预排序"
        },
        {
          "hex": "#3BA2D1",
          "role": "排序与混排"
        },
        {
          "hex": "#FF3333",
          "role": "真实目标"
        },
        {
          "hex": "#FF2500",
          "role": "红色标记"
        },
        {
          "hex": "#FF4012",
          "role": "预排序中的红色标记"
        },
        {
          "hex": "#000000",
          "role": "指示与文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.928
        },
        {
          "hex": "#A3A3CC",
          "pct": 1.869
        },
        {
          "hex": "#BFBFBF",
          "pct": 1.045
        },
        {
          "hex": "#56AC86",
          "pct": 0.967
        },
        {
          "hex": "#3BA2D1",
          "pct": 0.662
        },
        {
          "hex": "#FF3333",
          "pct": 0.541
        },
        {
          "hex": "#000000",
          "pct": 0.366
        },
        {
          "hex": "#FF2500",
          "pct": 0.183
        },
        {
          "hex": "#D2D2D2",
          "pct": 0.114
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.101
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A typical cascade ranking architecture, including four stages: Matching, Pre-ranking, Ranking, and Mix-ranking.",
    "page_link": "index.html#cascade-ranking",
    "copyright": "© 2025 Yunli Wang, Zhen Zhang, Zhiqiang Wang, Zixuan Yang, Yu Li, Jian Yang, Shiyang Wen, Peng Jiang, Kun Gai"
  },
  {
    "id": "cca-attention",
    "name": "Illustration of CCA-Attention, which includes two components: 1) Globality-aware pooling module encapsulates the input tokens X into core tokens C according to the importance (Eqn. (2)).",
    "title": "Core Context Aware Transformers for Long Context Language Modeling",
    "year": 2025,
    "authors": "Yaofo Chen, Zeng You, Shuhai Zhang, Haokun Li, Yirui Li, Yaowei Wang, Mingkui Tan",
    "edition": "ICML 2025 · PMLR 267, pp. 9691–9710",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/chen25cg.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/chen25cg/chen25cg.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "模块交互图",
    "layout": "左侧按分组和滑窗展示两路信息的可微融合。右侧展开全局汇聚与局部窗口中的查询、键和值，四条支路在输出端汇合。",
    "function": "说明 CCA-Attention 如何同时保留全局代表词元和局部上下文。",
    "transfer": "修改分组和窗口大小时，逐项核对矩阵维度、掩码位置和融合式中的转置。",
    "keywords": [
      "CCA-Attention",
      "全局汇聚",
      "滑动窗口"
    ],
    "changes": "从印刷页补回输入序列和全局分区，修正标题在公式编号处的截断。重绘矩阵、窗口、括号与融合式，左侧用灰色箭头连接。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 434,
      "texts": 135,
      "drawio_edges": 22,
      "ppt_attached": 22,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cca-attention/thumb.png",
      "reference": "figures/cca-attention/reference.png",
      "ppt": "figures/cca-attention/ppt.png",
      "drawing": "figures/cca-attention/drawio.png",
      "pptx": "figures/cca-attention/cca-attention.pptx",
      "drawio": "figures/cca-attention/cca-attention.drawio"
    },
    "palette": {
      "name": "绿色为全局汇聚，浅橙为局部窗口，粉紫为融合结果，蓝色为词元和映射矩阵",
      "roles": [
        {
          "hex": "#EFF9EB",
          "role": "全局汇聚"
        },
        {
          "hex": "#FDF5EF",
          "role": "局部窗口"
        },
        {
          "hex": "#FAEEF9",
          "role": "可微融合"
        },
        {
          "hex": "#5F96D2",
          "role": "输入序列"
        },
        {
          "hex": "#C1E4F5",
          "role": "特征矩阵"
        },
        {
          "hex": "#B4E4A1",
          "role": "全局位置"
        },
        {
          "hex": "#F6C5AC",
          "role": "局部位置"
        },
        {
          "hex": "#F1CFED",
          "role": "融合输出"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 31.649
        },
        {
          "hex": "#EFF9EB",
          "pct": 22.499
        },
        {
          "hex": "#FDF5EF",
          "pct": 19.747
        },
        {
          "hex": "#FAEEF9",
          "pct": 8.653
        },
        {
          "hex": "#C1E4F5",
          "pct": 3.909
        },
        {
          "hex": "#5F96D2",
          "pct": 1.807
        },
        {
          "hex": "#ECECEC",
          "pct": 1.358
        },
        {
          "hex": "#000000",
          "pct": 1.328
        },
        {
          "hex": "#C00000",
          "pct": 0.484
        },
        {
          "hex": "#F6C5AC",
          "pct": 0.434
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of CCA-Attention, which includes two components: 1) Globality-aware pooling module encapsulates the input tokens X into core tokens C according to the importance (Eqn. (2)).",
    "page_link": "index.html#cca-attention",
    "copyright": "© 2025 Yaofo Chen, Zeng You, Shuhai Zhang, Haokun Li, Yirui Li, Yaowei Wang, Mingkui Tan"
  },
  {
    "id": "cfpt",
    "name": "Overview of the proposed CFPT architecture.",
    "title": "CFPT: Empowering Time Series Forecasting through Cross-Frequency Interaction and Periodic-Aware Timestamp Modeling",
    "year": 2025,
    "authors": "Feifei Kou, Jiahao Wang, Lei Shi, Yuhan Yao, Yawen Li, Suguo Zhu, Zhongbao Zhang, Junping Du",
    "edition": "ICML 2025 · PMLR 267, pp. 31634–31647",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/kou25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/kou25b/kou25b.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 3",
    "figure": "3",
    "type": "技术路线图",
    "layout": "中部是预测主流程。上部展开高低频交互和实虚部重建，下部展开周期切片、二维重排和卷积。两路结果加权后进入逆归一化。",
    "function": "展示 CFPT 如何结合历史序列的频率信息与未来时间戳的周期信息。",
    "transfer": "保留四个系数、周期内和周期间箭头，以及卷积窗口与小时表的相对位置。",
    "keywords": [
      "CFPT",
      "时间序列",
      "跨频率交互",
      "周期建模"
    ],
    "changes": "重裁恢复上沿，竖排模块改横排，加深时间关系标签。把卷积标签移到覆盖窗口右侧。两端曲线依原图形态重建，仅作示意。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 336,
      "texts": 98,
      "drawio_edges": 77,
      "ppt_attached": 77,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cfpt/thumb.png",
      "reference": "figures/cfpt/reference.png",
      "ppt": "figures/cfpt/ppt.png",
      "drawing": "figures/cfpt/drawio.png",
      "pptx": "figures/cfpt/cfpt.pptx",
      "drawio": "figures/cfpt/cfpt.drawio"
    },
    "palette": {
      "name": "浅蓝为频率分支，浅绿为时间分支，淡紫为傅里叶变换，黄、橙、粉区分线性层、层归一化与激活层",
      "roles": [
        {
          "hex": "#DBEDF3",
          "role": "跨频率交互区"
        },
        {
          "hex": "#EBF0DF",
          "role": "周期建模区"
        },
        {
          "hex": "#FFF1CC",
          "role": "线性层"
        },
        {
          "hex": "#F1DCDA",
          "role": "激活层"
        },
        {
          "hex": "#F8C499",
          "role": "层归一化"
        },
        {
          "hex": "#FDE499",
          "role": "交互系数"
        },
        {
          "hex": "#DDD5E4",
          "role": "频域变换"
        },
        {
          "hex": "#006FC0",
          "role": "时间戳与主流程标题"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 28.79
        },
        {
          "hex": "#DBEDF3",
          "pct": 22.014
        },
        {
          "hex": "#EBF0DF",
          "pct": 19.208
        },
        {
          "hex": "#F4F4F4",
          "pct": 10.065
        },
        {
          "hex": "#000000",
          "pct": 5.225
        },
        {
          "hex": "#FFF1CC",
          "pct": 1.898
        },
        {
          "hex": "#F1DCDA",
          "pct": 0.926
        },
        {
          "hex": "#F8C499",
          "pct": 0.851
        },
        {
          "hex": "#DFDFDF",
          "pct": 0.583
        },
        {
          "hex": "#DDD5E4",
          "pct": 0.436
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the proposed CFPT architecture.",
    "page_link": "index.html#cfpt",
    "copyright": "© 2025 Feifei Kou, Jiahao Wang, Lei Shi, Yuhan Yao, Yawen Li, Suguo Zhu, Zhongbao Zhang, Junping Du"
  },
  {
    "id": "chained-tuning",
    "name": "Chained Fine-Tuning.",
    "title": "On-the-Fly Adaptive Distillation of Transformer to Dual-State Linear Attention for Long-Context LLM Serving",
    "year": 2025,
    "authors": "Yeonju Ro, Zhenyu Zhang, Souvik Kundu, Zhangyang Wang, Aditya Akella",
    "edition": "ICML 2025 · PMLR 267, pp. 51770–51786",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/ro25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/ro25a/ro25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "算法机制图",
    "layout": "横向读五个阶段，纵向保持原层序。图中四个可见层依次按 2.6、2.8、4.0、6.5 的顺序转换。",
    "function": "展示如何按敏感度从低到高逐层替换注意力模块。每一步只训练当前层，后续阶段沿用之前的替换结果。",
    "transfer": "用同一行追踪某一层从冻结、训练到替换完成的变化。省略号保留未展示的层与中间阶段。",
    "keywords": [
      "链式微调",
      "DSLA",
      "线性注意力",
      "敏感度",
      "分层训练"
    ],
    "changes": "用可编辑多边形单独绘制火焰和雪花，恢复两个英文短语内的空格。将渐变简化为纯色。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 61,
      "texts": 14,
      "drawio_edges": 1,
      "ppt_attached": 1,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/chained-tuning/thumb.png",
      "reference": "figures/chained-tuning/reference.png",
      "ppt": "figures/chained-tuning/ppt.png",
      "drawing": "figures/chained-tuning/drawio.png",
      "pptx": "figures/chained-tuning/chained-tuning.pptx",
      "drawio": "figures/chained-tuning/chained-tuning.drawio"
    },
    "palette": {
      "name": "蓝白表示原始层，浅绿表示已替换层，橙色火焰表示当前训练层，青色雪花表示冻结层",
      "roles": [
        {
          "hex": "#DCE9FC",
          "role": "阶段背景"
        },
        {
          "hex": "#F7FAFE",
          "role": "待转换层"
        },
        {
          "hex": "#D5E7D4",
          "role": "已转换层"
        },
        {
          "hex": "#69E9FF",
          "role": "冻结标记"
        },
        {
          "hex": "#F6620C",
          "role": "训练标记"
        },
        {
          "hex": "#FBE100",
          "role": "火焰中心"
        },
        {
          "hex": "#000000",
          "role": "灵敏度和方向"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 45.553
        },
        {
          "hex": "#D5E7D4",
          "pct": 4.977
        },
        {
          "hex": "#FCFDFE",
          "pct": 1.665
        },
        {
          "hex": "#DCE9FC",
          "pct": 1.633
        },
        {
          "hex": "#FDFEFE",
          "pct": 1.499
        },
        {
          "hex": "#DBE8FC",
          "pct": 0.944
        },
        {
          "hex": "#DDEAFC",
          "pct": 0.922
        },
        {
          "hex": "#F7FAFE",
          "pct": 0.849
        },
        {
          "hex": "#F9FBFE",
          "pct": 0.839
        },
        {
          "hex": "#000000",
          "pct": 0.82
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Chained Fine-Tuning.",
    "page_link": "index.html#chained-tuning",
    "copyright": "© 2025 Yeonju Ro, Zhenyu Zhang, Souvik Kundu, Zhangyang Wang, Aditya Akella"
  },
  {
    "id": "channel-norm",
    "name": "Overall framework of CN/ACN/PCN.",
    "title": "Channel Normalization for Time Series Channel Identification",
    "year": 2025,
    "authors": "Seunghan Lee, Taeyoung Park, Kibok Lee",
    "edition": "ICML 2025 · PMLR 267, pp. 33655–33687",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/lee25ad.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/lee25ad/lee25ad.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 3",
    "figure": "3",
    "type": "算法机制图",
    "layout": "左侧按通道缩放和平移。中部显示全局和局部参数、五个原型及两种相似度加权。右表比较通道识别、数据依赖和通道数变化。",
    "function": "比较通道归一化、按输入调整参数和按原型分配参数三种机制。",
    "transfer": "改变输入通道时核对三种通道颜色与左侧坐标。三角形表示能识别通道簇。",
    "keywords": [
      "CN",
      "ACN",
      "PCN",
      "通道归一化"
    ],
    "changes": "重新裁切页眉，恢复归一化公式、张量与原型。用可编辑色面近似深度方向的明暗变化。右表说明机制属性，整表保留。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 622,
      "texts": 52,
      "drawio_edges": 16,
      "ppt_attached": 16,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/channel-norm/thumb.png",
      "reference": "figures/channel-norm/reference.png",
      "ppt": "figures/channel-norm/ppt.png",
      "drawing": "figures/channel-norm/drawio.png",
      "pptx": "figures/channel-norm/channel-norm.pptx",
      "drawio": "figures/channel-norm/channel-norm.drawio"
    },
    "palette": {
      "name": "灰色为 IN 和 LN，浅黄为 CN，粉色为 ACN，杏色为 PCN，红绿蓝区分通道，棕色标识两种相似度",
      "roles": [
        {
          "hex": "#FEE8E9",
          "role": "ACN"
        },
        {
          "hex": "#FDEBD9",
          "role": "PCN"
        },
        {
          "hex": "#EEEEEE",
          "role": "IN 与 LN"
        },
        {
          "hex": "#FFF2CC",
          "role": "CN"
        },
        {
          "hex": "#CC0000",
          "role": "第一通道与表中肯定标记"
        },
        {
          "hex": "#6AA84F",
          "role": "第二通道"
        },
        {
          "hex": "#70A7DC",
          "role": "第三通道"
        },
        {
          "hex": "#B45F06",
          "role": "相似性标记"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 49.029
        },
        {
          "hex": "#FEE8E9",
          "pct": 11.527
        },
        {
          "hex": "#FDEBD9",
          "pct": 9.156
        },
        {
          "hex": "#EEEEEE",
          "pct": 4.163
        },
        {
          "hex": "#000000",
          "pct": 3.852
        },
        {
          "hex": "#FFF2CC",
          "pct": 2.71
        },
        {
          "hex": "#CC0000",
          "pct": 0.935
        },
        {
          "hex": "#70A7DC",
          "pct": 0.9
        },
        {
          "hex": "#B45F06",
          "pct": 0.592
        },
        {
          "hex": "#6AA84F",
          "pct": 0.574
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overall framework of CN/ACN/PCN.",
    "page_link": "index.html#channel-norm",
    "copyright": "© 2025 Seunghan Lee, Taeyoung Park, Kibok Lee"
  },
  {
    "id": "chunkflow",
    "name": "Overall Workflow in ChunkFlow",
    "title": "Efficient Long Context Fine-tuning with Chunk Flow",
    "year": 2025,
    "authors": "Xiulong Yuan, Hongtao Xu, Wenting Shen, Ang Wang, Xiafei Qiu, Jie Zhang, Yuqiong Liu, Bowen Yu, Junyang Lin, Mingzhen Li, Weile Jia, Yong Li, Wei Lin",
    "edition": "ICML 2025 · PMLR 267, pp. 73732–73742",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/yuan25m.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/yuan25m/yuan25m.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 3",
    "figure": "3",
    "type": "技术路线图",
    "layout": "左侧从批次抽样到训练执行后返回迭代，右侧展示分块算法、分块大小与调度顺序。",
    "function": "展示 ChunkFlow 如何将长短不同的序列分块并安排训练计算。",
    "transfer": "下方矩形表示前向和反向任务的先后次序，最后一行短块保留实际宽度。",
    "keywords": [
      "ChunkFlow",
      "长上下文",
      "分块调度",
      "微调"
    ],
    "changes": "重建迭代回路、块宽标尺、逐行分割及底部执行条带。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 125,
      "texts": 15,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/chunkflow/thumb.png",
      "reference": "figures/chunkflow/reference.png",
      "ppt": "figures/chunkflow/ppt.png",
      "drawing": "figures/chunkflow/drawio.png",
      "pptx": "figures/chunkflow/chunkflow.pptx",
      "drawio": "figures/chunkflow/chunkflow.drawio"
    },
    "palette": {
      "name": "灰色为短序列，浅橙为长序列，蓝色为前向，绿色为反向",
      "roles": [
        {
          "hex": "#D0CDCD",
          "role": "输入序列"
        },
        {
          "hex": "#FBE5D6",
          "role": "长序列及其分块"
        },
        {
          "hex": "#D9D9D9",
          "role": "短序列分块"
        },
        {
          "hex": "#4471C4",
          "role": "前向计算"
        },
        {
          "hex": "#70AD47",
          "role": "反向计算"
        },
        {
          "hex": "#000000",
          "role": "迭代与边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 87.442
        },
        {
          "hex": "#FBE5D6",
          "pct": 2.26
        },
        {
          "hex": "#D9D9D9",
          "pct": 1.105
        },
        {
          "hex": "#D0CDCD",
          "pct": 0.973
        },
        {
          "hex": "#4471C4",
          "pct": 0.784
        },
        {
          "hex": "#70AD47",
          "pct": 0.638
        },
        {
          "hex": "#000000",
          "pct": 0.398
        },
        {
          "hex": "#1D1D1D",
          "pct": 0.116
        },
        {
          "hex": "#888888",
          "pct": 0.114
        },
        {
          "hex": "#B8A89D",
          "pct": 0.104
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overall Workflow in ChunkFlow",
    "page_link": "index.html#chunkflow",
    "copyright": "© 2025 Xiulong Yuan, Hongtao Xu, Wenting Shen, Ang Wang, Xiafei Qiu, Jie Zhang, Yuqiong Liu, Bowen Yu, Junyang Lin, Mingzhen Li, Weile Jia, Yong Li, Wei Lin"
  },
  {
    "id": "classical-rewards",
    "name": "An abstract model of the classical reward learning pipeline.",
    "title": "The Perils of Optimizing Learned Reward Functions: Low Training Error Does Not Guarantee Low Regret",
    "year": 2025,
    "authors": "Lukas Fluri, Leon Lang, Alessandro Abate, Patrick Forré, David Krueger, Joar Max Viktor Skalse",
    "edition": "ICML 2025 · PMLR 267, pp. 17306–17377",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/fluri25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/fluri25a/fluri25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 2",
    "figure": "2",
    "type": "算法机制图",
    "layout": "左边学习奖励模型，右边利用该模型优化策略。下方用条件 ❶ 能否推出 ❸ 说明数据分布的安全性。",
    "function": "区分奖励模型的期望误差、策略的最优性条件和低遗憾要求。",
    "transfer": "期望误差用非严格上界，遗憾用严格上界。调整目标函数时保留策略变量、估计量的帽号和上下标。",
    "keywords": [
      "奖励学习",
      "策略优化",
      "遗憾",
      "安全数据分布"
    ],
    "changes": "补齐原页图注，重建编号、条件框与箭头。Data Space 分两行横排，齿轮用可编辑轮廓简化。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 79,
      "texts": 37,
      "drawio_edges": 5,
      "ppt_attached": 5,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/classical-rewards/thumb.png",
      "reference": "figures/classical-rewards/reference.png",
      "ppt": "figures/classical-rewards/ppt.png",
      "drawing": "figures/classical-rewards/drawio.png",
      "pptx": "figures/classical-rewards/classical-rewards.pptx",
      "drawio": "figures/classical-rewards/classical-rewards.drawio"
    },
    "palette": {
      "name": "浅灰表示学习流程，深灰表示两个模块，绿色标出安全分布与蕴含条件",
      "roles": [
        {
          "hex": "#F3F3F3",
          "role": "学习流程"
        },
        {
          "hex": "#D9D9D9",
          "role": "学习与优化模块"
        },
        {
          "hex": "#38761D",
          "role": "安全数据分布及蕴含关系"
        },
        {
          "hex": "#000000",
          "role": "条件、公式和连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 77.117
        },
        {
          "hex": "#F3F3F3",
          "pct": 8.42
        },
        {
          "hex": "#D9D9D9",
          "pct": 3.314
        },
        {
          "hex": "#38761D",
          "pct": 1.306
        },
        {
          "hex": "#000000",
          "pct": 1.136
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.403
        },
        {
          "hex": "#101010",
          "pct": 0.277
        },
        {
          "hex": "#B7B7B7",
          "pct": 0.244
        },
        {
          "hex": "#F2F6F0",
          "pct": 0.21
        },
        {
          "hex": "#CDCDCD",
          "pct": 0.186
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "An abstract model of the classical reward learning pipeline.",
    "page_link": "index.html#classical-rewards",
    "copyright": "© 2025 Lukas Fluri, Leon Lang, Alessandro Abate, Patrick Forré, David Krueger, Joar Max Viktor Skalse"
  },
  {
    "id": "clip-score",
    "name": "Score function architecture.",
    "title": "Preference Adaptive and Sequential Text-to-Image Generation",
    "year": 2025,
    "authors": "Ofir Nabati, Guy Tennenholtz, Chihwei Hsu, Moonkyung Ryu, Deepak Ramachandran, Yinlam Chow, Xiang Li, Craig Boutilier",
    "edition": "ICML 2025 · PMLR 267, pp. 45362–45394",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/nabati25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/nabati25a/nabati25a.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "底部为输入，中间为编码器、前馈网络和 K 个嵌入，顶部显示第 k 对嵌入的评分。",
    "function": "说明两个 CLIP 分支如何对同一用户类型的图像和提示词嵌入求内积。",
    "transfer": "保留大写 K 与小写 k 的区别，点积两侧的索引指向同一用户类型。",
    "keywords": [
      "CLIP",
      "个性化",
      "评分函数",
      "点积"
    ],
    "changes": "分开两组向量、索引、花括号和评分公式，调整参数间距。保留原图的三根箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 64,
      "texts": 42,
      "drawio_edges": 3,
      "ppt_attached": 3,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/clip-score/thumb.png",
      "reference": "figures/clip-score/reference.png",
      "ppt": "figures/clip-score/ppt.png",
      "drawing": "figures/clip-score/drawio.png",
      "pptx": "figures/clip-score/clip-score.pptx",
      "drawio": "figures/clip-score/clip-score.drawio"
    },
    "palette": {
      "name": "浅蓝和浅绿区分图像与提示词，杏色标记点积",
      "roles": [
        {
          "hex": "#D9E7FB",
          "role": "图像分支"
        },
        {
          "hex": "#D5E7D4",
          "role": "提示词分支"
        },
        {
          "hex": "#FFE6CC",
          "role": "点积"
        },
        {
          "hex": "#D69A00",
          "role": "点积边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 71.973
        },
        {
          "hex": "#D5E7D4",
          "pct": 10.725
        },
        {
          "hex": "#D9E7FB",
          "pct": 10.682
        },
        {
          "hex": "#000000",
          "pct": 2.284
        },
        {
          "hex": "#FFE6CC",
          "pct": 0.998
        },
        {
          "hex": "#D69A00",
          "pct": 0.115
        },
        {
          "hex": "#999999",
          "pct": 0.09
        },
        {
          "hex": "#545454",
          "pct": 0.066
        },
        {
          "hex": "#969696",
          "pct": 0.058
        },
        {
          "hex": "#1D1D1D",
          "pct": 0.052
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Score function architecture.",
    "page_link": "index.html#clip-score",
    "copyright": "© 2025 Ofir Nabati, Guy Tennenholtz, Chihwei Hsu, Moonkyung Ryu, Deepak Ramachandran, Yinlam Chow, Xiang Li, Craig Boutilier"
  },
  {
    "id": "cluster-loops",
    "name": "Illustration of the overall algorithm pipeline outlined in Algorithm 1.",
    "title": "Provably Improving Generalization of Few-shot models with Synthetic Data",
    "year": 2025,
    "authors": "Lan-Cuong Nguyen, Quan Nguyen-Tri, Bang Tran Khanh, Dung D. Le, Long Tran-Thanh, Khoat Than",
    "edition": "ICML 2025 · PMLR 267, pp. 46178–46195",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/nguyen25h.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/nguyen25h/nguyen25h.pdf",
    "page": 7,
    "section": "PDF p. 7, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "生成器读取由类别构造的提示，真实与合成图像进入聚类。分类器的预测和簇归属一起进入损失。",
    "function": "说明如何用真实图像的类别生成合成样本，再按聚类结果约束分类预测。",
    "transfer": "移动聚类图时保留上方直通损失的分支，检查七组距离标记和两类训练状态。",
    "keywords": [
      "合成数据",
      "少样本学习",
      "聚类",
      "LoRA"
    ],
    "changes": "重建样本、分区虚线、七组向两侧的距离箭头和训练状态图例。火焰与雪花改用原生几何轮廓。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 121,
      "texts": 22,
      "drawio_edges": 29,
      "ppt_attached": 29,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cluster-loops/thumb.png",
      "reference": "figures/cluster-loops/reference.png",
      "ppt": "figures/cluster-loops/ppt.png",
      "drawing": "figures/cluster-loops/drawio.png",
      "pptx": "figures/cluster-loops/cluster-loops.pptx",
      "drawio": "figures/cluster-loops/cluster-loops.drawio"
    },
    "palette": {
      "name": "绿色为真实样本，浅黄为合成样本，浅蓝为冻结的生成器与分类器，浅橙为可训练适配器",
      "roles": [
        {
          "hex": "#FFFCF3",
          "role": "合成图像样本池"
        },
        {
          "hex": "#D5E8D4",
          "role": "真实样本"
        },
        {
          "hex": "#FFF2CD",
          "role": "合成样本"
        },
        {
          "hex": "#D9E8FB",
          "role": "冻结网络"
        },
        {
          "hex": "#FFE6CD",
          "role": "可学习的 LoRA"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 44.285
        },
        {
          "hex": "#FDFDFD",
          "pct": 9.569
        },
        {
          "hex": "#FEFEFE",
          "pct": 2.234
        },
        {
          "hex": "#FCFCFC",
          "pct": 1.374
        },
        {
          "hex": "#FFFCF3",
          "pct": 1.368
        },
        {
          "hex": "#FBFBFB",
          "pct": 0.836
        },
        {
          "hex": "#F5FAF6",
          "pct": 0.616
        },
        {
          "hex": "#FAFAFA",
          "pct": 0.527
        },
        {
          "hex": "#D9E8FB",
          "pct": 0.52
        },
        {
          "hex": "#FFFEFF",
          "pct": 0.355
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Illustration of the overall algorithm pipeline outlined in Algorithm 1.",
    "page_link": "index.html#cluster-loops",
    "copyright": "© 2025 Lan-Cuong Nguyen, Quan Nguyen-Tri, Bang Tran Khanh, Dung D. Le, Long Tran-Thanh, Khoat Than"
  },
  {
    "id": "cognate",
    "name": "A comparative overview of the enhanced cost model design in COGNATE (b) alongside WACO’s cost model design (a), highlighting key differences.",
    "title": "COGNATE: Acceleration of Sparse Tensor Programs on Emerging Hardware using Transfer Learning",
    "year": 2025,
    "authors": "Chamika Sudusinghe, Gerasimos Gerogiannis, Damitha Lenadora, Charles Block, Josep Torrellas, Charith Mendis",
    "edition": "ICML 2025 · PMLR 267, pp. 57231–57248",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/sudusinghe25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/sudusinghe25a/sudusinghe25a.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左侧是原成本模型，右侧分开配置映射、潜在编码、输入特征和预测四部分。",
    "function": "比较 WACO 与 COGNATE 如何将程序配置和稀疏矩阵转换为预测运行代价的特征。",
    "transfer": "修改特征字段时保留三格的次序，注意浅色外框彼此重叠，虚线与实线分别保留。",
    "keywords": [
      "COGNATE",
      "WACO",
      "成本模型",
      "稀疏矩阵"
    ],
    "changes": "去除混入的小节标题，恢复三格文字、四个阶段编号和分区边界。用独立描边重现底色交叠处，保留 Homogenous 和 Heterogenous 的印刷拼写。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 379,
      "texts": 35,
      "drawio_edges": 106,
      "ppt_attached": 106,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cognate/thumb.png",
      "reference": "figures/cognate/reference.png",
      "ppt": "figures/cognate/ppt.png",
      "drawing": "figures/cognate/drawio.png",
      "pptx": "figures/cognate/cognate.pptx",
      "drawio": "figures/cognate/cognate.drawio"
    },
    "palette": {
      "name": "橙色表示配置映射，紫色表示编码，绿色表示特征提取，蓝色表示预测",
      "roles": [
        {
          "hex": "#BCF2CF",
          "role": "配置编码区"
        },
        {
          "hex": "#CC6600",
          "role": "配置映射器"
        },
        {
          "hex": "#6600CC",
          "role": "潜在编码器"
        },
        {
          "hex": "#CC99FF",
          "role": "自编码器"
        },
        {
          "hex": "#B98B00",
          "role": "程序嵌入器"
        },
        {
          "hex": "#60A4FD",
          "role": "预测器"
        },
        {
          "hex": "#A7C797",
          "role": "稀疏卷积区"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 28.909
        },
        {
          "hex": "#BCF2CF",
          "pct": 8.282
        },
        {
          "hex": "#F5FFF5",
          "pct": 8.103
        },
        {
          "hex": "#000000",
          "pct": 4.998
        },
        {
          "hex": "#CC6600",
          "pct": 4.764
        },
        {
          "hex": "#6600CC",
          "pct": 4.338
        },
        {
          "hex": "#F9F2E5",
          "pct": 3.66
        },
        {
          "hex": "#CC99FF",
          "pct": 3.204
        },
        {
          "hex": "#A7C797",
          "pct": 3.042
        },
        {
          "hex": "#F5FFFF",
          "pct": 2.866
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A comparative overview of the enhanced cost model design in COGNATE (b) alongside WACO’s cost model design (a), highlighting key differences.",
    "page_link": "index.html#cognate",
    "copyright": "© 2025 Chamika Sudusinghe, Gerasimos Gerogiannis, Damitha Lenadora, Charles Block, Josep Torrellas, Charith Mendis"
  },
  {
    "id": "concept-erasure",
    "name": "Comparing concept erasure with per-step losses, our minimalist approach guides the model using only the final generation output.",
    "title": "Minimalist Concept Erasure in Generative Models",
    "year": 2025,
    "authors": "Yang Zhang, Er Jin, Yanfei Dong, Yixuan Wu, Philip Torr, Ashkan Khakzar, Johannes Stegmaier, Kenji Kawaguchi",
    "edition": "ICML 2025 · PMLR 267, pp. 75192–75215",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhang25ai.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhang25ai/zhang25ai.pdf",
    "page": 2,
    "section": "PDF p. 2, Fig. 2",
    "figure": "2",
    "type": "算法机制图",
    "layout": "上图有四个示例监督点，下图只从最终生成结果回传。每一行采样轨迹都区分训练前后。",
    "function": "比较逐步监督与只在生成末端施加监督的概念擦除方法。",
    "transfer": "保留监督目标的波浪号和新采样状态的帽号，勿把采样虚线当成梯度回传。",
    "keywords": [
      "概念擦除",
      "生成模型",
      "梯度回传",
      "监督信号"
    ],
    "changes": "恢复四个局部和一个全程反传箭头，重建生成器、目标节点与图例，行标签改为横排。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 220,
      "texts": 64,
      "drawio_edges": 43,
      "ppt_attached": 43,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/concept-erasure/thumb.png",
      "reference": "figures/concept-erasure/reference.png",
      "ppt": "figures/concept-erasure/ppt.png",
      "drawing": "figures/concept-erasure/drawio.png",
      "pptx": "figures/concept-erasure/concept-erasure.pptx",
      "drawio": "figures/concept-erasure/concept-erasure.drawio"
    },
    "palette": {
      "name": "绿色为生成器，红线为梯度，黄色为监督信号，蓝色为训练后采样",
      "roles": [
        {
          "hex": "#D5E7D4",
          "role": "生成模块"
        },
        {
          "hex": "#666666",
          "role": "训练轨迹与采样参照"
        },
        {
          "hex": "#D9E7FB",
          "role": "训练后采样"
        },
        {
          "hex": "#CC0000",
          "role": "梯度回传"
        },
        {
          "hex": "#FFF1CC",
          "role": "监督信号"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 86.699
        },
        {
          "hex": "#D5E7D4",
          "pct": 3.025
        },
        {
          "hex": "#000000",
          "pct": 2.277
        },
        {
          "hex": "#666666",
          "pct": 1.003
        },
        {
          "hex": "#81B366",
          "pct": 0.793
        },
        {
          "hex": "#D9E7FB",
          "pct": 0.305
        },
        {
          "hex": "#CC0000",
          "pct": 0.237
        },
        {
          "hex": "#888888",
          "pct": 0.219
        },
        {
          "hex": "#FFF1CC",
          "pct": 0.203
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.144
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Comparing concept erasure with per-step losses, our minimalist approach guides the model using only the final generation output.",
    "page_link": "index.html#concept-erasure",
    "copyright": "© 2025 Yang Zhang, Er Jin, Yanfei Dong, Yixuan Wu, Philip Torr, Ashkan Khakzar, Johannes Stegmaier, Kenji Kawaguchi"
  },
  {
    "id": "cot-synthesis",
    "name": "A diagram of the synthetic data generation pipeline.",
    "title": "VersaPRM: Multi-Domain Process Reward Model via Synthetic Reasoning Data",
    "year": 2025,
    "authors": "Thomas Zeng, Shuibai Zhang, Shutong Wu, Christian Classen, Daewon Chae, Ethan Ewer, Minjae Lee, Heeju Kim, Wonjun Kang, Jackson Kunde, Ying Fan, Jungtaek Kim, Hyung Il Koo, Kannan Ramchandran, Dimitris Papailiopoulos, Kangwook Lee",
    "edition": "ICML 2025 · PMLR 267, pp. 74197–74239",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zeng25h.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zeng25h/zeng25h.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 2",
    "figure": "2",
    "type": "数据处理流程图",
    "layout": "生成模型读取问题与指令，另一模型按步骤判断。正确分支保留答案，错误分支在第一个错误处截断。",
    "function": "说明 VersaPRM 如何生成推理链并自动标注首个错误步骤。",
    "transfer": "示例中故意保留错误陈述。更换例题时可分别修改步骤标签、正文、正误图标和模型名称。",
    "keywords": [
      "VersaPRM",
      "自动标注",
      "推理链",
      "过程奖励模型"
    ],
    "changes": "重建两台模型、分区线和两组示例，对齐齿轮与折线，恢复下方分支截断位置。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 104,
      "texts": 48,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cot-synthesis/thumb.png",
      "reference": "figures/cot-synthesis/reference.png",
      "ppt": "figures/cot-synthesis/ppt.png",
      "drawing": "figures/cot-synthesis/drawio.png",
      "pptx": "figures/cot-synthesis/cot-synthesis.pptx",
      "drawio": "figures/cot-synthesis/cot-synthesis.drawio"
    },
    "palette": {
      "name": "洋红表示指令，黄色表示问题，蓝色表示推理示例，灰色表示模型，绿勾和红叉表示正误",
      "roles": [
        {
          "hex": "#D9D9D9",
          "role": "语言模型"
        },
        {
          "hex": "#009ADE",
          "role": "推理步骤"
        },
        {
          "hex": "#FF1F5B",
          "role": "指令与错误类型"
        },
        {
          "hex": "#FFC61E",
          "role": "问题"
        },
        {
          "hex": "#00FF00",
          "role": "正确步骤"
        },
        {
          "hex": "#FF0000",
          "role": "错误步骤"
        },
        {
          "hex": "#000000",
          "role": "文字及连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 86.177
        },
        {
          "hex": "#D9D9D9",
          "pct": 4.052
        },
        {
          "hex": "#000000",
          "pct": 2.515
        },
        {
          "hex": "#009ADE",
          "pct": 1.199
        },
        {
          "hex": "#FF1F5B",
          "pct": 0.425
        },
        {
          "hex": "#FFC61E",
          "pct": 0.224
        },
        {
          "hex": "#00FF00",
          "pct": 0.129
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.082
        },
        {
          "hex": "#F8F8F8",
          "pct": 0.081
        },
        {
          "hex": "#32AEE4",
          "pct": 0.062
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A diagram of the synthetic data generation pipeline.",
    "page_link": "index.html#cot-synthesis",
    "copyright": "© 2025 Thomas Zeng, Shuibai Zhang, Shutong Wu, Christian Classen, Daewon Chae, Ethan Ewer, Minjae Lee, Heeju Kim, Wonjun Kang, Jackson Kunde, Ying Fan, Jungtaek Kim, Hyung Il Koo, Kannan Ramchandran, Dimitris Papailiopoulos, Kangwook Lee"
  },
  {
    "id": "counterfactual-augmentation",
    "name": "Diagram of the counterfactual augmentation pipeline",
    "title": "VersaPRM: Multi-Domain Process Reward Model via Synthetic Reasoning Data",
    "year": 2025,
    "authors": "Thomas Zeng, Shuibai Zhang, Shutong Wu, Christian Classen, Daewon Chae, Ethan Ewer, Minjae Lee, Heeju Kim, Wonjun Kang, Jackson Kunde, Ying Fan, Jungtaek Kim, Hyung Il Koo, Kannan Ramchandran, Dimitris Papailiopoulos, Kangwook Lee",
    "edition": "ICML 2025 · PMLR 267, pp. 74197–74239",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zeng25h.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zeng25h/zeng25h.pdf",
    "page": 15,
    "section": "PDF p. 15, Fig. 11",
    "figure": "11",
    "type": "数据处理流程图",
    "layout": "两类错误先汇入指令。模型读取问题与原有推理步骤后给出错误步骤，用它替换第二步。",
    "function": "说明如何在正确推理链中插入指定类型的错误，得到反事实样本。",
    "transfer": "保留故意写错的算式 2+1=4 和对应红叉。正确示例中的第二步仍为 2+1=3。",
    "keywords": [
      "VersaPRM",
      "反事实增强",
      "过程奖励模型",
      "推理步骤"
    ],
    "changes": "按原页重建左右两组汇合线和输出箭头。分开绘制齿轮、算式和对错标记。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 60,
      "texts": 32,
      "drawio_edges": 7,
      "ppt_attached": 7,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/counterfactual-augmentation/thumb.png",
      "reference": "figures/counterfactual-augmentation/reference.png",
      "ppt": "figures/counterfactual-augmentation/ppt.png",
      "drawing": "figures/counterfactual-augmentation/drawio.png",
      "pptx": "figures/counterfactual-augmentation/counterfactual-augmentation.pptx",
      "drawio": "figures/counterfactual-augmentation/counterfactual-augmentation.drawio"
    },
    "palette": {
      "name": "洋红表示指令和错误类型，黄色表示问题，蓝色表示步骤，灰色表示模型，绿勾和红叉表示正误",
      "roles": [
        {
          "hex": "#D9D9D9",
          "role": "语言模型"
        },
        {
          "hex": "#009ADE",
          "role": "推理步骤"
        },
        {
          "hex": "#FF1F5B",
          "role": "指令与错误类型"
        },
        {
          "hex": "#FFC61E",
          "role": "问题"
        },
        {
          "hex": "#00FF00",
          "role": "正确步骤"
        },
        {
          "hex": "#FF0000",
          "role": "错误步骤"
        },
        {
          "hex": "#000000",
          "role": "文字及连线"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 85.36
        },
        {
          "hex": "#D9D9D9",
          "pct": 4.219
        },
        {
          "hex": "#000000",
          "pct": 3.616
        },
        {
          "hex": "#009ADE",
          "pct": 1.374
        },
        {
          "hex": "#FF1F5B",
          "pct": 1.241
        },
        {
          "hex": "#FFC61E",
          "pct": 0.461
        },
        {
          "hex": "#00FF00",
          "pct": 0.215
        },
        {
          "hex": "#FF0000",
          "pct": 0.081
        },
        {
          "hex": "#FF4B7B",
          "pct": 0.053
        },
        {
          "hex": "#FFB4C8",
          "pct": 0.052
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Diagram of the counterfactual augmentation pipeline",
    "page_link": "index.html#counterfactual-augmentation",
    "copyright": "© 2025 Thomas Zeng, Shuibai Zhang, Shutong Wu, Christian Classen, Daewon Chae, Ethan Ewer, Minjae Lee, Heeju Kim, Wonjun Kang, Jackson Kunde, Ying Fan, Jungtaek Kim, Hyung Il Koo, Kannan Ramchandran, Dimitris Papailiopoulos, Kangwook Lee"
  },
  {
    "id": "cursorcore",
    "name": "Data processing pipeline.",
    "title": "CursorCore: Assist Programming through Aligning Anything",
    "year": 2025,
    "authors": "Hao Jiang, Qi Liu, Rui Li, Shengyu Ye, Shijin Wang",
    "edition": "ICML 2025 · PMLR 267, pp. 27586–27623",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/jiang25f.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/jiang25f/jiang25f.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 4",
    "figure": "4",
    "type": "数据处理流程图",
    "layout": "左边从第三个时间点拆分历史、当前代码和修改记录，中央分为判断与创建两条路径，右边展示输入和目标。",
    "function": "展示 CursorCore 如何从编辑历史构造编程辅助样本，比较两组上下文下的判断和创建过程。",
    "transfer": "区分代码中的异或和幂运算。保留增删符号、缩进以及实线和虚线圆框的差异。",
    "keywords": [
      "CursorCore",
      "代码编辑",
      "数据构造",
      "编程辅助"
    ],
    "changes": "逐行恢复代码与编辑标记。统一函数签名和运算表达式内部颜色以便整段编辑，保留关键词、注释和增删标记的颜色。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 199,
      "texts": 110,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/cursorcore/thumb.png",
      "reference": "figures/cursorcore/reference.png",
      "ppt": "figures/cursorcore/ppt.png",
      "drawing": "figures/cursorcore/drawio.png",
      "pptx": "figures/cursorcore/cursorcore.pptx",
      "drawio": "figures/cursorcore/cursorcore.drawio"
    },
    "palette": {
      "name": "灰色表示历史，蓝色表示输入及当前代码，浅绿为修改记录，黄底为答案，橙绿箭头区分判断和创建",
      "roles": [
        {
          "hex": "#ECECEC",
          "role": "编辑历史"
        },
        {
          "hex": "#EBF5FF",
          "role": "早期编辑"
        },
        {
          "hex": "#99CCFF",
          "role": "当前代码"
        },
        {
          "hex": "#E1EFD9",
          "role": "修改记录"
        },
        {
          "hex": "#FFFF99",
          "role": "输出答案"
        },
        {
          "hex": "#5B9BD4",
          "role": "处理方向"
        },
        {
          "hex": "#FF9933",
          "role": "判断路径"
        },
        {
          "hex": "#92D050",
          "role": "创建路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 67.265
        },
        {
          "hex": "#ECECEC",
          "pct": 8.632
        },
        {
          "hex": "#E1EFD9",
          "pct": 2.678
        },
        {
          "hex": "#99CCFF",
          "pct": 2.671
        },
        {
          "hex": "#EBF5FF",
          "pct": 2.657
        },
        {
          "hex": "#FFFF99",
          "pct": 2.113
        },
        {
          "hex": "#DAE2F3",
          "pct": 1.809
        },
        {
          "hex": "#C5E1FF",
          "pct": 1.278
        },
        {
          "hex": "#6F2F9F",
          "pct": 0.375
        },
        {
          "hex": "#5B9BD4",
          "pct": 0.363
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Data processing pipeline.",
    "page_link": "index.html#cursorcore",
    "copyright": "© 2025 Hao Jiang, Qi Liu, Rui Li, Shengyu Ye, Shijin Wang"
  },
  {
    "id": "dama",
    "name": "Overview of our model-aware preference optimization.",
    "title": "DAMA: Data- and Model-aware Alignment of Multi-modal LLMs",
    "year": 2025,
    "authors": "Jinda Lu, Junkang Wu, Jinghan Li, Xiaojun Jia, Shuo Wang, Yifan Zhang, Junfeng Fang, Xiang Wang, Xiangnan He",
    "edition": "ICML 2025 · PMLR 267, pp. 40726–40740",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/lu25m.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/lu25m/lu25m.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 3",
    "figure": "3",
    "type": "技术路线图",
    "layout": "从左上角的回答对出发，沿顺时针箭头经过奖励建模、异常样本过滤和参数调整。图内蓝色区域保留中间六个样例，两侧虚线柱表示被过滤的样例。",
    "function": "说明 DAMA 如何用偏好样本的奖励间距估计模型响应度，并调整偏好优化中的 β。",
    "transfer": "把筛选规则放在模型更新之前，用颜色和箭头将筛除的样本和用于估计的样本分开。保留原图的 K 和 N-K 标记。",
    "keywords": [
      "DAMA",
      "偏好优化",
      "DPO",
      "奖励建模",
      "异常样本过滤"
    ],
    "changes": "重建三层卡片和可编辑的上下标。保留八根示意柱及中间的等高关系。曲线改为折线，重画状态与手势图标，正文改用无衬线体。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 100,
      "texts": 36,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dama/thumb.png",
      "reference": "figures/dama/reference.png",
      "ppt": "figures/dama/ppt.png",
      "drawing": "figures/dama/drawio.png",
      "pptx": "figures/dama/dama.pptx",
      "drawio": "figures/dama/dama.drawio"
    },
    "palette": {
      "name": "浅橙表示训练策略，浅蓝表示固定参考策略，绿色表示奖励间距，蓝色和红色区分入选与筛除",
      "roles": [
        {
          "hex": "#DAE2F3",
          "role": "入选范围与响应度"
        },
        {
          "hex": "#FAE4D5",
          "role": "训练策略"
        },
        {
          "hex": "#E1EFD9",
          "role": "奖励间距"
        },
        {
          "hex": "#333303",
          "role": "阶段传递"
        },
        {
          "hex": "#5EB9E2",
          "role": "选中回答"
        },
        {
          "hex": "#DD6C58",
          "role": "拒绝回答"
        },
        {
          "hex": "#EC7C30",
          "role": "优化边框"
        },
        {
          "hex": "#DEEBF7",
          "role": "参考策略"
        },
        {
          "hex": "#4471C4",
          "role": "选中标记"
        },
        {
          "hex": "#6FAC46",
          "role": "间距轮廓"
        },
        {
          "hex": "#C00000",
          "role": "过滤标记"
        },
        {
          "hex": "#000000",
          "role": "正文与坐标轴"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FDFDFD",
          "pct": 45.317
        },
        {
          "hex": "#F4F4F4",
          "pct": 12.081
        },
        {
          "hex": "#FFFFFF",
          "pct": 7.463
        },
        {
          "hex": "#EFF6F2",
          "pct": 5.765
        },
        {
          "hex": "#FAE4D5",
          "pct": 5.172
        },
        {
          "hex": "#DAE2F3",
          "pct": 4.955
        },
        {
          "hex": "#E1EFD9",
          "pct": 2.622
        },
        {
          "hex": "#F1F6F3",
          "pct": 2.1
        },
        {
          "hex": "#DEEBF7",
          "pct": 1.384
        },
        {
          "hex": "#000000",
          "pct": 1.167
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of our model-aware preference optimization.",
    "page_link": "index.html#dama",
    "copyright": "© 2025 Jinda Lu, Junkang Wu, Jinghan Li, Xiaojun Jia, Shuo Wang, Yifan Zhang, Junfeng Fang, Xiang Wang, Xiangnan He"
  },
  {
    "id": "decision-mixer",
    "name": "The architecture of Decision Mixer.",
    "title": "Decision Mixer: Integrating Long-term and Local Dependencies via Dynamic Token Selection for Decision-Making",
    "year": 2025,
    "authors": "Hongling Zheng, Li Shen, Yong Luo, Deheng Ye, Bo Du, Jialie Shen, Dacheng Tao",
    "edition": "ICML 2025 · PMLR 267, pp. 78297–78314",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zheng25m.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zheng25m/zheng25m.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左侧展开堆叠层次。右侧训练分支使用路由器和超网络，采样分支使用辅助预测器。两条分支在选择处汇合。",
    "function": "解释 Decision Mixer 在训练和采样阶段如何选择输入序列中的词元。",
    "transfer": "编辑选择模块时检查两个开关、保留与丢弃标记以及输入输出层号。",
    "keywords": [
      "Decision Mixer",
      "动态选择",
      "超网络",
      "路由器"
    ],
    "changes": "按出版页重裁并补全图注，拆开所有层号和序列下标。路由器的操作员用原生色块简绘。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 216,
      "texts": 67,
      "drawio_edges": 35,
      "ppt_attached": 35,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/decision-mixer/thumb.png",
      "reference": "figures/decision-mixer/reference.png",
      "ppt": "figures/decision-mixer/ppt.png",
      "drawing": "figures/decision-mixer/drawio.png",
      "pptx": "figures/decision-mixer/decision-mixer.pptx",
      "drawio": "figures/decision-mixer/decision-mixer.drawio"
    },
    "palette": {
      "name": "蓝色为变换与混合模块，紫色为预测层，绿色为路由器，青色为超网络，杏黄为辅助预测器",
      "roles": [
        {
          "hex": "#FFF8E4",
          "role": "混合层放大区"
        },
        {
          "hex": "#F6EFF9",
          "role": "整体结构"
        },
        {
          "hex": "#4471C4",
          "role": "变换和混合模块"
        },
        {
          "hex": "#A085B4",
          "role": "线性预测器"
        },
        {
          "hex": "#FFD966",
          "role": "输入嵌入"
        },
        {
          "hex": "#F4B083",
          "role": "输入输出序列"
        },
        {
          "hex": "#77B8BA",
          "role": "超网络"
        },
        {
          "hex": "#F9D67D",
          "role": "辅助预测器"
        },
        {
          "hex": "#BDE294",
          "role": "路由器"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 30.593
        },
        {
          "hex": "#FFF8E4",
          "pct": 29.503
        },
        {
          "hex": "#F6EFF9",
          "pct": 17.01
        },
        {
          "hex": "#4471C4",
          "pct": 9.114
        },
        {
          "hex": "#000000",
          "pct": 3.806
        },
        {
          "hex": "#A085B4",
          "pct": 1.754
        },
        {
          "hex": "#FFD966",
          "pct": 1.734
        },
        {
          "hex": "#F4B083",
          "pct": 1.26
        },
        {
          "hex": "#77B8BA",
          "pct": 0.875
        },
        {
          "hex": "#F9D67D",
          "pct": 0.843
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of Decision Mixer.",
    "page_link": "index.html#decision-mixer",
    "copyright": "© 2025 Hongling Zheng, Li Shen, Yong Luo, Deheng Ye, Bo Du, Jialie Shen, Dacheng Tao"
  },
  {
    "id": "deeplayout-encoder",
    "name": "Encoder’s geometric and topological module: (a) Multi-scale Geometric Attention (MSGA), (b) Heterogeneous GNN (HGNN).",
    "title": "DeepLayout: Learning Neural Representations of Circuit Placement Layout",
    "year": 2025,
    "authors": "Yuxiang Zhao, Zhuomin Chai, Xun Jiang, Qiang Xu, Runsheng Wang, Yibo Lin",
    "edition": "ICML 2025 · PMLR 267, pp. 77342–77352",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhao25d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhao25d/zhao25d.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 6",
    "figure": "6",
    "type": "模型结构图",
    "layout": "左侧展示代理向量、两次注意力运算和空间张量映射，右侧区分单元间消息与单元到网络节点的消息。",
    "function": "展示 DeepLayout 编码器中的多尺度几何注意力和异质图网络。",
    "transfer": "核对代理向量维度、隐藏状态的上下标与四条旁路。输入和输出文字采用横排。",
    "keywords": [
      "DeepLayout",
      "几何注意力",
      "异质图网络",
      "芯片布局"
    ],
    "changes": "以独立矢量面重画六块立体张量，恢复两张注意力矩阵、维度、波浪号和右图两种消息。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 184,
      "texts": 98,
      "drawio_edges": 21,
      "ppt_attached": 21,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/deeplayout-encoder/thumb.png",
      "reference": "figures/deeplayout-encoder/reference.png",
      "ppt": "figures/deeplayout-encoder/ppt.png",
      "drawing": "figures/deeplayout-encoder/drawio.png",
      "pptx": "figures/deeplayout-encoder/deeplayout-encoder.pptx",
      "drawio": "figures/deeplayout-encoder/deeplayout-encoder.drawio"
    },
    "palette": {
      "name": "绿色为隐层列，蓝色为空间张量，浅蓝灰为注意力矩阵选区",
      "roles": [
        {
          "hex": "#9EB492",
          "role": "隐层侧面"
        },
        {
          "hex": "#C5DFB5",
          "role": "隐层正面"
        },
        {
          "hex": "#172C51",
          "role": "矩阵与张量边界"
        },
        {
          "hex": "#C5D0E2",
          "role": "注意力矩阵"
        },
        {
          "hex": "#9DC3E6",
          "role": "空间张量"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 83.391
        },
        {
          "hex": "#9EB492",
          "pct": 2.175
        },
        {
          "hex": "#C5DFB5",
          "pct": 2.092
        },
        {
          "hex": "#172C51",
          "pct": 1.527
        },
        {
          "hex": "#C5D0E2",
          "pct": 1.042
        },
        {
          "hex": "#F4F4F4",
          "pct": 0.936
        },
        {
          "hex": "#AFCFEB",
          "pct": 0.738
        },
        {
          "hex": "#9DC3E6",
          "pct": 0.669
        },
        {
          "hex": "#000000",
          "pct": 0.47
        },
        {
          "hex": "#D0E6C4",
          "pct": 0.467
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Encoder’s geometric and topological module: (a) Multi-scale Geometric Attention (MSGA), (b) Heterogeneous GNN (HGNN).",
    "page_link": "index.html#deeplayout-encoder",
    "copyright": "© 2025 Yuxiang Zhao, Zhuomin Chai, Xun Jiang, Qiang Xu, Runsheng Wang, Yibo Lin"
  },
  {
    "id": "deeplayout-mask",
    "name": "The pipeline of layout-oriented masking strategy.",
    "title": "DeepLayout: Learning Neural Representations of Circuit Placement Layout",
    "year": 2025,
    "authors": "Yuxiang Zhao, Zhuomin Chai, Xun Jiang, Qiang Xu, Runsheng Wang, Yibo Lin",
    "edition": "ICML 2025 · PMLR 267, pp. 77342–77352",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhao25d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhao25d/zhao25d.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 4",
    "figure": "4",
    "type": "技术路线图",
    "layout": "输入异质图经过布局划分、区域选择和拓扑引导恢复，得到带掩码的图。",
    "function": "展示 DeepLayout 如何按布局选择掩码单元，并根据拓扑关系恢复掩码后的图。",
    "transfer": "三处掩码与恢复图中的浅蓝区域位置相同。原文省略了部分单元与网络节点的关系。",
    "keywords": [
      "DeepLayout",
      "掩码策略",
      "拓扑",
      "芯片布局"
    ],
    "changes": "恢复 4 列 3 行布局、原有矩形单元、端点、斜纹节点、尺寸标注和四项图例，保留原图英文拼写。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 350,
      "texts": 22,
      "drawio_edges": 61,
      "ppt_attached": 61,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/deeplayout-mask/thumb.png",
      "reference": "figures/deeplayout-mask/reference.png",
      "ppt": "figures/deeplayout-mask/ppt.png",
      "drawing": "figures/deeplayout-mask/drawio.png",
      "pptx": "figures/deeplayout-mask/deeplayout-mask.pptx",
      "drawio": "figures/deeplayout-mask/deeplayout-mask.drawio"
    },
    "palette": {
      "name": "灰色为原单元，浅蓝为掩码区域，青色和深蓝区分两类关系",
      "roles": [
        {
          "hex": "#F9F9F9",
          "role": "布局背景"
        },
        {
          "hex": "#C0C0C0",
          "role": "单元"
        },
        {
          "hex": "#DCEAF7",
          "role": "掩码格"
        },
        {
          "hex": "#A1E3D0",
          "role": "单元节点"
        },
        {
          "hex": "#3C84A8",
          "role": "网络节点"
        },
        {
          "hex": "#44D0CF",
          "role": "单元间连接"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.61
        },
        {
          "hex": "#F9F9F9",
          "pct": 10.385
        },
        {
          "hex": "#C0C0C0",
          "pct": 2.054
        },
        {
          "hex": "#4A4A4A",
          "pct": 1.748
        },
        {
          "hex": "#DCEAF7",
          "pct": 0.925
        },
        {
          "hex": "#000000",
          "pct": 0.912
        },
        {
          "hex": "#A1E3D0",
          "pct": 0.459
        },
        {
          "hex": "#3C84A8",
          "pct": 0.321
        },
        {
          "hex": "#343434",
          "pct": 0.227
        },
        {
          "hex": "#042333",
          "pct": 0.138
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The pipeline of layout-oriented masking strategy.",
    "page_link": "index.html#deeplayout-mask",
    "copyright": "© 2025 Yuxiang Zhao, Zhuomin Chai, Xun Jiang, Qiang Xu, Runsheng Wang, Yibo Lin"
  },
  {
    "id": "diffmove-ced",
    "name": "The Architecture for Conditional Embedding Denoiser",
    "title": "Generative Human Trajectory Recovery via Embedding-Space Conditional Diffusion",
    "year": 2025,
    "authors": "Kaijun Liu, Sijie Ruan, Liang Zhang, Cheng Long, Shuliang Wang, Liang Yu",
    "edition": "ICML 2025 · PMLR 267, pp. 39366–39380",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/liu25bg.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/liu25bg/liu25bg.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "A 区给出去噪网络、时间变换器、门控激活和跳连。B 区用当前图与历史图构造空间条件。C 区合并目标掩码和时长嵌入。",
    "function": "解释条件嵌入去噪器 CED 如何结合时间、空间和目标条件恢复轨迹。",
    "transfer": "移动分区时检查历史图向目标分支的连接、虚线时间输入和两次拼接。",
    "keywords": [
      "CED",
      "轨迹恢复",
      "条件扩散",
      "门控激活"
    ],
    "changes": "按原页重裁并重建三个分区，拆开上下标、上划线和卷积符号，保留两个聚合量上标的大小写差异。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 280,
      "texts": 105,
      "drawio_edges": 53,
      "ppt_attached": 53,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/diffmove-ced/thumb.png",
      "reference": "figures/diffmove-ced/reference.png",
      "ppt": "figures/diffmove-ced/ppt.png",
      "drawing": "figures/diffmove-ced/drawio.png",
      "pptx": "figures/diffmove-ced/diffmove-ced.pptx",
      "drawio": "figures/diffmove-ced/diffmove-ced.drawio"
    },
    "palette": {
      "name": "绿色为空间模块，蓝色为去噪网络，浅橙为目标模块，浅黄为时间变换器，青色为门控激活",
      "roles": [
        {
          "hex": "#C5DDAA",
          "role": "空间条件分支"
        },
        {
          "hex": "#B4C7E7",
          "role": "去噪块"
        },
        {
          "hex": "#EDD1BE",
          "role": "目标条件分支"
        },
        {
          "hex": "#FFF2CC",
          "role": "时间变换器"
        },
        {
          "hex": "#F8CBAD",
          "role": "图构造与图网络"
        },
        {
          "hex": "#D4D39D",
          "role": "时间与步长嵌入"
        },
        {
          "hex": "#93CDDD",
          "role": "门控激活单元"
        },
        {
          "hex": "#CCC1DA",
          "role": "全连接层"
        }
      ],
      "top_pixels": [
        {
          "hex": "#D9D9D9",
          "pct": 29.132
        },
        {
          "hex": "#E7E6E6",
          "pct": 14.253
        },
        {
          "hex": "#FFFFFF",
          "pct": 12.91
        },
        {
          "hex": "#B4C7E7",
          "pct": 10.267
        },
        {
          "hex": "#C5DDAA",
          "pct": 5.858
        },
        {
          "hex": "#BCD5A2",
          "pct": 4.12
        },
        {
          "hex": "#EDD1BE",
          "pct": 4.07
        },
        {
          "hex": "#000000",
          "pct": 3.321
        },
        {
          "hex": "#E4C9B6",
          "pct": 2.111
        },
        {
          "hex": "#F8CBAD",
          "pct": 1.627
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The Architecture for Conditional Embedding Denoiser",
    "page_link": "index.html#diffmove-ced",
    "copyright": "© 2025 Kaijun Liu, Sijie Ruan, Liang Zhang, Cheng Long, Shuliang Wang, Liang Yu"
  },
  {
    "id": "dsvc",
    "name": "The framework of the proposed DSVC.",
    "title": "Deep Streaming View Clustering",
    "year": 2025,
    "authors": "Honglin Yuan, Xingfeng Li, Jian Dai, Xiaojian You, Yuan Sun, Zhenwen Ren",
    "edition": "ICML 2025 · PMLR 267, pp. 73526–73540",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/yuan25d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/yuan25d/yuan25d.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 2",
    "figure": "2",
    "type": "技术路线图",
    "layout": "左侧处理首个视图，中间标明视图顺序，右侧展示当前视图、历史知识库和下方的三种学习过程。",
    "function": "说明 DSVC 怎样从逐个到来的视图中学习原型，利用历史知识指导下一视图聚类。",
    "transfer": "图中的散点用来示意聚类机制。Push 的箭头向外，Pull 的两枚箭头相向。",
    "keywords": [
      "DSVC",
      "流式视图聚类",
      "知识聚合",
      "分布一致性"
    ],
    "changes": "按论文矢量对象重建样本和网络节点，补回阶段底色、传递箭头与推拉图例。三个局部说明改为横排，简化云团与簇边界。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 687,
      "texts": 57,
      "drawio_edges": 69,
      "ppt_attached": 69,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/dsvc/thumb.png",
      "reference": "figures/dsvc/reference.png",
      "ppt": "figures/dsvc/ppt.png",
      "drawing": "figures/dsvc/drawio.png",
      "pptx": "figures/dsvc/dsvc.pptx",
      "drawio": "figures/dsvc/dsvc.drawio"
    },
    "palette": {
      "name": "浅蓝表示知识聚合，薄荷绿表示知识库，黄绿表示分布一致性，粉色表示引导，蓝绿黄表示不同类簇",
      "roles": [
        {
          "hex": "#B6E6FF",
          "role": "知识聚合"
        },
        {
          "hex": "#B3E6CF",
          "role": "知识库与更新"
        },
        {
          "hex": "#F9C8BF",
          "role": "知识引导"
        },
        {
          "hex": "#D1EFAF",
          "role": "分布一致性"
        },
        {
          "hex": "#9FC0EF",
          "role": "视图中的蓝色样本"
        },
        {
          "hex": "#B1D387",
          "role": "绿色类簇"
        },
        {
          "hex": "#9BD2EE",
          "role": "蓝色类簇"
        },
        {
          "hex": "#F5D471",
          "role": "黄色类簇"
        },
        {
          "hex": "#919191",
          "role": "分区外框"
        },
        {
          "hex": "#000000",
          "role": "文字及样本轮廓"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 65.033
        },
        {
          "hex": "#B6E6FF",
          "pct": 1.127
        },
        {
          "hex": "#B1D387",
          "pct": 1.12
        },
        {
          "hex": "#9BD2EE",
          "pct": 0.952
        },
        {
          "hex": "#BBE1F5",
          "pct": 0.883
        },
        {
          "hex": "#F5D471",
          "pct": 0.858
        },
        {
          "hex": "#919191",
          "pct": 0.765
        },
        {
          "hex": "#000000",
          "pct": 0.664
        },
        {
          "hex": "#F9C8BF",
          "pct": 0.578
        },
        {
          "hex": "#F4F4F4",
          "pct": 0.488
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The framework of the proposed DSVC.",
    "page_link": "index.html#dsvc",
    "copyright": "© 2025 Honglin Yuan, Xingfeng Li, Jian Dai, Xiaojian You, Yuan Sun, Zhenwen Ren"
  },
  {
    "id": "earl-bo",
    "name": "An overview of the EARL-BO architecture.",
    "title": "EARL-BO: Reinforcement Learning for Multi-Step Lookahead, High-Dimensional Bayesian Optimization",
    "year": 2025,
    "authors": "Mujin Cheon, Jay H Lee, Dong-Yeun Koh, Calvin Tsay",
    "edition": "ICML 2025 · PMLR 267, pp. 10182–10198",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/cheon25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/cheon25a/cheon25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 1",
    "figure": "1",
    "type": "模型结构图",
    "layout": "环境数据经过注意力与 DeepSets 编码，行动者和评价者提供动作与状态价值。虚拟环境奖励参与回放和参数更新。",
    "function": "解释 EARL-BO 如何结合强化学习与高斯过程进行多步前瞻的贝叶斯优化。",
    "transfer": "区分下一查询点的返回方向和更新网络的两路反向传播。折线分段共享转折点。",
    "keywords": [
      "EARL-BO",
      "贝叶斯优化",
      "行动者",
      "评价者"
    ],
    "changes": "拆开重叠路径，重建虚拟环境、记忆缓冲和损失计算，给左侧查询点留出空间。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 93,
      "texts": 33,
      "drawio_edges": 24,
      "ppt_attached": 24,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/earl-bo/thumb.png",
      "reference": "figures/earl-bo/reference.png",
      "ppt": "figures/earl-bo/ppt.png",
      "drawing": "figures/earl-bo/drawio.png",
      "pptx": "figures/earl-bo/earl-bo.pptx",
      "drawio": "figures/earl-bo/earl-bo.drawio"
    },
    "palette": {
      "name": "浅黄为编码器，绿色为行动者与评价者及记忆缓冲，蓝色为环境与参数更新",
      "roles": [
        {
          "hex": "#CCD2DF",
          "role": "方法范围"
        },
        {
          "hex": "#CCE2F2",
          "role": "环境"
        },
        {
          "hex": "#F2E1AA",
          "role": "编码器"
        },
        {
          "hex": "#C6DBBE",
          "role": "行动者与评价者及经验回放"
        },
        {
          "hex": "#C0D5E9",
          "role": "虚拟环境与参数更新"
        },
        {
          "hex": "#000000",
          "role": "路径及文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 31.586
        },
        {
          "hex": "#CCD2DF",
          "pct": 28.921
        },
        {
          "hex": "#C6DBBE",
          "pct": 14.797
        },
        {
          "hex": "#F2E1AA",
          "pct": 7.398
        },
        {
          "hex": "#C0D5E9",
          "pct": 4.763
        },
        {
          "hex": "#CCE2F2",
          "pct": 2.513
        },
        {
          "hex": "#000000",
          "pct": 0.621
        },
        {
          "hex": "#5E6167",
          "pct": 0.306
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.279
        },
        {
          "hex": "#D0D5E1",
          "pct": 0.178
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "An overview of the EARL-BO architecture.",
    "page_link": "index.html#earl-bo",
    "copyright": "© 2025 Mujin Cheon, Jay H Lee, Dong-Yeun Koh, Calvin Tsay"
  },
  {
    "id": "egplace",
    "name": "EGPlace Framework.",
    "title": "EGPlace: An Efficient Macro Placement Method via Evolutionary Search with Greedy Repositioning Guided Mutation",
    "year": 2025,
    "authors": "Ji Deng, Zhao Li, Ji Zhang, Jun Gao",
    "edition": "ICML 2025 · PMLR 267, pp. 13237–13255",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/deng25g.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25g/deng25g.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 1",
    "figure": "1",
    "type": "技术路线图",
    "layout": "左侧为布局种群的初始化、选择与更新。右侧展开变异过程，上方显示评分和移除顺序，下方展示单个模块的位置选择。",
    "function": "说明 EGPlace 在进化搜索中如何按模块评分移除部分模块，再结合三种掩码贪心重定位。",
    "transfer": "保留评分、候选模块、重定位顺序和三张掩码的行列次序。图内 Maintanance 沿用原图拼写。",
    "keywords": [
      "EGPlace",
      "进化搜索",
      "模块布局",
      "贪心重定位"
    ],
    "changes": "重新绘制输入网表、芯片和布局种群，用附着箭头连接各步骤。将三张掩码表的底色与一百四十七个数值拆分为可编辑对象。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 506,
      "texts": 183,
      "drawio_edges": 21,
      "ppt_attached": 21,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/egplace/thumb.png",
      "reference": "figures/egplace/reference.png",
      "ppt": "figures/egplace/ppt.png",
      "drawing": "figures/egplace/drawio.png",
      "pptx": "figures/egplace/egplace.pptx",
      "drawio": "figures/egplace/egplace.drawio"
    },
    "palette": {
      "name": "浅蓝标识操作和已放置模块，浅黄为输入输出与候选模块，粉色区展示单次重定位，深紫标出掩码高值",
      "roles": [
        {
          "hex": "#CEEBFF",
          "role": "算法步骤及已放置模块"
        },
        {
          "hex": "#FAFADE",
          "role": "搜索输入输出及种群"
        },
        {
          "hex": "#FFF7FF",
          "role": "单模块重定位区域"
        },
        {
          "hex": "#0063A1",
          "role": "状态转移和分区轮廓"
        },
        {
          "hex": "#4D004B",
          "role": "掩码高值"
        },
        {
          "hex": "#FCFCD4",
          "role": "待重定位模块"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 44.206
        },
        {
          "hex": "#CEEBFF",
          "pct": 10.573
        },
        {
          "hex": "#FFF7FF",
          "pct": 9.698
        },
        {
          "hex": "#FAFADE",
          "pct": 9.544
        },
        {
          "hex": "#BCE6FC",
          "pct": 2.628
        },
        {
          "hex": "#CEECFF",
          "pct": 1.997
        },
        {
          "hex": "#F7FCFD",
          "pct": 0.973
        },
        {
          "hex": "#0063A1",
          "pct": 0.913
        },
        {
          "hex": "#FCFCD4",
          "pct": 0.819
        },
        {
          "hex": "#FBFBD3",
          "pct": 0.619
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "EGPlace Framework.",
    "page_link": "index.html#egplace",
    "copyright": "© 2025 Ji Deng, Zhao Li, Ji Zhang, Jun Gao"
  },
  {
    "id": "egplace-mask",
    "name": "Demonstration of Mask Calculation in Module Placement.",
    "title": "EGPlace: An Efficient Macro Placement Method via Evolutionary Search with Greedy Repositioning Guided Mutation",
    "year": 2025,
    "authors": "Ji Deng, Zhao Li, Ji Zhang, Jun Gao",
    "edition": "ICML 2025 · PMLR 267, pp. 13237–13255",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/deng25g.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25g/deng25g.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 2",
    "figure": "2",
    "type": "算法机制图",
    "layout": "网格展示三个候选位置。中间两列数据表示两个方向上的重叠长度，右侧用外积得到每个位置的重叠面积。",
    "function": "说明 EGPlace 用边界、布线和重叠三种掩码为模块选择位置的过程。",
    "transfer": "保留行列方向及三个候选位置的下标。结合图例核对网络包围框与引脚。",
    "keywords": [
      "EGPlace",
      "模块布局",
      "掩码计算",
      "外积"
    ],
    "changes": "裁去页眉，按格点坐标重建模块、引脚和包围框。长度箭头使用双向连接，外积运算箭头使用可编辑几何图形，纵向标签改为横排。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 259,
      "texts": 145,
      "drawio_edges": 2,
      "ppt_attached": 2,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/egplace-mask/thumb.png",
      "reference": "figures/egplace-mask/reference.png",
      "ppt": "figures/egplace-mask/ppt.png",
      "drawing": "figures/egplace-mask/drawio.png",
      "pptx": "figures/egplace-mask/egplace-mask.pptx",
      "drawio": "figures/egplace-mask/egplace-mask.drawio"
    },
    "palette": {
      "name": "浅蓝为已有模块，淡黄为待放置模块，红色为网络包围框，面积越大蓝色越深",
      "roles": [
        {
          "hex": "#CEEBFF",
          "role": "已放置模块"
        },
        {
          "hex": "#FBFBD3",
          "role": "待放置模块"
        },
        {
          "hex": "#F7FBFF",
          "role": "重叠量零"
        },
        {
          "hex": "#C6DBEF",
          "role": "重叠面积一"
        },
        {
          "hex": "#6AAED6",
          "role": "重叠面积二"
        },
        {
          "hex": "#08306B",
          "role": "重叠面积四"
        },
        {
          "hex": "#DAA03A",
          "role": "备选位置轮廓"
        },
        {
          "hex": "#FF0000",
          "role": "网络包围框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 64.45
        },
        {
          "hex": "#F7FBFF",
          "pct": 11.881
        },
        {
          "hex": "#CEEBFF",
          "pct": 3.814
        },
        {
          "hex": "#6AAED6",
          "pct": 2.896
        },
        {
          "hex": "#08306B",
          "pct": 2.254
        },
        {
          "hex": "#FBFBD3",
          "pct": 1.059
        },
        {
          "hex": "#FCFCE2",
          "pct": 0.933
        },
        {
          "hex": "#FBFBE1",
          "pct": 0.527
        },
        {
          "hex": "#C6DBEF",
          "pct": 0.509
        },
        {
          "hex": "#D0CECE",
          "pct": 0.445
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Demonstration of Mask Calculation in Module Placement.",
    "page_link": "index.html#egplace-mask",
    "copyright": "© 2025 Ji Deng, Zhao Li, Ji Zhang, Jun Gao"
  },
  {
    "id": "ekan",
    "name": "(Left) The space structures of EKAN and their relationships.",
    "title": "Incorporating Arbitrary Matrix Group Equivariance into KANs",
    "year": 2025,
    "authors": "Lexiang Hu, Yisen Wang, Zhouchen Lin",
    "edition": "ICML 2025 · PMLR 267, pp. 24744–24760",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/hu25w.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/hu25w/hu25w.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左侧区分由数据集或用户确定的空间，右侧显示节点连接、阶数和丢弃门控分量的位置。",
    "function": "说明 EKAN 如何从原始特征经提升层、堆叠层和输出处理产生标签。",
    "transfer": "左侧潜空间重复 N−1 次，右侧 EKAN 层重复 N 次。两处标记应分别保留。",
    "keywords": [
      "EKAN",
      "等变网络",
      "提升层",
      "门控"
    ],
    "changes": "分离空间名称与下标，重建提升层十二条连接、门控支路与三处虚线分组。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 144,
      "texts": 47,
      "drawio_edges": 36,
      "ppt_attached": 36,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ekan/thumb.png",
      "reference": "figures/ekan/reference.png",
      "ppt": "figures/ekan/ppt.png",
      "drawing": "figures/ekan/drawio.png",
      "pptx": "figures/ekan/ekan.pptx",
      "drawio": "figures/ekan/ekan.drawio"
    },
    "palette": {
      "name": "白色为空间和层，黑色实线为数据流，虚线为控制流或分组",
      "roles": [
        {
          "hex": "#FFFFFF",
          "role": "空间和层边界内底色"
        },
        {
          "hex": "#000000",
          "role": "标注、控制流与数据流"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 92.631
        },
        {
          "hex": "#000000",
          "pct": 2.682
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.191
        },
        {
          "hex": "#323232",
          "pct": 0.189
        },
        {
          "hex": "#999999",
          "pct": 0.127
        },
        {
          "hex": "#CCCCCC",
          "pct": 0.12
        },
        {
          "hex": "#101010",
          "pct": 0.093
        },
        {
          "hex": "#AAAAAA",
          "pct": 0.09
        },
        {
          "hex": "#545454",
          "pct": 0.083
        },
        {
          "hex": "#767676",
          "pct": 0.081
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "(Left) The space structures of EKAN and their relationships.",
    "page_link": "index.html#ekan",
    "copyright": "© 2025 Lexiang Hu, Yisen Wang, Zhouchen Lin"
  },
  {
    "id": "ekan-layer",
    "name": "(Left) The space structures of the EKAN layer and their relationships.",
    "title": "Incorporating Arbitrary Matrix Group Equivariance into KANs",
    "year": 2025,
    "authors": "Lexiang Hu, Yisen Wang, Zhouchen Lin",
    "edition": "ICML 2025 · PMLR 267, pp. 24744–24760",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/hu25w.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/hu25w/hu25w.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "左侧分列输入、激活后和输出空间。右侧三组乘法节点经线性权重汇聚到输出与门控节点。",
    "function": "说明单个 EKAN 层如何组合门控基函数和等变线性权重。",
    "transfer": "右图基函数与权重颜色分别对应不同运算，编辑时注意两组基函数共享的路径。",
    "keywords": [
      "EKAN",
      "等变线性层",
      "基函数",
      "门控"
    ],
    "changes": "拆出九个乘法节点、六个基函数框和 45 条线性权重连接，分开交叉处的绿色和紫色笔画。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 314,
      "texts": 43,
      "drawio_edges": 114,
      "ppt_attached": 114,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/ekan-layer/thumb.png",
      "reference": "figures/ekan-layer/reference.png",
      "ppt": "figures/ekan-layer/ppt.png",
      "drawing": "figures/ekan-layer/drawio.png",
      "pptx": "figures/ekan-layer/ekan-layer.pptx",
      "drawio": "figures/ekan-layer/ekan-layer.drawio"
    },
    "palette": {
      "name": "粉色为等变线性权重，紫色为基函数，绿色为门控支路，黑色为数据与控制流",
      "roles": [
        {
          "hex": "#000000",
          "role": "数据流和控制流"
        },
        {
          "hex": "#FFB5C1",
          "role": "等变线性权重"
        },
        {
          "hex": "#CC99FF",
          "role": "基函数路径"
        },
        {
          "hex": "#00FF00",
          "role": "门控支路"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 90.657
        },
        {
          "hex": "#000000",
          "pct": 1.686
        },
        {
          "hex": "#FFB5C1",
          "pct": 0.756
        },
        {
          "hex": "#434343",
          "pct": 0.202
        },
        {
          "hex": "#DDDDDD",
          "pct": 0.195
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.195
        },
        {
          "hex": "#545454",
          "pct": 0.19
        },
        {
          "hex": "#CC99FF",
          "pct": 0.156
        },
        {
          "hex": "#00FF00",
          "pct": 0.155
        },
        {
          "hex": "#767676",
          "pct": 0.099
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "(Left) The space structures of the EKAN layer and their relationships.",
    "page_link": "index.html#ekan-layer",
    "copyright": "© 2025 Lexiang Hu, Yisen Wang, Zhouchen Lin"
  },
  {
    "id": "entanglement-setup",
    "name": "Visual illustration of our toy experiments described in Section 2.",
    "title": "When Bad Data Leads to Good Models",
    "year": 2025,
    "authors": "Kenneth Li, Yida Chen, Fernanda Viégas, Martin Wattenberg",
    "edition": "ICML 2025 · PMLR 267, pp. 34105–34118",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/li25d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/li25d/li25d.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 1",
    "figure": "1",
    "type": "训练流程图",
    "layout": "左侧给出状态空间和转移矩阵，中间是采样频率和训练层，右侧通过分离平面的法向量解释特征之间的度量。",
    "function": "展示如何用循环马尔可夫链采样、训练 Transformer 并度量特征纠缠。",
    "transfer": "柱形区表示训练输入的样本构成。后排表格只复现可见字母和底行数值，其余部分沿用遮盖关系。",
    "keywords": [
      "循环马尔可夫链",
      "特征纠缠",
      "Transformer",
      "训练数据构成"
    ],
    "changes": "补回矩阵边框、采样序列、四个训练层与右侧公式。为便于编辑，把样本数轴标题移到柱形区上方。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 304,
      "texts": 142,
      "drawio_edges": 8,
      "ppt_attached": 8,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/entanglement-setup/thumb.png",
      "reference": "figures/entanglement-setup/reference.png",
      "ppt": "figures/entanglement-setup/ppt.png",
      "drawing": "figures/entanglement-setup/drawio.png",
      "pptx": "figures/entanglement-setup/entanglement-setup.pptx",
      "drawio": "figures/entanglement-setup/entanglement-setup.drawio"
    },
    "palette": {
      "name": "粉红、浅绿和蓝灰区分序列。红、绿、灰、蓝区分训练混合比例，紫色箭头引出特征方向",
      "roles": [
        {
          "hex": "#F4CCCC",
          "role": "转移矩阵与序列一"
        },
        {
          "hex": "#D9EAD3",
          "role": "序列二与特征点"
        },
        {
          "hex": "#D0E0E3",
          "role": "序列与层输入"
        },
        {
          "hex": "#E99998",
          "role": "第一组样本"
        },
        {
          "hex": "#92C47D",
          "role": "第二组样本"
        },
        {
          "hex": "#6D9EEB",
          "role": "第四组样本"
        },
        {
          "hex": "#EEEEEE",
          "role": "训练层"
        },
        {
          "hex": "#000000",
          "role": "标题和公式"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.01
        },
        {
          "hex": "#F4CCCC",
          "pct": 5.366
        },
        {
          "hex": "#D0E0E3",
          "pct": 2.377
        },
        {
          "hex": "#D9EAD3",
          "pct": 1.949
        },
        {
          "hex": "#000000",
          "pct": 1.644
        },
        {
          "hex": "#CCCCCC",
          "pct": 1.531
        },
        {
          "hex": "#EEEEEE",
          "pct": 1.199
        },
        {
          "hex": "#EFEFEF",
          "pct": 0.95
        },
        {
          "hex": "#D2D2D2",
          "pct": 0.832
        },
        {
          "hex": "#E99998",
          "pct": 0.74
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Visual illustration of our toy experiments described in Section 2.",
    "page_link": "index.html#entanglement-setup",
    "copyright": "© 2025 Kenneth Li, Yida Chen, Fernanda Viégas, Martin Wattenberg"
  },
  {
    "id": "expert-hit",
    "name": "Inference process for each layer of the consolidated model: In the case of an expert hit, the inference is performed using the already loaded expert, which may not necessarily belong to the requested model.",
    "title": "QoS-Efficient Serving of Multiple Mixture-of-Expert LLMs Using Partial Runtime Reconfiguration",
    "year": 2025,
    "authors": "Hamidreza Imani, Jiaxin Peng, Peiman Mohseni, Abdolah Amirany, Tarek El-Ghazawi",
    "edition": "ICML 2025 · PMLR 267, pp. 26433–26445",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/imani25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/imani25a/imani25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "模块交互图",
    "layout": "门控网络给出层和专家编号，驻留表决定是直接使用现有专家还是从主存加载目标专家。",
    "function": "说明合并模型推理时如何检查专家是否驻留在 GPU 上，并在未命中时加载。",
    "transfer": "核对 Hit、Miss 的去向。驻留表按行列出专家，按列列出层，与纯结果热图用途不同。",
    "keywords": [
      "混合专家",
      "专家驻留",
      "Mixtral",
      "推理"
    ],
    "changes": "重建主存、GPU、专家槽位和 8 行 32 列可编辑驻留表，逐格比对原色。横向排列轴标签和层号。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 389,
      "texts": 78,
      "drawio_edges": 13,
      "ppt_attached": 13,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/expert-hit/thumb.png",
      "reference": "figures/expert-hit/reference.png",
      "ppt": "figures/expert-hit/ppt.png",
      "drawing": "figures/expert-hit/drawio.png",
      "pptx": "figures/expert-hit/expert-hit.pptx",
      "drawio": "figures/expert-hit/expert-hit.drawio"
    },
    "palette": {
      "name": "绿色代表基础模型，橙色代表指令模型，白色表示未驻留，浅橙为当前层",
      "roles": [
        {
          "hex": "#FFFAF6",
          "role": "GPU"
        },
        {
          "hex": "#FFE6CC",
          "role": "模型层"
        },
        {
          "hex": "#FDFFF4",
          "role": "主存"
        },
        {
          "hex": "#228B22",
          "role": "Mixtral-base"
        },
        {
          "hex": "#FF8C00",
          "role": "Mixtral-Instruct"
        },
        {
          "hex": "#CCEB8B",
          "role": "残差归一化"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 37.648
        },
        {
          "hex": "#FFFAF6",
          "pct": 24.955
        },
        {
          "hex": "#FFE6CC",
          "pct": 9.39
        },
        {
          "hex": "#FDFFF4",
          "pct": 8.665
        },
        {
          "hex": "#FAF1E9",
          "pct": 4.71
        },
        {
          "hex": "#248B21",
          "pct": 1.382
        },
        {
          "hex": "#FA8B00",
          "pct": 1.306
        },
        {
          "hex": "#228B22",
          "pct": 1.238
        },
        {
          "hex": "#FF8C00",
          "pct": 1.205
        },
        {
          "hex": "#D5E7D4",
          "pct": 1.191
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Inference process for each layer of the consolidated model: In the case of an expert hit, the inference is performed using the already loaded expert, which may not necessarily belong to the requested model.",
    "page_link": "index.html#expert-hit",
    "copyright": "© 2025 Hamidreza Imani, Jiaxin Peng, Peiman Mohseni, Abdolah Amirany, Tarek El-Ghazawi"
  },
  {
    "id": "fccl",
    "name": "The architecture of the proposed FCCL framework.",
    "title": "Counterfactual Contrastive Learning with Normalizing Flows for Robust Treatment Effect Estimation",
    "year": 2025,
    "authors": "Jiaxuan Zhang, Emadeldeen Eldele, Fuyuan Cao, Yang Wang, Xiaoli Li, Jiye Liang",
    "edition": "ICML 2025 · PMLR 267, pp. 74819–74839",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhang25r.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhang25r/zhang25r.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "上方并列两条共享参数的路径和两个处理分支。下方放大反事实生成与样本间距离的调节方式。",
    "function": "展示 FCCL 如何结合归一化流、反事实对比学习与两个潜在结果预测头来估计处理效应。",
    "transfer": "核对处理标记与预测头对应关系。绿色相向箭头表示缩小距离，红色双向箭头表示增大距离，保留预测损失加权组合的次序。",
    "keywords": [
      "FCCL",
      "反事实生成",
      "对比学习",
      "归一化流"
    ],
    "changes": "放大分类边界示意区，将数据流形、样本符号和公式重建为原生对象，微小弧形标注改横排。两种损失、共享层和表示上的波浪号分开保留。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 510,
      "texts": 95,
      "drawio_edges": 131,
      "ppt_attached": 131,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/fccl/thumb.png",
      "reference": "figures/fccl/reference.png",
      "ppt": "figures/fccl/ppt.png",
      "drawing": "figures/fccl/drawio.png",
      "pptx": "figures/fccl/fccl.pptx",
      "drawio": "figures/fccl/fccl.drawio"
    },
    "palette": {
      "name": "粉色表示编码，浅蓝表示投影，紫色和杏色区分两个预测头，浅绿表示归一化流，蓝黄区分处理区域",
      "roles": [
        {
          "hex": "#F5F5F5",
          "role": "模型区"
        },
        {
          "hex": "#D9E7FB",
          "role": "投影和对比损失"
        },
        {
          "hex": "#2C4AD6",
          "role": "分类区域一"
        },
        {
          "hex": "#F4E08F",
          "role": "分类区域零"
        },
        {
          "hex": "#F7CDCC",
          "role": "编码器"
        },
        {
          "hex": "#D5E7D4",
          "role": "归一化流"
        },
        {
          "hex": "#E1D5E7",
          "role": "处理组预测"
        },
        {
          "hex": "#FFE6CC",
          "role": "对照组预测"
        },
        {
          "hex": "#006EAF",
          "role": "事实样本路径"
        },
        {
          "hex": "#6F0000",
          "role": "反事实路径与处理组反事实样本"
        },
        {
          "hex": "#81B366",
          "role": "最小化距离"
        },
        {
          "hex": "#B00C0C",
          "role": "最大化距离"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 44.019
        },
        {
          "hex": "#F5F5F5",
          "pct": 29.895
        },
        {
          "hex": "#D9E7FB",
          "pct": 2.294
        },
        {
          "hex": "#2C4AD6",
          "pct": 1.791
        },
        {
          "hex": "#F9F6EC",
          "pct": 1.645
        },
        {
          "hex": "#000000",
          "pct": 1.587
        },
        {
          "hex": "#F7CDCC",
          "pct": 1.559
        },
        {
          "hex": "#F4E08F",
          "pct": 1.242
        },
        {
          "hex": "#666666",
          "pct": 1.193
        },
        {
          "hex": "#D5E7D4",
          "pct": 1.08
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of the proposed FCCL framework.",
    "page_link": "index.html#fccl",
    "copyright": "© 2025 Jiaxuan Zhang, Emadeldeen Eldele, Fuyuan Cao, Yang Wang, Xiaoli Li, Jiye Liang"
  },
  {
    "id": "fed-icl",
    "name": "Workflow of the Fed-ICL framework.",
    "title": "Federated In-Context Learning: Iterative Refinement for Improved Answer Quality",
    "year": 2025,
    "authors": "Ruhan Wang, Zhiyong Wang, Chengkai Huang, Rui Wang, Tong Yu, Lina Yao, John C.S. Lui, Dongruo Zhou",
    "edition": "ICML 2025 · PMLR 267, pp. 64628–64654",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/wang25db.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25db/wang25db.pdf",
    "page": 1,
    "section": "PDF p. 1, Fig. 1",
    "figure": "1",
    "type": "模块交互图",
    "layout": "上方列出双方操作，下方三个客户端向服务器提交各自的上下文并接收共享上下文。",
    "function": "说明 Fed-ICL 的客户端上下文与服务器汇总步骤。",
    "transfer": "修改客户端数量时同步修改数据标签、上下文上标和服务器汇总式。",
    "keywords": [
      "Fed-ICL",
      "联邦学习",
      "上下文学习"
    ],
    "changes": "重建数据库、芯片和云端轮廓，分开三组往返直线，恢复数据与上下文上标。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 122,
      "texts": 22,
      "drawio_edges": 9,
      "ppt_attached": 9,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/fed-icl/thumb.png",
      "reference": "figures/fed-icl/reference.png",
      "ppt": "figures/fed-icl/ppt.png",
      "drawing": "figures/fed-icl/drawio.png",
      "pptx": "figures/fed-icl/fed-icl.pptx",
      "drawio": "figures/fed-icl/fed-icl.drawio"
    },
    "palette": {
      "name": "橙色与浅青区分双方，绿黄红对应三个客户端",
      "roles": [
        {
          "hex": "#FEF0E7",
          "role": "客户端过程"
        },
        {
          "hex": "#E9F8F5",
          "role": "服务器过程"
        },
        {
          "hex": "#29B463",
          "role": "客户端一"
        },
        {
          "hex": "#F4D03E",
          "role": "客户端二"
        },
        {
          "hex": "#E84C3D",
          "role": "客户端三"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 63.866
        },
        {
          "hex": "#FEF0E7",
          "pct": 7.627
        },
        {
          "hex": "#E9F8F5",
          "pct": 4.095
        },
        {
          "hex": "#29B463",
          "pct": 1.774
        },
        {
          "hex": "#E84C3D",
          "pct": 1.755
        },
        {
          "hex": "#F4D03E",
          "pct": 1.753
        },
        {
          "hex": "#868686",
          "pct": 1.394
        },
        {
          "hex": "#A3A3A3",
          "pct": 0.509
        },
        {
          "hex": "#FFFFFE",
          "pct": 0.318
        },
        {
          "hex": "#191919",
          "pct": 0.304
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Workflow of the Fed-ICL framework.",
    "page_link": "index.html#fed-icl",
    "copyright": "© 2025 Ruhan Wang, Zhiyong Wang, Chengkai Huang, Rui Wang, Tong Yu, Lina Yao, John C.S. Lui, Dongruo Zhou"
  },
  {
    "id": "flair",
    "name": "The architecture of FLAIR.",
    "title": "In-Context Adaptation to Concept Drift for Learned Database Operations",
    "year": 2025,
    "authors": "Jiaqi Zhu, Shaofeng Cai, Yanyan Shen, Gang Chen, Fang Deng, Beng Chin Ooi",
    "edition": "ICML 2025 · PMLR 267, pp. 79699–79726",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhu25b.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhu25b/zhu25b.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左侧根据数据和查询生成任务向量，底部先入先出队列提供上下文，右侧冻结的解码模块生成预测并更新记忆。",
    "function": "说明 FLAIR 怎样让任务向量结合近期输入与输出，应对数据库操作中的概念漂移。",
    "transfer": "改动历史窗口时保留输入和输出队列的次序，区分读出和写回路径。",
    "keywords": [
      "FLAIR",
      "上下文记忆",
      "概念漂移",
      "FIFO"
    ],
    "changes": "恢复自注意力和交叉注意力的多头路径、解码层的两条残差路线及预测回写。恢复感知机连接和冻结标志。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 300,
      "texts": 43,
      "drawio_edges": 73,
      "ppt_attached": 73,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/flair/thumb.png",
      "reference": "figures/flair/reference.png",
      "ppt": "figures/flair/ppt.png",
      "drawing": "figures/flair/drawio.png",
      "pptx": "figures/flair/flair.pptx",
      "drawio": "figures/flair/flair.drawio"
    },
    "palette": {
      "name": "浅绿表示自注意力，蓝紫色表示交叉注意力，浅黄色标记解码层",
      "roles": [
        {
          "hex": "#F5F5F5",
          "role": "两侧模块底色"
        },
        {
          "hex": "#FFF1CC",
          "role": "冻结的解码层"
        },
        {
          "hex": "#D9E7FB",
          "role": "层归一化"
        },
        {
          "hex": "#FEEFC6",
          "role": "感知机底色"
        },
        {
          "hex": "#B1D4EC",
          "role": "多头注意力"
        },
        {
          "hex": "#A1CFFF",
          "role": "前馈层"
        },
        {
          "hex": "#CCE4BE",
          "role": "自注意力"
        },
        {
          "hex": "#8AA7FF",
          "role": "交叉注意力"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 42.767
        },
        {
          "hex": "#F5F5F5",
          "pct": 25.338
        },
        {
          "hex": "#FFF1CC",
          "pct": 5.773
        },
        {
          "hex": "#D9E7FB",
          "pct": 3.734
        },
        {
          "hex": "#000000",
          "pct": 2.054
        },
        {
          "hex": "#FEEFC6",
          "pct": 1.397
        },
        {
          "hex": "#B1D4EC",
          "pct": 1.126
        },
        {
          "hex": "#A1CFFF",
          "pct": 1.089
        },
        {
          "hex": "#A1D0FF",
          "pct": 1.047
        },
        {
          "hex": "#CCE4BE",
          "pct": 0.898
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of FLAIR.",
    "page_link": "index.html#flair",
    "copyright": "© 2025 Jiaqi Zhu, Shaofeng Cai, Yanyan Shen, Gang Chen, Fang Deng, Beng Chin Ooi"
  },
  {
    "id": "flexible-gcn",
    "name": "A workflow illustration of a two-layer flexible GCN with a four-node graph G as input.",
    "title": "Nonparametric Teaching for Graph Property Learners",
    "year": 2025,
    "authors": "Chen Zhang, Weixin Bu, Zeyi Ren, Zhengwu Liu, Yik Chung Wu, Ngai Wong",
    "edition": "ICML 2025 · PMLR 267, pp. 74515–74539",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/zhang25d.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhang25d/zhang25d.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "第一层组合邻接矩阵的零次、一次和二次幂，第二层组合零次和一次幂，最后池化得到图表示。",
    "function": "说明四节点输入图在两层灵活图卷积网络中如何聚合特征并完成读出。",
    "transfer": "虚线为特征聚合，实线为权重。矩阵内仅保留原文示例数字。",
    "keywords": [
      "灵活图卷积",
      "邻接矩阵",
      "特征聚合",
      "图读出"
    ],
    "changes": "去除页眉线，重建六块矩阵、幂次与分层特征条，把聚合虚线绕到矩阵外。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 333,
      "texts": 109,
      "drawio_edges": 14,
      "ppt_attached": 14,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/flexible-gcn/thumb.png",
      "reference": "figures/flexible-gcn/reference.png",
      "ppt": "figures/flexible-gcn/ppt.png",
      "drawing": "figures/flexible-gcn/drawio.png",
      "pptx": "figures/flexible-gcn/flexible-gcn.pptx",
      "drawio": "figures/flexible-gcn/flexible-gcn.drawio"
    },
    "palette": {
      "name": "浅四色区分四个节点，深灰为矩阵非零项，蓝色为聚合和权重，黄色为读出",
      "roles": [
        {
          "hex": "#FAE4D5",
          "role": "节点一"
        },
        {
          "hex": "#E1EFD8",
          "role": "节点二"
        },
        {
          "hex": "#DDEAF6",
          "role": "节点三"
        },
        {
          "hex": "#FFF1CB",
          "role": "节点四"
        },
        {
          "hex": "#7E7E7E",
          "role": "矩阵非零项"
        },
        {
          "hex": "#4371C3",
          "role": "特征聚合及权重"
        },
        {
          "hex": "#FFBF00",
          "role": "读出结果"
        },
        {
          "hex": "#000000",
          "role": "数字和边框"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 58.349
        },
        {
          "hex": "#F5F5F5",
          "pct": 19.855
        },
        {
          "hex": "#000000",
          "pct": 2.871
        },
        {
          "hex": "#7E7E7E",
          "pct": 2.404
        },
        {
          "hex": "#FAE4D5",
          "pct": 2.113
        },
        {
          "hex": "#AEAAAA",
          "pct": 1.988
        },
        {
          "hex": "#E1EFD8",
          "pct": 1.949
        },
        {
          "hex": "#FFF1CB",
          "pct": 1.933
        },
        {
          "hex": "#DDEAF6",
          "pct": 1.502
        },
        {
          "hex": "#CFCDCD",
          "pct": 1.405
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "A workflow illustration of a two-layer flexible GCN with a four-node graph G as input.",
    "page_link": "index.html#flexible-gcn",
    "copyright": "© 2025 Chen Zhang, Weixin Bu, Zeyi Ren, Zhengwu Liu, Yik Chung Wu, Ngai Wong"
  },
  {
    "id": "fourtune",
    "name": "Overview of the FourTune framework.",
    "title": "FourTune: Towards Fully 4-Bit Efficient Post-Training for Diffusion Models",
    "year": 2026,
    "authors": "Bowen Xue, Zihan Min, Xingyang Li, Zhekai Zhang, Haocheng Xi, Lvmin Zhang, Maneesh Agrawala, Jun-Yan Zhu, Song Han, Yujun Lin, Muyang Li",
    "edition": "ICML 2026 · PMLR 306, pp. 143269–143281",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v306/xue26i.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v306/main/assets/xue26i/xue26i.pdf",
    "page": 4,
    "section": "FourTune framework, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "左侧是权重分解与量化。右侧三条路径中，实线朝右，反向传播的虚线朝左。灰底和蓝底对应两个融合核。",
    "function": "FourTune 将低比特计算、固定的高精度稳定器与可训练的低秩分支组合到同一框架。",
    "transfer": "先确定精度与更新状态，再改写每条分支。前向与反向线分别绑定，避免反向线遮挡数据流。",
    "keywords": [
      "FourTune",
      "低比特量化",
      "LoRA",
      "稳定器",
      "混合精度"
    ],
    "changes": "以圆角框替代梯形，train 和 fixed 标明原图火焰与雪花的含义。重排量化模块及正反向箭头。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 98,
      "texts": 37,
      "drawio_edges": 23,
      "ppt_attached": 23,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/fourtune/thumb.png",
      "reference": "figures/fourtune/reference.png",
      "ppt": "figures/fourtune/ppt.png",
      "drawing": "figures/fourtune/drawio.png",
      "pptx": "figures/fourtune/fourtune.pptx",
      "drawio": "figures/fourtune/fourtune.drawio"
    },
    "palette": {
      "name": "黄色为权重，蓝色为稳定器，红色为低秩分支，绿色为低比特运算",
      "roles": [
        {
          "hex": "#F9C200",
          "role": "原始权重"
        },
        {
          "hex": "#4D9CD5",
          "role": "稳定器"
        },
        {
          "hex": "#A21F34",
          "role": "低秩分支"
        },
        {
          "hex": "#76B800",
          "role": "量化权重"
        },
        {
          "hex": "#8B8B8B",
          "role": "量化"
        },
        {
          "hex": "#CDEFF1",
          "role": "第二个融合核"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 32.7
        },
        {
          "hex": "#CDEFF1",
          "pct": 22.034
        },
        {
          "hex": "#E1E1E1",
          "pct": 20.605
        },
        {
          "hex": "#F9C200",
          "pct": 5.601
        },
        {
          "hex": "#4D9CD5",
          "pct": 4.453
        },
        {
          "hex": "#A21F34",
          "pct": 2.331
        },
        {
          "hex": "#8B8B8B",
          "pct": 1.987
        },
        {
          "hex": "#76B800",
          "pct": 1.976
        },
        {
          "hex": "#000000",
          "pct": 1.544
        },
        {
          "hex": "#7BBB0F",
          "pct": 1.022
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Overview of the FourTune framework.",
    "page_link": "index.html#fourtune",
    "copyright": "© 2026 Bowen Xue, Zihan Min, Xingyang Li, Zhekai Zhang, Haocheng Xi, Lvmin Zhang, Maneesh Agrawala, Jun-Yan Zhu, Song Han, Yujun Lin, Muyang Li"
  },
  {
    "id": "geo-block",
    "name": "Integrate geometry-aware modules into multimodal protein language models (PLMs).",
    "title": "Elucidating the Design Space of Multimodal Protein Language Models",
    "year": 2025,
    "authors": "Cheng-Yen Hsieh, Xinyou Wang, Daiheng Zhang, Dongyu Xue, Fei Ye, Shujian Huang, Zaixiang Zheng, Quanquan Gu",
    "edition": "ICML 2025 · PMLR 267, pp. 24156–24175",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/hsieh25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/hsieh25a/hsieh25a.pdf",
    "page": 6,
    "section": "PDF p. 6, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "三个输入依次为成对表征、结构表征与序列表征。中间的编码块重复 N 次，右侧给出三种输出。",
    "function": "展示多模态蛋白质语言模型怎样将结构注意力与 SeqStruct 注意力加入编码器。",
    "transfer": "核对成对表征的三维形状、结构和序列表征的二维形状，以及两路注意力向 SeqStruct 传递信息的方向。",
    "keywords": [
      "蛋白质语言模型",
      "结构注意力",
      "SeqStruct",
      "几何建模"
    ],
    "changes": "按出版页还原图注断词。重建输入和输出矩阵的逐格渐变、重复模块和双路连接，保留绿色与粉色在不同表征间的过渡。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 133,
      "texts": 20,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/geo-block/thumb.png",
      "reference": "figures/geo-block/reference.png",
      "ppt": "figures/geo-block/ppt.png",
      "drawing": "figures/geo-block/drawio.png",
      "pptx": "figures/geo-block/geo-block.pptx",
      "drawio": "figures/geo-block/geo-block.drawio"
    },
    "palette": {
      "name": "蓝紫为成对表征，绿色为结构表征，粉色为序列表征，蓝灰为信息流",
      "roles": [
        {
          "hex": "#F2F2F2",
          "role": "自注意力与两色过渡"
        },
        {
          "hex": "#D9EAD3",
          "role": "结构注意力"
        },
        {
          "hex": "#7798AB",
          "role": "表征传递"
        },
        {
          "hex": "#AAE296",
          "role": "结构表征"
        },
        {
          "hex": "#FBCAC5",
          "role": "序列表征"
        },
        {
          "hex": "#D0E1F7",
          "role": "成对表征"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 77.785
        },
        {
          "hex": "#F2F2F2",
          "pct": 2.77
        },
        {
          "hex": "#D9EAD3",
          "pct": 2.493
        },
        {
          "hex": "#000000",
          "pct": 0.323
        },
        {
          "hex": "#7798AB",
          "pct": 0.289
        },
        {
          "hex": "#AAE296",
          "pct": 0.237
        },
        {
          "hex": "#434343",
          "pct": 0.156
        },
        {
          "hex": "#545454",
          "pct": 0.155
        },
        {
          "hex": "#FEFEFE",
          "pct": 0.149
        },
        {
          "hex": "#F5F8F9",
          "pct": 0.132
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Integrate geometry-aware modules into multimodal protein language models (PLMs).",
    "page_link": "index.html#geo-block",
    "copyright": "© 2025 Cheng-Yen Hsieh, Xinyou Wang, Daiheng Zhang, Dongyu Xue, Fei Ye, Shujian Huang, Zaixiang Zheng, Quanquan Gu"
  },
  {
    "id": "gnn-plus",
    "name": "The architecture of GNN+.",
    "title": "Can Classic GNNs Be Strong Baselines for Graph-level Tasks? Simple Architectures Meet Excellence",
    "year": 2025,
    "authors": "Yuankai Luo, Lei Shi, Xiao-Ming Wu",
    "edition": "ICML 2025 · PMLR 267, pp. 41290–41310",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/luo25h.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/luo25h/luo25h.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "节点特征与位置编码相加后进入图层，边特征参与消息传递。右侧展开归一化、激活、两处残差和前馈网络。",
    "function": "展示 GNN+ 的节点输入、边特征和重复层，并展开一次层内更新。",
    "transfer": "调整消息模块后检查右侧两条残差的落点，左侧虚线标出展开范围。",
    "keywords": [
      "GNN+",
      "图神经网络",
      "消息传递",
      "残差连接"
    ],
    "changes": "重建位置编码曲线、层内文字和两条残差旁路，保持左侧的重复次数与右侧的层次关系。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 73,
      "texts": 18,
      "drawio_edges": 18,
      "ppt_attached": 18,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gnn-plus/thumb.png",
      "reference": "figures/gnn-plus/reference.png",
      "ppt": "figures/gnn-plus/ppt.png",
      "drawing": "figures/gnn-plus/drawio.png",
      "pptx": "figures/gnn-plus/gnn-plus.pptx",
      "drawio": "figures/gnn-plus/gnn-plus.drawio"
    },
    "palette": {
      "name": "绿色为图层及消息传递，蓝色为前馈网络，粉色和橙色区分节点与边特征",
      "roles": [
        {
          "hex": "#C5E7AB",
          "role": "GNN 层和消息传递"
        },
        {
          "hex": "#C1E4F7",
          "role": "前馈网络"
        },
        {
          "hex": "#FCE0DF",
          "role": "节点特征"
        },
        {
          "hex": "#FED2A3",
          "role": "边特征"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 51.845
        },
        {
          "hex": "#EDEDED",
          "pct": 9.016
        },
        {
          "hex": "#C5E7AB",
          "pct": 6.304
        },
        {
          "hex": "#E5E5E5",
          "pct": 4.588
        },
        {
          "hex": "#C1E4F7",
          "pct": 3.38
        },
        {
          "hex": "#FEFEFE",
          "pct": 1.079
        },
        {
          "hex": "#FCE0DF",
          "pct": 0.558
        },
        {
          "hex": "#FED2A3",
          "pct": 0.344
        },
        {
          "hex": "#EEEEEE",
          "pct": 0.313
        },
        {
          "hex": "#FDFDFD",
          "pct": 0.294
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The architecture of GNN+.",
    "page_link": "index.html#gnn-plus",
    "copyright": "© 2025 Yuankai Luo, Lei Shi, Xiao-Ming Wu"
  },
  {
    "id": "gpen",
    "name": "Framework of GPEN.",
    "title": "GPEN: Global Position Encoding Network for Enhanced Subgraph Representation Learning",
    "year": 2025,
    "authors": "Nannan Wu, Yuming Huang, Yiming Zhao, Jie Chen, Wenjun Wang",
    "edition": "ICML 2025 · PMLR 267, pp. 67326–67341",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/wu25l.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/wu25l/wu25l.pdf",
    "page": 3,
    "section": "PDF p. 3, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "从左侧的图 G 和子图 S 开始。树给每个节点补充位置编码。可选的扰动步骤从所选节点中保留树上的最大连通分量 D、E。中间三行分别以 C、D、E 为目标，将目标节点与相邻节点的表示作比较并聚合。右端把节点表示汇总为子图表示，交给 MLP 预测。",
    "function": "展示 GPEN 如何用树编码节点的全局位置，再结合子图边界处的邻居差分，生成用于预测子图标签的表示。",
    "transfer": "先看左侧的原始特征和位置特征如何拼接，再按红点查中间三行。每个邻居对应一行差分向量，最后用两个竖排列展示原子图与扰动后子图的表示。",
    "keywords": [
      "GPEN",
      "全局位置编码",
      "子图表示学习",
      "边界感知卷积",
      "图神经网络"
    ],
    "changes": "移除采集时混入的页眉，重排断裂的标题和下标，把竖排卷积与分类标签改成横排。用可编辑的多边形重画邻域虚线，重新布置选择箭头并补入来源。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 624,
      "texts": 153,
      "drawio_edges": 97,
      "ppt_attached": 97,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gpen/thumb.png",
      "reference": "figures/gpen/reference.png",
      "ppt": "figures/gpen/ppt.png",
      "drawing": "figures/gpen/drawio.png",
      "pptx": "figures/gpen/gpen.pptx",
      "drawio": "figures/gpen/gpen.drawio"
    },
    "palette": {
      "name": "蓝色为子图节点及阶段箭头，绿色标示树的位置编码和选出的连通分量，深红色为当前目标节点，浅蓝和浅橙色分别表示邻居向量和差分向量",
      "roles": [
        {
          "hex": "#ECF3FA",
          "role": "选中节点的邻域"
        },
        {
          "hex": "#5B9AD4",
          "role": "子图节点和阶段箭头"
        },
        {
          "hex": "#FBE4D6",
          "role": "差分向量"
        },
        {
          "hex": "#BCD6ED",
          "role": "邻居表示"
        },
        {
          "hex": "#FF0000",
          "role": "目标节点向量与子图轮廓"
        },
        {
          "hex": "#F4B183",
          "role": "子图表示分量"
        },
        {
          "hex": "#A8D18E",
          "role": "位置向量"
        },
        {
          "hex": "#FF5656",
          "role": "聚合后向量分量"
        },
        {
          "hex": "#213F59",
          "role": "图边和矩阵边框"
        },
        {
          "hex": "#BF0000",
          "role": "目标节点"
        },
        {
          "hex": "#A5A5A5",
          "role": "原始特征"
        },
        {
          "hex": "#000000",
          "role": "文字和符号"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 81.049
        },
        {
          "hex": "#ECF3FA",
          "pct": 1.465
        },
        {
          "hex": "#213F59",
          "pct": 1.335
        },
        {
          "hex": "#D4D4D4",
          "pct": 0.954
        },
        {
          "hex": "#5B9AD4",
          "pct": 0.901
        },
        {
          "hex": "#000000",
          "pct": 0.797
        },
        {
          "hex": "#FBE4D6",
          "pct": 0.606
        },
        {
          "hex": "#BCD6ED",
          "pct": 0.472
        },
        {
          "hex": "#FF0000",
          "pct": 0.468
        },
        {
          "hex": "#F3F8FC",
          "pct": 0.425
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Framework of GPEN.",
    "page_link": "index.html#gpen",
    "copyright": "© 2025 Nannan Wu, Yuming Huang, Yiming Zhao, Jie Chen, Wenjun Wang"
  },
  {
    "id": "gptaq",
    "name": "Calibration pipeline in the symmetric way (GPTQ) and the asymmetric way (GPTAQ).",
    "title": "GPTAQ: Efficient Finetuning-Free Quantization for Asymmetric Calibration",
    "year": 2025,
    "authors": "Yuhang Li, Ruokai Yin, Donghyun Lee, Shiting Xiao, Priyadarshini Panda",
    "edition": "ICML 2025 · PMLR 267, pp. 36690–36706",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/li25dn.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/li25dn/li25dn.pdf",
    "page": 1,
    "section": "PDF p. 1, Fig. 1",
    "figure": "1",
    "type": "算法机制图",
    "layout": "上半图的两项使用相同输入 X。下半图沿斜线把全精度输入接入第二层，目标式右项使用带波浪号的 X。",
    "function": "对比 GPTQ 的对称校准与 GPTAQ 的非对称校准，说明全精度参考输入如何改变第二层校准目标。",
    "transfer": "按层对齐两种校准过程，保留一条独立参考支路，并把输入差异写入对应目标式。",
    "keywords": [
      "GPTAQ",
      "GPTQ",
      "非对称校准",
      "权重量化",
      "全精度参考"
    ],
    "changes": "将范数竖线、权重帽号和输入波浪号拆成可编辑形状。增加下方公式到边框的间距，并将斜向参考路径接到第二层。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 73,
      "texts": 32,
      "drawio_edges": 10,
      "ppt_attached": 10,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/gptaq/thumb.png",
      "reference": "figures/gptaq/reference.png",
      "ppt": "figures/gptaq/ppt.png",
      "drawing": "figures/gptaq/drawio.png",
      "pptx": "figures/gptaq/gptaq.pptx",
      "drawio": "figures/gptaq/gptaq.drawio"
    },
    "palette": {
      "name": "黄色标记已量化层，绿色标记校准层，浅绿标记未量化层",
      "roles": [
        {
          "hex": "#F8E71E",
          "role": "已量化层"
        },
        {
          "hex": "#57C294",
          "role": "校准层"
        },
        {
          "hex": "#CDEDDF",
          "role": "全精度层"
        },
        {
          "hex": "#000000",
          "role": "校准目标与输入路径"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.642
        },
        {
          "hex": "#CDEDDF",
          "pct": 7.748
        },
        {
          "hex": "#F8E71E",
          "pct": 3.166
        },
        {
          "hex": "#57C294",
          "pct": 3.128
        },
        {
          "hex": "#000000",
          "pct": 2.358
        },
        {
          "hex": "#2B4719",
          "pct": 0.5
        },
        {
          "hex": "#213E58",
          "pct": 0.22
        },
        {
          "hex": "#E2E6E0",
          "pct": 0.11
        },
        {
          "hex": "#385227",
          "pct": 0.11
        },
        {
          "hex": "#AAB5A3",
          "pct": 0.11
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Calibration pipeline in the symmetric way (GPTQ) and the asymmetric way (GPTAQ).",
    "page_link": "index.html#gptaq",
    "copyright": "© 2025 Yuhang Li, Ruokai Yin, Donghyun Lee, Shiting Xiao, Priyadarshini Panda"
  },
  {
    "id": "graph-world",
    "name": "Framework of GWM.",
    "title": "Graph World Model",
    "year": 2025,
    "authors": "Tao Feng, Yexin Wu, Guanyu Lin, Jiaxuan You",
    "edition": "ICML 2025 · PMLR 267, pp. 16931–16955",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/feng25p.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/feng25p/feng25p.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "上排把图像和表格转成文本，聚合目标节点后构成提示。下排先编码各模态，再聚合嵌入并投影。两排都在右侧加入动作，用扩散模型或语言模型预测下一状态。",
    "function": "对比图世界模型 GWM 中两种多模态状态表示，以及图上的信息怎样与动作一起用于预测下一状态。",
    "transfer": "将共同的状态图与预测头上下对齐。用圆和矩形区分目标节点与节点嵌入，在两排之间保留相同的颜色含义。",
    "keywords": [
      "GWM",
      "图世界模型",
      "多模态",
      "消息传递",
      "多跳聚合",
      "状态预测"
    ],
    "changes": "去除采集图上方的页眉，重画图像、文本和表格图标，重新排布变量、求和上下限与图例，保留两套聚合公式和路径。原图注中的 GFM 与 GWM 拼写均按原文保留。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 338,
      "texts": 148,
      "drawio_edges": 54,
      "ppt_attached": 54,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/graph-world/thumb.png",
      "reference": "figures/graph-world/reference.png",
      "ppt": "figures/graph-world/ppt.png",
      "drawing": "figures/graph-world/drawio.png",
      "pptx": "figures/graph-world/graph-world.pptx",
      "drawio": "figures/graph-world/graph-world.drawio"
    },
    "palette": {
      "name": "浅蓝表示当前状态，浅红表示目标，橙色表示聚合结果，灰色表示动作，浅绿和浅紫分别表示两种预测器及其输出",
      "roles": [
        {
          "hex": "#D9E7FB",
          "role": "当前状态节点"
        },
        {
          "hex": "#F5F5F5",
          "role": "动作节点和编码器"
        },
        {
          "hex": "#F7CDCC",
          "role": "目标节点及其嵌入"
        },
        {
          "hex": "#FFE6CC",
          "role": "聚合节点"
        },
        {
          "hex": "#D5E7D4",
          "role": "Stable Diffusion 与下一状态"
        },
        {
          "hex": "#E1D5E7",
          "role": "语言模型与下一状态"
        },
        {
          "hex": "#B9C7D3",
          "role": "图例边框"
        },
        {
          "hex": "#990000",
          "role": "两种建模方式"
        },
        {
          "hex": "#000000",
          "role": "图边与消息传递"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 75.806
        },
        {
          "hex": "#F5F5F5",
          "pct": 3.748
        },
        {
          "hex": "#000000",
          "pct": 2.845
        },
        {
          "hex": "#E1D5E7",
          "pct": 1.586
        },
        {
          "hex": "#D5E7D4",
          "pct": 1.407
        },
        {
          "hex": "#F7CDCC",
          "pct": 1.234
        },
        {
          "hex": "#EDEDED",
          "pct": 1.186
        },
        {
          "hex": "#D9E7FB",
          "pct": 0.976
        },
        {
          "hex": "#B9C7D3",
          "pct": 0.658
        },
        {
          "hex": "#333333",
          "pct": 0.341
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Framework of GWM.",
    "page_link": "index.html#graph-world",
    "copyright": "© 2025 Tao Feng, Yexin Wu, Guanyu Lin, Jiaxuan You"
  },
  {
    "id": "hi-patch",
    "name": "The model framework of Hi-Patch.",
    "title": "Hi-Patch: Hierarchical Patch GNN for Irregular Multivariate Time Series",
    "year": 2025,
    "authors": "Yicheng Luo, Bowen Zhang, Zhen Liu, Qianli Ma",
    "edition": "ICML 2025 · PMLR 267, pp. 41494–41519",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/luo25r.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/luo25r/luo25r.pdf",
    "page": 4,
    "section": "PDF p. 4, Fig. 2",
    "figure": "2",
    "type": "模型结构图",
    "layout": "三种变量先在四个时间片内更新，再逐层汇聚到每种变量的嵌入，交给任务解码器做预测或分类。",
    "function": "展示 Hi-Patch 怎样把不规则多变量观测编码为分层时间片图。",
    "transfer": "时间窗示意为 0 至 40 秒，每片 10 秒。时序点用于解释切片，不能用来恢复数值。",
    "keywords": [
      "Hi-Patch",
      "不规则时序",
      "图神经网络",
      "层次聚合"
    ],
    "changes": "用可编辑折线示意输入和预测，重建三个尺度的图节点、片间更新及聚合路径。弧线改为直线或折线。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 636,
      "texts": 107,
      "drawio_edges": 171,
      "ppt_attached": 171,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/hi-patch/thumb.png",
      "reference": "figures/hi-patch/reference.png",
      "ppt": "figures/hi-patch/ppt.png",
      "drawing": "figures/hi-patch/drawio.png",
      "pptx": "figures/hi-patch/hi-patch.pptx",
      "drawio": "figures/hi-patch/hi-patch.drawio"
    },
    "palette": {
      "name": "蓝色为片内图层，粉色为片间图层，黄虚线为更新，紫色为聚合",
      "roles": [
        {
          "hex": "#F1E1E4",
          "role": "片间图层"
        },
        {
          "hex": "#D9F1FA",
          "role": "片内图层"
        },
        {
          "hex": "#D9ECCF",
          "role": "原始时序"
        },
        {
          "hex": "#DADEEF",
          "role": "任务解码器"
        },
        {
          "hex": "#000000",
          "role": "层间数据流与文字"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 74.761
        },
        {
          "hex": "#F1E1E4",
          "pct": 4.0
        },
        {
          "hex": "#D9F1FA",
          "pct": 3.103
        },
        {
          "hex": "#D9ECCF",
          "pct": 1.01
        },
        {
          "hex": "#E8E9F5",
          "pct": 0.97
        },
        {
          "hex": "#DADEEF",
          "pct": 0.8
        },
        {
          "hex": "#D9CEE0",
          "pct": 0.737
        },
        {
          "hex": "#000000",
          "pct": 0.722
        },
        {
          "hex": "#CDD6EB",
          "pct": 0.72
        },
        {
          "hex": "#EAE9E0",
          "pct": 0.609
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "The model framework of Hi-Patch.",
    "page_link": "index.html#hi-patch",
    "copyright": "© 2025 Yicheng Luo, Bowen Zhang, Zhen Liu, Qianli Ma"
  },
  {
    "id": "hyper-decoder",
    "name": "Diagram of the Hyper-Transformer Decoder (HD).",
    "title": "Hyper-Transforming Latent Diffusion Models",
    "year": 2025,
    "authors": "Ignacio Peis, Batuhan Koyuncu, Isabel Valera, Jes Frellsen",
    "edition": "ICML 2025 · PMLR 267, pp. 48714–48733",
    "venue": "ICML",
    "url": "https://proceedings.mlr.press/v267/peis25a.html",
    "pdf": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/peis25a/peis25a.pdf",
    "page": 5,
    "section": "PDF p. 5, Fig. 3",
    "figure": "3",
    "type": "模型结构图",
    "layout": "编码器处理潜变量词元，解码器通过交叉注意力得到分组权重，再结合可学习模板恢复权重矩阵。",
    "function": "说明 Hyper-Transformer 解码器如何根据潜变量生成权重矩阵。",
    "transfer": "注意输入分组权重、输出分组权重、模板与全局偏置的区别。",
    "keywords": [
      "Hyper-Transformer",
      "潜扩散",
      "分组权重",
      "权重重构"
    ],
    "changes": "恢复分词、分组权重及模板公式和图注，重建线框立方体和平行传递路径。补充出处与许可。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://proceedings.mlr.press/pmlr-license-agreement.pdf",
    "objects": {
      "nodes": 272,
      "texts": 54,
      "drawio_edges": 73,
      "ppt_attached": 73,
      "ppt_free": 0,
      "images": 0
    },
    "files": {
      "thumb": "figures/hyper-decoder/thumb.png",
      "reference": "figures/hyper-decoder/reference.png",
      "ppt": "figures/hyper-decoder/ppt.png",
      "drawing": "figures/hyper-decoder/drawio.png",
      "pptx": "figures/hyper-decoder/hyper-decoder.pptx",
      "drawio": "figures/hyper-decoder/hyper-decoder.drawio"
    },
    "palette": {
      "name": "浅蓝为潜变量或权重，浅橙为分词投影，灰色为变换模块",
      "roles": [
        {
          "hex": "#F2F2F2",
          "role": "编码及重建模块"
        },
        {
          "hex": "#CFE2F2",
          "role": "权重和潜变量"
        },
        {
          "hex": "#FFE6D4",
          "role": "分词投影"
        },
        {
          "hex": "#000000",
          "role": "参数标注及箭头"
        }
      ],
      "top_pixels": [
        {
          "hex": "#FFFFFF",
          "pct": 68.889
        },
        {
          "hex": "#F2F2F2",
          "pct": 23.628
        },
        {
          "hex": "#000000",
          "pct": 1.171
        },
        {
          "hex": "#CFE2F2",
          "pct": 0.997
        },
        {
          "hex": "#1A1A1A",
          "pct": 0.693
        },
        {
          "hex": "#FFE6D4",
          "pct": 0.679
        },
        {
          "hex": "#7E7E7E",
          "pct": 0.076
        },
        {
          "hex": "#A6A6A6",
          "pct": 0.07
        },
        {
          "hex": "#E3E3E3",
          "pct": 0.067
        },
        {
          "hex": "#F0F0F0",
          "pct": 0.063
        }
      ],
      "measurement": "按完整原图（含白底）统计像素最多的十个精确 RGB 值。角色色按两份可编辑文件核对。"
    },
    "caption_title": "Diagram of the Hyper-Transformer Decoder (HD).",
    "page_link": "index.html#hyper-decoder",
    "copyright": "© 2025 Ignacio Peis, Batuhan Koyuncu, Isabel Valera, Jes Frellsen"
  }
];
