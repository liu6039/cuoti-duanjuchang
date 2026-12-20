const ACT_TIMES = ["00:00—00:07", "00:07—00:15", "00:15—00:23", "00:23—00:30"];

const examples = {
  lenz: {
    form: {
      subject: "物理",
      style: "mystery",
      topic: "楞次定律：为什么感应电流总要“阻碍”磁通量变化？",
      confusion: "总把“阻碍磁通量变化”误记成“感应磁场总和原磁场相反”。"
    },
    play: {
      title: "《线圈里的不速之客》",
      subject: "物理",
      styleName: "悬疑推理",
      source: "预置剧目",
      topic: "楞次定律：感应电流的方向与磁通量变化",
      mnemonic: "闭合回路磁通变：增反减同定感应磁场，右手螺旋判电流；相对近远可来拒去留，阻碍变化不阻止。",
      acts: [
        {
          name: "冲突",
          subtitle: "午夜实验室",
          scene: "深夜物理实验室。条形磁铁的 N 极朝下，正靠近水平放置的闭合线圈。",
          visual: "聚光灯落在实验台上。磁铁尚未接触线圈，电流计指针却从 0 突然偏转；桌面特写里根本找不到电源。",
          lines: [
            { role: "磁铁侦探", text: "我没有碰你，电路里也没有电源。电流计，你为什么作证说来电了？" },
            { role: "电流计", text: "指针不撒谎。你靠近时，穿过线圈的磁通量正在增加。" },
            { role: "线圈", text: "不是“有你就有电”，是你让穿过去的磁通量变了，我才登场。" }
          ],
          anchor: "产生条件：闭合回路，且穿过回路的磁通量发生变化。磁铁静止在线圈旁时，磁通量不变，便没有感应电流。"
        },
        {
          name: "误会",
          subtitle: "矛盾口供",
          scene: "线索墙前钉着两张照片：N 极靠近、N 极远离。两张照片里，穿过线圈的原磁场都向下。",
          visual: "红色线索线把“原磁场向下”连到两张照片；线圈却只在“靠近”照片上写下“感应磁场向上”。",
          lines: [
            { role: "线圈", text: "我原来的口供是：原磁场向下，所以我的感应磁场永远向上，就要跟你相反！" },
            { role: "磁铁侦探", text: "那我远离时，原磁场仍向下。若你还向上，正在减少的向下磁通量，岂不少得更快？" },
            { role: "线圈", text: "口供有漏洞……我盯错对象了。" }
          ],
          anchor: "误区：感应磁场并非总和原磁场反向。它要阻碍的是“磁通量的变化”，不是简单反对原磁场。"
        },
        {
          name: "反转",
          subtitle: "双屏回放",
          scene: "证物回放室。左屏倒放“靠近”，右屏倒放“远离”，磁通量的增减被逐帧标记。",
          visual: "左屏：向下的箭头增多，线圈补出向上的感应磁场。右屏：向下的箭头减少，线圈补出向下的感应磁场。",
          lines: [
            { role: "真相旁白", text: "N 极靠近：向下磁通量增加，感应磁场向上；线圈近端为 N 极，排斥磁铁。N 极远离：向下磁通量减少，感应磁场向下；近端为 S 极，吸引磁铁。" },
            { role: "线圈", text: "你来，我拒；你走，我留。我阻碍的是变化，却不是让变化归零。" }
          ],
          anchor: "判向四步：定原磁通方向 → 判增加或减少 → 增反减同定感应磁场 → 右手螺旋定感应电流。阻碍不等于阻止。"
        },
        {
          name: "口诀",
          subtitle: "真相谢幕",
          scene: "实验室灯光亮起，线索墙合拢成幕布，只留下四个带方向的箭头。",
          visual: "“增、减”二字分别站在舞台两侧；线圈与磁铁鞠躬，右手螺旋的电流箭头绕成金色句号。",
          lines: [
            { role: "线圈", text: "谢幕词：闭合回路磁通变：增反减同定感应磁场，右手螺旋判电流；相对近远可来拒去留，阻碍变化不阻止。" },
            { role: "磁铁侦探", text: "“增反减同”只能先定感应磁场方向；要判线圈中的感应电流，还必须再用右手螺旋定则。" }
          ],
          anchor: "“增反减同”用于原磁场方向不变、穿过闭合回路的磁通量增减时判定感应磁场方向；“来拒去留”适用于磁铁与闭合线圈因相对靠近或远离而引起磁通量变化的情形，作用力阻碍相对运动，并非处处适用。"
        }
      ],
      quiz: {
        type: "choice",
        question: "条形磁铁的 S 极朝下，正竖直远离下方的水平闭合线圈。从上方俯视，线圈中的感应电流方向是什么？",
        options: ["顺时针", "逆时针", "无感应电流，因为磁铁正在远离", "先顺时针，后逆时针"],
        correct: 1,
        answerLabel: "B．逆时针",
        explanation: "S 极附近的磁场指向 S 极，因此穿过下方线圈的原磁场向上；S 极远离使向上的磁通量减少。“减同”只用于确定感应磁场向上，并不直接给出电流方向；再由右手螺旋定则，从上方看感应电流为逆时针。"
      }
    }
  },

  subjunctive: {
    form: {
      subject: "英语",
      style: "campus",
      topic: "英语虚拟语气：if 条件句与现在、过去、将来事实相反时怎么用？",
      confusion: "一看到 if 就机械套过去式，不会先判断假设针对现在、过去还是将来。"
    },
    play: {
      title: "《如果昨天有如果》",
      subject: "英语",
      styleName: "校园喜剧",
      source: "预置剧目",
      topic: "if 虚拟条件句：与现在、过去、将来事实相反",
      mnemonic: "现在假：did / were＋would do；过去假：had done＋would have done；将来假：did / were、should do 或 were to do＋would do。",
      acts: [
        {
          name: "冲突",
          subtitle: "幻想修补铺",
          scene: "放学后的英语教室。阿默举着作业本，上面写：If I have a time machine, I will hand in my homework on time.",
          visual: "黑板挂着“今日修理：不切实际的条件句”。一台纸箱做的时光机歪歪扭扭，同桌伸手戳了戳，纸箱当场塌下。",
          lines: [
            { role: "林老师", text: "你此刻真有时光机吗？" },
            { role: "阿默", text: "没有。只有一台漏风的纸箱。" },
            { role: "林老师", text: "那就别让 have 和 will 把幻想说得像真实条件。与现在相反，应说 If I had a time machine, I would hand in…" }
          ],
          anchor: "与现在事实相反：If + 主语 + did / were，主语 + would / could / might + 动词原形。此句用 had 与 would hand in。"
        },
        {
          name: "误会",
          subtitle: "过去式万能论",
          scene: "走廊“时间失物招领处”。阿默把昨天没复习、结果没考好的事情写成新的假设句。",
          visual: "阿默给所有动词统一贴上“过去式”标签；同桌举着“昨天”牌子追在后面，主句的 have passed 却已经坐上时光车。",
          lines: [
            { role: "阿默", text: "我懂了，if 后面见过去式就行：If I studied yesterday, I would have passed the exam." },
            { role: "同桌", text: "主句已经回到过去，if 从句却还在原地。按考场规则，昨天的“没复习”得用 had studied。" },
            { role: "阿默", text: "原来不是所有‘过去式’，都能替过去买单。" }
          ],
          anchor: "与过去事实相反：If + 主语 + had done，主语 + would / could / might + have done。应为 If I had studied…, I would have passed…。"
        },
        {
          name: "反转",
          subtitle: "时间剪辑室",
          scene: "黑板被分成“现在、过去、将来”三栏，阿默必须把三组台词卡送回正确的时间线。",
          visual: "现在栏亮起 did / were＋would do；过去栏亮起 had done＋would have done；将来栏亮起 did / were、should do 或 were to do＋would do。",
          lines: [
            { role: "林老师", text: "别一看见 if 就翻时态表。先问：它在和现在、过去，还是将来唱反调？" },
            { role: "阿默", text: "现在相反：If I were more careful, I would make fewer mistakes. 过去相反：If I had left earlier, I would have caught the bus." },
            { role: "同桌", text: "对将来不太可能发生的假设：If it should rain tomorrow, I would stay home. 也可说 If it rained tomorrow… 或 If it were to rain tomorrow…，主句都用 would do。" }
          ],
          anchor: "与现在相反：if＋did / were，主句用 would do；与过去相反：if＋had done，主句用 would have done；与将来相反：if＋did / were、should do 或 were to do，主句用 would do。三套形式按时间配对，不能混用。"
        },
        {
          name: "口诀",
          subtitle: "全班大合唱",
          scene: "下课铃前，三组结构卡排成三列；阿默拿纸箱时光机当指挥棒。",
          visual: "“现在、过去、将来”三块时间牌依次亮起，对应的从句卡与主句卡成对落下，节拍严丝合缝。",
          lines: [
            { role: "阿默", text: "现在假：did / were＋would do；过去假：had done＋would have done；将来假：did / were、should do 或 were to do＋would do。" },
            { role: "林老师", text: "这次别只唱得齐。下一句换了时间，看你们还能不能让从句和主句正确配对。" }
          ],
          anchor: "did 代表动词过去式，do 代表动词原形；were to 与 should 后都接动词原形。would 可按语义换成 could 或 might，但过去虚拟的主句仍用 would / could / might have done。"
        }
      ],
      quiz: {
        type: "choice",
        question: "事实是：我昨天没带伞，所以昨天淋湿了。要表达“如果我昨天带了伞，就不会淋湿了”，哪句最合适？",
        options: [
          "If I brought an umbrella yesterday, I would not get wet.",
          "If I had brought an umbrella yesterday, I would not have gotten wet.",
          "If I had brought an umbrella yesterday, I would not get wet.",
          "If I brought an umbrella yesterday, I would not have gotten wet."
        ],
        correct: 1,
        answerLabel: "B．If I had brought an umbrella yesterday, I would not have gotten wet.",
        explanation: "假设与过去事实相反，条件与结果都指向昨天：if 从句用 had brought，主句用 would not have gotten。先判断时间，再让从句和主句成对出现。"
      }
    }
  },

  derivative: {
    form: {
      subject: "数学",
      style: "wuxia",
      topic: "导数的几何意义：为什么 f′(x₀) 是曲线在该点的切线斜率？",
      confusion: "只会背公式，不明白割线为什么会变成切线，也不知道它和瞬时变化率的关系。"
    },
    play: {
      title: "《切线山庄的一招》",
      subject: "数学",
      styleName: "武侠江湖",
      source: "预置剧目",
      topic: "导数的几何意义：从割线斜率到切线斜率",
      mnemonic: "Q 靠 P，割转切；差商取有限极限，斜率即导数；尖点不可导，别把斜率写成 0。",
      acts: [
        {
          name: "冲突",
          subtitle: "一点问陡",
          scene: "切线山庄。少侠站在曲线峰 y=f(x) 的 P(x₀, f(x₀)) 处，要用一把直尺量出这一点的陡峭程度。",
          visual: "山道弯成函数曲线，少侠的尺子在 P 点悬空。舞台一侧写着：斜率 = 纵差 ÷ 横差，可“另一点”始终空缺。",
          lines: [
            { role: "少侠", text: "这条山路在 P 点究竟有多陡？" },
            { role: "守门人", text: "斜率要“纵差 ÷ 横差”。你只给一个点，我这把尺子可不会凭空变出另一个点。" },
            { role: "少侠", text: "可一点的陡劲儿，明明就摆在那里！" }
          ],
          anchor: "普通斜率需要两个点；曲线在某一点的方向，要用“无限逼近”的思想定义，而不是直接拿一个点做除法。"
        },
        {
          name: "误会",
          subtitle: "割线冒名",
          scene: "试剑台上，少侠另取 Q(x₀+Δx, f(x₀+Δx))，把直尺架在 P、Q 之间。",
          visual: "Q₁、Q₂ 先后落在曲线不同位置，直尺随之转动，算出的斜率也换了两次；P 点的切线仍在幕后未现身。",
          lines: [
            { role: "少侠", text: "我算 [f(x₀+Δx)-f(x₀)]/Δx，这便是 P 点切线斜率！" },
            { role: "守门人", text: "且慢。Q 换个位置，这个数就变；你量到的是割线 PQ，不一定是切线。" },
            { role: "Q", text: "我只是证人，不是答案本身。" }
          ],
          anchor: "差商是割线斜率，也是区间平均变化率；当 Q 未逼近 P 时，它通常只是 P 点切线斜率的近似值。"
        },
        {
          name: "反转",
          subtitle: "无限逼近",
          scene: "观心台上，Q 沿曲线一路向 P 靠近；每一帧都保留 Δx≠0，却让 Δx 无限趋近 0。",
          visual: "一连串割线像收招般缓缓转动，最终停在一条金色直线上；墙上公式中的 lim 被灯光点亮。",
          lines: [
            { role: "算师", text: "让 Q 沿曲线无限接近 P：Δx→0，但每一步 Δx≠0。别算一个静止的点，要看一列割线的极限。" },
            { role: "少侠", text: "原来不是把 0 塞进分母，而是让差商取极限！割线的极限位置，就是切线。" }
          ],
          anchor: "若该极限作为有限数存在，f′(x₀)=lim(Δx→0) [f(x₀+Δx)-f(x₀)]/Δx；它既是差商的极限，也是 P 点切线斜率 k。"
        },
        {
          name: "口诀",
          subtitle: "一招定格",
          scene: "口诀碑前，Q 的脚印由远及近，最后一个脚印淡去，只留 P 点与切线。",
          visual: "少侠收尺入鞘，碑上依次亮起“差商—极限—切线”；三枚字印合成一个 f′(x₀)。",
          lines: [
            { role: "少侠", text: "Q 靠 P，割转切；差商取有限极限，斜率即导数；尖点不可导，别把斜率写成 0。" },
            { role: "算师", text: "比如 y=|x| 在 x=0 形成尖点（角点），左、右差商极限分别是 -1 和 1，二者不相等，所以导数不存在，绝不是斜率为 0。" }
          ],
          anchor: "一式三联：几何上是切线斜率，代数上是差商的有限极限，变化率语境下是瞬时变化率。遇到尖点先分别检查左、右导数；不存在时不能写成斜率为 0。"
        }
      ],
      quiz: {
        type: "choice",
        question: "曲线 y=x² 上取 P(1,1) 与 Q(1+h,(1+h)²)，h≠0。割线 PQ 的斜率，以及 h→0 时 P 点切线的斜率，分别是？",
        options: ["2+h；2", "2+h；1", "1+h；2", "2h；0"],
        correct: 0,
        answerLabel: "A．割线斜率为 2+h，切线斜率为 2",
        explanation: "割线斜率 = [(1+h)²-1]/h = (2h+h²)/h = 2+h（h≠0）。再令 h→0，极限为 2，所以 y=x² 在 P(1,1) 处的切线斜率是 2。"
      }
    }
  }
};

