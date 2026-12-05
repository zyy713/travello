const lilliputBank = [
  {
    "title": [
      "The city festival",
      "广场庆典"
    ],
    "story": [
      "A low banner blocks the only route for the parade float. The band is already playing.",
      "乐声已响，低垂的横幅挡住了花车唯一的通道。"
    ],
    "options": [
      {
        "label": [
          "Walk the route.",
          "走一遍巡游路线。"
        ],
        "feedback": [
          "Behind the bandstand you find a lane wide enough for the float.",
          "乐台后的小巷足够花车通过。"
        ],
        "points": 2
      },
      {
        "label": [
          "Ask the banner makers.",
          "问问制作横幅的人。"
        ],
        "feedback": [
          "The makers show you which end can be released safely.",
          "制作者指出了可以安全解开的那端。"
        ],
        "points": 1
      },
      {
        "label": [
          "Turn the float sideways.",
          "让花车侧身转弯。"
        ],
        "feedback": [
          "Its wheels clear the first post, but the rear corner catches.",
          "前轮绕过柱子，后角却被卡住。"
        ],
        "points": 0
      }
    ],
    "axis": 2,
    "img": "q01.png"
  },
  {
    "title": [
      "A bridge for two",
      "窄桥相遇"
    ],
    "story": [
      "Two travelers reach opposite ends of a narrow bridge at the same time.",
      "两位旅人同时抵达一座窄桥的两端。"
    ],
    "options": [
      {
        "label": [
          "Sketch a waiting area.",
          "画出等候区。"
        ],
        "feedback": [
          "A simple waiting space keeps the next pair off the bridge.",
          "等候区让下一组旅人留在桥外。"
        ],
        "points": 1
      },
      {
        "label": [
          "Mark two passing bays.",
          "画出两处让行点。"
        ],
        "feedback": [
          "The travelers compare the bays and choose the wider one.",
          "两人比较后选择了较宽的一处。"
        ],
        "points": 2
      },
      {
        "label": [
          "Send one traveler first.",
          "先让一人通过。"
        ],
        "feedback": [
          "One crosses while the other waits on the bank.",
          "一人过桥，另一人在岸边等候。"
        ],
        "points": 0
      }
    ],
    "axis": 4,
    "img": "q02.png"
  },
  {
    "title": [
      "The wobbly wheel",
      "摇晃的车轮"
    ],
    "story": [
      "A miniature cart leans to one side whenever it starts down the ramp.",
      "小推车每次下坡都会向一侧倾斜。"
    ],
    "options": [
      {
        "label": [
          "Push it more gently.",
          "试着轻推小车。"
        ],
        "feedback": [
          "It travels farther before beginning to wobble again.",
          "小车多走了一段，又开始晃动。"
        ],
        "points": 0
      },
      {
        "label": [
          "Brace the axle.",
          "加固车轴。"
        ],
        "feedback": [
          "The axle holds, but the wheel still needs aligning.",
          "车轴固定住了，车轮仍需校准。"
        ],
        "points": 1
      },
      {
        "label": [
          "Adjust one wheel and retest.",
          "调整一个车轮后重试。"
        ],
        "feedback": [
          "The cart now rolls straight over the same patch.",
          "小车终于直直地驶过同一路段。"
        ],
        "points": 2
      }
    ],
    "axis": 0,
    "img": "q03.png"
  },
  {
    "title": [
      "Flags at the quay",
      "码头旗语"
    ],
    "story": [
      "A boat pauses outside the harbor. Two signalers seem to be giving different instructions.",
      "一艘船停在港外，两位旗手发出的指令似乎不同。"
    ],
    "options": [
      {
        "label": [
          "Ask each signaler to repeat.",
          "请两位旗手分别复述。"
        ],
        "feedback": [
          "They discover one is calling a tug and the other the ferry.",
          "一人呼叫拖船，另一人呼叫渡轮。"
        ],
        "points": 2
      },
      {
        "label": [
          "Wave the nearer flag.",
          "挥动较近的旗。"
        ],
        "feedback": [
          "The boat slows and waits for a clearer reply.",
          "船只减速，等待更清楚的回应。"
        ],
        "points": 0
      },
      {
        "label": [
          "Agree on a return signal.",
          "约定回传信号。"
        ],
        "feedback": [
          "The crew repeats the signal and both sides confirm it.",
          "船员回传信号，双方确认无误。"
        ],
        "points": 1
      }
    ],
    "axis": 1,
    "img": "q04.png"
  },
  {
    "title": [
      "Two festival songs",
      "两首庆典曲"
    ],
    "story": [
      "A drummer and a horn player each bring a different tune to rehearsal.",
      "鼓手和号手各自带来了一首不同的曲子。"
    ],
    "options": [
      {
        "label": [
          "Try alternating phrases.",
          "试试交替演奏乐句。"
        ],
        "feedback": [
          "The two tunes answer one another across the square.",
          "两首曲子在广场上彼此呼应。"
        ],
        "points": 2
      },
      {
        "label": [
          "Hear both tunes in full.",
          "完整听完两首曲子。"
        ],
        "feedback": [
          "A shared rhythm emerges in their final bars.",
          "两首曲子的结尾有相同的节奏。"
        ],
        "points": 1
      },
      {
        "label": [
          "Keep the familiar tune.",
          "保留熟悉的曲调。"
        ],
        "feedback": [
          "The band starts quickly; the other tune stays unheard.",
          "乐队很快奏响，另一首曲子尚未被听见。"
        ],
        "points": 0
      }
    ],
    "axis": 5,
    "img": "q05.png"
  },
  {
    "title": [
      "Lengths of ribbon",
      "丝带的长度"
    ],
    "story": [
      "The tailors cut ribbons for the same banner, but the ends do not meet.",
      "裁缝为同一横幅剪下丝带，两端却无法对齐。"
    ],
    "options": [
      {
        "label": [
          "Compare by eye.",
          "目测比较长度。"
        ],
        "feedback": [
          "Two strips look alike until they are laid flat.",
          "两条丝带看似一样，铺平后才显出差异。"
        ],
        "points": 0
      },
      {
        "label": [
          "Mark a sample ribbon.",
          "留一条标准样带。"
        ],
        "feedback": [
          "The next batch matches the sample length.",
          "下一批丝带都与样带等长。"
        ],
        "points": 1
      },
      {
        "label": [
          "Check from the same zero.",
          "从同一零刻度测量。"
        ],
        "feedback": [
          "The tails line up once both tailors share a starting mark.",
          "两人使用同一起点后，丝带末端对齐了。"
        ],
        "points": 2
      }
    ],
    "axis": 2,
    "img": "q06.png"
  },
  {
    "title": [
      "Tracks at the palace",
      "宫墙边的足迹"
    ],
    "story": [
      "A trail of prints turns sharply before the palace arch. The gatekeeper wants to know why.",
      "一串足迹在宫门前急转，守门人想弄清原因。"
    ],
    "options": [
      {
        "label": [
          "Compare prints on both sides.",
          "比较转弯前后的足迹。"
        ],
        "feedback": [
          "The stride shortens beside a loose paving stone.",
          "一块松动的石板旁，步幅明显变短。"
        ],
        "points": 2
      },
      {
        "label": [
          "Ask the gatekeeper.",
          "询问守门人。"
        ],
        "feedback": [
          "The gatekeeper remembers a delivery cart blocking the way.",
          "守门人记得曾有送货车挡住道路。"
        ],
        "points": 1
      },
      {
        "label": [
          "Follow the deepest print.",
          "沿最深的脚印追踪。"
        ],
        "feedback": [
          "It leads to a puddle where several tracks overlap.",
          "脚印通向水洼，几串足迹在此重叠。"
        ],
        "points": 0
      }
    ],
    "axis": 3,
    "img": "q07.png"
  },
  {
    "title": [
      "A gate for the plaza",
      "广场的新入口"
    ],
    "story": [
      "The festival gate must admit both carts and visitors on foot.",
      "庆典入口既要让货车通行，也要容纳步行的访客。"
    ],
    "options": [
      {
        "label": [
          "Move the gate sign.",
          "移动入口标牌。"
        ],
        "feedback": [
          "The sign is clearer, but both streams still meet.",
          "入口更醒目了，两股人流仍然交汇。"
        ],
        "points": 0
      },
      {
        "label": [
          "Lay out two entrances.",
          "排出两条入口。"
        ],
        "feedback": [
          "The builders compare how each route handles a crowd.",
          "工人可以比较各条路线的人流。"
        ],
        "points": 2
      },
      {
        "label": [
          "Widen the central arch.",
          "拓宽中央拱门。"
        ],
        "feedback": [
          "The cart passes, though pedestrians still pause.",
          "货车通过了，行人仍需停步。"
        ],
        "points": 1
      }
    ],
    "axis": 4,
    "img": "q08.png"
  },
  {
    "title": [
      "The water lift",
      "井边的滑轮"
    ],
    "story": [
      "A full bucket swings as a helper pulls it toward the upper platform.",
      "助手拉起满水的桶，水桶向高台摆动。"
    ],
    "options": [
      {
        "label": [
          "Pull faster.",
          "加快拉绳。"
        ],
        "feedback": [
          "The bucket rises quickly and spills at the edge.",
          "水桶迅速升起，又在边缘洒出水来。"
        ],
        "points": 0
      },
      {
        "label": [
          "Fit a guide rope.",
          "加一根引导绳。"
        ],
        "feedback": [
          "A second helper steadies the bucket from below.",
          "另一位助手在下方稳住了桶身。"
        ],
        "points": 1
      },
      {
        "label": [
          "Test with half a bucket.",
          "先用半桶水试拉。"
        ],
        "feedback": [
          "The helper finds a steadier pulling speed.",
          "助手找到了更平稳的拉绳速度。"
        ],
        "points": 2
      }
    ],
    "axis": 0,
    "img": "q09.png"
  },
  {
    "title": [
      "The messenger’s turn",
      "信使的岔路"
    ],
    "story": [
      "Two messengers point in opposite directions for the same delivery.",
      "两位信使为同一趟投递指出了相反方向。"
    ],
    "options": [
      {
        "label": [
          "Read both addresses aloud.",
          "一起读出两个地址。"
        ],
        "feedback": [
          "The street is the same, but the entrances face different lanes.",
          "街道相同，两处入口却朝向不同巷子。"
        ],
        "points": 2
      },
      {
        "label": [
          "Follow the first messenger.",
          "跟随先到的信使。"
        ],
        "feedback": [
          "The first lane takes you to a closed side door.",
          "第一条巷子通向关闭的侧门。"
        ],
        "points": 0
      },
      {
        "label": [
          "Ask the recipient to confirm.",
          "请收件人确认。"
        ],
        "feedback": [
          "A description of the blue awning settles the disagreement.",
          "收件人说出蓝色雨棚，大家确定了入口。"
        ],
        "points": 1
      }
    ],
    "axis": 1,
    "img": "q10.png"
  },
  {
    "title": [
      "The kite maker",
      "陌生的风筝匠"
    ],
    "story": [
      "A visiting maker brings an unfamiliar kite with an uneven frame.",
      "远道而来的工匠带来了一只骨架不对称的风筝。"
    ],
    "options": [
      {
        "label": [
          "Straighten its frame.",
          "把骨架调对称。"
        ],
        "feedback": [
          "The maker explains why that angle helps it climb.",
          "工匠解释了这个角度如何帮助风筝爬升。"
        ],
        "points": 0
      },
      {
        "label": [
          "Sketch a bird around the tilted frame.",
          "顺着倾斜的骨架画一只飞鸟。"
        ],
        "feedback": [
          "One raised wing turns the uneven outline into a bird banking in the wind.",
          "一边高起的翅膀，让不对称的风筝看起来像在风里转弯的鸟。"
        ],
        "points": 2
      },
      {
        "label": [
          "Borrow a tail motif from a local kite.",
          "借用本地风筝的尾纹。"
        ],
        "feedback": [
          "The borrowed motif gives the visiting kite a familiar detail.",
          "远道而来的风筝多了一处当地人熟悉的纹样。"
        ],
        "points": 1
      }
    ],
    "axis": 5,
    "img": "q11.png"
  },
  {
    "title": [
      "Lantern intervals",
      "灯笼的间距"
    ],
    "story": [
      "The lanterns look evenly spaced in daylight. One stretch goes dark after sunset.",
      "白天灯笼看似等距，入夜后却有一段路偏暗。"
    ],
    "options": [
      {
        "label": [
          "Add a lantern in the dark patch.",
          "在暗处补一盏灯。"
        ],
        "feedback": [
          "The patch brightens, though the spacing varies.",
          "暗处亮了，间距仍不均匀。"
        ],
        "points": 1
      },
      {
        "label": [
          "Move the nearest lantern.",
          "挪动最近的灯笼。"
        ],
        "feedback": [
          "The dark patch shifts one post down the lane.",
          "暗处移到了下一个灯柱附近。"
        ],
        "points": 0
      },
      {
        "label": [
          "Measure each gap.",
          "逐一测量间距。"
        ],
        "feedback": [
          "One span is almost twice as long as the others.",
          "有一段距离几乎是其他间距的两倍。"
        ],
        "points": 2
      }
    ],
    "axis": 2,
    "img": "q12.png"
  },
  {
    "title": [
      "The leaking cistern",
      "漏水的蓄水桶"
    ],
    "story": [
      "A bowl fills under the cistern even when the tap is shut.",
      "龙头关着，蓄水桶下的小碗仍渐渐盛满。"
    ],
    "options": [
      {
        "label": [
          "Trace the first wet seam.",
          "追踪最先湿润的接缝。"
        ],
        "feedback": [
          "A thin trail starts above the tap at a loose joint.",
          "细小水痕从龙头上方的松动接头开始。"
        ],
        "points": 2
      },
      {
        "label": [
          "Empty the bowl and time it.",
          "倒空碗并计时。"
        ],
        "feedback": [
          "The refill time tells you how fast water is escaping.",
          "重新盛满的时间揭示了漏水速度。"
        ],
        "points": 1
      },
      {
        "label": [
          "Place a bigger bowl.",
          "换一个更大的碗。"
        ],
        "feedback": [
          "It catches the water while the source remains hidden.",
          "水被接住了，漏点仍待确认。"
        ],
        "points": 0
      }
    ],
    "axis": 3,
    "img": "q13.png"
  },
  {
    "title": [
      "Market morning",
      "清晨的集市"
    ],
    "story": [
      "Three stalls crowd the corner where visitors enter the market.",
      "三个摊位挤在访客进入集市的转角处。"
    ],
    "options": [
      {
        "label": [
          "Hang a larger sign.",
          "挂出更大的标牌。"
        ],
        "feedback": [
          "People find the market easily and still crowd the corner.",
          "访客更容易找到集市，但转角依旧拥挤。"
        ],
        "points": 0
      },
      {
        "label": [
          "Test two stall layouts.",
          "测试两种摊位布局。"
        ],
        "feedback": [
          "The second layout leaves a clear turning space.",
          "第二种布局为转弯留出了空地。"
        ],
        "points": 2
      },
      {
        "label": [
          "Move the busiest stall.",
          "挪开最忙的摊位。"
        ],
        "feedback": [
          "The entrance clears, but a new line forms near the exit.",
          "入口变宽了，出口旁却排起队。"
        ],
        "points": 1
      }
    ],
    "axis": 4,
    "img": "q14.png"
  },
  {
    "title": [
      "The folding stage",
      "可折叠的舞台"
    ],
    "story": [
      "The stage opens neatly on paper. Its two panels catch during assembly.",
      "舞台在图纸上可以顺畅展开，组装时两块面板却卡住了。"
    ],
    "options": [
      {
        "label": [
          "Ask for another pair of hands.",
          "请一位助手来帮忙。"
        ],
        "feedback": [
          "Together you steady the frame and see where it binds.",
          "你们稳住框架，看清了卡住的位置。"
        ],
        "points": 1
      },
      {
        "label": [
          "Force the panels flat.",
          "用力压平面板。"
        ],
        "feedback": [
          "The panels flatten briefly, but the frame twists.",
          "面板短暂放平，框架却发生了扭转。"
        ],
        "points": 0
      },
      {
        "label": [
          "Open one hinge at a time.",
          "逐个打开铰链。"
        ],
        "feedback": [
          "The second hinge catches before the panel is level.",
          "第二个铰链在面板放平前卡住。"
        ],
        "points": 2
      }
    ],
    "axis": 0,
    "img": "q15.png"
  },
  {
    "title": [
      "Two boat crews",
      "两队桨手"
    ],
    "story": [
      "Two boats must reach a marker together, though their crews count strokes differently.",
      "两条船要同时抵达浮标，但两队计算桨次的方式不同。"
    ],
    "options": [
      {
        "label": [
          "Agree on a shared call.",
          "约定统一口令。"
        ],
        "feedback": [
          "Both crews adjust together at the next stroke.",
          "下一桨时两队同步调整了节奏。"
        ],
        "points": 2
      },
      {
        "label": [
          "Match the nearer boat.",
          "模仿旁边的船。"
        ],
        "feedback": [
          "For a while you match pace, until the boats drift apart.",
          "你们暂时同速，直到两船逐渐拉开。"
        ],
        "points": 1
      },
      {
        "label": [
          "Send a signal at the marker.",
          "在浮标处发信号。"
        ],
        "feedback": [
          "The crews can compare the gap once they arrive.",
          "抵达后，两队可以比较到达时间差。"
        ],
        "points": 0
      }
    ],
    "axis": 1,
    "img": "q16.png"
  },
  {
    "title": [
      "Two sail weaves",
      "两种编帆方法"
    ],
    "story": [
      "Two weavers bring checked and striped samples. The crew needs a sail it can recognise from shore.",
      "两位织工带来了方格和条纹样布。船员想让岸上的人一眼认出自己的帆。"
    ],
    "options": [
      {
        "label": [
          "Copy the fleet’s usual pattern.",
          "沿用船队惯用的图案。"
        ],
        "feedback": [
          "The new sail blends into the fleet at the quay.",
          "新帆和码头上其他船帆融在一起。"
        ],
        "points": 0
      },
      {
        "label": [
          "Arrange the two weaves into a crest.",
          "把两种纹样拼成船徽。"
        ],
        "feedback": [
          "From shore, the checked bow and striped wings read as one emblem.",
          "从岸上看，格纹船头和条纹双翼组成了一个完整的船徽。"
        ],
        "points": 2
      },
      {
        "label": [
          "Add a contrasting stripe to the edge.",
          "在帆边加一道对比条纹。"
        ],
        "feedback": [
          "The contrasting edge makes the sail easier to pick out.",
          "对比鲜明的帆边让人更容易辨认这艘船。"
        ],
        "points": 1
      }
    ],
    "axis": 5,
    "img": "q17.png"
  },
  {
    "title": [
      "At the finish line",
      "终点的计时"
    ],
    "story": [
      "Two runners cross close together. The timekeepers start their watches at different signals.",
      "两名选手几乎同时冲线，两位计时员却在不同信号下启动了秒表。"
    ],
    "options": [
      {
        "label": [
          "Compare both watch readings.",
          "比较两只表的读数。"
        ],
        "feedback": [
          "The difference reveals an offset before the race began.",
          "读数差显示误差在开跑前就已产生。"
        ],
        "points": 2
      },
      {
        "label": [
          "Use the faster time.",
          "采用较快的成绩。"
        ],
        "feedback": [
          "The result is announced, but the runners ask how it was measured.",
          "成绩公布了，选手仍想知道计时依据。"
        ],
        "points": 0
      },
      {
        "label": [
          "Agree on one start signal.",
          "统一起跑计时信号。"
        ],
        "feedback": [
          "A second timed run uses the same reference for both lanes.",
          "第二次计时中，两条跑道使用了同一基准。"
        ],
        "points": 1
      }
    ],
    "axis": 3,
    "img": "q18.png"
  }
];
