window.FIGURES = [
  {
    "id": "nha",
    "name": "NHA · 一个模型，多种层配置",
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
    "name": "UQLM · 多模型评审与汇总",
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
    "changes": "调整行距和支线路径，加深输出数字的绿色以提高对比度。draw.io 以菱形简化装饰星标。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf#page=1",
    "objects": {
      "nodes": 34,
      "texts": 22,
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
    "changes": "用统一字体重绘两条路径。虚线框和淡化模块保留，右侧旁路由四个相接的连接段组成，调整形状时可分别移动拐点。",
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
    "changes": "保留四组记忆、读出状态和跨块递推。数学上下标拆为可编辑文字，虚线间隔略有差异。",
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
    "changes": "保留 FIFO 的三幅快照。上标与下标分别可编辑，连接线指向最新写入的位置。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 59,
      "texts": 30,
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
    "changes": "保留全部 18 个层块和通信方向。底部进程分组用直角括线表示，PPT 和 draw.io 的虚线长度略有差异。",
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
    "changes": "字段与内容分别可编辑。保留原始缩写、样本数和阶段顺序，调整卡片内边距并增加署名。",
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
    "changes": "保留示例问答和成对相似度。draw.io 用菱形表示装饰星，分支转角经微调。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf#page=1",
    "objects": {
      "nodes": 37,
      "texts": 31,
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
    "changes": "保留原图中用于演示低置信度的错误回答及数值，draw.io 用菱形表示装饰星。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://www.jmlr.org/papers/volume27/25-1557/25-1557.pdf#page=1",
    "objects": {
      "nodes": 21,
      "texts": 16,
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
    "name": "EDD · 目标模型与草稿模型",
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
    "changes": "保留双栏层次、状态传递和词元次序。用可编辑下标和符号表示词元及判断。PPT 中同一层的多条竖箭头是独立线条。",
    "license": "CC BY 4.0",
    "license_link": "https://creativecommons.org/licenses/by/4.0/",
    "license_evidence": "https://aclanthology.org/faq/copyright/",
    "objects": {
      "nodes": 43,
      "texts": 38,
      "drawio_edges": 42,
      "ppt_attached": 1,
      "ppt_free": 41,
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
    "name": "Workflow of the evaluation process in each di-alogue turn of the dynamic interactions setting, starting with the student asking a concept-related question.",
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
    "caption_title": "Workflow of the evaluation process in each di-alogue turn of the dynamic interactions setting, starting with the student asking a concept-related question.",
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
  }
];