const styleTemplates = {
  campus: {
    name: "校园喜剧",
    roles: { lead: "卡壳同学", foil: "同桌", guide: "课代表" },
    subtitles: ["黑板上的僵局", "万能套路翻车", "条件重新排队", "谢幕前的三拍"],
    scenes: ["晚自习后的教室", "走廊里的失物招领处", "重新点亮的黑板前", "下课铃前的空教室"],
    visuals: [
      "粉笔灰在聚光灯里落下，题目被红笔圈住，墙上的倒计时只剩 30 秒。",
      "旧答案被贴满“万能解法”标签，同桌逐张撕下，露出底下漏掉的条件。",
      "三张卡片“条件—规则—结论”重新排队，错误步骤被红绳牵出人群。",
      "课代表擦掉繁琐过程，只在黑板中央留下一句口诀和一张变式票根。"
    ]
  },
  mystery: {
    name: "悬疑推理",
    roles: { lead: "实习侦探", foil: "证物员", guide: "真相旁白" },
    subtitles: ["零点卡点", "证词有漏洞", "关键证物回放", "真相只有一句"],
    scenes: ["零点的自习室", "贴满线索的档案墙前", "关键证物回放室", "天亮后的结案室"],
    visuals: [
      "台灯照亮唯一的证物袋，里面的错题被标成红色，墙上时钟指向零点。",
      "两条互相矛盾的证词被红线相连，放大镜停在最容易被忽略的条件上。",
      "案情按“条件—规则—结论”逐帧倒放，真正的转折点被金色方框锁定。",
      "卷宗合拢，封面上只留一句口诀；最后一页夹着等待破解的变式。"
    ]
  },
  wuxia: {
    name: "武侠江湖",
    roles: { lead: "小少侠", foil: "守门人", guide: "掌门" },
    subtitles: ["错题崖遇阻", "旧招式失灵", "观心台破招", "口诀碑收招"],
    scenes: ["错题崖下的山门", "试剑台上的旧招谱", "云雾散开的观心台", "刻招留名的口诀碑前"],
    visuals: [
      "一道题目化作封山石门，少侠连出三招，石门只露出同一条裂缝。",
      "旧招谱被风翻到同一页，守门人抬手指出招式旁被忽视的小字条件。",
      "条件、规则、结论化作三块石阶，依次亮起，一条通往真相的山路显现。",
      "少侠收招，碑文只留一句口诀；碑后转出一道身形相似、条件已变的对手。"
    ]
  }
};

const subjectStrategies = {
  物理: {
    pitfall: "把“某个量很大”误当成“它的变化量很大”，或漏掉方向、研究对象和公式的适用条件。",
    action: "先锁定研究对象和正方向，再分清哪个量发生了变化，最后写规律并检查单位。",
    anchor: "对象与过程 → 正方向 → 已知量和变化量 → 物理规律 → 单位及极限情况检查。",
    mnemonic: "先对象，再方向；看变化，写规律；单位边界，最后校场。",
    question: "保持核心规律不变，把原题中的一个方向、先后或大小条件改变。结果会怎样变化？写出你使用的规律，以及原解法中必须修改的一步。",
    answer: "先明确改变了哪个条件，再按“研究对象—过程—规律—结论”重做。合格作答应同时指出：不变的规律是什么、哪一步因条件变化而修改、新结果的方向或量级是否合理。"
  },
  数学: {
    pitfall: "只看题型外表就套公式，忽略定义域、等号成立条件或图形位置等限制。",
    action: "把符号关系画出来或写成等价式，标出定义域和限制条件，再给关键一步补上定理依据。",
    anchor: "条件翻译 → 图形或代数关系 → 定理适用条件 → 推导 → 回代或特殊值检验。",
    mnemonic: "先翻译，再定位；有公式，查条件；算完后，特殊值来验明。",
    question: "更换原题中的一个数值、图形位置或限制条件，重新完成关键一步。哪条依据仍然成立，哪一步必须改变？写出新结论和一次检验。",
    answer: "先圈出新旧条件的差别，再说明所用定义或定理仍满足哪些前提。写出新结论后，用回代、特殊值或图像趋势做一次独立检查，而不是只重复原答案。"
  },
  英语: {
    pitfall: "只翻译单个中文词，或只背结构却不先判断时间、语气与句子主干。",
    action: "先找句子主干、时间和说话人的态度，再选结构；改完朗读一遍，检查主从句是否配套。",
    anchor: "语境与时间 → 句子主干 → 目标结构 → 主从句搭配 → 放回语境检查语气。",
    mnemonic: "先语境，后主干；定时间，配结构；读回去，语气才靠岸。",
    question: "保留原句的核心意思，改变时间、语气或主语，写出一个新句子。指出哪个结构随之改变，并解释为什么。",
    answer: "先写出改变后的语境，再标出主干、时间和语气。新句子不仅要语法完整，还应说明变化的是哪个结构、哪部分核心意思保持不变。"
  },
  化学: {
    pitfall: "只背宏观现象或结论，漏看反应条件、实际微粒和守恒关系。",
    action: "先确定研究体系与反应条件，再找出真正变化的微粒，用守恒关系检查推断。",
    anchor: "体系与条件 → 微粒变化 → 反应规律 → 守恒检查 → 宏观现象回证。",
    mnemonic: "先看条件找微粒，再写变化守守恒；现象结论相对照，漏项回头再补全。",
    question: "改变原题中的一个反应条件或物质量的关系，判断现象或产物是否需要改变。写出仍成立的守恒关系和新的判断依据。",
    answer: "先说明条件变化影响了哪个微粒过程，再检查元素、电荷或电子等守恒关系。答案应把微观变化与宏观现象对应起来，并指出原结论哪一步不再适用。"
  },
  生物: {
    pitfall: "把不同结构层次混在一起，或把相关关系直接当成因果关系。",
    action: "先确定分子、细胞、个体或生态层次，再顺着结构与功能、条件与结果建立证据链。",
    anchor: "生命层次 → 结构与功能 → 条件变化 → 因果证据 → 边界情况检查。",
    mnemonic: "先定层次看结构，再找条件连功能；相关未必是因果，证据走完才下结论。",
    question: "把原情境中的一个环境条件或结构条件改变，预测结果并给出依据。说明哪条关系仍然成立，哪种因果推断需要保留。",
    answer: "先标出生命层次和改变的条件，再沿“结构—功能—结果”建立证据链。若只有相关证据，应明确保留因果结论，并写出还需要什么对照或证据。"
  },
  语文: {
    pitfall: "脱离文本只谈感受，把写作手法名称当作答案，没有解释它在此处如何产生效果。",
    action: "先回原文定位词句，再联系上下文和表达目的，用手法、内容、效果组成完整证据链。",
    anchor: "原文定位 → 上下文关系 → 表达手法 → 具体内容 → 情感或表达效果。",
    mnemonic: "先回文本找原句，再联上下看用心；手法不空报名号，内容效果有证据。",
    question: "把原句中的关键词或叙述顺序替换掉，再比较表达效果。哪处含义或语气发生变化？请用原文证据说明。",
    answer: "先引用或转述原文证据，再比较替换前后的内容、语气和上下文关系。答案要解释具体效果，不能只写“更生动形象”而缺少文本依据。"
  },
  历史: {
    pitfall: "只背事件结论，把先后关系当成因果，或忽略时代背景和不同立场。",
    action: "先锁定时间、空间与主体，再区分背景、直接原因和影响，并为判断寻找材料证据。",
    anchor: "时空定位 → 行为主体 → 背景与条件 → 因果层次 → 材料证据互证。",
    mnemonic: "先定时人和地，再分背景与诱因；先后不替因果走，材料互证才站住。",
    question: "改变原事件中的一个背景条件，或换成另一主体的视角，重新判断影响。哪条结论仍成立，哪条需要修正？",
    answer: "先写清时空和主体，再区分背景、诱因与影响。新判断要指出改变的条件如何影响因果链，并用具体史实或材料支撑，避免把先后直接当因果。"
  },
  地理: {
    pitfall: "只背分布结论，忽略尺度、区域位置，以及自然与人文因素之间的联系。",
    action: "先定位区域和尺度，再读图找要素，沿自然条件与人类活动建立联系并解释区域差异。",
    anchor: "区域定位 → 尺度判断 → 图表要素 → 自然与人文联系 → 区域差异验证。",
    mnemonic: "先定区域和尺度，再读图表找要素；自然人文连起来，空间差异有依据。",
    question: "把原区域的纬度、地形或人类活动条件改变一项，预测地理现象的变化，并说明哪条联系仍成立。",
    answer: "先明确区域和尺度，再指出改变的条件影响了哪个要素。沿自然与人文联系推出结果，并检查是否存在其他区域因素会削弱这一结论。"
  },
  其他: {
    pitfall: "只记结论的外观，没有说清适用条件、推理依据和结论边界。",
    action: "把内容拆成条件、规则和结论，给关键一步补上依据，再用一个反例检查边界。",
    anchor: "明确问题 → 列出条件 → 调用规则 → 得出结论 → 用变式或反例检验。",
    mnemonic: "先问题，后条件；有结论，找依据；换个例子走一遍，规则边界记心里。",
    question: "改变原内容中的一个关键条件，重新完成判断。写出仍成立的核心规则、必须调整的步骤和新的结论。",
    answer: "先列出新旧条件差异，再按“条件—规则—结论”重做。答案应明确不变的核心规则、变化的判断步骤，并用一个新例子或反例检查结论边界。"
  }
};

const THEME_STORAGE_KEY = "cuoti-theatre-theme-v1";
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleText = themeToggle.querySelector(".theme-toggle-text");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: light)");

function getStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  const resolved = theme === "light" ? "light" : "dark";
  const nextTheme = resolved === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = resolved;
  themeColorMeta.content = resolved === "light" ? "#f2f5f8" : "#0e131a";
  themeToggle.setAttribute("aria-label", `切换到${nextTheme === "light" ? "亮色" : "暗色"}模式`);
  themeToggle.title = `切换到${nextTheme === "light" ? "亮色" : "暗色"}模式`;
  themeToggle.querySelector(".theme-icon-sun").hidden = resolved === "light";
  themeToggle.querySelector(".theme-icon-moon").hidden = resolved === "dark";
  themeToggleText.textContent = nextTheme === "light" ? "亮色" : "暗色";
}

applyTheme(document.documentElement.dataset.theme || (systemThemeQuery.matches ? "light" : "dark"));

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  try { localStorage.setItem(THEME_STORAGE_KEY, nextTheme); } catch {}
  applyTheme(nextTheme);
  showToast(`已切换到${nextTheme === "light" ? "亮色" : "暗色"}模式，刷新后仍会保留。`);
});

systemThemeQuery.addEventListener("change", (event) => {
  if (!getStoredTheme()) applyTheme(event.matches ? "light" : "dark");
});

