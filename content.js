window.PORTFOLIO = { projects: [
  {
    id:"rpg", number:"01", name:"3DRPG", subtitle:"第三人称 RPG Demo", date:"2025.06 - 2025.11 初版 / 持续迭代",
    stack:["Unity","C#","NGO / LiteNetLib","AssetBundle","HTTP / MongoDB"],
    overview:"以第三人称 RPG 为载体，串联角色动作、四人 Host 联机、按需资源交付与账号社交系统。重点关注客户端模块解耦和异常情况下的状态一致性。",
    repository:null, repositoryStatus:"私有仓库注册待完成",
    features:[
      ["角色控制与动作状态","以 Entity 基类和有限状态机组织行走、冲刺、游泳、攀爬等 20 种玩家状态；结合 CharacterController 实现贴地移动，编写水面与角色溶解 Shader。"],
      ["四人 Host 联机","NGO + LiteNetLib 接入独立 C# 房间转发服务。Owner 上报位姿，Host 管理世界状态；通过插值与短时外推平滑远端角色，并处理入房审批。"],
      ["关卡与角色资源交付","登录后自动准备远端关卡，角色资源通过角色库手动获取；资源版本哈希用于标识和缓存，落盘检查文件存在性与长度。通过依赖加载和引用计数租约管理外观资源。"],
      ["账号社交与 UI 生命周期","Unity / HTTP API / MongoDB 分层实现注册登录、好友与私聊，支持离线消息和历史分页；窗口使用栈与队列导航、模态焦点和生命周期取消，阻止迟到回包重新打开界面。"]
    ],
    gallery:[
      {src:"assets/rpg/level.png",title:"关卡场景",caption:"项目已有 Unity 场景验证截图：CandyCreek 关卡视图，场景美术包含第三方素材。"},
      {src:"assets/rpg/rock-enemy.png",title:"怪物呈现",caption:"项目已有验证截图：石头怪呈现，不作为真实多端联机测试证明。"},
      {src:"assets/rpg/online-resource-preview.jpg",title:"运行时资源获取",caption:"2026.10.22 实录帧：角色资源下载完成，本机角色列表由 1 个增加至 2 个。"},
      {src:"assets/rpg/online-chat-preview.jpg",title:"好友私聊收发",caption:"2026.10.22 同期双端实录裁剪：编辑器端发送的测试消息出现在独立客户端会话中。"},
      {src:"assets/rpg/online-poster.jpg",title:"三端联机对照",caption:"2026.11.18 同机三端实录：保留原片同一时刻的三个视角，不代表跨设备或公网延迟测试。"}
    ],
    demos:[
      {
        id:"singleplayer", title:"单机演示", status:"实机录像 · 03:55",
        video:{src:"assets/rpg/singleplayer-demo.mp4?v=20261119-functional",poster:"assets/rpg/singleplayer-poster.jpg?v=20261119",caption:"2026.11.18 与 2026.10.18 实录剪辑 · 功能演示与关键技术 · 中文字幕 / 剪映“曼波讲故事”配音。"},
        subtitles:"assets/rpg/singleplayer-demo.zh-CN.srt",
        chapters:[
          {time:0,title:"单机入口与大厅"},{time:15,title:"角色库与本机资料"},{time:35,title:"音量设置与界面"},
          {time:55,title:"存档与关卡入口"},{time:80,title:"角色移动与相机"},{time:110,title:"状态切换与环境动作"},
          {time:135,title:"敌人行为与攻击预警"},{time:160,title:"收集与场景机关"},{time:180,title:"攀杆与传送"},
          {time:200,title:"水面效果"},{time:215,title:"通关与记录"}
        ]
      },
      {
        id:"online",title:"联网与资源演示",status:"实机录像 · 04:50",
        video:{src:"assets/rpg/online-demo.mp4?v=20261119-functional",poster:"assets/rpg/online-poster.jpg?v=20261119",caption:"2026.11.18 与 2026.10.22 实录剪辑 · 资源交付 / 账号社交 / 三端联机 / 重试与观战 · 中文字幕 / 剪映“曼波讲故事”配音。"},
        subtitles:"assets/rpg/online-demo.zh-CN.srt",
        chapters:[
          {time:0,title:"登录与账号服务"},{time:20,title:"登录后获取远端关卡"},{time:45,title:"角色下载与切换"},
          {time:70,title:"资源依赖与释放"},{time:90,title:"个人资料与排行榜"},{time:110,title:"好友与私聊测试"},
          {time:135,title:"聊天请求与账号切换"},{time:155,title:"三端建房与入房"},{time:175,title:"关卡加载与角色同步"},
          {time:205,title:"敌人、伤害与拾取"},{time:230,title:"个人重试与重生"},{time:250,title:"耗尽次数后观战"},
          {time:275,title:"返回大厅与测试范围"}
        ]
      }
    ],
    notes:"联机采用 Host 权威世界状态与房间转发服务，不等同于专用权威服务器、完整客户端预测或回滚系统。账号服务为项目演示环境。资源部分展示登录后获取远端关卡、角色下载入库及外观切换，未展示已安装资源的版本替换或代码热重载。新版联机主体为同机三端，聊天及结尾补充旧版双端录像；同一组多视角来自原片同一时刻，未分别调速，不代表跨设备、弱网或四人满房测试。观战画面展示跟随队友，不单独证明 A/D 切换成功。资料、排行榜与聊天画面不单独证明数据库持久化、断线重连或离线消息恢复。场景与角色包含第三方素材。两部视频按功能演示与关键技术组织，关键代码解读另行录制；配音由剪映“曼波讲故事”直接朗读新版字幕生成，未克隆本人声音，也不是游戏原声。"
  },
  {
    id:"collision", number:"02", name:"SAT_GJK_Collision", subtitle:"三维凸体碰撞检测 · 算法学习实践", date:"2026.03 - 2026.06",
    stack:["Unity","C#","SAT / GJK / EPA","Burst","UnityNativeHull"],
    overview:"为了弄清两个凸体从分离到接触时该算什么，我在同一个 Unity 项目中实现了 SAT 和 GJK/EPA 两条查询路径。保持两个物体的姿态不变，切换算法，就能对照 SAT 给出的接触点与 GJK/EPA 求出的最近点或穿透深度。",
    repository:null, repositoryStatus:"源码未公开，页面提供演示与技术说明", showRepositoryPlaceholder:false,
    features:[
      ["半边拓扑与 SAT","以顶点、面与半边结构组织凸网格，使用面法线和边叉积构造分离轴；Minkowski 面筛选减少边对测试，面裁剪与边接触生成接触流形。"],
      ["Distance GJK 与 EPA","两个凸体分离时，GJK 通过支撑映射和单纯形缩减求最近距离，再用重心权重还原各自的最近点；重叠时由 EPA 求穿透深度和法线，用一对见证点表示接触。"],
      ["查询状态与结果缓存","分别记录几何关系、终止原因和有效字段；EPA 未收敛时不填造穿透深度。根据物体变换、算法、查询需求与凸包版本复用结果。"],
      ["裁剪与内存管理","接触裁剪改用双缓冲，修复边接触坐标变换与容量问题；明确 Native 数据释放职责。普通路径和 Burst 编译的 IJob.Run 同步路径共用查询实现。"]
    ],
    gallery:[
      {src:"assets/collision/sat-contact.jpg",title:"SAT 接触点与穿透法线",caption:"2026.11.19 实录帧：接触点、法线和穿透深度。单个接触点不单独证明命中边接触分支。"},
      {src:"assets/collision/intersection.jpg",title:"凸体几何交集",caption:"2026.11.19 实录帧：Draw Intersection 显示原始凸体的裁剪交集，不是 GJK 单纯形或 EPA 内部凸壳。"},
      {src:"assets/collision/gjk-epa.jpg",title:"切换到 GJK 后端",caption:"2026.11.19 实录帧：Inspector 中切换 GJK，并显示查询得到的接触信息。"}
    ],
    demos:[{
      id:"technical",title:"碰撞检测技术演示",status:"实机录像 · 03:58",
      video:{src:"assets/collision/collision-demo.mp4?v=20261202-study",poster:"assets/collision/sat-contact.jpg",caption:"功能演示与关键技术 · 中文字幕 / 剪映“曼波讲故事”配音。"},
      subtitles:"assets/collision/collision-demo.zh-CN.srt?v=20261202-study",
      chapters:[
        {time:0,title:"分离与相交"},{time:14.3,title:"Mesh 与半边拓扑"},{time:39.3,title:"SAT 与几何交集"},
        {time:69.3,title:"接触点、法线与深度"},{time:94.3,title:"斜向接触与边轴"},{time:114.3,title:"SAT 与 GJK 切换"},
        {time:139.3,title:"距离查询与 EPA"},{time:174.3,title:"结果状态与缓存"},{time:204.3,title:"查询实现与内存管理"},{time:223,title:"项目范围"}
      ]
    }],
    notes:"几何与 SAT 实现参考：UnityNativeHull。SAT 可裁剪多点流形，GJK/EPA 当前只输出单个代表接触。SAT 的分离轴投影间隔不作为欧氏最近距离。演示范围为闭合凸多面体的窄相查询，不包含宽相、CCD 或刚体求解器，也没有单纯形迭代的实时可视化。IJob.Run 同步执行，录像中的计数和耗时不作为并行加速或性能倍数证明。项目已整理回归用例，本次未重新执行全部测试。视频取自 2026.11.19 两段实录，按功能演示与关键技术剪辑；配音由剪映“曼波讲故事”朗读字幕生成，原始录像未修改。"
  },
  {
    id:"tiny", number:"03", name:"TinyRenderer", subtitle:"C++ CPU 软件光栅化渲染器", date:"2026.05 - 2026.09",
    stack:["C++20","CMake","CPU Rasterization","Blinn-Phong","Shadow Mapping"],
    overview:"从模型加载到像素输出构建 CPU 渲染流程，通过不同着色模式、法线贴图与调试视图验证渲染中间数据。渲染过程不调用 OpenGL、DirectX 或 Vulkan。",
    repository:"https://github.com/March-teacher/TinyRenderer", repositoryStatus:"公开仓库",
    viewer:{href:"https://github.com/March-teacher/TinyRenderer/blob/feature/viewer-controls/docs/demo.md#窗口演示",label:"Windows 交互预览",validation:"仅移动主相机、几何、光向和阴影图尺寸不变时，复用光源深度图；测试对比缓存复用与重新渲染的 RGB 和深度输出。"},
    features:[
      ["完整基础光栅化流程","MVP 变换、近平面裁剪、Z-buffer、透视校正插值与背面剔除；支持 OBJ / MTL、多材质、多模型场景。"],
      ["可切换的着色与材质","抽象 vertex / fragment 接口，实现 Flat、Gouraud、Phong；结合 Blinn-Phong、切线空间法线贴图、双线性采样与线性空间光照。"],
      ["阴影、抗锯齿与调试","双 Pass Shadow Mapping、3×3 PCF、SSAA 与阴影偏移；提供深度、法线、UV 视图及 PNG / TGA 输出。"]
    ],
    gallery:[
      {src:"assets/tiny/diablo.png",title:"光照、阴影与多模型场景",caption:"实际运行 renderer.exe 输出，960×720，SSAA 2×；角色与程序化地板参与阴影渲染。"},
      {src:"assets/tiny/head.png",title:"头部与眼球材质",caption:"实际运行输出：头部、眼球和地板组成的多模型场景。"},
      {src:"assets/tiny/normal-on.png",title:"法线贴图",caption:"实际运行输出：切线空间法线贴图参与逐像素光照。"},
      {src:"assets/tiny/debug-uv.png",title:"UV 调试视图",caption:"实际运行输出：UV 中间数据可视化。"}
    ],
    video:{src:"assets/tiny/orbit-luotianyi.mp4",webm:"assets/tiny/orbit-luotianyi.webm",poster:"assets/tiny/luotianyi-poster.png",caption:"luotianyi.obj · 使用 --mmd 预设实际逐帧渲染的 6 秒环绕视频；不代表实时渲染帧率。"},
    notes:"项目参考 ssloy/tinyrenderer 教学代码，几何模板与 TGA 读写并非完全独立原创。展示模型和贴图来自第三方素材，模型制作不计入代码工作；未宣称实现 GPU 渲染、PBR 或延迟渲染。luotianyi.obj 环绕视频使用 --mmd 预设，由实际离线渲染帧合成，时长 6 秒，不代表实时渲染帧率。",
    comparisons:{
      shading:[{src:"assets/tiny/flat.png",label:"Flat · 面法线"},{src:"assets/tiny/phong.png",label:"Phong · 逐像素光照"}],
      normal:[{src:"assets/tiny/normal-off.png",label:"法线贴图关闭"},{src:"assets/tiny/normal-on.png",label:"法线贴图开启"}],
      debug:[{src:"assets/tiny/debug-uv.png",label:"UV 视图"},{src:"assets/tiny/debug-depth.png",label:"深度视图"}]
    }
  }
]};
