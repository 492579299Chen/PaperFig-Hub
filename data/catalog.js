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
  }
];