const form = document.querySelector("#script-form");
const topicInput = document.querySelector("#topic");
const subjectSelect = document.querySelector("#subject");
const confusionInput = document.querySelector("#confusion");
const topicCount = document.querySelector("#topic-count");
const topicError = document.querySelector("#topic-error");
const result = document.querySelector("#result");
const playbill = document.querySelector("#playbill");
const actsGrid = document.querySelector("#acts-grid");
const memoryTicket = document.querySelector("#memory-ticket");
const quizCard = document.querySelector("#quiz-card");
const encoreButton = document.querySelector("#encore-button");
const theatreMode = document.querySelector("#theatre-mode");
const theatreViewport = document.querySelector("#theatre-viewport");
const theatreStage = document.querySelector("#theatre-stage");
const theatreContent = document.querySelector("#theatre-content");
const theatreProgress = document.querySelector("#theatre-progress");
const theatreProgressLabel = document.querySelector("#theatre-progress-label");
const theatrePlayTitle = document.querySelector("#theatre-play-title");
const theatreExit = document.querySelector("#theatre-exit");
const theatrePrev = document.querySelector("#theatre-prev");
const theatreNext = document.querySelector("#theatre-next");
const theatrePrevLabel = document.querySelector("#theatre-prev-label");
const theatreNextLabel = document.querySelector("#theatre-next-label");
const homeLink = document.querySelector("#home-link");
const homeView = document.querySelector("#home-view");
const collectionView = document.querySelector("#collection-view");
const myTheatreButton = document.querySelector("#my-theatre-button");
const myTheatreCount = document.querySelector("#my-theatre-count");
const collectionCreate = document.querySelector("#collection-create");
const collectionList = document.querySelector("#collection-list");
const collectionEmpty = document.querySelector("#collection-empty");
const collectionSummaryText = document.querySelector("#collection-summary-text");
const emptyCreate = document.querySelector("#empty-create");
const reviewSection = document.querySelector("#review-section");
const reviewSummary = document.querySelector("#review-summary");
const reviewList = document.querySelector("#review-list");
const reviewQueueEmpty = document.querySelector("#review-queue-empty");
const savedListHeading = document.querySelector("#saved-list-heading");
const shareModal = document.querySelector("#share-modal");
const shareClose = document.querySelector("#share-close");
const shareCanvas = document.querySelector("#share-canvas");
const shareImage = document.querySelector("#share-image");
const shareDownload = document.querySelector("#share-download");
const appToast = document.querySelector("#app-toast");
const feedbackOpen = document.querySelector("#feedback-open");
const feedbackDialog = document.querySelector("#feedback-dialog");
const feedbackClose = document.querySelector("#feedback-close");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackTopic = document.querySelector("#feedback-topic");
const feedbackSubject = document.querySelector("#feedback-subject");
const feedbackStyle = document.querySelector("#feedback-style");
const feedbackDescription = document.querySelector("#feedback-description");
const feedbackIssueLink = document.querySelector("#feedback-issue-link");
const feedbackLinkNote = document.querySelector("#feedback-link-note");
const feedbackCopy = document.querySelector("#feedback-copy");
const feedbackStatus = document.querySelector("#feedback-status");
const FEEDBACK_ISSUE_URL = "https://github.com/liu6039/cuoti-duanjuchang/issues/new";
const FEEDBACK_MAX_URL_BYTES = 6000;
const FEEDBACK_TOPIC_LIMIT = 80;
const FEEDBACK_TRUNCATION_SUFFIX = "（已截断，完整内容请用复制反馈内容）";
const COLLECTION_STORAGE_KEY = "cuoti-theatre-collection-v1";
const REVIEW_INTERVALS = [1, 3, 7];
const DAY_MS = 24 * 60 * 60 * 1000;

let currentPlay = null;
let theatreStep = 0;
let theatreTransitioning = false;
let theatreUpdateTimer = null;
let theatreEndTimer = null;
let theatreReturnFocus = null;
let collectionItems = loadCollection();
let theatreReviewId = null;
let shareReturnFocus = null;
let toastTimer = null;
let feedbackLinkState = "full";

