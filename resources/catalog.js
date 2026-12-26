window.PAPERFIG_RESOURCES = [
  {
    "id": "parallel-fusion",
    "kind": "template",
    "name": "多分支融合",
    "group": "并行与融合",
    "description": "三路特征独立处理，汇合后生成一个输出。",
    "tags": [
      "多模态",
      "并行分支",
      "分支汇合",
      "fusion"
    ],
    "colors": [
      "#A5E1D4",
      "#BBDCF6",
      "#D6CDF4",
      "#FFE0A0",
      "#D0E9BA",
      "#395467"
    ]
  },
  {
    "id": "research-stages",
    "kind": "template",
    "name": "三阶段技术路线",
    "group": "技术路线",
    "description": "按数据准备、方法构建、评估三个阶段排列研究任务。",
    "tags": [
      "技术路线图",
      "流程图",
      "阶段",
      "workflow",
      "pipeline"
    ],
    "colors": [
      "#BBDCF6",
      "#A5E1D4",
      "#FFE0A0",
      "#395467"
    ]
  },
  {
    "id": "feedback-loop",
    "kind": "template",
    "name": "迭代优化闭环",
    "group": "循环与反馈",
    "description": "主流程沿水平方向排列，虚线反馈支路返回待更新模块。",
    "tags": [
      "训练流程图",
      "迭代",
      "奖励",
      "反馈",
      "optimizer",
      "feedback"
    ],
    "colors": [
      "#BBDCF6",
      "#A5E1D4",
      "#D6CDF4",
      "#FFE0A0",
      "#F6C4B8",
      "#395467"
    ]
  },
  {
    "id": "paired-paths",
    "kind": "template",
    "name": "双路径对照",
    "group": "模型架构",
    "description": "两个分区共用对齐基线，突出新增模块和路径差别。",
    "tags": [
      "对比",
      "基线",
      "改进",
      "架构变体",
      "baseline",
      "proposed"
    ],
    "colors": [
      "#BBDCF6",
      "#A5E1D4",
      "#D6CDF4",
      "#FFE0A0",
      "#395467"
    ]
  },
  {
    "id": "encoder-decoder",
    "kind": "template",
    "name": "编码器与解码器",
    "group": "模型架构",
    "description": "分层编码、瓶颈表示和逐层解码，保留两条跳跃连接。",
    "tags": [
      "模型结构图",
      "U形",
      "网络",
      "跳连",
      "编码器",
      "解码器",
      "unet",
      "skip"
    ],
    "colors": [
      "#BBDCF6",
      "#FFE0A0",
      "#A5E1D4",
      "#395467"
    ]
  },
  {
    "id": "layered-system",
    "kind": "template",
    "name": "分层系统架构",
    "group": "系统架构",
    "description": "三个层级分区容纳数据、服务和应用模块。",
    "tags": [
      "分层架构",
      "系统架构图",
      "数据库",
      "模块交互",
      "system",
      "layers"
    ],
    "colors": [
      "#D6CDF4",
      "#A5E1D4",
      "#BBDCF6",
      "#395467"
    ]
  },
  {
    "id": "pipeline-timing",
    "kind": "component",
    "name": "分层流水线时序",
    "group": "论文组件",
    "description": "用颜色区分时间步，实线表示本地传递，虚线表示跨工作进程通信。",
    "tags": [
      "CoMeT",
      "时序",
      "并行",
      "分布式",
      "计算",
      "分块",
      "pipeline",
      "parallelism",
      "timestamp",
      "worker"
    ],
    "origin": {
      "figure_id": "comet-parallel",
      "object_ids": [
        "level0",
        "c0-level0",
        "c1-level0",
        "c0-level0-to-c1-level0",
        "c2-level0",
        "c1-level0-to-c2-level0",
        "c3-level0",
        "c2-level0-to-c3-level0",
        "level1",
        "c0-level1",
        "c0-level0-to-c0-level1",
        "c1-level1",
        "c0-level1-to-c1-level1",
        "c1-level0-to-c1-level1",
        "c2-level1",
        "c1-level1-to-c2-level1",
        "c2-level0-to-c2-level1",
        "c3-level1",
        "c2-level1-to-c3-level1",
        "c3-level0-to-c3-level1",
        "level2",
        "c0-level2",
        "c0-level1-to-c0-level2",
        "c1-level2",
        "c0-level2-to-c1-level2",
        "c1-level1-to-c1-level2",
        "c2-level2",
        "c1-level2-to-c2-level2",
        "c2-level1-to-c2-level2",
        "c3-level2",
        "c2-level2-to-c3-level2",
        "c3-level1-to-c3-level2",
        "c0-name",
        "c1-name",
        "c2-name",
        "c3-name",
        "worker0",
        "worker1"
      ],
      "changes": "截取前三层和前四个分块，保留跨进程通信的虚线，将工作进程名放在分块下方。"
    },
    "colors": [
      "#EDE2BD",
      "#93ACCD",
      "#F6CDCC",
      "#DFAE36",
      "#ECF2F6",
      "#253746"
    ]
  },
  {
    "id": "attention-bypass",
    "kind": "component",
    "name": "交叉注意力旁路",
    "group": "论文组件",
    "description": "保留路由器到前馈层的直达路径，虚线框标出跳过的交叉注意力层。",
    "tags": [
      "Cat-MoD",
      "catmod",
      "旁路",
      "router",
      "bypass",
      "跳层",
      "cross",
      "attention",
      "FFN",
      "自注意力"
    ],
    "origin": {
      "figure_id": "catmod",
      "object_ids": [
        "b-ffn",
        "b-cross",
        "b-router",
        "b-self",
        "turn-one",
        "turn-two",
        "b-self-to-b-router",
        "b-router-to-turn-one",
        "turn-one-to-turn-two"
      ],
      "changes": "提取路径 B，移除词元行，简化转折点，用虚线框标记未启用的交叉注意力层。"
    },
    "colors": [
      "#F6DADA",
      "#EEEBE1",
      "#C5DFB4",
      "#F8E3CA",
      "#253746",
      "#64645F",
      "#282C33",
      "#93948D"
    ]
  },
  {
    "id": "draft-verification",
    "kind": "component",
    "name": "草稿词元验证",
    "group": "论文组件",
    "description": "四个候选位置逐一对齐，勾号和叉号分别标记接受与拒绝。",
    "tags": [
      "EDD",
      "推测解码",
      "草稿模型",
      "验证",
      "接受",
      "拒绝",
      "speculative",
      "decoding",
      "draft",
      "token"
    ],
    "origin": {
      "figure_id": "edd",
      "object_ids": [
        "verify",
        "verify-label",
        "accept2",
        "verify2",
        "accept3",
        "verify3",
        "accept4",
        "verify4",
        "accept5",
        "verify5"
      ],
      "changes": "提取验证行和对应的四个判定标记，将被拒绝位置的斜杠改成短横线，保留原始顺序和颜色。"
    },
    "colors": [
      "#47AE53",
      "#FAE0D5",
      "#F44135",
      "#000000",
      "#253746",
      "#8799A5"
    ]
  },
  {
    "id": "interleaved-context",
    "kind": "component",
    "name": "语音与译文交错输入",
    "group": "论文组件",
    "description": "两段语音特征之间插入上一段译文，组成语言模型的输入。",
    "tags": [
      "HPO",
      "语音",
      "翻译",
      "多模态",
      "上下文",
      "拼接",
      "streaming",
      "speech",
      "translation",
      "interleaved"
    ],
    "origin": {
      "figure_id": "hpo",
      "object_ids": [
        "lm",
        "history1",
        "last",
        "history2",
        "feature1",
        "feature1-to-history1",
        "feature2",
        "feature2-to-history2"
      ],
      "changes": "提取语言模型及上下文输入区，保留两个特征的来源箭头，将下方特征与各自输入列对齐。"
    },
    "colors": [
      "#B4E5A1",
      "#61CAF3",
      "#F2AA84",
      "#253746"
    ]
  },
  {
    "id": "judge-verdict",
    "kind": "component",
    "name": "多模型评审打分",
    "group": "论文组件",
    "description": "两位评审分别作出判断，再将判断映射为数值分数。",
    "tags": [
      "UQLM",
      "多模型",
      "评审",
      "评分",
      "LLM",
      "judge",
      "verifier",
      "verdict",
      "打分"
    ],
    "origin": {
      "figure_id": "uqlm",
      "object_ids": [
        "judgments",
        "scores",
        "judge1",
        "verdict1",
        "score1",
        "judge1-to-verdict1",
        "verdict1-to-score1",
        "judge2",
        "verdict2",
        "score2",
        "judge2-to-verdict2",
        "verdict2-to-score2"
      ],
      "changes": "抽取前两位评审、判断和分值，去除装饰及聚合分数，保留两路原始示例。"
    },
    "colors": [
      "#F1FAFE",
      "#253746",
      "#282C33",
      "#101114",
      "#626667"
    ]
  },
  {
    "id": "reward-verifier",
    "kind": "component",
    "name": "回答验证与奖励",
    "group": "论文组件",
    "description": "用两叠卡片表示多份回答和对应奖励，中间保留独立的验证器。",
    "tags": [
      "RIFL",
      "评估",
      "奖励塑形",
      "强化学习",
      "verifier",
      "reward",
      "design",
      "response",
      "RL"
    ],
    "origin": {
      "figure_id": "rifl",
      "object_ids": [
        "response-back2",
        "response-back1",
        "response",
        "reward-back2",
        "reward-back1",
        "reward-title",
        "reward",
        "verifier",
        "response-to-verifier",
        "verifier-to-reward"
      ],
      "changes": "提取回答、验证和奖励三组对象，合并奖励标题与卡片，省略特定样例的评分条件。"
    },
    "colors": [
      "#FFF2CC",
      "#EEEEEE",
      "#000000",
      "#253746",
      "#75848D"
    ]
  },
  {
    "id": "pairwise-similarity",
    "kind": "component",
    "name": "候选回答相似度",
    "group": "论文组件",
    "description": "每行固定同一个参考回答，右侧依次放入不同候选回答。",
    "tags": [
      "UQLM",
      "黑盒",
      "成对比较",
      "语义相似度",
      "匹配",
      "pairwise",
      "similarity",
      "black",
      "box"
    ],
    "origin": {
      "figure_id": "uqlm-black",
      "object_ids": [
        "pairs",
        "pair0-op",
        "pair0-ref",
        "pair0-sep",
        "pair0-alt",
        "pair0-close",
        "pair1-op",
        "pair1-ref",
        "pair1-sep",
        "pair1-alt",
        "pair1-close",
        "pair2-op",
        "pair2-ref",
        "pair2-sep",
        "pair2-alt",
        "pair2-close"
      ],
      "changes": "提取三组逐对比较的输入，保留参考回答和候选回答，移除省略号与总置信度。"
    },
    "colors": [
      "#F1FAFE",
      "#000000",
      "#282C33",
      "#8496A1",
      "#808080"
    ]
  },
  {
    "id": "token-probabilities",
    "kind": "component",
    "name": "逐词元概率标注",
    "group": "论文组件",
    "description": "用箭头将每个词元对应到生成概率，单独突出低概率位置。",
    "tags": [
      "UQLM",
      "白盒",
      "token",
      "probability",
      "probabilities",
      "置信度",
      "低概率",
      "white",
      "box"
    ],
    "origin": {
      "figure_id": "uqlm-white",
      "object_ids": [
        "distribution",
        "token0",
        "prob0",
        "token0-to-prob0",
        "token1",
        "prob1",
        "token1-to-prob1",
        "token2",
        "prob2",
        "token2-to-prob2",
        "token3",
        "prob3",
        "token3-to-prob3"
      ],
      "changes": "保留原图中的示例生成文本和概率，增加概率底色并加深文字。示例为模型输出，不作事实陈述。"
    },
    "colors": [
      "#DBF6E4",
      "#FFDED7",
      "#000000",
      "#282C33",
      "#17643A",
      "#932C22",
      "#8496A1",
      "#253746"
    ]
  },
  {
    "id": "feature-stack",
    "kind": "component",
    "name": "多通道特征图",
    "group": "张量与矩阵",
    "description": "三张错位叠放的特征平面。",
    "tags": [
      "特征层",
      "张量",
      "feature",
      "maps"
    ],
    "colors": [
      "#D6CDF4",
      "#BBDCF6",
      "#A5E1D4",
      "#4D9A94",
      "#395467"
    ]
  },
  {
    "id": "token-strip",
    "kind": "component",
    "name": "词元序列",
    "group": "张量与矩阵",
    "description": "七个可独立编辑的词元，包含起止标记。",
    "tags": [
      "语言模型",
      "文本",
      "token",
      "embedding"
    ],
    "colors": [
      "#FFE0A0",
      "#BBDCF6",
      "#395467"
    ]
  },
  {
    "id": "attention-grid",
    "kind": "component",
    "name": "注意力矩阵",
    "group": "张量与矩阵",
    "description": "六行六列独立色块，按位置调整权重颜色。",
    "tags": [
      "attention",
      "matrix",
      "热力格"
    ],
    "colors": [
      "#397787",
      "#EEF2F6",
      "#72B6B2",
      "#B9E2DC",
      "#E2F3F0",
      "#395467"
    ]
  },
  {
    "id": "patch-grid",
    "kind": "component",
    "name": "图像分块",
    "group": "张量与矩阵",
    "description": "四乘四图像块与一组可变序列。",
    "tags": [
      "视觉",
      "patch",
      "token",
      "ViT"
    ],
    "colors": [
      "#BBDCF6",
      "#D6CDF4",
      "#A5E1D4",
      "#FFE0A0",
      "#395467"
    ]
  },
  {
    "id": "graph-network",
    "kind": "component",
    "name": "图网络",
    "group": "网络与计算",
    "description": "七个节点和九条双端连接线。",
    "tags": [
      "图神经网络",
      "节点",
      "GNN",
      "节点关系"
    ],
    "colors": [
      "#A5E1D4",
      "#BBDCF6",
      "#FFE0A0",
      "#395467"
    ]
  },
  {
    "id": "neural-layers",
    "kind": "component",
    "name": "全连接网络",
    "group": "网络与计算",
    "description": "输入层、隐层和输出层的全连接结构。",
    "tags": [
      "MLP",
      "多层感知机",
      "neurons",
      "神经元"
    ],
    "colors": [
      "#BBDCF6",
      "#A5E1D4",
      "#FFE0A0",
      "#395467"
    ]
  },
  {
    "id": "residual-block",
    "kind": "component",
    "name": "残差连接",
    "group": "网络与计算",
    "description": "主干变换与直连支路在加法节点汇合。",
    "tags": [
      "residual",
      "skip",
      "跳接",
      "旁路"
    ],
    "colors": [
      "#BBDCF6",
      "#A5E1D4",
      "#FFE0A0",
      "#395467"
    ]
  },
  {
    "id": "operator-set",
    "kind": "component",
    "name": "运算符组",
    "group": "网络与计算",
    "description": "加法、乘法、拼接和求和四种运算节点。",
    "tags": [
      "加法",
      "乘法",
      "拼接",
      "算子",
      "operator"
    ],
    "colors": [
      "#A5E1D4",
      "#BBDCF6",
      "#FFE0A0",
      "#D6CDF4",
      "#395467"
    ]
  },
  {
    "id": "queue",
    "kind": "component",
    "name": "缓存队列",
    "group": "存储与路由",
    "description": "四个队列位置和两端读写节点。",
    "tags": [
      "FIFO",
      "memory",
      "缓存",
      "存储"
    ],
    "colors": [
      "#A5E1D4",
      "#BBDCF6",
      "#FFE0A0",
      "#395467"
    ]
  },
  {
    "id": "data-store",
    "kind": "component",
    "name": "数据库",
    "group": "存储与路由",
    "description": "一对可独立替换标签的数据存储单元。",
    "tags": [
      "database",
      "dataset",
      "数据集",
      "storage"
    ],
    "colors": [
      "#BBDCF6",
      "#A5E1D4",
      "#395467"
    ]
  },
  {
    "id": "routing-split",
    "kind": "component",
    "name": "条件路由",
    "group": "存储与路由",
    "description": "判断节点和上下两路输出。",
    "tags": [
      "gate",
      "路由",
      "选择",
      "分流",
      "条件",
      "decision"
    ],
    "colors": [
      "#FFE0A0",
      "#A5E1D4",
      "#D6CDF4",
      "#395467"
    ]
  },
  {
    "id": "expert-mix",
    "kind": "component",
    "name": "专家路由",
    "group": "存储与路由",
    "description": "一个路由器连接三个并行专家模块。",
    "tags": [
      "MoE",
      "mixture",
      "of",
      "experts",
      "多专家"
    ],
    "colors": [
      "#FFE0A0",
      "#A5E1D4",
      "#BBDCF6",
      "#D6CDF4",
      "#395467"
    ]
  }
];
