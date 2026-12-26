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
  }
];