function escapeHTML(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

function briefFromExample(example, roleMap) {
  return {
    title: example.play.title,
    source: "本地精编内容",
    mnemonic: example.play.mnemonic,
    acts: example.play.acts.map((act) => ({
      scene: act.scene,
      visual: act.visual,
      lines: act.lines.map((line) => [roleMap[line.role] || "guide", line.text]),
      anchor: act.anchor
    })),
    quiz: example.play.quiz
  };
}

function extractTopicFocus(topic) {
  const clean = topic.replace(/\s+/g, " ").trim();
  const clauses = clean.split(/[。！？!?；;\n]+/).map((part) => part.trim()).filter(Boolean);
  const task = [...clauses].reverse().find((part) => /为什么|为何|如何|什么|区别|判断|求|证明|解释|分析|比较/.test(part))
    || clauses[clauses.length - 1]
    || clean;
  const characters = Array.from(task.replace(/^(请|帮我|帮忙|谁能|我想知道)\s*/, ""));
  return characters.length > 42 ? `${characters.slice(0, 42).join("")}…` : characters.join("");
}

function detectTopicSubjects(topic) {
  const normalized = topic.replace(/\s+/g, "").toLowerCase();
  const checks = [
    ["物理", /楞次|磁通量|右手定则|右手螺旋/],
    ["英语", /虚拟语气|if.*(?:would|could|might|had|will)/],
    ["数学", /通分|导数|切线斜率|差商|排列|组合|f[′’']/],
    ["生物", /光反应|暗反应|碳反应/]
  ];
  return checks.filter(([, pattern]) => pattern.test(normalized)).map(([name]) => name);
}

function getTopicBrief(topic, subject, confusion, strategy) {
  const normalized = topic.replace(/\s+/g, "").toLowerCase();

  if (/通分/.test(normalized)) {
    return {
      title: "通分：先统一分数单位",
      source: "本地精编内容",
      mnemonic: "先找公分母，分子分母同乘；分数值不变，再来相加减。",
      acts: [
        {
          scene: "晚自习后的教室。黑板左侧写着 3/4，右侧写着 5/6，两个分数都想进入同一条加法算式。",
          visual: "四等份圆与六等份圆并排亮起，涂色部分无法直接用同一种小格计数。",
          lines: [
            ["lead", "3/4 和 5/6 相加，能不能把分子、分母分别相加，写成 8/10？"],
            ["foil", "不能。四分之一和六分之一不是同一种分数单位，要先通分，把它们化成同分母且等值的分数。"]
          ],
          anchor: "通分是依据分数的基本性质，把几个异分母分数分别化成与原来相等的同分母分数；不是把分子、分母分别相加。"
        },
        {
          scene: "试算台前，4 和 6 的倍数排成两队，最小公倍数 12 被金色方框圈出。",
          visual: "3/4 的分子、分母同时乘 3；5/6 的分子、分母同时乘 2，圆被重新分成相同的十二等份。",
          lines: [
            ["lead", "把 3/4 写成 9/12 时，只把分母乘 3，行不行？"],
            ["foil", "不行，分子也要乘 3。于是 3/4=9/12，5/6=10/12，两个新分数分别与原分数相等。"],
            ["guide", "分子和分母必须同乘同一个非零数，分数值才不变。"]
          ],
          anchor: "数字分母常取最小公倍数作为公分母：4 和 6 的最小公倍数是 12。通分改变表示形式，不改变分数大小。"
        },
        {
          scene: "重新点亮的黑板前，9/12 与 10/12 站上同一条数轴，原来的异分母算式完成转换。",
          visual: "十二等份圆中先取 9 格，再取 10 格，合计 19 格；等号两侧用相同颜色标出等值关系。",
          lines: [
            ["lead", "现在分数单位都是 1/12，所以 3/4+5/6=9/12+10/12=19/12。"],
            ["guide", "若以后遇到分式，先分解各分母并取最简公分母；分子、分母同乘一个非零式，还要保留原分母不为零的限制。"]
          ],
          anchor: "核心路径：找公分母 → 确定各分母应乘的数或式 → 分子同步相乘 → 检查等值与原式限制 → 再进行加减。"
        },
        {
          scene: "下课铃前，繁琐的倍数表退场，只留下两张等值分数票根。",
          visual: "票根分别写着 3/4=9/12、5/6=10/12，中间的等号亮到最后。",
          lines: [
            ["lead", "谢幕口诀：先找公分母，分子分母同乘；分数值不变，再来相加减。"],
            ["foil", "记住，通分不是约分：通分把分母统一，约分则把分子、分母的公因数约去。"]
          ],
          anchor: "自测时同时检查两点：新分数是否与原分数相等，几个新分母是否相同。只满足其中一点还不算完成通分。"
        }
      ],
      quiz: {
        type: "choice",
        question: "把 1/6 和 3/8 通分，哪一组结果正确？",
        options: ["4/24 和 9/24", "1/24 和 3/24", "4/14 和 9/14", "3/48 和 6/48"],
        correct: 0,
        answerLabel: "A．4/24 和 9/24",
        explanation: "6 和 8 的最小公倍数是 24。1/6 的分子、分母同乘 4，得 4/24；3/8 的分子、分母同乘 3，得 9/24。两个分数都与原分数相等。"
      }
    };
  }

  if (/排列|组合/.test(normalized)) {
    return {
      title: "排列与组合：顺序要不要？",
      source: "本地精编内容",
      mnemonic: "不分工用 C，分工排序用 A；先问顺序要不要。",
      acts: [
        {
          scene: "数学教室的会议筹备现场。甲、乙、丙、丁、戊五人等待被选中：左侧要选 2 人开会，右侧要选组长、副组长。",
          visual: "左侧票根只写“参会名单”，右侧票根分成“组长”和“副组长”两个位置；同样是 5 选 2，两块计数牌却分别停在 10 和 20。",
          lines: [
            ["lead", "都是从 5 人选 2 人，为什么选 2 人开会有 10 种，选组长、副组长却有 20 种？"],
            ["foil", "因为右侧不只是选人，还把两个人放进了不同职位。只看出席名单与同时安排职位，结果当然可能不同。"]
          ],
          anchor: "冲突焦点：选 2 人开会只关心“选了谁”；选组长、副组长还关心“谁担任哪个职位”。后者把顺序与分工纳入了计数。"
        },
        {
          scene: "旧答案核对台。两张任务卡都写着“5 选 2”，旁边放着甲、乙两张身份牌。",
          visual: "参会名单中“甲、乙”与“乙、甲”被合并成同一种；职位表中“甲任组长、乙任副组长”与交换后的结果被分成两栏。",
          lines: [
            ["lead", "我以为都是选人，算法就一样：甲乙和乙甲都应该各算一次。"],
            ["foil", "开会组队时，甲乙与乙甲是同一组；但甲当组长、乙当副组长，和乙当组长、甲当副组长，是两种不同安排。"],
            ["guide", "所以不能只数“选了几个人”，还要问交换位置后是否产生新结果。"]
          ],
          anchor: "误会拆解：组合中交换所选对象不产生新结果；排列中对象相同但顺序或职位不同，就是不同排列。不能见到“选人”就套用同一个公式。"
        },
        {
          scene: "双屏公式台。左屏只列被选中的成员，右屏把成员放入有顺序的位置，两个公式的分母差异被高亮。",
          visual: "C(n,m)=n!/(m!(n-m)!) 与 A(n,m)=n!/(n-m)! 并排；下方计算 C(5,2)=5!/(2!×3!)=10，A(5,2)=5!/3!=20。",
          lines: [
            ["guide", "组合用 C(n,m)=n!/(m!(n-m)!)，只计算选出哪些对象；排列用 A(n,m)=n!/(n-m)!，计算选出并有序安排多少种。"],
            ["lead", "所以 C(5,2)=10，A(5,2)=20。排列比组合多出所选 m 个对象内部的 m! 种排法，因此 A(n,m)=C(n,m)×m!。"]
          ],
          anchor: "数学定义：在 n 个不同元素中取 m 个，整数 n、m 满足 0≤m≤n。组合 C 不计顺序，排列 A 计顺序；A(n,m)=C(n,m)×m!。"
        },
        {
          scene: "谢幕前，“组队名单”和“职位顺序”两张票根并排留下，公式退到背景，判断问题被放到中央。",
          visual: "舞台中央亮起“交换顺序，结果变吗？”；不变的一侧指向 C，改变的一侧指向 A。",
          lines: [
            ["lead", "谢幕口诀：不分工用 C，分工排序用 A；先问顺序要不要。"],
            ["foil", "看到组队、参会、选取，先查是否分工；看到名次、职位、站队、密码，重点检查顺序是否影响结果。"]
          ],
          anchor: "自测路径：先确认元素是否互不相同，再问“交换所选对象的顺序，结果是否改变”。不变用组合 C，改变用排列 A，最后代入对应公式。"
        }
      ],
      quiz: {
        type: "choice",
        question: "从 6 名不同学生中选 2 人组队（无分工），以及选 1 名队长、1 名副队长，分别有多少种选法？",
        options: ["组队 15 种；队长与副队长 30 种", "组队 30 种；队长与副队长 15 种", "组队 12 种；队长与副队长 42 种", "两种情况都为 36 种"],
        correct: 0,
        answerLabel: "A．组队 15 种；选队长、副队长 30 种",
        explanation: "组队无分工，顺序无关：C(6,2)=6!/(2!×4!)=15。选队长、副队长有职位区别，顺序有关：A(6,2)=6!/4!=30。因此正确选项是 A。"
      }
    };
  }

  if (/光反应|暗反应|碳反应/.test(normalized)) {
    return {
      title: "光反应与碳反应：谁给谁搭台？",
      source: "本地精编内容",
      mnemonic: "光反应供 ATP、NADPH，碳反应固定 CO₂；“暗反应”不等于只能在黑暗中进行。",
      acts: [
        {
          scene: "生物实验室的舞台上，叶绿体被放大成一座双层剧场：类囊体薄膜与基质分别亮起。",
          visual: "左侧光束照向类囊体，右侧 CO₂ 进入基质；中间一扇门写着“物质与能量联系”。",
          lines: [
            ["lead", "既然叫暗反应，那它是不是只在夜晚进行，白天反而休息？"],
            ["foil", "名称误导了你。“暗反应”指不直接利用光能的碳反应，并不等于只能在黑暗中进行。"]
          ],
          anchor: "光反应直接需要光；碳反应（旧称暗反应）不直接需要光，但依赖光反应提供的 ATP 和 NADPH。"
        },
        {
          scene: "线索墙前，“暗反应不需要光”被改写成“暗反应与光完全无关”，红笔圈出新增的“完全”。",
          visual: "ATP 与 NADPH 两张能量票根从类囊体送往基质，票根一断，碳反应的传送带随之减速。",
          lines: [
            ["lead", "不直接需要光，那就与光反应无关，可以一直独立进行吧？"],
            ["guide", "也不对。碳反应要消耗 ATP 和 NADPH；停止光照后，已有供应只能维持很短时间，随后碳反应也会受抑制。"]
          ],
          anchor: "易混点：不直接需要光 ≠ 与光无关 ≠ 永久离开光也能进行。要区分直接条件与间接依赖。"
        },
        {
          scene: "叶绿体双屏回放。左屏是类囊体薄膜上的光反应，右屏是基质中的碳反应。",
          visual: "左屏：水光解释放 O₂，并形成 ATP、NADPH。右屏：CO₂ 经固定和 C₃ 还原等过程形成糖，同时消耗 ATP、NADPH。",
          lines: [
            ["guide", "光反应在类囊体薄膜上进行，把光能转化并储存在 ATP、NADPH 中，同时释放氧气。"],
            ["lead", "碳反应在叶绿体基质中进行，利用这些产物固定 CO₂、合成糖；两者分工不同，却紧密衔接。"]
          ],
          anchor: "场所与联系：光反应——类囊体薄膜，供 ATP、NADPH，释放 O₂；碳反应——叶绿体基质，固定 CO₂，消耗 ATP、NADPH。"
        },
        {
          scene: "谢幕时，“暗”字灯牌熄灭，换成更准确的“碳反应”；类囊体与基质之间的箭头保留。",
          visual: "舞台中央只留两条箭头：光反应 → ATP、NADPH → 碳反应；CO₂ → 糖。",
          lines: [
            ["lead", "光反应供 ATP、NADPH，碳反应固定 CO₂；“暗反应”不等于只能在黑暗中进行。"],
            ["foil", "再看到“光”“暗”两个名字，先按是否直接需光、场所和物质联系来分辨。"]
          ],
          anchor: "复述顺序：是否直接需光 → 发生场所 → 主要物质变化 → 两者如何联系。不要只靠名称中的“光、暗”判断。"
        }
      ],
      quiz: {
        type: "choice",
        question: "绿色植物正常进行光合作用时突然停止光照，短时间内最合理的变化是什么？",
        options: [
          "光反应先减弱，ATP 和 NADPH 供应减少，随后碳反应受抑制",
          "碳反应不直接需光，所以能长期保持原速率",
          "光反应仍长期释放氧气，因为碳反应能独立提供光能",
          "碳反应在光照停止的同一瞬间必然完全停止"
        ],
        correct: 0,
        answerLabel: "A．光反应先减弱，随后碳反应受抑制",
        explanation: "停止光照后，光反应形成 ATP、NADPH 的过程先减弱。碳反应可利用已有产物短暂继续，但供应不足后会受抑制；不能说它长期独立进行，也不能绝对化为同一瞬间完全停止。"
      }
    };
  }

  if ((/右手定则|右手螺旋/.test(normalized)) && /楞次|磁通量|切割|感应电流/.test(normalized)) {
    return {
      title: "右手定则 vs 楞次定律：先分工具",
      source: "本地精编内容",
      mnemonic: "楞次定律先定感应磁场，右手螺旋再判线圈电流；直导线切割磁感线，可用右手定则。",
      acts: [
        {
          scene: "物理实验室左右分台：左侧是磁铁与闭合线圈，右侧是导轨上正在切割磁感线的直导线。",
          visual: "两张工具卡分别写着“磁通量变化”和“直导线切割”，中间禁用等号连接。",
          lines: [
            ["lead", "右手定则和楞次定律都能判感应电流，右手定则就是楞次定律的普适形式吧？"],
            ["foil", "不是。楞次定律从磁通量变化出发，适用范围更广；右手定则是直导线切割磁感线时的便捷判向工具。"]
          ],
          anchor: "先分研究对象与场景：楞次定律判断感应效果如何阻碍磁通量的变化；右手定则用于特定切割情形，不能替代所有楞次定律问题。"
        },
        {
          scene: "左侧线圈实验台，N 极向下靠近水平闭合线圈，原磁场方向与磁通量增减被分别标出。",
          visual: "步骤卡依次亮起：原磁通向下且增加 → 感应磁场向上 → 右手螺旋 → 从上方看感应电流逆时针。",
          lines: [
            ["lead", "我原先听到“增反”，就直接报电流方向，连感应磁场这一步都跳过了。"],
            ["guide", "“增反减同”只确定感应磁场与原磁场的方向关系。这里感应磁场向上，再用右手螺旋定则，才得到从上方看电流为逆时针。"]
          ],
          anchor: "线圈判向链：原磁通方向与增减 → 楞次定律定感应磁场 → 右手螺旋定则判电流绕向。“增反减同”不能直接当作电流方向口诀。"
        },
        {
          scene: "右侧导轨实验台，直导线沿导轨运动并切割磁感线，手心、拇指和四指分别对应三个方向。",
          visual: "右手定则示意：磁感线穿入手心，拇指指向导线运动方向，四指指向感应电流方向。",
          lines: [
            ["guide", "直导线切割磁感线时，可用右手定则直接判电流方向，其结果与楞次定律一致。"],
            ["lead", "但面对磁铁靠近线圈，我仍先找磁通量变化，不把右手定则说成普适形式，也不把它和右手螺旋定则混为一只手诀。"]
          ],
          anchor: "右手定则：特定切割情形的判向工具；右手螺旋定则：处理电流方向与磁场环绕方向的关系。二者名称相近，用途不能互换。"
        },
        {
          scene: "谢幕前，线圈与直导线各拿一张工具卡，两条判向路径分开展示。",
          visual: "线圈路径保留“楞次定律＋右手螺旋”，直导线路径标注“切割时可用右手定则”。",
          lines: [
            ["lead", "楞次定律先定感应磁场，右手螺旋再判线圈电流；直导线切割磁感线，可用右手定则。"],
            ["foil", "先认对象，再选工具；方法可以相互印证，但不能把适用条件删掉。"]
          ],
          anchor: "检查口诀时保留三个词：感应磁场、右手螺旋、切割情形。少了它们，就容易把磁场方向、电流方向和适用条件混为一谈。"
        }
      ],
      quiz: {
        type: "choice",
        question: "闭合水平线圈的原磁场向下且磁通量正在增加。要判断感应电流方向，哪条路径正确？",
        options: [
          "“增反”直接说明电流顺时针，不必判断感应磁场",
          "由“增反”得感应磁场向上，再用右手螺旋定则，从上方看电流为逆时针",
          "由“增反”得感应磁场向下，再用右手螺旋定则，从上方看电流为顺时针",
          "任何线圈问题都只能使用直导线切割时的右手定则"
        ],
        correct: 1,
        answerLabel: "B．感应磁场向上，再由右手螺旋定则得俯视逆时针",
        explanation: "向下磁通量增加，根据“增反”，感应磁场向上；这一步只定磁场方向。再用右手螺旋定则，四指弯曲方向才是线圈电流方向，从上方看为逆时针。"
      }
    };
  }

  if (/\bif\b[\s\S]*?\bwill\s+(?:not\s+)?[a-z]+\b/i.test(topic) && !/\b(?:would|could|might)\b/i.test(topic)) {
    return {
      title: "If it rains：真实条件不虚拟",
      source: "本地精编内容",
      mnemonic: "谈将来可能发生的真实条件：if 从句用一般现在时，主句可用 will do；不把 will 改成 would。",
      acts: [
        {
          scene: "英语教室的窗外有云，天气预报说明天可能下雨。黑板原句是：If it rains, I will stay.",
          visual: "“真实可能”灯牌亮起，rains 与 will stay 被保留在原位，没有换成 rained 或 would stay。",
          lines: [
            ["lead", "句子里有 if，要不要改成 If it rained, I would stay？"],
            ["foil", "不必。如果下雨是明天真实可能发生的事，原句 If it rains, I will stay 就正确，不是在表达与事实相反的假设。"]
          ],
          anchor: "先判断语境，不看到 if 就改成虚拟语气。谈论将来可能实现的条件时，if 从句常用一般现在时表示将来，主句可用 will＋动词原形。"
        },
        {
          scene: "句型修理台前，“if＝虚拟”的错误等式被擦去，rains 与 will stay 分成条件、结果两张卡。",
          visual: "条件卡写 if＋一般现在时，结果卡写 will do；旁边标注“将来的真实可能”。",
          lines: [
            ["lead", "为什么从句谈明天却用 rains，而主句又用 will stay？"],
            ["guide", "这类将来的真实条件句中，if 从句用一般现在时表将来，主句用 will do 表达结果。 rains 不是写错时态，will 也不需要降级成 would。"]
          ],
          anchor: "原句结构：If＋主语＋一般现在时（it rains），主语＋will＋动词原形（I will stay）。这就是通常所说的“主将从现”在该语境中的用法。"
        },
        {
          scene: "时间剪辑室把真实条件与虚拟假设分栏，避免只因为都有 if 就套用同一形式。",
          visual: "真实可能：If it rains tomorrow, I will stay. 与现在相反：If it rained now, I would stay. 与过去相反：If it had rained yesterday, I would have stayed.",
          lines: [
            ["guide", "真实条件看可能性；虚拟语气看假设与事实的关系，并选择对应时间的结构。"],
            ["lead", "所以 If it rains, I will stay 保留原样；rained＋would stay 和 had rained＋would have stayed 属于别的语境，不能无故替换。"]
          ],
          anchor: "辨析点不是有没有 if，而是条件是否真实可能、假设针对什么时间。真实条件句与虚拟条件句各自成体系，不能相互改写后仍声称语义不变。"
        },
        {
          scene: "谢幕时，原句被完整保留，旁边只加一枚“真实可能”的票根印章。",
          visual: "If it rains, I will stay. 中的每个单词清晰亮起，虚拟句型卡退到另一块黑板。",
          lines: [
            ["lead", "谈将来可能发生的真实条件：if 从句用一般现在时，主句可用 will do；不把 will 改成 would。"],
            ["foil", "先读语境，再选结构。真实的雨，不必硬演成虚拟的雨。"]
          ],
          anchor: "复述原句并解释：rains 对应 if 条件从句，will stay 对应结果主句；没有与事实相反的语境，就不改成虚拟语气。"
        }
      ],
      quiz: {
        type: "choice",
        question: "天气预报说明天很可能下雨。要表达“如果明天下雨，我就待在家里”，哪句正确？",
        options: [
          "If it rains tomorrow, I will stay home.",
          "If it will rain tomorrow, I will stay home.",
          "If it rained tomorrow, I would have stayed home.",
          "If it had rained tomorrow, I will stay home."
        ],
        correct: 0,
        answerLabel: "A．If it rains tomorrow, I will stay home.",
        explanation: "这里表达将来真实可能发生的条件，if 从句用一般现在时 rains，主句用 will stay。原句不需要改成 would；D 又把过去完成时与将来真实条件混在一起。"
      }
    };
  }

  if (/楞次|磁通量/.test(normalized)) {
    return briefFromExample(examples.lenz, { 线圈: "lead", 磁铁侦探: "foil", 电流计: "guide", 真相旁白: "guide" });
  }
  if (/虚拟语气|if.*(?:would|had)/.test(normalized)) {
    return briefFromExample(examples.subjunctive, { 阿默: "lead", 同桌: "foil", 林老师: "guide" });
  }
  if (/导数|切线斜率|差商|f[′’']/.test(normalized)) {
    return briefFromExample(examples.derivative, { 少侠: "lead", 守门人: "foil", 算师: "guide", Q: "foil" });
  }

  const focus = extractTopicFocus(topic);
  return {
    title: focus,
    source: "本地结构化生成",
    mnemonic: strategy.mnemonic,
    acts: [
      {
        scene: `题面被拆成“核心问题、已知条件、待求结论”三张卡，“${focus}”被放进聚光灯。`,
        visual: `长题面退到背景，只有核心问题“${focus}”和与之相关的条件保持高亮。`,
        lines: [
          ["lead", `这段材料真正要我解决的是“${focus}”，我以前却想从第一个字背到最后一个字。`],
          ["foil", `先把任务压缩成这个核心问题，再回头找条件。你原来的具体卡点是：${confusion}`]
        ],
        anchor: `本剧围绕“${focus}”展开：先界定它问的是什么，再让后续每一步都服务于这个问题。`
      },
      {
        scene: `旧答案与当前题面并排陈列，“${focus}”旁边的已知量和限制词被逐个圈出。`,
        visual: "同名概念、不同条件被分成两栏；不能迁移的旧结论被红线划去，保留可验证的依据。",
        lines: [
          ["lead", `我以前看到“${focus}”就直接报结论，没有核对这道题的已知和限制。`],
          ["guide", strategy.pitfall],
          ["foil", `所以要回到“${focus}”本身：它涉及哪些对象、条件和所求，不能只看题目外表。`]
        ],
        anchor: `针对“${focus}”的排错清单：${strategy.pitfall} 结论必须与当前条件一一对应。`
      },
      {
        scene: `关键步骤倒带，“${focus}”对应的条件、规则、结论依次接受检查。`,
        visual: "左侧写已知与限制，中间写规则及依据，右侧写结论；三栏之间用可回查的箭头连接。",
        lines: [
          ["guide", `围绕“${focus}”，先这样做：${strategy.action}`],
          ["lead", `我会把与“${focus}”直接相关的已知和限制写在左侧，把规则依据写在中间，再推出结论。`],
          ["foil", "最后用原题中的数字、符号或关系回代；若结论越出条件，就退回对应箭头检查。"]
        ],
        anchor: `核心锚点（用于分析“${focus}”）：${strategy.anchor}`
      },
      {
        scene: `复杂过程退场，只留下“${focus}”的核心问题卡和一句可复述的解题路径。`,
        visual: "口诀旁保留“条件、依据、检验”三个小标记，提醒观众口诀不能替代推理。",
        lines: [
          ["lead", `我记住的不是整段剧情，而是解决“${focus}”的路径：${strategy.mnemonic}`],
          ["foil", `换一道仍围绕“${focus}”的题，你要重新辨认条件，而不是照搬这次结论。`]
        ],
        anchor: `遮住剧情，围绕“${focus}”复述“条件 → 规则 → 结论”；若仍卡在“${confusion}”，就把它改写得更具体。`
      }
    ],
    quiz: {
      type: "open",
      question: `仍以“${focus}”为核心：${strategy.question} 作答依据来自原输入：“${topic}”`,
      answerLabel: "参考作答框架",
      explanation: `${strategy.answer} 作答开头先点明“${focus}”中的对象与任务，结尾回扣你的困惑点“${confusion}”，检查是否真正回答了原问题。`
    }
  };
}

function createTemplatePlay(topic, subject, confusion, style) {
  const stage = styleTemplates[style];
  const strategy = subjectStrategies[subject] || subjectStrategies.其他;
  const brief = getTopicBrief(topic, subject, confusion, strategy);
  const actNames = ["冲突", "误会", "反转", "口诀"];
  const titleCharacters = Array.from(brief.title);
  const shortTitle = titleCharacters.length > 48 ? `${titleCharacters.slice(0, 48).join("")}…` : brief.title;

  return {
    title: shortTitle.startsWith("《") ? shortTitle : `《${shortTitle}》`,
    subject,
    styleName: stage.name,
    source: brief.source,
    topic,
    mnemonic: brief.mnemonic,
    acts: brief.acts.map((act, index) => ({
      name: actNames[index],
      subtitle: stage.subtitles[index],
      scene: act.scene,
      visual: act.visual,
      lines: act.lines.map(([role, text]) => ({ role: stage.roles[role], text })),
      anchor: act.anchor
    })),
    quiz: brief.quiz
  };
}

function createActCard(act, index, extraClass = "") {
  return `
    <article class="act-card ${extraClass}">
      <div class="act-stub">
        <span class="act-number">ACT 0${index + 1}</span>
        <span class="act-time">${ACT_TIMES[index]}</span>
      </div>
      <div class="act-body">
        <div class="act-title-row">
          <h3>${escapeHTML(act.name)}</h3>
          <span class="act-subtitle">${escapeHTML(act.subtitle)}</span>
        </div>
        <dl class="shot-details">
          <div><dt>场景</dt><dd>${escapeHTML(act.scene)}</dd></div>
          <div><dt>画面</dt><dd>${escapeHTML(act.visual)}</dd></div>
        </dl>
        <div class="dialogue">
          <span class="mini-label">角色台词</span>
          ${act.lines.map((line) => `
            <div class="dialogue-line">
              <span>${escapeHTML(line.role)}</span>
              <p>${escapeHTML(line.text)}</p>
            </div>`).join("")}
        </div>
        <div class="knowledge">
          <span class="mini-label">知识点锚点</span>
          <p>${escapeHTML(act.anchor)}</p>
        </div>
      </div>
    </article>`;
}

function createMemoryMarkup(mnemonic) {
  return `
    <div class="memory-label">
      <span class="section-kicker">CURTAIN CALL</span>
      <h2>一句记忆口诀</h2>
      <p>谢幕前，只带走这一句</p>
    </div>
    <blockquote class="memory-quote">${escapeHTML(mnemonic)}</blockquote>`;
}

function renderQuiz(quiz, container) {
  const isChoice = quiz.type === "choice";
  container.innerHTML = `
    <div class="quiz-heading">
      <div>
        <span class="section-kicker">TRANSFER TEST</span>
        <h2>变式自测</h2>
      </div>
      <span class="quiz-type">${isChoice ? "单项选择" : "开放作答"}</span>
    </div>
    <p class="quiz-intro">剧情落幕，条件变了。你还能认出那条核心规则吗？</p>
    <div class="quiz-question">
      <span class="question-mark" aria-hidden="true">Q</span>
      <p>${escapeHTML(quiz.question)}</p>
    </div>
    ${isChoice ? `
      <div class="quiz-options" role="group" aria-label="自测选项">
        ${quiz.options.map((option, index) => `
          <button class="quiz-option" type="button" data-index="${index}" aria-pressed="false">
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${escapeHTML(option)}</span>
          </button>`).join("")}
      </div>
      <p class="quiz-feedback" role="status" aria-live="polite"></p>` : ""}
    <details class="answer-details">
      <summary>查看答案与解析</summary>
      <div class="answer-body">
        <strong>${escapeHTML(quiz.answerLabel)}</strong>
        <p>${escapeHTML(quiz.explanation)}</p>
      </div>
    </details>`;

  if (isChoice) {
    bindQuizOptions(quiz, container);
  }
}

function renderPlay(play, scrollToResult = true) {
  currentPlay = play;
  playbill.innerHTML = `
    <div class="playbill-main">
      <div class="playbill-tags">
        <span>${escapeHTML(play.subject)}</span>
        <span>${escapeHTML(play.styleName)}</span>
        <span class="source-tag">${escapeHTML(play.source)}</span>
      </div>
      <h2>${escapeHTML(play.title)}</h2>
      <p class="source-topic">改编素材：${escapeHTML(play.topic)}</p>
      <div class="playbill-actions">
        <button class="enter-theatre-button" type="button">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.3"/><path d="M8.5 7L13 10L8.5 13V7Z" fill="currentColor"/></svg>
          进入剧场
        </button>
        <button class="favorite-play-button" type="button">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6 3.5H14V16.5L10 13.5L6 16.5V3.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          <span>收藏短剧</span>
        </button>
        <button class="share-play-button" type="button">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3.5" y="4" width="13" height="12" rx="2" stroke="currentColor" stroke-width="1.3"/><path d="M7 12L9 9.5L11 11L12.5 9L14 12M7 7.5H7.01" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          分享卡
        </button>
        <span class="playbill-action-hint">单幕播放 · 本地收藏 · PNG 分享</span>
      </div>
    </div>
    <div class="playbill-stub" aria-label="30 秒，四幕">
      <span>30</span><small>SECONDS</small><b>4 ACTS</b>
    </div>`;

  actsGrid.innerHTML = play.acts.map((act, index) => createActCard(act, index)).join("");
  playbill.querySelector(".enter-theatre-button").addEventListener("click", () => enterTheatre());
  const favoriteButton = playbill.querySelector(".favorite-play-button");
  favoriteButton.addEventListener("click", () => favoritePlay(play, favoriteButton));
  if (collectionItems.some((item) => getCollectionKey(item.play) === getCollectionKey(play))) {
    markFavoriteButton(favoriteButton);
  }
  playbill.querySelector(".share-play-button").addEventListener("click", () => openShareCard(play));

  memoryTicket.innerHTML = createMemoryMarkup(play.mnemonic);
  renderQuiz(play.quiz, quizCard);

  result.hidden = false;
  if (scrollToResult) {
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      result.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  }
}

function bindQuizOptions(quiz, container) {
  const buttons = [...container.querySelectorAll(".quiz-option")];
  const feedback = container.querySelector(".quiz-feedback");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = Number(button.dataset.index);
      const isCorrect = selected === quiz.correct;

      buttons.forEach((optionButton, index) => {
        optionButton.disabled = true;
        optionButton.setAttribute("aria-pressed", String(index === selected));
        if (index === quiz.correct) {
          optionButton.classList.add("is-correct");
        }
      });

      if (!isCorrect) {
        button.classList.add("is-wrong");
      }

      feedback.classList.toggle("is-wrong", !isCorrect);
      feedback.textContent = isCorrect
        ? "回答正确。条件换了，核心规则没有丢。"
        : `还差一点。正确答案是 ${String.fromCharCode(65 + quiz.correct)}，展开解析看看哪一步该反转。`;
    });
  });
}

function updateTheatreNavigation() {
  theatrePrev.disabled = theatreTransitioning || theatreStep === 0;
  theatreNext.disabled = theatreTransitioning;
}

function renderTheatreStep() {
  const isFinale = theatreStep === currentPlay.acts.length;
  const reviewItem = isFinale && theatreReviewId
    ? collectionItems.find((item) => item.id === theatreReviewId && !item.reviewCompleted)
    : null;
  theatreProgressLabel.textContent = isFinale
    ? "谢幕 / 四幕已演完"
    : `第 ${theatreStep + 1} 幕 / 共 ${currentPlay.acts.length} 幕`;
  theatrePlayTitle.textContent = currentPlay.title;
  theatreProgress.setAttribute("aria-valuenow", String(Math.min(theatreStep + 1, currentPlay.acts.length)));
  theatreProgress.setAttribute("aria-valuetext", isFinale ? "四幕已完成，进入记忆口诀与自测" : `第 ${theatreStep + 1} 幕，共四幕`);

  [...theatreProgress.children].forEach((segment, index) => {
    segment.classList.toggle("is-complete", isFinale || index < theatreStep);
    segment.classList.toggle("is-current", !isFinale && index === theatreStep);
  });

  if (isFinale) {
    theatreContent.innerHTML = `
      <div class="theatre-finale">
        <header class="theatre-finale-heading">
          <span class="section-kicker">CURTAIN CALL</span>
          <h2>谢幕，记住再检验</h2>
          <p>四幕已经走完，把核心规则带到一道新题里。</p>
        </header>
        <section class="memory-ticket" aria-label="剧场记忆口诀">${createMemoryMarkup(currentPlay.mnemonic)}</section>
        <article class="quiz-card theatre-quiz" aria-label="剧场变式自测"></article>
        ${reviewItem ? `
          <section class="review-check" aria-labelledby="review-check-title">
            <span class="section-kicker">REVIEW CHECK</span>
            <h3 id="review-check-title">这次记住了吗？</h3>
            <p>当前为 ${REVIEW_INTERVALS[reviewItem.reviewStage]} 天复习档。${reviewItem.reviewStage < REVIEW_INTERVALS.length - 1 ? `记住后进入 ${REVIEW_INTERVALS[reviewItem.reviewStage + 1]} 天档；没记住则明天再来。` : "记住后完成本轮计划；没记住则明天再来。"}</p>
            <div class="review-check-actions">
              <button class="review-again-button" type="button" data-review-result="again">还没记住</button>
              <button class="review-remembered-button" type="button" data-review-result="remembered">这次记住了</button>
            </div>
          </section>` : ""}
      </div>`;
    renderQuiz(currentPlay.quiz, theatreContent.querySelector(".theatre-quiz"));
    if (reviewItem) {
      theatreContent.querySelector('[data-review-result="again"]').addEventListener("click", () => completeReview(reviewItem.id, false));
      theatreContent.querySelector('[data-review-result="remembered"]').addEventListener("click", () => completeReview(reviewItem.id, true));
    }
  } else {
    theatreContent.innerHTML = createActCard(currentPlay.acts[theatreStep], theatreStep, "theatre-act-card");
  }

  theatrePrevLabel.textContent = isFinale ? "返回第四幕" : "上一幕";
  theatreNextLabel.textContent = isFinale ? "回到总览" : theatreStep === currentPlay.acts.length - 1 ? "谢幕与自测" : "下一幕";
  theatreStage.scrollTop = 0;
  updateTheatreNavigation();
}

function enterTheatre(reviewId = null) {
  if (!currentPlay) return;
  theatreReturnFocus = document.activeElement;
  theatreReviewId = reviewId;
  theatreStep = 0;
  theatreTransitioning = false;
  theatreMode.hidden = false;
  document.body.classList.add("theatre-open");
  renderTheatreStep();
  theatreMode.focus({ preventScroll: true });
}

function exitTheatre() {
  if (theatreMode.hidden) return;
  window.clearTimeout(theatreUpdateTimer);
  window.clearTimeout(theatreEndTimer);
  theatreTransitioning = false;
  theatreViewport.classList.remove("is-transitioning");
  theatreMode.hidden = true;
  document.body.classList.remove("theatre-open");

  if (theatreReturnFocus && theatreReturnFocus.isConnected) {
    theatreReturnFocus.focus({ preventScroll: true });
  }
  theatreReturnFocus = null;
  theatreReviewId = null;
}

function goToTheatreStep(nextStep) {
  if (!currentPlay || theatreTransitioning) return;
  const boundedStep = Math.max(0, Math.min(nextStep, currentPlay.acts.length));
  if (boundedStep === theatreStep) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    theatreStep = boundedStep;
    renderTheatreStep();
    return;
  }

  theatreTransitioning = true;
  updateTheatreNavigation();
  theatreViewport.classList.remove("is-transitioning");
  void theatreViewport.offsetWidth;
  theatreViewport.classList.add("is-transitioning");

  theatreUpdateTimer = window.setTimeout(() => {
    theatreStep = boundedStep;
    renderTheatreStep();
  }, 160);

  theatreEndTimer = window.setTimeout(() => {
    theatreTransitioning = false;
    theatreViewport.classList.remove("is-transitioning");
    updateTheatreNavigation();
  }, 360);
}

function handleTheatreKeyboard(event) {
  if (theatreMode.hidden || feedbackDialog.open) return;
  if (event.key === "Escape") {
    event.preventDefault();
    exitTheatre();
    return;
  }
  if (event.repeat || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;

  if (event.key === "ArrowLeft" && theatreStep > 0) {
    event.preventDefault();
    goToTheatreStep(theatreStep - 1);
  } else if (event.key === "ArrowRight" && theatreStep < currentPlay.acts.length) {
    event.preventDefault();
    goToTheatreStep(theatreStep + 1);
  }
}

function loadCollection() {
  try {
    const stored = localStorage.getItem(COLLECTION_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item) => {
      const play = item && item.play;
      return typeof item.id === "string"
        && Number.isFinite(Date.parse(item.collectedAt))
        && play
        && typeof play.title === "string"
        && typeof play.topic === "string"
        && typeof play.subject === "string"
        && typeof play.styleName === "string"
        && Array.isArray(play.acts)
        && play.acts.length === 4
        && typeof play.mnemonic === "string"
        && play.quiz
        && typeof play.quiz.question === "string";
    }).map(normalizeCollectionItem);
  } catch {
    return [];
  }
}

function daysFrom(value, days) {
  const base = value instanceof Date ? value.getTime() : Date.parse(value);
  return new Date(base + days * DAY_MS).toISOString();
}

function normalizeCollectionItem(item) {
  const reviewStage = Number.isInteger(item.reviewStage)
    ? Math.max(0, Math.min(REVIEW_INTERVALS.length - 1, item.reviewStage))
    : 0;
  const reviewCompleted = Boolean(item.reviewCompleted);
  const hasDueDate = Number.isFinite(Date.parse(item.reviewDueAt));

  return {
    ...item,
    mastered: Boolean(item.mastered),
    reviewStage,
    reviewCompleted,
    reviewDueAt: reviewCompleted ? null : hasDueDate ? item.reviewDueAt : daysFrom(item.collectedAt, REVIEW_INTERVALS[reviewStage]),
    lastReviewedAt: Number.isFinite(Date.parse(item.lastReviewedAt)) ? item.lastReviewedAt : null,
    lastReviewResult: ["remembered", "again"].includes(item.lastReviewResult) ? item.lastReviewResult : null
  };
}

function persistCollection(items) {
  try {
    localStorage.setItem(COLLECTION_STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    showToast("保存失败：请检查浏览器是否允许本地存储。");
    return false;
  }
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  appToast.textContent = message;
  appToast.hidden = false;
  toastTimer = window.setTimeout(() => {
    appToast.hidden = true;
  }, 2400);
}

function updateCollectionCount() {
  myTheatreCount.textContent = String(collectionItems.length);
  myTheatreButton.setAttribute("aria-label", `我的剧场，${collectionItems.length} 部收藏`);
}

function getCollectionKey(play) {
  const subject = play.subject.normalize("NFC").trim().toLowerCase();
  const topic = play.topic.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();
  return `${subject}::${topic}`;
}

function markFavoriteButton(button) {
  button.disabled = true;
  button.classList.add("is-saved");
  button.setAttribute("aria-label", "已收藏到我的剧场");
  button.innerHTML = `
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10L8.2 13.7L15.5 6.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <span>已收藏</span>`;
}

function favoritePlay(play, button) {
  const key = getCollectionKey(play);
  if (collectionItems.some((item) => getCollectionKey(item.play) === key)) {
    markFavoriteButton(button);
    showToast("同一知识点已在「我的剧场」中，原复习计划保持不变。");
    return;
  }

  const id = window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `play-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const collectedAt = new Date().toISOString();
  const record = {
    id,
    collectedAt,
    mastered: false,
    reviewStage: 0,
    reviewDueAt: daysFrom(collectedAt, REVIEW_INTERVALS[0]),
    reviewCompleted: false,
    lastReviewedAt: null,
    lastReviewResult: null,
    play: {
      title: play.title,
      topic: play.topic,
      subject: play.subject,
      styleName: play.styleName,
      source: play.source,
      mnemonic: play.mnemonic,
      acts: play.acts,
      quiz: play.quiz
    }
  };
  const nextItems = [record, ...collectionItems];
  if (!persistCollection(nextItems)) return;

  collectionItems = nextItems;
  markFavoriteButton(button);
  updateCollectionCount();
  if (!collectionView.hidden) renderCollection();
  showToast("已收藏到「我的剧场」，刷新后仍会保留。");
}

function formatCollectionDate(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(value));
}

function getReviewLabel(item, now) {
  const difference = Date.parse(item.reviewDueAt) - now;
  if (difference <= 0) {
    const overdueDays = Math.max(1, Math.floor(-difference / DAY_MS));
    return { isDue: true, text: `已到期 ${overdueDays} 天` };
  }
  return { isDue: false, text: `${Math.max(1, Math.ceil(difference / DAY_MS))} 天后复习` };
}

function renderReviewQueue() {
  const now = Date.now();
  const queue = collectionItems
    .filter((item) => !item.reviewCompleted)
    .sort((a, b) => {
      const aDue = Date.parse(a.reviewDueAt) <= now;
      const bDue = Date.parse(b.reviewDueAt) <= now;
      if (aDue !== bDue) return aDue ? -1 : 1;
      return Date.parse(a.reviewDueAt) - Date.parse(b.reviewDueAt);
    });
  const dueCount = queue.filter((item) => Date.parse(item.reviewDueAt) <= now).length;

  reviewSection.hidden = collectionItems.length === 0;
  reviewList.hidden = queue.length === 0;
  reviewQueueEmpty.hidden = queue.length > 0;
  reviewSummary.textContent = dueCount > 0 ? `${dueCount} 部已到期` : `${queue.length} 部待复习`;

  reviewList.innerHTML = queue.map((item) => {
    const play = item.play;
    const review = getReviewLabel(item, now);
    return `
      <article class="review-card ${review.isDue ? "is-due" : ""}">
        <button class="review-replay-button" type="button" data-review-action="replay" data-id="${escapeHTML(item.id)}" aria-label="复习重演 ${escapeHTML(play.title)}">
          <span class="review-card-top">
            <span class="review-stage">${REVIEW_INTERVALS[item.reviewStage]} 天复习档</span>
            <span class="review-due-label">${review.text}</span>
          </span>
          <span class="review-card-title">${escapeHTML(play.title)}</span>
          <span class="review-card-bottom">
            <span>${escapeHTML(play.subject)} · ${escapeHTML(play.styleName)}</span>
            <span class="review-card-action">直接重演<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 9H13M10 6L13 9L10 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </span>
        </button>
      </article>`;
  }).join("");
}

function replayReviewItem(id) {
  const item = collectionItems.find((entry) => entry.id === id && !entry.reviewCompleted);
  if (!item) return;
  renderPlay(item.play, false);
  enterTheatre(id);
}

function completeReview(id, remembered) {
  const current = collectionItems.find((item) => item.id === id);
  if (!current) return;

  const now = new Date();
  let nextStage = current.reviewStage;
  let reviewCompleted = current.reviewCompleted;
  let reviewDueAt = current.reviewDueAt;
  let mastered = current.mastered;
  let message;

  if (remembered && current.reviewStage < REVIEW_INTERVALS.length - 1) {
    nextStage += 1;
    reviewDueAt = daysFrom(now, REVIEW_INTERVALS[nextStage]);
    message = `这次记住了，${REVIEW_INTERVALS[nextStage]} 天后进入下一档复习。`;
  } else if (remembered) {
    reviewCompleted = true;
    reviewDueAt = null;
    mastered = true;
    message = "已完成 1 / 3 / 7 天复习计划，这部短剧已标记为掌握。";
  } else {
    reviewDueAt = daysFrom(now, 1);
    mastered = false;
    message = "已安排明天再复习，当前复习档位保持不变。";
  }

  const nextItems = collectionItems.map((item) => item.id === id ? {
    ...item,
    mastered,
    reviewStage: nextStage,
    reviewDueAt,
    reviewCompleted,
    lastReviewedAt: now.toISOString(),
    lastReviewResult: remembered ? "remembered" : "again"
  } : item);
  if (!persistCollection(nextItems)) return;

  collectionItems = nextItems;
  exitTheatre();
  showCollection();
  showToast(message);
}

function renderCollection() {
  const sortedItems = [...collectionItems].sort((a, b) => Date.parse(b.collectedAt) - Date.parse(a.collectedAt));
  const masteredCount = collectionItems.filter((item) => item.mastered).length;
  collectionSummaryText.textContent = `共收藏 ${collectionItems.length} 部短剧 · ${masteredCount} 部已掌握`;
  collectionEmpty.hidden = sortedItems.length > 0;
  collectionList.hidden = sortedItems.length === 0;
  savedListHeading.hidden = sortedItems.length === 0;
  updateCollectionCount();
  renderReviewQueue();

  collectionList.innerHTML = sortedItems.map((item) => {
    const play = item.play;
    const mastered = item.mastered;
    const safeTitle = escapeHTML(play.title);
    return `
      <article class="collection-card ${mastered ? "is-mastered" : ""}">
        <div class="collection-card-main">
          <div class="collection-card-topline">
            <span class="collection-tag">${escapeHTML(play.subject)}</span>
            <span class="collection-tag">${escapeHTML(play.styleName)}</span>
            <span class="collection-status-badge ${mastered ? "is-mastered" : "is-pending"}">${mastered ? "已掌握" : "待复习"}</span>
          </div>
          <h2>${safeTitle}</h2>
          <p class="collection-topic">${escapeHTML(play.topic)}</p>
          <p class="collection-date">收藏于 <time datetime="${escapeHTML(item.collectedAt)}">${escapeHTML(formatCollectionDate(item.collectedAt))}</time></p>
        </div>
        <div class="collection-card-stub">
          <button class="collection-action collection-replay-button" type="button" data-action="replay" data-id="${escapeHTML(item.id)}" aria-label="重演 ${safeTitle}">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.3"/><path d="M8.5 7L13 10L8.5 13V7Z" fill="currentColor"/></svg>
            重演
          </button>
          <button class="collection-action collection-status-button" type="button" data-action="status" data-id="${escapeHTML(item.id)}" aria-label="将 ${safeTitle} ${mastered ? "设为待复习" : "标记为已掌握"}">
            ${mastered
              ? '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 6V3M5 3H8M5 3L7.5 5.5M15 14V17M15 17H12M15 17L12.5 14.5M15.5 6A6 6 0 0 0 6 4.5M4.5 14A6 6 0 0 0 14 15.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>设为待复习'
              : '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10L8.2 13.7L15.5 6.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>标记已掌握'}
          </button>
          <button class="collection-action collection-delete-button" type="button" data-action="delete" data-id="${escapeHTML(item.id)}" aria-label="删除 ${safeTitle}">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 6H16M8 3.5H12M6 6L6.7 16H13.3L14 6M8.5 8.5V13.5M11.5 8.5V13.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
            删除
          </button>
        </div>
      </article>`;
  }).join("");
}

function showCollection() {
  homeView.hidden = true;
  collectionView.hidden = false;
  myTheatreButton.classList.add("is-active");
  myTheatreButton.setAttribute("aria-current", "page");
  document.title = "我的剧场｜错题短剧场";
  renderCollection();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function showHome(focusComposer = false) {
  collectionView.hidden = true;
  homeView.hidden = false;
  myTheatreButton.classList.remove("is-active");
  myTheatreButton.removeAttribute("aria-current");
  document.title = "错题短剧场｜把错题，演成记住";
  window.scrollTo({ top: 0, behavior: "auto" });

  if (focusComposer) {
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.querySelector(".composer").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      topicInput.focus({ preventScroll: true });
    });
  }
}

function toggleCollectionStatus(id) {
  const current = collectionItems.find((item) => item.id === id);
  if (!current) return;
  const nextMastered = !current.mastered;
  const nextItems = collectionItems.map((item) => item.id === id ? {
    ...item,
    mastered: nextMastered,
    reviewCompleted: nextMastered,
    reviewStage: nextMastered ? item.reviewStage : 0,
    reviewDueAt: nextMastered ? null : daysFrom(new Date(), REVIEW_INTERVALS[0])
  } : item);
  if (!persistCollection(nextItems)) return;

  collectionItems = nextItems;
  renderCollection();
  showToast(nextMastered ? "已标记为「已掌握」，本轮复习结束。" : "已放回「待复习」，明天从 1 天档重新开始。");
}

function deleteCollectionItem(id) {
  const current = collectionItems.find((item) => item.id === id);
  if (!current) return;
  if (!window.confirm(`确定删除${current.play.title}吗？此操作无法撤销。`)) return;

  const nextItems = collectionItems.filter((item) => item.id !== id);
  if (!persistCollection(nextItems)) return;
  collectionItems = nextItems;
  renderCollection();
  showToast("剧目已从我的剧场删除。");
}

function replayCollectionItem(id) {
  const item = collectionItems.find((entry) => entry.id === id);
  if (!item) return;
  renderPlay(item.play, false);
  enterTheatre();
}

function roundedRectPath(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

const NO_LINE_START_CHARS = "，。、；：？！）】》」』”’,.;:?!)]}%";

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  let line = "";

  for (const character of String(text)) {
    if (character === "\n") {
      lines.push(line.trimEnd());
      line = "";
      continue;
    }
    const candidate = line + character;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line.trimEnd());
      line = character.trimStart();
    } else {
      line = candidate;
    }
  }
  if (line || lines.length === 0) lines.push(line.trimEnd());
  if (lines.length > 1) {
    for (let index = 1; index < lines.length; index += 1) {
      while (lines[index] && NO_LINE_START_CHARS.includes(Array.from(lines[index])[0])) {
        const characters = Array.from(lines[index]);
        lines[index - 1] += characters.shift();
        lines[index] = characters.join("");
      }
    }
  }
  const cleaned = lines.filter((line) => line.length > 0);
  return cleaned.length ? cleaned : [""];
}

function layoutFittedCanvasText(context, text, options) {
  const {
    maxWidth, maxFontSize, minFontSize, maxLines = Infinity, maxHeight = Infinity,
    allowEllipsis = false, weight = "600",
    family = '"Songti SC", "SimSun", serif', lineHeightRatio = 1.4
  } = options;
  let fontSize = maxFontSize;
  let lines = [];
  let lineHeight = Math.round(fontSize * lineHeightRatio);

  while (true) {
    context.font = `${weight} ${fontSize}px ${family}`;
    lines = wrapCanvasText(context, text, maxWidth);
    lineHeight = Math.round(fontSize * lineHeightRatio);
    const fits = lines.length <= maxLines && lines.length * lineHeight <= maxHeight;
    if (fits || fontSize <= minFontSize) break;
    fontSize = Math.max(minFontSize, fontSize - 2);
  }

  if (allowEllipsis && lines.length > maxLines) {
    const visibleLines = lines.slice(0, maxLines);
    let lastLine = lines.slice(maxLines - 1).join("");
    while (lastLine && context.measureText(`${lastLine}…`).width > maxWidth) {
      lastLine = Array.from(lastLine).slice(0, -1).join("");
    }
    visibleLines[maxLines - 1] = `${lastLine}…`;
    lines = visibleLines;
  }

  return { lines, fontSize, lineHeight, font: context.font, height: lines.length * lineHeight };
}

function paintCanvasLines(context, layout, x, y, color, maxWidth) {
  context.font = layout.font;
  context.fillStyle = color;
  context.textAlign = "left";
  context.textBaseline = "top";
  layout.lines.forEach((line, index) => {
    context.fillText(line, x, y + index * layout.lineHeight, maxWidth);
  });
}

function drawShareCard(play) {
  const context = shareCanvas.getContext("2d");
  const width = shareCanvas.width;
  const height = shareCanvas.height;
  const isLight = document.documentElement.dataset.theme === "light";
  const palette = isLight ? {
    stageTop: "#eef3f9",
    stageMid: "#e4ebf3",
    stageBottom: "#d9e1ea",
    beam: ["rgba(255, 255, 255, 0.62)", "rgba(255, 255, 255, 0.22)"],
    curtainLeft: ["rgba(184, 50, 68, 0.16)", "rgba(184, 50, 68, 0.05)"],
    curtainRight: ["rgba(150, 62, 82, 0.13)", "rgba(150, 62, 82, 0.04)"],
    floor: "rgba(184, 50, 68, 0.09)",
    panelShadow: "rgba(40, 56, 74, 0.20)",
    panelBase: "rgba(255, 255, 255, 0.58)",
    glassTop: "rgba(255, 255, 255, 0.78)",
    glassMid: "rgba(255, 255, 255, 0.52)",
    glassBottom: "rgba(255, 255, 255, 0.38)",
    gloss: "rgba(255, 255, 255, 0.85)",
    reflect: "rgba(184, 50, 68, 0.07)",
    edge: "rgba(120, 141, 165, 0.40)",
    edgeInner: "rgba(255, 255, 255, 0.90)",
    shine: ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.95)", "rgba(255, 255, 255, 0)"],
    divider: "rgba(28, 39, 51, 0.22)",
    hairline: "rgba(28, 39, 51, 0.14)",
    notch: "rgba(214, 223, 233, 0.85)",
    chipFill: "rgba(184, 50, 68, 0.08)",
    chipEdge: "rgba(184, 50, 68, 0.34)",
    accent: "#a3263a",
    title: "#1c2733",
    muted: "#45525f",
    titleGradient: [[0, "#1f2a36"], [0.62, "#7c2635"], [1, "#b83244"]],
    eyebrowGradient: [[0, "#8a2432"], [1, "#b83244"]]
  } : {
    stageTop: "#1a2839",
    stageMid: "#111b27",
    stageBottom: "#080b10",
    beam: ["rgba(210, 224, 240, 0.13)", "rgba(210, 224, 240, 0.04)"],
    curtainLeft: ["rgba(168, 56, 72, 0.36)", "rgba(134, 44, 58, 0.13)"],
    curtainRight: ["rgba(160, 52, 68, 0.30)", "rgba(128, 42, 56, 0.11)"],
    floor: "rgba(146, 46, 62, 0.24)",
    panelShadow: "rgba(0, 0, 0, 0.55)",
    panelBase: "rgba(8, 12, 18, 0.62)",
    glassTop: "rgba(198, 214, 234, 0.17)",
    glassMid: "rgba(198, 214, 234, 0.085)",
    glassBottom: "rgba(198, 214, 234, 0.04)",
    gloss: "rgba(255, 255, 255, 0.20)",
    reflect: "rgba(244, 177, 185, 0.12)",
    edge: "rgba(255, 255, 255, 0.32)",
    edgeInner: "rgba(255, 255, 255, 0.08)",
    shine: ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.42)", "rgba(255, 255, 255, 0)"],
    divider: "rgba(255, 255, 255, 0.26)",
    hairline: "rgba(255, 255, 255, 0.14)",
    notch: "rgba(12, 18, 26, 0.55)",
    chipFill: "rgba(255, 255, 255, 0.10)",
    chipEdge: "rgba(244, 177, 185, 0.52)",
    accent: "#f4b1b9",
    title: "#f6f9fc",
    muted: "#c6d1dd",
    titleGradient: [[0, "#ffffff"], [0.58, "#f6bcc4"], [1, "#c2d5f5"]],
    eyebrowGradient: [[0, "#f4b1b9"], [1, "#bfd2f2"]]
  };

  context.clearRect(0, 0, width, height);

  const background = context.createLinearGradient(0, 0, 0, height);
  background.addColorStop(0, palette.stageTop);
  background.addColorStop(0.42, palette.stageMid);
  background.addColorStop(1, palette.stageBottom);
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  const beam = context.createRadialGradient(540, -140, 40, 540, -140, 860);
  beam.addColorStop(0, palette.beam[0]);
  beam.addColorStop(0.5, palette.beam[1]);
  beam.addColorStop(1, "rgba(255, 255, 255, 0)");
  context.fillStyle = beam;
  context.fillRect(0, 0, width, 980);

  const leftCurtainGlow = context.createRadialGradient(70, 60, 10, 70, 60, 700);
  leftCurtainGlow.addColorStop(0, palette.curtainLeft[0]);
  leftCurtainGlow.addColorStop(0.52, palette.curtainLeft[1]);
  leftCurtainGlow.addColorStop(1, "rgba(120, 32, 46, 0)");
  context.fillStyle = leftCurtainGlow;
  context.fillRect(0, 0, width, 940);

  const rightCurtainGlow = context.createRadialGradient(width - 60, 90, 10, width - 60, 90, 620);
  rightCurtainGlow.addColorStop(0, palette.curtainRight[0]);
  rightCurtainGlow.addColorStop(0.52, palette.curtainRight[1]);
  rightCurtainGlow.addColorStop(1, "rgba(110, 30, 42, 0)");
  context.fillStyle = rightCurtainGlow;
  context.fillRect(0, 0, width, 900);

  const floorGlow = context.createRadialGradient(540, height + 60, 80, 540, height + 60, 780);
  floorGlow.addColorStop(0, palette.floor);
  floorGlow.addColorStop(1, "rgba(120, 32, 46, 0)");
  context.fillStyle = floorGlow;
  context.fillRect(0, height - 640, width, 640);

  const panel = { x: 84, y: 96, width: 912, height: 1248, radius: 42 };
  const paddingX = 68;
  const contentX = panel.x + paddingX;
  const contentWidth = panel.width - paddingX * 2;
  const centerX = panel.x + panel.width / 2;

  const titleLayout = layoutFittedCanvasText(context, play.title, {
    maxWidth: contentWidth,
    maxFontSize: 54,
    minFontSize: 36,
    maxLines: 3,
    allowEllipsis: true,
    family: '"Songti SC", "SimSun", serif',
    lineHeightRatio: 1.34
  });
  const mnemonicLayout = layoutFittedCanvasText(context, play.mnemonic, {
    maxWidth: contentWidth - 56,
    maxFontSize: 44,
    minFontSize: 26,
    maxHeight: 560,
    family: '"Songti SC", "SimSun", serif',
    lineHeightRatio: 1.62
  });

  const blocks = [26, 54, titleLayout.height, 28, mnemonicLayout.height, 44];
  const gapWeights = [0.9, 1.1, 1.3, 0.9, 1.0];
  const weightTotal = gapWeights.reduce((sum, value) => sum + value, 0);
  const innerTop = panel.y + 82;
  const innerBottom = panel.y + panel.height - 74;
  const usedHeight = blocks.reduce((sum, value) => sum + value, 0);
  const gapUnit = Math.max(16, (innerBottom - innerTop - usedHeight) / weightTotal);

  let cursor = innerTop;
  const eyebrowY = cursor;
  cursor += blocks[0] + gapUnit * gapWeights[0];

  const chipY = cursor;
  cursor += blocks[1] + gapUnit * gapWeights[1];

  const titleY = cursor;
  cursor += blocks[2];
  const titleGap = gapUnit * gapWeights[2];
  const dividerY = cursor + titleGap / 2;
  cursor += titleGap;

  const labelY = cursor;
  cursor += blocks[3] + gapUnit * gapWeights[3];

  const mnemonicY = cursor;
  cursor += blocks[4];
  const mnemonicGap = gapUnit * gapWeights[4];
  const hairlineY = cursor + mnemonicGap * 0.58;
  cursor += mnemonicGap;

  const footerY = cursor;

  context.save();
  context.shadowColor = palette.panelShadow;
  context.shadowBlur = 80;
  context.shadowOffsetY = 30;
  roundedRectPath(context, panel.x, panel.y, panel.width, panel.height, panel.radius);
  context.fillStyle = palette.panelBase;
  context.fill();
  context.restore();

  const glass = context.createLinearGradient(0, panel.y, 0, panel.y + panel.height);
  glass.addColorStop(0, palette.glassTop);
  glass.addColorStop(0.36, palette.glassMid);
  glass.addColorStop(1, palette.glassBottom);
  roundedRectPath(context, panel.x, panel.y, panel.width, panel.height, panel.radius);
  context.fillStyle = glass;
  context.fill();

  context.save();
  roundedRectPath(context, panel.x, panel.y, panel.width, panel.height, panel.radius);
  context.clip();
  const gloss = context.createLinearGradient(0, panel.y, 0, panel.y + panel.height * 0.48);
  gloss.addColorStop(0, palette.gloss);
  gloss.addColorStop(1, "rgba(255, 255, 255, 0)");
  context.fillStyle = gloss;
  context.fillRect(panel.x, panel.y, panel.width, panel.height * 0.48);

  const glassReflect = context.createRadialGradient(centerX, panel.y + 30, 20, centerX, panel.y + 30, 560);
  glassReflect.addColorStop(0, palette.reflect);
  glassReflect.addColorStop(1, "rgba(244, 177, 185, 0)");
  context.fillStyle = glassReflect;
  context.fillRect(panel.x, panel.y, panel.width, 720);
  context.restore();

  const edgeShine = context.createLinearGradient(contentX, 0, contentX + contentWidth, 0);
  edgeShine.addColorStop(0, palette.shine[0]);
  edgeShine.addColorStop(0.5, palette.shine[1]);
  edgeShine.addColorStop(1, palette.shine[2]);
  context.strokeStyle = edgeShine;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(panel.x + 54, panel.y + 1.5);
  context.lineTo(panel.x + panel.width - 54, panel.y + 1.5);
  context.stroke();

  roundedRectPath(context, panel.x, panel.y, panel.width, panel.height, panel.radius);
  context.strokeStyle = palette.edge;
  context.lineWidth = 2;
  context.stroke();

  roundedRectPath(context, panel.x + 4, panel.y + 4, panel.width - 8, panel.height - 8, panel.radius - 4);
  context.strokeStyle = palette.edgeInner;
  context.lineWidth = 1;
  context.stroke();

  context.textAlign = "left";
  context.textBaseline = "top";
  context.font = '22px Georgia, "Microsoft YaHei", serif';
  const eyebrowText = "M E M O R Y   T H E A T R E";
  const eyebrowGradient = context.createLinearGradient(contentX, 0, contentX + context.measureText(eyebrowText).width, 0);
  palette.eyebrowGradient.forEach(([stop, color]) => eyebrowGradient.addColorStop(stop, color));
  context.fillStyle = eyebrowGradient;
  context.fillText(eyebrowText, contentX, eyebrowY);

  const subject = `学科 / ${play.subject}`;
  context.font = '600 24px "PingFang SC", "Microsoft YaHei", sans-serif';
  const subjectWidth = Math.ceil(context.measureText(subject).width) + 46;
  roundedRectPath(context, contentX, chipY, subjectWidth, 54, 27);
  context.fillStyle = palette.chipFill;
  context.fill();
  context.strokeStyle = palette.chipEdge;
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = palette.accent;
  context.textBaseline = "middle";
  context.fillText(subject, contentX + 23, chipY + 28);
  context.textBaseline = "top";

  const titleGradient = context.createLinearGradient(contentX, titleY, contentX + contentWidth, titleY + titleLayout.height);
  palette.titleGradient.forEach(([stop, color]) => titleGradient.addColorStop(stop, color));
  paintCanvasLines(context, titleLayout, contentX, titleY, titleGradient, contentWidth);

  context.strokeStyle = palette.divider;
  context.lineWidth = 2;
  context.setLineDash([9, 13]);
  context.beginPath();
  context.moveTo(contentX, dividerY);
  context.lineTo(contentX + contentWidth, dividerY);
  context.stroke();
  context.setLineDash([]);

  [panel.x, panel.x + panel.width].forEach((notchX) => {
    context.beginPath();
    context.arc(notchX, dividerY, 15, 0, Math.PI * 2);
    context.fillStyle = palette.notch;
    context.fill();
    context.strokeStyle = palette.divider;
    context.lineWidth = 1.4;
    context.stroke();
  });

  context.fillStyle = palette.accent;
  context.font = '600 24px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText("今晚的记忆口诀", contentX, labelY);

  context.fillStyle = isLight ? "rgba(184, 50, 68, 0.36)" : "rgba(244, 177, 185, 0.42)";
  context.font = '96px Georgia, "SimSun", serif';
  context.fillText("“", contentX - 4, mnemonicY - 44);

  paintCanvasLines(context, mnemonicLayout, contentX + 52, mnemonicY, palette.accent, contentWidth - 56);

  context.strokeStyle = palette.hairline;
  context.lineWidth = 1.6;
  context.beginPath();
  context.moveTo(contentX, hairlineY);
  context.lineTo(contentX + contentWidth, hairlineY);
  context.stroke();

  context.fillStyle = palette.title;
  context.font = '600 34px "Songti SC", "SimSun", serif';
  context.fillText("《错题短剧场》", contentX, footerY);

  context.fillStyle = palette.muted;
  context.font = '21px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.textAlign = "right";
  context.fillText("30 秒 · 四幕 · 一个知识点", contentX + contentWidth, footerY + 8);
  context.textAlign = "left";
}

function openShareCard(play) {
  shareReturnFocus = document.activeElement;
  drawShareCard(play);
  const imageUrl = shareCanvas.toDataURL("image/png");
  const safeName = Array.from(play.title.replace(/[《》]/g, "").replace(/[\\/:*?"<>|]/g, "-")).slice(0, 40).join("");
  shareImage.src = imageUrl;
  shareImage.alt = `${play.title}，${play.subject}记忆口诀分享卡`;
  shareDownload.href = imageUrl;
  shareDownload.download = `错题短剧场-${safeName || "分享卡"}.png`;
  shareModal.hidden = false;
  document.body.classList.add("share-open");
  shareModal.focus({ preventScroll: true });
}

function closeShareCard() {
  if (shareModal.hidden) return;
  shareModal.hidden = true;
  document.body.classList.remove("share-open");
  if (shareReturnFocus && shareReturnFocus.isConnected) {
    shareReturnFocus.focus({ preventScroll: true });
  }
  shareReturnFocus = null;
}

function handleShareKeyboard(event) {
  if (!shareModal.hidden && event.key === "Escape") {
    event.preventDefault();
    closeShareCard();
  }
}

function truncateCharacters(value, limit) {
  const characters = Array.from(value);
  return characters.length > limit ? characters.slice(0, limit).join("") : value;
}

function buildFeedbackFields() {
  return {
    type: feedbackForm.elements["feedback-type"].value,
    topic: feedbackTopic.value.trim(),
    subject: feedbackSubject.value.trim(),
    style: feedbackStyle.value.trim(),
    description: feedbackDescription.value.trim()
  };
}

function buildFeedbackTitle(type, topic) {
  return `[${type}] ${topic || "错题短剧场反馈"}`;
}

function buildFeedbackBody({ type, topic, subject, style, description }) {
  return [
    "### 反馈类型", type,
    "### 知识点", topic || "未填写",
    "### 学科", subject || "未填写",
    "### 风格", style || "未填写",
    "### 描述", description || "未填写",
    "---", "来自错题短剧场反馈面板"
  ].join("\n\n");
}

function createIssueUrl(title, body) {
  const url = new URL(FEEDBACK_ISSUE_URL);
  url.searchParams.set("title", title);
  if (typeof body === "string") url.searchParams.set("body", body);
  return url;
}

function getUrlBytes(url) {
  return new TextEncoder().encode(url.toString()).length;
}

function fitTruncatedDescription(fields, title) {
  const descriptionCharacters = Array.from(fields.description);
  let fitted = null;
  let low = 0;
  let high = descriptionCharacters.length;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const shortened = descriptionCharacters.slice(0, middle).join("") + FEEDBACK_TRUNCATION_SUFFIX;
    const candidate = createIssueUrl(title, buildFeedbackBody({ ...fields, description: shortened }));
    if (getUrlBytes(candidate) <= FEEDBACK_MAX_URL_BYTES) {
      fitted = candidate;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return fitted;
}

function setFeedbackLinkNote(message) {
  feedbackLinkNote.textContent = message;
  feedbackLinkNote.hidden = !message;
}

function updateFeedbackIssueLink() {
  const fields = buildFeedbackFields();
  const topic = truncateCharacters(fields.topic, FEEDBACK_TOPIC_LIMIT);
  const title = buildFeedbackTitle(fields.type, topic);
  const base = { ...fields, topic };

  const fullUrl = createIssueUrl(title, buildFeedbackBody(base));
  if (getUrlBytes(fullUrl) <= FEEDBACK_MAX_URL_BYTES) {
    feedbackIssueLink.href = fullUrl.toString();
    feedbackLinkState = "full";
    setFeedbackLinkNote("");
    return;
  }

  const fittedUrl = fitTruncatedDescription(base, title);
  if (fittedUrl) {
    feedbackIssueLink.href = fittedUrl.toString();
    feedbackLinkState = "truncated";
    setFeedbackLinkNote("描述较长，预填链接已按长度截断，并在描述末尾标注。完整内容请用「复制反馈内容」后粘贴。");
    return;
  }

  feedbackIssueLink.href = createIssueUrl(truncateCharacters(title, 60), null).toString();
  feedbackLinkState = "title-only";
  setFeedbackLinkNote("内容较长，请用复制反馈内容后粘贴；预填链接只带标题。");
}

function openFeedbackPanel() {
  if (feedbackDialog.open) return;
  feedbackTopic.value = truncateCharacters(currentPlay?.topic || "", FEEDBACK_TOPIC_LIMIT);
  feedbackSubject.value = truncateCharacters(currentPlay?.subject || "", 30);
  feedbackStyle.value = truncateCharacters(currentPlay?.styleName || "", 30);
  feedbackStatus.textContent = "";
  updateFeedbackIssueLink();
  feedbackDialog.showModal();
  document.body.classList.add("feedback-open");
}

async function copyFeedbackContent() {
  const fields = buildFeedbackFields();
  const title = buildFeedbackTitle(fields.type, fields.topic);
  const body = buildFeedbackBody(fields);
  const content = `标题：${title}\n\n${body}`;
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(content);
    } else {
      const copyBuffer = document.createElement("textarea");
      copyBuffer.value = content;
      copyBuffer.setAttribute("readonly", "");
      copyBuffer.setAttribute("aria-hidden", "true");
      copyBuffer.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      feedbackDialog.appendChild(copyBuffer);
      copyBuffer.select();
      const copied = document.execCommand("copy");
      copyBuffer.remove();
      feedbackCopy.focus({ preventScroll: true });
      if (!copied) throw new Error("copy command unavailable");
    }
    feedbackStatus.textContent = "反馈内容已复制，可粘贴到 GitHub Issue 或其他渠道。";
  } catch {
    feedbackStatus.textContent = "复制未成功，请允许浏览器访问剪贴板后重试，或使用 Issue 链接。";
  }
}

function updateTopicCount() {
  topicCount.textContent = `${topicInput.value.length} / ${topicInput.maxLength}`;
}

function clearTopicError() {
  topicError.textContent = "";
  topicInput.removeAttribute("aria-invalid");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (form.getAttribute("aria-busy") === "true") return;

  const topic = topicInput.value.trim();
  if (!topic) {
    topicError.textContent = "请先写下一道错题或一个知识点，剧场才有主角。";
    topicInput.setAttribute("aria-invalid", "true");
    topicInput.focus();
    return;
  }

  const detectedSubjects = detectTopicSubjects(topic);
  if (detectedSubjects.length > 1) {
    topicError.textContent = `检测到${detectedSubjects.join("、")}的混合输入。请拆成两次，每次保留一个学科的知识点，避免概念串台。`;
    topicInput.setAttribute("aria-invalid", "true");
    topicInput.focus();
    return;
  }

  clearTopicError();
  const actualSubject = detectedSubjects[0] || null;
  const subjectCorrected = Boolean(actualSubject && subjectSelect.value !== actualSubject);
  if (subjectCorrected) subjectSelect.value = actualSubject;

  const submitButton = form.querySelector(".curtain-button");
  const buttonTitle = submitButton.querySelector("strong");
  const buttonHint = submitButton.querySelector("small");
  form.setAttribute("aria-busy", "true");
  submitButton.disabled = true;
  buttonTitle.textContent = "开演中";
  buttonHint.textContent = "正在整理四幕分镜";

  const style = form.elements.style.value;
  const confusion = confusionInput.value.trim() || "条件一变，我就不知道该用哪条规则。";
  const play = createTemplatePlay(topic, subjectSelect.value, confusion, style);
  renderPlay(play);
  if (subjectCorrected) {
    showToast(`所选学科与知识点不一致，已自动改为「${actualSubject}」并按实际学科生成。`);
  }

  window.setTimeout(() => {
    form.setAttribute("aria-busy", "false");
    submitButton.disabled = false;
    buttonTitle.textContent = "开演";
    buttonHint.textContent = "生成我的 30 秒短剧";
  }, 360);
});

topicInput.addEventListener("input", () => {
  updateTopicCount();
  clearTopicError();
});

function loadExample(key) {
  const example = examples[key];
  topicInput.value = example.form.topic;
  subjectSelect.value = example.form.subject;
  confusionInput.value = example.form.confusion;
  form.elements.style.value = example.form.style;
  updateTopicCount();
  clearTopicError();
  renderPlay(example.play);
}

document.querySelectorAll("[data-example]").forEach((button) => {
  button.addEventListener("click", () => loadExample(button.dataset.example));
});

document.querySelector("[data-direct-example='lenz']").addEventListener("click", () => {
  loadExample("lenz");
  enterTheatre();
});

encoreButton.addEventListener("click", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelector(".composer").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  window.setTimeout(() => topicInput.focus({ preventScroll: true }), reduceMotion ? 0 : 260);
});

theatreExit.addEventListener("click", exitTheatre);
theatrePrev.addEventListener("click", () => goToTheatreStep(theatreStep - 1));
theatreNext.addEventListener("click", () => {
  if (theatreStep === currentPlay.acts.length) {
    exitTheatre();
  } else {
    goToTheatreStep(theatreStep + 1);
  }
});
document.addEventListener("keydown", handleTheatreKeyboard);
document.addEventListener("keydown", handleShareKeyboard);
shareClose.addEventListener("click", closeShareCard);
shareModal.addEventListener("click", (event) => {
  if (event.target === shareModal) closeShareCard();
});

feedbackOpen.addEventListener("click", openFeedbackPanel);
feedbackClose.addEventListener("click", () => feedbackDialog.close());
feedbackCopy.addEventListener("click", copyFeedbackContent);
feedbackIssueLink.addEventListener("click", () => {
  updateFeedbackIssueLink();
  feedbackStatus.textContent = feedbackLinkState === "title-only"
    ? "内容较长，请用复制反馈内容后粘贴；预填链接只带标题。"
    : "已请求在新窗口打开 GitHub Issue，请检查预填内容后提交。";
});
feedbackForm.addEventListener("submit", (event) => event.preventDefault());
feedbackForm.addEventListener("input", () => {
  feedbackStatus.textContent = "";
  updateFeedbackIssueLink();
});
feedbackDialog.addEventListener("click", (event) => {
  if (event.target === feedbackDialog) feedbackDialog.close();
});
feedbackDialog.addEventListener("close", () => {
  document.body.classList.remove("feedback-open");
  if (feedbackOpen.isConnected) feedbackOpen.focus({ preventScroll: true });
});

myTheatreButton.addEventListener("click", showCollection);
homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  showHome();
});
collectionCreate.addEventListener("click", () => showHome(true));
emptyCreate.addEventListener("click", () => showHome(true));
collectionList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  if (button.dataset.action === "replay") replayCollectionItem(button.dataset.id);
  if (button.dataset.action === "status") toggleCollectionStatus(button.dataset.id);
  if (button.dataset.action === "delete") deleteCollectionItem(button.dataset.id);
});
reviewList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-review-action='replay']");
  if (button) replayReviewItem(button.dataset.id);
});

updateTopicCount();
updateCollectionCount();
