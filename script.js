// 产品数据
const products = [
    {
        id: 'ai-stop-motion',
        name: 'AI 定格动画生成器',
        description: '基于单张图片创建令人惊艳的定格动画！使用 Gemini Nano AI 技术生成姿势序列和动画帧，让你的照片动起来。',
        icon: '🎬',
        tags: ['AI工具', '定格动画', 'Gemini Nano', 'Next.js'],
        githubUrl: 'https://github.com/liangdabiao/ai-make-face-meme',
        features: [
            '单图生成动画：基于单张图片创建流畅的定格动画',
            'Gemini Nano 驱动：AI 生成姿势序列和动画帧',
            '实时进度反馈：流式响应显示生成进度',
            '动画播放控制：支持帧率调节(1-30 FPS)和播放控制',
            'GIF 导出功能：多种导出方案支持高质量 GIF 生成',
            '帧管理系统：完整的帧编辑、删除、移动功能'
        ],
        techStack: ['Next.js', 'Gemini Nano', 'Framer Motion', 'React', 'TypeScript', 'pnpm'],
        category: '视频生成',
        difficulty: '中等'
    },
    {
        id: 'claude-data-analysis',
        name: 'Claude 数据分析助手',
        description: '基于 Claude Code/Codex/Workbuddy  的智能数据分析平台，使用 AI 子代理和斜杠命令革新数据分析工作流程。',
        icon: '📊',
        tags: ['数据分析', 'Claude Code/Codex/Workbuddy ', 'AI子代理', '自动化'],
        githubUrl: 'https://github.com/liangdabiao/claude-data-analysis',
        features: [
            '6个专业AI子代理：数据探索、可视化、代码生成、报告、质量保证、假设生成',
            '直观斜杠命令：/analyze、/visualize、/generate、/report、/quality、/hypothesis',
            '自动化工作流：数据验证、智能上下文、可重现分析',
            '多语言代码生成：Python、R、SQL、JavaScript支持',
            '多种分析类型：探索性、统计、预测、完整分析',
            '丰富的可视化：趋势图、分布图、相关性图、对比图'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Python', 'R', 'SQL', 'JavaScript', 'Pandas', 'NumPy', 'Scikit-learn'],
        category: '数据分析',
        difficulty: '进阶'
    },
    {
        id: 'a-stock-analysis',
        name: 'A股智能分析系统',
        description: '基于AKShare和CrewAI的专业A股投资分析平台，通过多Agent协作提供智能化的投资决策支持。',
        icon: '📈',
        tags: ['A股分析', 'CrewAI', 'AKShare', '金融科技', '投资分析'],
        githubUrl: 'https://github.com/liangdabiao/easy_investment_Agent_crewai',
        features: [
            '4个专业AI分析师：市场分析师、财务专家、情绪研究员、投资顾问',
            '全面A股数据：实时行情、财务报表、资金流向、市场情绪',
            'A股市场特色：涨跌停分析、政策影响、散户情绪、资金轮动',
            '多维度分析：技术面、基本面、资金面、情绪面综合评估',
            '智能投资建议：评级目标、策略建议、风险控制方案',
            '专业工具集成：AKShare数据源、CrewAI多Agent协作'
        ],
        techStack: ['CrewAI', 'AKShare', 'Python', 'LangChain', 'Ollama', 'Poetry', 'Pandas'],
        category: '金融科技',
        difficulty: '高级'
    },
    {
        id: 'business-idea-validator',
        name: '商业创意验证器',
        description: 'AI驱动的市场调研应用，输入商业创意自动分析小红书、Reddit等平台用户评论，评估商业可行性。',
        icon: '💼',
        tags: ['商业调研', 'AI分析', '数据抓取', '市场验证', '创业工具'],
        githubUrl: 'https://github.com/liangdabiao/Business_Idea_Validator',
        features: [
            '多平台数据源：小红书、Reddit、Hacker News、公众号等',
            'AI智能分析：痛点、兴奋信号、竞争对手、风险信号识别',
            '可视化报告：交互式图表展示验证评分和执行摘要',
            '快速验证流程：一键完成从创意输入到报告生成',
            '专业分析框架：结构化数据提取和评分机制',
            '第三方API集成：ScraperAPI、TikHub等专业数据方案'
        ],
        techStack: ['Streamlit', 'Python', 'OpenAI', 'ScraperAPI', 'Pydantic', 'TikHub API', '数据抓取'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'easy-amazon-voc',
        name: 'Amazon商品评论分析系统',
        description: 'AI驱动的客户之声分析工具，针对Amazon商品评论进行多维度智能分析，生成用户画像和产品反馈报告。',
        icon: '📦',
        tags: ['VOC分析', 'Amazon评论', 'AI分析', '用户画像', '市场调研'],
        githubUrl: 'https://github.com/liangdabiao/easy-amazon-voc',
        features: [
            '多维度分析：人群场景、功能价值、保障价值、体验价值四大维度',
            'AI智能标签提取：使用大模型自动识别评论关键信息',
            '用户画像构建：分析使用场景、购买动机、价格感知等',
            '产品反馈分析：深入分析产品优缺点和用户改进建议',
            '一键式操作：从Easy Scraper爬取到分析完成，简单快捷',
            '数据可视化：生成结构化报告，支持Excel筛选和深度分析'
        ],
        techStack: ['Flask', 'Python', 'OpenAI', 'Easy Scraper', 'ECharts', '字节豆包', '数据分析'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'ai-data-hub',
        name: 'AI数据枢纽',
        description: 'AI项目适用的数据中心框架，提供数据摄取、转换、探索和检索的完整解决方案，集成多种数据库和AI工具。',
        icon: '🏗️',
        tags: ['数据中心', 'AI工具集成', '多数据库支持', 'RAG框架', 'FastAPI'],
        githubUrl: 'https://github.com/liangdabiao/AI_data_hub',
        features: [
            '四层数据架构：Ingestion数据摄取、Transform数据加工、Explore探索分析、Retrieve查询检索',
            '多数据库支持：MongoDB、PostgreSQL、Chroma、Milvus、Aliyun OSS、Supabase等',
            'AI工具集成：OpenAI、LangChain、LangGraph、Tavily Search、小红书、微信公众号',
            '多模态处理：图片处理、文搜图、图搜图功能，向量数据库检索',
            '自动化管道：定时任务调度、数据抓取、清洗转换、向量化处理',
            'RESTful API：FastAPI服务，NL2SQL自然语言查询，多模态检索接口'
        ],
        techStack: ['FastAPI', 'LangChain', 'LangGraph', 'MongoDB', 'PostgreSQL', 'Chroma', 'Milvus', 'Aliyun OSS', 'Docker'],
        category: '基础设施',
        difficulty: '高级'
    },
    {
        id: 'ai-generated-english-podcast-videos',
        name: 'AI生成英语播客视频',
        description: '只需提供一篇文章，全自动生成播客视频对话文案、视频素材、字幕和背景音乐，合成高清播客短视频。支持Web界面和API。',
        icon: '🎙️',
        tags: ['AI播客视频', '英语学习', '视频生成', 'Streamlit', '语音合成', '自动化制作'],
        githubUrl: 'https://github.com/liangdabiao/AI-generated-English-podcast-videos',
        features: [
            '完整MVC架构：代码结构清晰，易于维护，支持API和Web界面',
            'AI文案生成：支持文章自动转换为播客对话文案，也可自定义文案',
            '多尺寸视频：支持竖屏9:16(1080x1920)和横屏16:9(1920x1080)',
            '批量生成：一次生成多个视频，选择最满意的结果',
            '智能语音合成：支持多种语音，实时试听，支持中英文',
            '字幕生成：支持字体、位置、颜色、大小调整，支持字幕描边',
            '背景音乐：随机或指定音乐，可调节背景音乐音量',
            '高清素材：无版权视频素材，支持本地素材上传',
            '多模型接入：OpenAI、DeepSeek、Moonshot、Azure、通义千问、Gemini等'
        ],
        techStack: ['Streamlit', 'FastAPI', 'FFmpeg', 'ImageMagick', 'Azure TTS', 'OpenAI TTS', 'Whisper', 'Pexels API', 'Python 3.11'],
        category: '视频生成',
        difficulty: '中等'
    },
    {
        id: 'langgraph-multi-agent-rag-customer-support',
        name: 'LangGraph多智能体RAG客服系统',
        description: '基于多智能体和RAG技术的企业级客服系统，支持航班预订、酒店预订、租车、行程推荐、WooCommerce电商集成等功能，具备安全护栏和人工审核机制。',
        icon: '🤝',
        tags: ['多智能体', 'RAG', 'LangGraph', '客服系统', 'LangChain', '企业AI', '智能客服', '安全护栏'],
        githubUrl: 'https://github.com/liangdabiao/langgraph_multi-agent-rag-customer-support',
        features: [
            '多智能体架构：7个专业智能体协作，主助手统筹协调处理复杂跨领域问题',
            'RAG技术：检索增强生成，基于向量数据库的知识检索，确保回答准确性',
            '完整旅行服务：航班预订、酒店预订、租车服务、行程推荐等一站式服务',
            'WooCommerce集成：完整的电商功能，商品查询、订单管理、博客搜索、表单提交',
            '安全护栏机制：越狱防护和相关性检查，智能过滤恶意输入和不相关请求',
            '人工审核流程：GoHumanLoop框架支持，敏感操作需要管理员最终批准',
            '可观测性：集成LangSmith追踪系统，完整监控请求生命周期和系统性能',
            '状态管理：完整的对话状态管理和内存检查点，支持复杂多轮对话'
        ],
        techStack: ['LangGraph', 'LangChain', 'OpenAI', 'Qdrant', 'FastAPI', 'Docker', 'GoHumanLoop', 'WooCommerce API', 'Python 3.12'],
        category: '企业AI',
        difficulty: '高级'
    },
    {
        id: 'llm-agent-resume',
        name: '智能简历筛选系统',
        description: '基于大型语言模型的智能简历筛选系统，通过自然语言交互、智能信息提取、量化匹配算法等功能，显著提高招聘流程中简历筛选的效率和准确性。',
        icon: '📄',
        tags: ['简历筛选', 'LLM', '智能招聘', 'HR工具', 'AI面试', '自然语言处理', '自动化招聘'],
        githubUrl: 'https://github.com/liangdabiao/LLM-Agent-Resume',
        features: [
            '自然语言交互：HR可用自然语言描述招聘需求，系统智能理解并转化为结构化筛选条件',
            '智能信息提取：利用LLM从PDF简历和JD中提取技能、经验、学历、薪资期望等结构化信息',
            '量化匹配算法：结合语义理解和结构化信息，对候选人进行多维度量化评估',
            '多层次筛选：语义初筛 → 硬性条件过滤 → 综合评分排序的漏斗式筛选流程',
            '候选人分析：为HR提供详细的候选人匹配度分析和招聘决策建议',
            'RESTful API：完整的Web API接口，易于与现有HR系统集成和二次开发',
            '向量数据库：基于ChromaDB的简历向量存储和检索，支持高效的语义搜索',
            '批量处理：支持批量上传简历和并发处理，提高大规模招聘的效率'
        ],
        techStack: ['OpenAI', 'FastAPI', 'ChromaDB', 'PyPDF2', 'Pydantic', 'Uvicorn', 'Docker', 'Python 3.8+'],
        category: 'HR工具',
        difficulty: '进阶'
    },
    {
        id: 'resume-matcher-agent-cn',
        name: '简历匹配器',
        description: 'AI驱动的简历优化平台，通过逆向工程招聘算法，帮助求职者精准定制简历，提供关键词匹配、格式优化和ATS筛选建议，提高简历通过率。',
        icon: '🎯',
        tags: ['简历优化', 'ATS筛选', '求职工具', 'AI简历分析', '关键词匹配', '求职助手', '简历匹配'],
        githubUrl: 'https://github.com/liangdabiao/resume-matcher-agent-cn',
        features: [
            '简历分析：支持上传PDF或DOCX格式的简历进行智能分析，提取关键信息',
            '职位描述解析：深度解析职位描述，提取关键要求和技能需求',
            'AI驱动洞察：基于职位要求提供个性化简历改进建议，帮助求职者精准优化',
            '关键词匹配：识别对ATS（申请人跟踪系统）重要的缺失关键词，提高通过率',
            '结构化数据提取：将非结构化的简历和职位数据转换为结构化JSON格式',
            '本地AI处理：支持Ollama本地AI模型服务，确保数据隐私，也可选择OpenAI云端处理',
            '全栈架构：基于Next.js + FastAPI的现代化全栈架构，用户体验优秀',
            '实时优化建议：提供实时的简历优化建议，帮助求职者快速调整简历内容'
        ],
        techStack: ['Next.js 15+', 'React 19', 'FastAPI', 'Python 3.12+', 'Tailwind CSS 4.x', 'Ollama 0.6.7', 'SQLite 3.x', 'TypeScript'],
        category: '求职工具',
        difficulty: '中等'
    },
    {
        id: 'facebook-ads-analyzer',
        name: 'Facebook 广告分析器',
        description: '智能 Facebook 广告数据分析工具，基于不同广告目标自动评估广告表现，识别优秀和差广告，提供数据驱动的优化建议和投放策略方案。',
        icon: '📊',
        tags: ['Facebook广告', '数据分析', 'Claude Skill', '广告优化', '自动化', '投放策略'],
        githubUrl: 'https://github.com/liangdabiao/facebook-ads-analyzer',
        features: [
            '智能评分系统：根据广告目标（互动/转化/流量）应用加权算法评估广告表现',
            '三大目标支持：互动目标关注消息成本、转化目标关注CPA、流量目标关注CTR',
            '自动评级机制：将广告分为优秀(前20%)、中等(60%)、差(后20%)三个等级',
            '智能诊断引擎：自动分析广告表现，识别问题并提供针对性优化建议',
            '数据驱动标准：基于实际数据分布制定判断标准（分位数分析）',
            '完整报告生成：生成详细分析结果、分析报告和投放策略方案三个文件',
            '核心指标计算：CTR、CPC、CPM、转化率、消息成本、互动率等关键指标',
            'Claude Code/Codex/Workbuddy  Skill：直接与Claude对话即可完成分析，无需复杂操作'
        ],
        techStack: ['Python', 'Pandas', 'Claude Code/Codex/Workbuddy  Agent Skill', '数据科学', 'CSV处理', '自动化分析'],
        category: '数据分析',
        difficulty: '中等'
    },
    {
        id: 'bailian-ai-chatbox',
        name: '百炼AI聊天框',
        description: '基于阿里云百炼的轻量级聊天客服系统，只需2个文件实现完整功能，支持流式响应、Markdown渲染和多轮对话。',
        icon: '💬',
        tags: ['阿里云百炼', '聊天机器人', 'Flask', '通义千问', '流式响应', '客服系统'],
        githubUrl: 'https://github.com/liangdabiao/bailian_ai_chatbox',
        features: [
            '极简设计：只需 backend/app.py 和 frontend/index.html 两个文件',
            '流式响应：基于 Server-Sent Events (SSE) 的实时对话体验',
            '智能回退：流式失败时自动切换至非流式模式确保服务可用',
            '阿里云百炼集成：采用通义千问大模型，支持多轮对话',
            '会话管理：支持云端和本地两种会话历史管理方式',
            'Markdown 支持：前端自动渲染 AI 回复中的 Markdown 格式',
            'RESTful API：标准化接口设计，支持 CORS 跨域请求',
            '响应式设计：支持桌面和移动设备，实时打字动画效果'
        ],
        techStack: ['Python 3.7+', 'Flask 2.3.3', '阿里云百炼', '通义千问', 'SSE流式响应', 'JavaScript'],
        category: 'AI对话',
        difficulty: '初级'
    },
    {
        id: 'claude-code-stock-deep-research-agent',
        name: 'Claude Code/Codex/Workbuddy  股票深度研究代理',
        description: '基于 Claude Code/Codex/Workbuddy  的专业股票投资尽调系统，采用8阶段研究框架和28个并行智能体，支持A股、港股、美股的全面基本面分析。',
        icon: '🔬',
        tags: ['股票研究', 'Claude Code/Codex/Workbuddy ', '投资尽调', '多智能体', '基本面分析', 'A股', '港股', '美股'],
        githubUrl: 'https://github.com/liangdabiao/Claude-Code-Stock-Deep-Research-Agent',
        features: [
            '8阶段尽调框架：业务基础、行业分析、业务拆解、财务质量、股权治理、市场分歧、估值护城河、综合报告',
            '28个并行智能体：同时执行多维度研究，2-4小时完成完整尽调',
            '投资风格适配：支持价值投资、成长投资、困境反转、红利投资四种风格',
            '多市场覆盖：支持A股、港股、美股及其他全球市场',
            '信号灯评级：🟢🟢🟢 Strong Buy / 🟡🟡🟡 Hold / 🔴🔴 Avoid',
            '质量保证：利润vs现金流交叉验证、同行对比、空头风险分析',
            '估值模型：DCF、反向DCF、相对估值、情景分析',
            '标准化输出：20文件结构化尽调报告，包含财务数据、估值分析、风险监控清单'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Deep Research Framework', 'Graph of Thoughts', 'WebSearch', 'WebFetch', '多智能体协作'],
        category: '金融科技',
        difficulty: '高级'
    },
    {
        id: 'xhs-business-idea-validator',
        name: '小红书商业创意验证器',
        description: '基于小红书数据的智能市场验证系统，通过数据抓取和 AI 分析来解析市场需求、用户痛点及竞争格局，生成专业市场验证报告。',
        icon: '📱',
        tags: ['小红书', '市场验证', 'MCP架构', '数据分析', '商业调研', 'AI分析'],
        githubUrl: 'https://github.com/liangdabiao/XHS_Business_Idea_Validator',
        features: [
            '小红书数据抓取：自动抓取相关笔记和评论数据，使用用户输入作为搜索关键词',
            'AI 内容分析：使用 LLM 分析用户痛点和市场需求',
            '自动化报告生成：生成专业的 HTML 格式市场验证报告',
            'MCP 服务器架构：基于 Model Context Protocol 的模块化设计',
            '三智能体协作：Scraper Agent（数据抓取）、Analyzer Agent（数据分析）、Reporter Agent（报告生成）',
            '互动评分系统：点赞×1、收藏×2、分享×3、评论×3的加权策略',
            '热点分析：识别热门话题、痛点和需求趋势',
            'Checkpoint 机制：保存每个阶段的执行状态，支持断点续传'
        ],
        techStack: ['Python', 'MCP Protocol', 'OpenAI', 'TikHub', '小红书API', 'Agent架构', '数据抓取'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'claude-data-analysis-ultra',
        name: 'Claude 数据分析终极版',
        description: '基于 Claude Code/Codex/Workbuddy  Skills 的互联网数据分析全自动化智能体，专注拉新、留存、促活、推荐、转化、A/B测试等互联网场景，一键完成多技能分析。',
        icon: '🚀',
        tags: ['数据分析', 'Claude Code/Codex/Workbuddy  Skills', '互联网分析', '电商分析', '自动化', '全栈'],
        githubUrl: 'https://github.com/liangdabiao/claude-data-analysis-ultra-main',
        features: [
            '两个核心命令：/do-all 常规数据分析（带人工反馈）、/do-more 互联网全自动化分析',
            '12个专业技能：RFM客户细分、LTV预测、留存分析、漏斗分析、增长模型、A/B测试分析等',
            '6个智能子代理：数据探索、可视化专家、代码生成、报告撰写、质量保证、假设生成',
            '互联网场景覆盖：拉新、留存、促活、推荐、转化、A/B测试、用户分析',
            '全自动多技能分析：智能匹配技能、按最优顺序执行、生成综合HTML报告',
            '交互式工作流：3个人工反馈检查点，确保分析质量和方向正确',
            '多种代码生成：Python、R、SQL、JavaScript，支持数据清洗、统计分析、机器学习',
            '丰富输出格式：HTML、PDF、Markdown、DOCX，包含20+种图表类型'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Skills', 'Sub-agents', 'Python', 'R', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
        category: '数据分析',
        difficulty: '进阶'
    },
    {
        id: 'claude-code-deep-research',
        name: 'Claude Code/Codex/Workbuddy  Deep Research',
        description: '基于 Claude Code/Codex/Workbuddy  的深度研究 Agent 系统，实现类似 OpenAI 和 Google 的 Deep Research 功能，通过 Graph of Thoughts 框架和多智能体协作完成专业研究。',
        icon: '🔍',
        tags: ['深度研究', 'Claude Code/Codex/Workbuddy ', 'Graph of Thoughts', '多智能体', '自动化研究', 'GoT框架'],
        githubUrl: 'https://github.com/liangdabiao/Claude-Code-Deep-Research-main',
        features: [
            'Graph of Thoughts 框架：基于图结构的推理路径管理，支持平衡、深度优先、广度优先三种研究模式',
            '7阶段深度研究流程：问题细化、研究规划、多智能体研究、信息收集、综合分析、引用验证、报告生成',
            '多智能体架构：Web研究Agent（3-5个）、学术/技术Agent（1-2个）、交叉引用Agent（1个）并行协作',
            'A-E质量评级系统：A级同行评审、B级队列研究、C级专家意见、D级预印本、E级轶事推测',
            '引用验证机制：每个事实声明必须包含作者/组织、发布日期、来源标题、URL/DOI、页码',
            '结构化输出：生成1-2页执行摘要、20-50页完整报告、数据、图表、来源、研究笔记、附录',
            '简单易用：仅需一个命令 /deep-research [主题]，全程自动化完成深度研究',
            '灵活配置：支持全球范围、时间范围、来源类型、报告格式等多种研究参数定制'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Graph of Thoughts', 'MCP Protocol', 'WebSearch', 'WebFetch', 'Playwright', '多智能体协作'],
        category: '深度研究',
        difficulty: '高级'
    },
    {
        id: 'simple-claude-deep-research-agent',
        name: 'Simple Claude Deep Research Agent',
        description: '简化版多智能体深度研究系统，完全小白友好，通过 Claude Code/Codex/Workbuddy  Skills 技术实现并行子代理执行综合性网络研究，支持直接查询、广度优先和深度优先三种模式。',
        icon: '🎯',
        tags: ['深度研究', 'Claude Code/Codex/Workbuddy ', 'Skills', '多智能体', '小白友好', '并行处理'],
        githubUrl: 'https://github.com/liangdabiao/simple_claude_deep_research_agent',
        features: [
            '三种查询模式：直接查询（1个子代理）、广度优先查询（3个子代理）、深度优先查询（4个子代理）',
            '多智能体协作架构：研究主导代理统筹规划、研究子代理并行执行、引用代理自动添加引用',
            '并行处理能力：支持2-6个子代理同时工作，显著提升研究效率（复杂问题5-10分钟完成）',
            '智能工具集成：Web搜索、Web Fetch、Playwright MCP自动处理JavaScript动态页面',
            '来源质量评估：对信息来源进行批判性评估、交叉验证关键事实、识别偏见和推测',
            '自动化引用生成：研究完成后自动添加引用，支持多种引用格式',
            '完全小白友好：无需编程，一行命令启动 deep-research <查询主题>',
            '高度可定制：可编辑skills文件自定义研究策略和代理行为'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Claude Code/Codex/Workbuddy  Skills', 'MCP Protocol', 'Playwright', 'WebSearch', 'WebFetch', 'Task工具'],
        category: '深度研究',
        difficulty: '初级'
    },
    {
        id: 'reddit-business-idea-validator',
        name: 'Reddit Business Idea Validator',
        description: '基于AI的商业创意验证工具，通过收集和分析Reddit平台数据来解析市场需求、用户痛点及竞争格局，帮助出海创业者深入了解消费者需求，发现商业机会。',
        icon: '🎯',
        tags: ['市场调研', 'Reddit API', '商业验证', 'AI分析', '出海创业', '数据分析'],
        githubUrl: 'https://github.com/liangdabiao/Reddit_Business_Idea_Validator',
        features: [
            'Reddit数据智能抓取：自动抓取相关帖子和评论，支持自定义搜索关键词、排序方式、时间范围和抓取数量',
            'AI内容深度分析：使用LLM分析用户痛点和市场需求，包括帖子内容分析、评论情感分析、评论标签分析',
            '自动化报告生成：生成专业的市场验证报告（HTML格式），包含互动评分、活跃度分析、TOP3热门帖子展示',
            '多智能体协作架构：Orchestrator Agent任务编排、Scraper Agent数据抓取、Analyzer Agent数据分析、Reporter Agent报告生成',
            'Checkpoint机制：完整执行过程保存，支持中断恢复，数据可追溯性',
            '数据指标体系：评分系统、互动评分、点赞率分析、时间活跃度分析等多维度指标',
            '灵活配置系统：环境变量配置（.env），支持自定义参数调整，多种搜索参数组合',
            '完整测试体系：Reddit API连接测试、端到端测试、集成测试'
        ],
        techStack: ['Python', 'PRAW', 'OpenAI API', 'Pydantic', 'MCP Protocol', 'httpx', 'pytest'],
        category: '商业工具',
        difficulty: '中级'
    },
    {
        id: 'tikhub-api-skill',
        name: 'TikHub API Helper',
        description: 'Claude Code/Codex/Workbuddy  Agent Skill，帮助用户搜索、发现和调用 TikHub API，实现对抖音、TikTok、小红书等12+主流社交平台数据的自动化调研，通过对话即可轻松调用API。',
        icon: '🔌',
        tags: ['TikHub API', '社交媒体', '数据分析', 'Claude Code/Codex/Workbuddy ', '多平台', 'API集成'],
        githubUrl: 'https://github.com/liangdabiao/tikhub_api_skill',
        features: [
            '智能API搜索：通过关键词、标签或操作ID快速搜索TikHub API，支持中英文关键词',
            '一键API调用：直接通过命令行调用TikHub API，无需手动编写请求代码',
            '多平台全覆盖：支持12+主流社交媒体平台，包括抖音、TikTok、小红书、Instagram、YouTube等',
            '自动鉴权机制：内置开发环境API Token，开箱即用',
            '趋势话题追踪：实时获取各平台热门话题和趋势内容',
            '用户资料分析：深度获取用户信息和社交数据分析',
            '跨平台内容搜索：一键搜索多个平台的相关内容',
            '评论互动分析：获取帖子评论列表，进行用户互动分析'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skill', 'TikHub API', 'OpenAPI 3.0', 'Python', 'RESTful API'],
        category: 'API工具',
        difficulty: '初级'
    },
    {
        id: 'prompt-chat',
        name: 'AI Prompt Chat',
        description: 'AI提示词的人工智能助手，支持10大应用场景，包括AI生视频、AI生图、AI编程、结构化提示词、数据分析、去AI味、创意写作、深度调研、实时对话和自主智能体。',
        icon: '💬',
        tags: ['提示词工程', 'AI助手', '多场景', '对话优化', 'Prompt Engineering'],
        githubUrl: '',
        features: [
            'AI生视频：专业的视频生成提示词优化，提升视频质量',
            'AI生图：图像生成提示词优化，支持各种艺术风格',
            'AI编程：代码生成和技术问题解决的提示词优化',
            '结构化提示词：JSON格式的结构化输出提示词设计',
            '数据分析：数据分析和可视化的提示词优化',
            '去AI味：让AI生成的内容更自然、更人性化',
            '创意写作与角色扮演：创意写作和角色扮演场景的提示词',
            '深度调研与搜索：深度研究和搜索的提示词优化',
            '实时语音/对话：实时语音对话的提示词设计',
            '长期运行与自主智能体：自主智能体的提示词工程'
        ],
        techStack: ['AI', 'Prompt Engineering', 'Natural Language Processing', 'Conversation AI'],
        category: 'AI对话',
        difficulty: '初级'
    },
    {
        id: 'skill-ten-prompt-generator',
        name: 'Skill Ten - Prompt Generator',
        description: '基于 Claude Code/Codex/Workbuddy  Agent Skills 的 AI 提示词工程系统 - 10个场景化专家，自动路由，精准生成优秀提示词。通过自然语言请求，系统会自动路由到对应的专业 Skill，帮助用户写出高质量的 AI 提示词。',
        icon: '🎨',
        tags: ['Claude Code/Codex/Workbuddy ', 'Agent Skills', '提示词工程', 'AI', '自动化路由', '多场景'],
        githubUrl: 'https://github.com/liangdabiao/skill-ten-prompt-generator',
        features: [
            '自动场景识别：根据用户输入的关键词，自动匹配最合适的专家 Skill',
            '10大场景覆盖：视频生成、图像生成、AI编程、结构化提示词、数据分析、去AI味、创意写作、深度调研、实时语音、长期运行',
            '结构化框架：每个场景都有经过验证的最佳实践框架和模板',
            '双语支持：完整支持中英文输入和输出',
            'Claude Code/Codex/Workbuddy 集成：基于Agent Skills技术，直接与Claude对话即可使用',
            '智能路由系统：关键词自动识别和场景匹配',
            '专业提示词生成：7层视频结构、S-E-L-C图像框架、TDD编程流程等专业模板',
            '模块化架构：10个独立Skill，易于扩展和定制'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skills', 'Markdown', 'YAML', 'Prompt Engineering', 'AI'],
        category: 'Skill框架',
        difficulty: '中级'
    },
    {
        id: 'social-research-agent',
        name: '社媒调研智能体',
        description: '基于 Claude Code/Codex/Workbuddy  Skills 的社媒舆情深度调研系统，将社媒分析和深度研究两个技能合二为一，实现对抖音、小红书、微博等12+主流社交平台的自动化舆情分析和市场调研。',
        icon: '🔍',
        tags: ['社媒调研', '舆情分析', 'Claude Code/Codex/Workbuddy ', 'Skills', 'TikHub API', '多平台', '自动化调研'],
        githubUrl: 'https://github.com/liangdabiao/social_research_agent',
        features: [
            '双技能合体：社媒调研+深度研究两个Claude Code/Codex/Workbuddy  Skills完美结合，实现全自动化调研',
            '12+平台覆盖：支持抖音、TikTok、小红书、微博、B站、知乎、Instagram、YouTube等主流社交平台',
            '智能任务编排：AI自动启动Web Search和TikHub API进行多维度深度调研',
            '舆情分析报告：生成包含情感分析、话题趋势、用户画像、竞品对比的专业报告',
            '数据可视化：生成详细的数据分析图表，直观展示调研结果',
            '多智能体协作：社媒Agent抓取数据、研究Agent深度分析、报告Agent生成结论',
            '一键式操作：只需输入调研主题，系统自动完成从数据收集到报告生成的全流程',
            '可定制化：支持自定义调研参数、时间范围、数据源和报告格式'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skills', 'TikHub API', 'WebSearch', 'WebFetch', '数据分析', '舆情监控'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'bright-data-mcp-research',
        name: 'Bright Data 深度调研工具',
        description: '基于 Bright Data MCP 和 Claude Code/Codex/Workbuddy  Skills 的电商平台深度调研系统，利用专业网络爬虫技术实现 Amazon 等电商平台的市场分析、竞争研究和产品调研。',
        icon: '🌐',
        tags: ['Bright Data', 'MCP', 'Claude Code/Codex/Workbuddy ', '电商调研', '网络爬虫', '深度研究', '数据分析'],
        githubUrl: 'https://github.com/liangdabiao/Bright-Data-MCP-Claude-Skill-deep-research',
        features: [
            'Bright Data MCP集成：专业级网络爬虫和数据提取能力，支持反机器人保护',
            'Claude Code/Codex/Workbuddy  Skills：一键式深度调研命令，全自动化研究流程',
            '多平台电商研究：支持Amazon、eBay、AliExpress等主流电商平台数据抓取',
            '结构化数据分析：生成JSON和Markdown格式的专业研究报告',
            '市场分析维度：市场规模、品牌竞争、技术趋势、定价策略、利润分析',
            'Demo案例库：3D打印机市场分析、便携式电源站市场数据等实战案例',
            'DuckDuckGo搜索：辅助网络搜索工具，补充市场调研数据',
            '浏览器自动化：处理JavaScript渲染的页面，确保数据收集完整性'
        ],
        techStack: ['Bright Data MCP', 'Claude Code/Codex/Workbuddy ', 'Agent Skills', 'Python', 'DuckDuckGo', '浏览器自动化', '数据抓取'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'market-insight-claude-skill',
        name: '市场洞察 Claude 技能',
        description: '基于 Claude Code/Codex/Workbuddy  Agent Skills 的智能市场洞察系统，采用三段式分析框架（事实调研 → 结构化洞察 → 行动机会清单），将海量信息转化为可落地的商业洞察。',
        icon: '🎯',
        tags: ['市场洞察', 'Claude Code/Codex/Workbuddy ', 'Agent Skills', '商业分析', '竞品研究', '机会识别'],
        githubUrl: 'https://github.com/liangdabiao/market-insight-claude-skill',
        features: [
            '三段式洞察框架：Stage 1 事实调研、Stage 2 结构化洞察、Stage 3 行动机会清单',
            '多智能体协作：调研 Agent（网络调研 + 专家网络）、洞察 Agent（策略分析）、机会 Agent（商业转化）',
            '深度事实调研：市场规模、增长率、用户画像、竞争格局、技术趋势、监管环境',
            '结构化洞察：用户核心需求、最大痛点、解决方案差距、未来趋势、胜负手',
            '行动机会清单：机会优先级排序（P0/P1/P2）、执行策略、ROI估算、风险提示',
            '三种输出格式：执行摘要版（核心洞察+P0机会）、完整报告版（全流程分析）、演示文稿版（团队分享）',
            '小白友好：一行命令 /market-insight [产品/市场]，全程自动化完成深度洞察',
            '商业化落地：每个洞察都指向具体行动，每个机会都包含执行路径'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skills', 'WebSearch', 'WebFetch', '多智能体协作', '数据分析'],
        category: '商业工具',
        difficulty: '初级'
    },
    {
        id: 'exa-research-mcp-skill',
        name: 'Exa企业与市场研究工具',
        description: '基于 Claude Code/Codex/Workbuddy  和 Exa 搜索引擎的 AI 驱动企业与市场研究工具，通过技能系统和代理架构进行公司情报、竞争对手分析和市场研究。',
        icon: '🏢',
        tags: ['Exa搜索', '公司研究', '竞争对手分析', 'Claude Code/Codex/Workbuddy ', '市场研究', 'MCP集成'],
        githubUrl: 'https://github.com/liangdabiao/exa-research-mcp-skill',
        features: [
            '智能公司研究：自动收集公司信息、新闻、社交媒体动态、财务数据和 LinkedIn 资料',
            '竞争对手分析：快速构建竞争对手列表，分析市场定位和竞争格局',
            '市场研究：跟踪行业趋势、并购活动、技术发展，生成专业报告',
            '上下文隔离：所有搜索在独立代理中运行，保持主对话整洁',
            '动态调优：根据用户需求自动调整搜索深度（快速10-20个结果，全面50-100个结果）',
            '四种搜索类别：company公司主页、news新闻报道、tweet社交媒体、people人员资料',
            'MCP集成：使用Exa的模型上下文协议服务器进行高级网络搜索',
            '多智能体架构：研究技能 + 任务代理 + Exa搜索 + 精炼输出的完整流程'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Exa AI', 'MCP Protocol', 'Agent Skills', '多智能体协作', '公司研究'],
        category: '商业工具',
        difficulty: '中级'
    },
    {
        id: 'monica-crm-claude-skill',
        name: 'Monica CRM Claude 技能',
        description: '聊天就是 CRM - 基于 Monica 开源 CRM 的 Claude Code/Codex/Workbuddy  技能，通过自然对话轻松管理客户关系、联系人信息、提醒事项和待办任务。',
        icon: '👥',
        tags: ['CRM', 'Claude Code/Codex/Workbuddy ', 'OpenClaw', '客户管理', '联系人', '开源'],
        githubUrl: 'https://github.com/liangdabiao/monica-crm-claude-skill',
        features: [
            '对话式CRM管理：通过自然语言对话添加和管理客户信息，无需复杂操作',
            '客户信息记录：轻松记录姓名、电话、地区等基本信息',
            '智能提醒系统：为客户设置提醒事项，如会议、跟进、生日等重要时间节点',
            '标签管理：为客户添加自定义标签，便于分类和快速识别',
            '待办事项管理：为客户关联待办任务，确保不遗漏任何重要事项',
            '生日提醒：记录客户生日并自动设置提醒，贴心服务提升客户体验',
            'Claude Code/Codex/Workbuddy 集成：完美集成Claude Code/Codex/Workbuddy 和OpenClaw，利用AI记忆功能',
            '开源免费：基于Monica开源CRM，可自主搭建和定制'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'OpenClaw', 'Monica CRM', 'PHP', 'Laravel', 'MySQL', 'Docker'],
        category: '商业工具',
        difficulty: '初级'
    },
    {
        id: 'lego-ai-handbook',
        name: 'AI乐高积木拼搭手册',
        description: '基于"元素-组合-功能"三元框架的AI乐高积木手册，讨论元素、组合、功能在设计和现实世界中的应用，特别是乐高这个领域。乐高积木就像现实世界的编程语言！',
        icon: '🧱',
        tags: ['乐高积木', 'AI手册', 'MOC拼搭', '设计原理', '教育工具', '创意思维'],
        githubUrl: '',
        features: [
            '三元框架理论：元素（标准化模块）+ 组合（互锁结构）→ 功能（创造力培养）',
            '精密元素设计：凸点管系统公差精度达0.002mm，确保任意积木兼容性',
            '物理组合技术：互锁结构、机械联动、动态嵌套，增强结构稳定性',
            '智能集成系统：Mindstorms EV3支持Python编程，实现机器人自动化',
            'SNOT技术：Studs Not On Top，侧面凸粒技术，实现更精细的造型',
            '齿轮传动系统：学习机械原理，搭建可动的机械模型',
            'AI智能助手：基于AI的拼搭建议和创意生成，帮助MOC创作',
            '教育价值：培养空间思维、STEM教育、文化传承和创造力'
        ],
        techStack: ['AI', '乐高积木', 'MOC设计', '教育技术', '创意编程'],
        category: '教育工具',
        difficulty: '初级',
        externalUrl: 'https://chat.348349.xyz/centered-chat'
    },
    {
        id: 'seekmoney-ai',
        name: 'SeekMoney AI - 全网找商机',
        description: '帮助创业者从社交媒体找商机的智能系统！支持6大视频平台，基于AI语义聚类和GLM-4.7思考模型深度分析用户痛点，自动发现商业机会。',
        icon: '💰',
        tags: ['商机发现', 'AI分析', '视频平台', '市场调研', 'GLM-4.7', 'Next.js'],
        githubUrl: 'https://github.com/liangdabiao/SeekMoney-ai',
        features: [
            '6大平台覆盖：抖音、小红书、TikTok、Bilibili、微信视频号、YouTube全平台数据采集',
            'AI语义聚类：基于GLM embedding + DBSCAN的智能聚类，自动发现主题和用户痛点',
            'GLM-4.7深度分析：思考模型深度分析痛点深度、市场格局、MVP计划和市场规模评分',
            '智能优先级评分：需求强度 + 市场规模 + 竞争度三维评分，自动排序商业机会',
            'AI产品建议：自动生成产品方案，包含核心功能、技术栈、开发路线图',
            '数据质量分级：exploratory、preliminary、reliable三级质量评估',
            '结果展示导出：可视化表格、详情查看、一键导出CSV格式报告',
            '中英文双语：完整国际化支持，AI分析根据语言自动输出对应内容'
        ],
        techStack: ['Next.js 15', 'React 19', 'Tailwind CSS 4', 'TypeScript', 'GLM-4.7', 'embedding-3', 'DBSCAN', 'TikHub API'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'seedance-prompt-chat',
        name: 'Seedance 2.0 分镜提示词助手',
        description: '专业的AI视频分镜提示词生成专家，帮助你将想法转化为专业提示词。支持图片参考、视频参考、视频延长等多种场景，配备精美的流式对话界面。',
        icon: '🎬',
        tags: ['视频分镜', '提示词生成', 'Seedance', 'AI视频', '流式对话', '阿里云百炼'],
        githubUrl: '',
        features: [
            '专业分镜生成：支持叙事故事、产品展示、角色动作、风景旅拍等多种分镜场景',
            '多模态输入：支持图片和视频作为参考素材，AI根据参考内容生成专业提示词',
            '视频延长功能：基于已有视频内容生成续写分镜提示词',
            '剧情编辑：支持对视频剧情进行颠覆性修改的分镜提示词生成',
            '流式对话界面：精美的渐变设计，实时打字效果，支持Markdown渲染',
            '文件上传支持：支持图片、视频、PDF、Word等多种格式文件上传',
            '阿里云百炼集成：基于通义千问大模型，支持多轮对话和上下文理解',
            '快捷提示按钮：预设常用分镜场景，一键快速生成专业提示词'
        ],
        techStack: ['HTML5', 'CSS3', 'JavaScript', '阿里云百炼', '通义千问', 'SSE流式响应', 'FastAPI', 'Python'],
        category: 'AI对话',
        difficulty: '初级',
        externalUrl: 'https://liang.348349.xyz/seedance-prompt-chat'
    },
    {
        id: 'seedance2-storyboard-generator',
        name: 'Seedance 2.0 故事转视频工作流',
        description: '基于 Claude Code/Codex/Workbuddy  + Skill + Seedance 2.0 的完整 AI 视频制作工作流，将小说、故事一键转化为多集视频系列。从剧本创作到素材规划，再到分镜脚本生成，实现全流程自动化。',
        icon: '🎥',
        tags: ['AI视频制作', 'Seedance 2.0', 'Claude Code/Codex/Workbuddy ', '剧本创作', '分镜脚本', '视频工作流'],
        githubUrl: 'https://github.com/liangdabiao/Seedance2-Storyboard-Generator',
        features: [
            '三件套工具：Claude Code/Codex/Workbuddy 剧本创作 + Nana Banana Pro生图 + Seedance 2.0视频生成',
            '完整工作流：构思主题 → 写剧本 → 生成素材描述 → 生图 → 写分镜脚本 → 逐集生成视频',
            '四幕剧本结构：起承转合的专业剧本框架，自动生成完整故事',
            '素材编号系统：角色(C01-C99)、场景(S01-S99)、道具(P01-P99)的统一管理',
            'Seedance格式：自动生成时间轴格式提示词，支持0-15秒分段描述',
            '视频延长功能：使用视频延长实现各集无缝衔接，创建连续视频系列',
            '风格一致性：统一风格前缀确保所有素材视觉一致性',
            '示例项目：林冲水浒传、聂风风云、莫泊桑项链等实战案例'
        ],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skills', 'Seedance 2.0', 'Nana Banana Pro', 'Markdown', 'Python'],
        category: '视频生成',
        difficulty: '进阶'
    },
    {
        id: 'perler-beads-ai',
        name: 'AI拼豆底稿生成器',
        description: '基于开源项目 Zippland/perler-beads，增加AI优化功能，专门生成拼豆图纸的网站。解决传统拼豆软件颜色识别不准确、杂色多、手动着色困难等问题，真正实现一键生成拼豆图纸！',
        icon: '🧵',
        tags: ['AI工具', '拼豆', '即梦AI', 'Next.js', '图像处理', 'Canvas'],
        githubUrl: 'https://github.com/liangdabiao/perler-beads-ai',
        features: [
            'AI优化功能：基于火山引擎即梦AI 4.0模型，智能转换图片为适合拼豆的像素风格',
            '智能颜色合并：自动合并邻近相似颜色，减少颜色数量和颗粒',
            '多种解析风格：支持不同池化逻辑，适应各类图片风格',
            '多色板支持：MARD、COCO、漫漫、盼盼、咪小窝等多种色号系统',
            '背景自动移除：洪水填充算法自动识别并移除背景',
            '手动编辑工具：着色、橡皮擦、颜色替换、放大镜工具',
            '导出功能：带Key图纸、颜色统计图、采购清单(CSV)',
            '17项核心功能：从底稿生成到专心拼豆模式的全流程支持'
        ],
        techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', '火山引擎即梦AI', 'Canvas API', 'BFS算法'],
        category: '图像创作',
        difficulty: '中等'
    },
    {
        id: 'do-deepagents-skill',
        name: 'DeepAgents Framework Skill',
        description: '掌握 DeepAgents 框架的技能库，基于 LangChain + LangGraph 构建智能代理，提供规划、文件系统、子代理、上下文压缩等核心能力。',
        icon: '🤖',
        tags: ['DeepAgents', 'LangChain', 'LangGraph', 'AI代理', '技能库', '多智能体'],
        githubUrl: 'https://github.com/liangdabiao/do-deepagents-skill',
        features: [
            '5大内置工具：规划(write_todos)、文件系统(read/write/edit等)、Shell执行、子代理(task)、上下文压缩',
            '4种存储后端：StateBackend、FilesystemBackend、StoreBackend、Sandbox',
            'Skills扩展机制：灵活的技能扩展系统，可自定义Agent能力',
            '中间件系统：完整的中间件架构支持',
            '流式输出：支持流式响应和人机协同',
            '沙箱隔离：安全隔离的执行环境',
            '子代理系统：上下文隔离的任务委派，支持多层嵌套',
            '自动上下文管理：85%窗口时自动摘要压缩'
        ],
        techStack: ['DeepAgents', 'LangChain', 'LangGraph', 'Python', 'Claude Code/Codex/Workbuddy  Skills'],
        category: 'Skill框架',
        difficulty: '进阶'
    },
    {
        id: 'simple-agentic-stack',
        name: 'Simple Agentic Stack',
        description: '基于MCP和Skill驱动的AI Agent编排系统。LLM通过自然语言编写的Skill按步骤调用MCP Server提供的工具，完成复杂的多数据源联动任务。传统编程和Agent系统的对应：Skill是程序，MCP是库，LLM是语言。',
        icon: '🔗',
        tags: ['MCP', 'Skill驱动', 'AI Agent', 'DeepSeek', 'FastMCP', 'Python'],
        githubUrl: 'https://github.com/liangdabiao/Simple-Agentic-Stack',
        features: ['MCP工具协议标准化接口','Skill自然语言程序','LLM智能运行时','编排器引擎串联工具调用','多数据源联动','配置驱动架构','安全约束机制','独立测试支持'],
        techStack: ['Python', 'MCP (FastMCP)', 'Anthropic SDK', 'DeepSeek API', 'SQLite', 'httpx'],
        category: '基础设施',
        difficulty: '中级'
    },
    {
        id: 'skill-kefu',
        name: 'SKILL智能客服系统',
        description: '基于LangChain/LangGraph的完整智能客服解决方案。整合11个章节核心功能，包括对话记忆、RAG知识库、情绪识别、意图分类、工单系统、监控评价、计划执行、多Agent系统、MCP技能系统等。',
        icon: '🤖',
        tags: ['LangChain', 'LangGraph', 'RAG', 'FastAPI', 'Streamlit', '多Agent'],
        githubUrl: 'https://github.com/liangdabiao/SKILL-kefu',
        features: ['智能对话引擎','RAG知识库检索','7种情绪识别','16种意图分类','工单系统','智能转人工','对话记忆','工具函数集成'],
        techStack: ['LangChain', 'LangGraph', 'FastAPI', 'Streamlit', 'ChromaDB', 'OpenAI API'],
        category: '企业AI',
        difficulty: '高级'
    },
    {
        id: 'ecom-details-image',
        name: '电商视觉创作Skill',
        description: '面向Claude Code/Codex/Workbuddy /Codex/OpenClaw的跨境电商和国内电商通用视觉创作Skill。精选25个高质量案例，涵盖纯色底产品主图、场景化生活图、平铺图、电商详情图等，一键生成电商全场景图片。',
        icon: '📸',
        tags: ['电商图片', 'GPT-Image-2', 'Claude Code/Codex/Workbuddy ', '提示词工程', '跨境电商'],
        githubUrl: 'https://github.com/liangdabiao/ecom-details-image',
        features: ['纯色底产品主图','场景化生活图','平铺图/摆拍图','电商详情页图片','社媒推广图','直播间场景图','完整提示词模板','跨境+国内双适配'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'GPT-Image-2', 'Agent Skill', 'Markdown', '提示词工程'],
        category: '商业工具',
        difficulty: '初级'
    },
    {
        id: 'multimodal-rag',
        name: '多模态RAG系统',
        description: '基于多模态Embedding+Zilliz+Qwen视觉理解的多模态RAG系统。支持双引擎Embedding和LLM切换。上传PDF用自然语言提问，系统自动检索最相关页面由AI回答。不做文本提取和OCR，直接将页面图片向量化。',
        icon: '📄',
        tags: ['多模态Embedding', 'Zilliz', 'Qwen VL', 'RAG', 'PDF问答', 'DashScope'],
        githubUrl: 'https://github.com/liangdabiao/Multimodal-RAG',
        features: ['图片级PDF向量化','双引擎Embedding','双引擎LLM生成','Zilliz云向量数据库','自然语言问答','Web界面+API服务','极简依赖安装','灵活配置切换'],
        techStack: ['Python', 'Flask', 'PyMuPDF', 'Cohere Embed', 'DashScope', 'Zilliz', 'Qwen VL'],
        category: '知识库',
        difficulty: '中级'
    },
    {
        id: 'geo-content-optimizer',
        name: 'GEO内容优化分析工具',
        description: '输入URL自动抓取页面、执行多角度Google搜索、获取Google AI Overview，对比分析后生成可执行的内容优化建议报告。GEO=Generative Engine Optimization，针对AI搜索场景优化网页内容。零依赖。',
        icon: '🔍',
        tags: ['GEO优化', 'Claude Code/Codex/Workbuddy ', 'AI搜索', '内容优化', 'Google AI Overview', '零依赖'],
        githubUrl: 'https://github.com/liangdabiao/GEO-Content-Optimizer-Skill',
        features: ['自动页面抓取','多角度搜索扩展','Google AI Overview获取','搜索结果结构化摘要','智能对比分析','可执行优化报告','零依赖运行','自然语言触发'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Claude Skill', 'WebSearch', 'Web Reader', 'Playwright MCP'],
        category: '商业工具',
        difficulty: '中级'
    },
    {
        id: 'hyperframes-fix',
        name: 'HyperFrames-fix',
        description: '一键生成可上传有流量视频。让HyperFrames适应国内需求：流畅中文语音、News Flash信息流快消风格、优化整个生成视频流程。一键完成横版竖版快节奏短视频。',
        icon: '🎬',
        tags: ['HyperFrames', 'MiniMax TTS', '中文语音', '短视频', 'Pexels', '视频生成'],
        githubUrl: 'https://github.com/liangdabiao/hyperframes-fix',
        features: ['MiniMax流畅中文语音','News Flash快消风格','一键自动化视频生成','微信公众号文章解析','横版竖版多比例支持','Vibe Video对话式创作','Pexels图库自动匹配','批量生产优化'],
        techStack: ['HyperFrames', 'MiniMax TTS', 'Pexels API', 'AI Agent', 'Python', 'Markdown'],
        category: '视频生成',
        difficulty: '中级'
    },
    {
        id: 'fashion-ai',
        name: '电商AI生图爆款流水线',
        description: '输入新品平铺图，自动检索相似爆款、分析风格，生成专业宣传图。跨境电商商家传统方式需要请模特拍摄修图，成本高周期长。本项目实现全自动AI生图流水线。',
        icon: '👗',
        tags: ['Milvus', 'Qwen', 'Gemini', 'GPT Image', '向量检索', '跨境电商'],
        githubUrl: 'https://github.com/liangdabiao/Fashion-AI',
        features: ['以图搜爆款混合检索','AI风格分析','AI生成宣传图','Dense+Sparse+标量三路检索','Milvus向量数据库','多模型灵活切换','多比例多分辨率','全云端API调用'],
        techStack: ['Python', 'Milvus', 'OpenRouter API', 'Qwen', 'Gemini', 'GPT Image', 'NVIDIA Embedding'],
        category: '商业工具',
        difficulty: '中级'
    },
    {
        id: 'llm-wiki',
        name: 'LLM Wiki',
        description: '基于Karpathy llm-wiki方法论，利用AI持续构建和维护个人知识库。支持从多种素材源自动整理为结构化wiki，通过Quartz发布为静态wiki网站。通过Claude Agent SDK提供API接口。',
        icon: '📚',
        tags: ['Claude Agent SDK', 'Quartz', 'FastAPI', '知识库', 'RAG', 'Markdown'],
        githubUrl: 'https://github.com/liangdabiao/llm-wiki',
        features: ['8种素材源采集','智能知识整理','批量素材处理','智能查询检索','深度综合分析','知识图谱可视化','健康检查维护','FastAPI服务接口'],
        techStack: ['Claude Agent SDK', 'FastAPI', 'Quartz v4', 'Python', 'SSE', 'Mermaid', 'Cloudflare Pages'],
        category: '知识库',
        difficulty: '中级'
    },
    {
        id: 'llm-wiki-agentic-rag',
        name: 'LLM-Wiki Agentic RAG',
        description: 'Claude Agent SDK + LLM-wiki = 最强大的Agentic RAG。让AI当知识编译器，先把所有资料整理成结构清晰的百科全书，以后提问AI直接翻百科书。',
        icon: '🧠',
        tags: ['Claude Agent SDK', 'LLM-Wiki', 'Agentic RAG', '知识编译器', 'Quartz'],
        githubUrl: 'https://github.com/liangdabiao/llm-wiki-claude-agent-sdk-agentic-rag',
        features: ['知识编译器','智能检索翻阅','Agent SDK驱动','API接口服务','Quartz静态发布','多源素材整合','高效推理','实战验证'],
        techStack: ['Claude Agent SDK', 'LLM-Wiki', 'Quartz', 'Python', 'Agentic RAG'],
        category: '知识库',
        difficulty: '进阶'
    },
    {
        id: 'legowiki',
        name: 'Lego Wiki',
        description: '基于Lego框架的知识库系统，帮助用户构建和管理个人知识体系，支持AI辅助整理和可视化展示。',
        icon: '🧱',
        tags: ['Python', 'Markdown', '知识管理', 'AI辅助'],
        githubUrl: 'https://github.com/liangdabiao/legowiki',
        features: ['知识库构建','结构化管理','AI辅助整理','搜索检索','多格式支持','实时协作','版本控制','可视化展示'],
        techStack: ['Python', 'Markdown', '知识管理', 'AI辅助'],
        category: '教育工具',
        difficulty: '初级'
    },
    {
        id: 'brick-mosaic',
        name: '乐高积木马赛克生成器',
        description: '参考开源项目深度定制开发的乐高积木马赛克/像素画生成应用，适应大部分图片生成像素画，还带有功能完全一致的微信小程序版本。所有计算在客户端完成。',
        icon: '🧩',
        tags: ['乐高积木', '像素画', 'Canvas', '微信小程序', '客户端计算'],
        githubUrl: 'https://github.com/liangdabiao/brickMosaic',
        features: ['图片转像素画','多种积木板尺寸','客户端本地计算','微信小程序版本','颜色优化算法','图纸导出PDF','乐高色号匹配','支持大部分图片'],
        techStack: ['JavaScript', 'Canvas API', '微信小程序', 'Taro', 'Vue3'],
        category: '图像创作',
        difficulty: '中等'
    },
    {
        id: 'amazon-skills-liang',
        name: 'Amazon深度分析Skill',
        description: '在nexscope-ai/Amazon-Skills基础上二次开发的Claude Code/Codex/Workbuddy  Skill，适合中国卖家更加深度方便地进行数据分析。',
        icon: '🛍️',
        tags: ['Claude Code/Codex/Workbuddy ', 'Amazon', '跨境电商', '数据分析', '中国卖家'],
        githubUrl: 'https://github.com/liangdabiao/Amazon-Skills-Liang',
        features: ['深度数据分析','中国卖家优化','产品调研分析','竞品对比','市场趋势追踪','关键词研究','评论分析','利润计算'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skill', 'Amazon API', 'Python', '数据分析'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'perler-beads-applet',
        name: '拼豆像素画小程序',
        description: '基于Taro+Vue3开发的拼豆像素画创作微信小程序，支持像素画编辑、作品管理、图片导入、图纸导出等功能。',
        icon: '🎨',
        tags: ['Taro', 'Vue3', '微信小程序', 'Canvas', '拼豆'],
        githubUrl: 'https://github.com/liangdabiao/perlerBeadsApplet',
        features: ['像素画编辑器','作品管理','图片导入生成','图纸导出','微信小程序','拼豆色号匹配','多种尺寸支持','作品分享'],
        techStack: ['Taro', 'Vue3', '微信小程序', 'Canvas API', 'JavaScript'],
        category: '图像创作',
        difficulty: '中等'
    },
    {
        id: 'sprite-generator',
        name: 'AI精灵图生成器',
        description: '精灵图生成器，适合游戏开发使用。根据单个文本提示生成游戏就绪的精灵图动画。基于302.ai构建。',
        icon: '🎮',
        tags: ['302.ai', '精灵图', '游戏开发', 'Next.js', 'AI生图'],
        githubUrl: 'https://github.com/liangdabiao/302Sprite',
        features: ['文本生成精灵图','游戏就绪动画','多种精灵图类型','帧动画支持','透明背景','批量生成','像素风格','302.ai API集成'],
        techStack: ['302.ai API', 'Next.js', 'React', 'TypeScript', 'Canvas API'],
        category: '图像创作',
        difficulty: '初级'
    },
    {
        id: 'godogen',
        name: 'Godogen AI游戏开发助手',
        description: '使用Claude Code/Codex/Workbuddy 构建完整Godot 4项目的技能集。AI pipeline设计架构、生成美术资源、编写代码、截取截图并修复问题。输出真正的Godot 4项目。',
        icon: '🎯',
        tags: ['Claude Code/Codex/Workbuddy ', 'Godot 4', 'GDScript', '游戏开发', 'AI生成'],
        githubUrl: 'https://github.com/liangdabiao/Godogen',
        features: ['AI生成Godot 4项目','自动架构设计','美术资源生成','代码自动编写','截图测试反馈','Bug自动修复','完整游戏场景','Claude Code/Codex/Workbuddy  Skills'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Godot 4', 'GDScript', 'Agent Skills', 'Python'],
        category: 'Skill框架',
        difficulty: '进阶'
    },
    {
        id: 'lark-workflow',
        name: '飞书AI效率系统',
        description: '基于Claude Agent/OpenClaw Skill+飞书CLI构建的个人AI效率基础设施，22大工作流Skill覆盖CRM、会议、知识库、审批等全场景。',
        icon: '🚀',
        tags: ['Claude Code/Codex/Workbuddy ', '飞书CLI', 'OpenClaw', '工作流', 'AI效率'],
        githubUrl: 'https://github.com/liangdabiao/lark-workflow-feishu-cli',
        features: ['22大工作流Skill','17个原子Skill','10+飞书模块集成','智能调度中枢','SaaS替代方案','自然语言触发','多维表格操作','数据联动'],
        techStack: ['Claude Code/Codex/Workbuddy ', '飞书CLI', 'lark-cli', 'OpenClaw', 'Python'],
        category: '基础设施',
        difficulty: '进阶'
    },
    {
        id: 'kj-llm-wiki',
        name: '跨境电商AI Wiki',
        description: 'Karpathy-llm-wiki方法的实战应用，生成wiki网站分享实战代码，聚焦跨境电商AI自动化相关wiki文档。',
        icon: '📖',
        tags: ['LLM-Wiki', 'Quartz', '跨境电商', 'AI自动化', 'Wiki'],
        githubUrl: 'https://github.com/liangdabiao/kj-llm-wiki',
        features: ['LLM-Wiki方法实战','跨境电商文档','AI自动化代码','Wiki网站生成','实战案例分享','知识体系整理','Quartz静态发布','Markdown格式'],
        techStack: ['LLM-Wiki', 'Quartz', 'Markdown', 'Python', '跨境电商'],
        category: '知识库',
        difficulty: '初级'
    },
    {
        id: 'dingtalk-workflow',
        name: '钉钉AI效率系统',
        description: '基于Claude Code/Codex/Workbuddy /openclaw Skill+钉钉CLI构建的个人AI效率基础设施，10大工作流Skill覆盖钉钉全场景。',
        icon: '🔔',
        tags: ['Claude Code/Codex/Workbuddy ', 'OpenClaw', 'dws', '钉钉CLI', '工作流'],
        githubUrl: 'https://github.com/liangdabiao/dingtalk-cli-workflow',
        features: ['10大工作流Skill','钉钉全模块覆盖','智能调度','自然语言触发','审批流程自动化','消息处理','日程管理','数据联动'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'OpenClaw Skill', 'dws', '钉钉CLI', 'Python'],
        category: '基础设施',
        difficulty: '进阶'
    },
    {
        id: 'wecomcli-crm',
        name: '企业微信Agent工作台',
        description: '基于wecom-cli搭建的企业微信Agent工作台。通过Claude Code/Codex/Workbuddy /openclaw+Skills实现AI驱动的CRM客户管理、消息处理、会议日程等企业微信操作。',
        icon: '💬',
        tags: ['wecom-cli', 'Claude Code/Codex/Workbuddy ', '企业微信', 'CRM', 'Agent'],
        githubUrl: 'https://github.com/liangdabiao/wecomcli_crm',
        features: ['CRM客户管理','消息自动处理','会议日程管理','AI驱动的客户服务','企业微信全模块覆盖','自然语言交互','工单系统','数据看板'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'OpenClaw Skill', 'wecom-cli', '企业微信', 'Python'],
        category: '企业AI',
        difficulty: '进阶'
    },
    {
        id: 'fetch-everything',
        name: 'Fetch Everything Skills工具箱',
        description: '一套面向Claude Code/Codex/Workbuddy /openclaw的高质量Skills合集，涵盖网页抓取、文档提取、电商数据处理、云端部署等场景，特别强化了对中文平台的支持。',
        icon: '🔧',
        tags: ['Claude Code/Codex/Workbuddy ', 'Agent Skills', '网页抓取', '数据处理', '中文平台'],
        githubUrl: 'https://github.com/liangdabiao/fetch-everything',
        features: ['网页抓取Skill','文档提取工具','电商数据处理','中文平台强化','云端部署辅助','API调用封装','数据清洗转换','批量处理支持'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skills', 'Python', 'Web Scraping', '数据处理'],
        category: '基础设施',
        difficulty: '初级'
    },
    {
        id: 'amazon-sorftime-research',
        name: '亚马逊选品全维度分析工具',
        description: '基于 Sorftime MCP 服务和 Claude Skills 的亚马逊竞品分析工具集。包含 Listing 全维度穿透分析和全品类选品分析两大核心功能，支持五维评分模型和多站点分析。',
        icon: '🛒',
        tags: ['跨境电商', '亚马逊选品', 'Claude Skills', 'MCP', '数据分析', 'Sorftime'],
        githubUrl: 'https://github.com/liangdabiao/amazon-sorftime-research-MCP-skill',
        features: [
            'Listing级别分析：竞品详情、关键词、评论、趋势数据全维度穿透',
            '品类级别分析：Top100产品数据 + 市场大盘统计分析',
            '五维评分模型：市场规模、增长潜力、竞争烈度、进入壁垒、利润空间',
            '多站点支持：14个亚马逊站点（美、日、英、德、法等）+ TikTok 6站点',
            '关键词分析：流量来源、竞品布局、长尾词挖掘',
            '评论情感分析：优势聚类、痛点识别、改进建议',
            '跨平台分析：TikTok带货视频、达人分析、1688采购成本',
            '多格式报告：Markdown + Excel + HTML Dashboard 三种输出格式'
        ],
        techStack: ['Claude Code/Codex/Workbuddy  CLI', 'MCP Protocol', 'Sorftime API', 'Python', 'YAML', 'Bash', 'Excel/HTML生成'],
        category: '数据分析',
        difficulty: '进阶'
    },
    {
        id: 'sif-amazon-research',
        name: 'Sif Amazon Research Platform',
        description: '基于 Sif MCP 的 Amazon 卖家智能调研平台，提供流量分析、关键词反查、竞品研究、广告分析和 AI 智能诊断等能力，支持 Web UI 可视化仪表盘和 RESTful API 两种使用方式。',
        icon: '📊',
        tags: ['Amazon调研', 'Sif MCP', '流量分析', '关键词研究', '广告分析', '竞品分析'],
        githubUrl: 'https://github.com/liangdabiao/sif-amazon-research',
        features: ['运营分析：流量趋势、销量分析、渠道构成、变体分布','关键词研究：反查关键词、需求分析、竞争评估、机会挖掘','广告分析：广告结构、活动分析、关键词表现、CPC评估','竞品分析：多维度竞品强度评估、攻击点识别、弱点分析','智能诊断：AI驱动的根因分析、异常检测、改进建议','机会挖掘：批量关键词评估、市场验证、价格带分析','综合调研：全维度整合分析、一站式决策报告','13个Amazon站点支持'],
        techStack: ['Node.js', 'Sif MCP', 'Express.js', 'RESTful API', 'Web UI Dashboard', 'JavaScript SDK'],
        category: '商业工具',
        difficulty: '中级'
    },
    {
        id: 'flue-framework-skill',
        name: 'Flue Framework Skill',
        description: '探索 Flue Agent Framework 的完整指南，涵盖 createAgent、init、defineTool、defineAgentProfile、路由、SSE 流式传输、生产部署和所有已知陷阱。深入对比 Flue 与 Claude Agent SDK 的架构差异与选型建议。',
        icon: '🏗️',
        tags: ['Flue', 'Agent Framework', 'TypeScript', 'Sandbox', 'AI Agent'],
        githubUrl: 'https://github.com/liangdabiao/flue-framework-skill',
        features: ['Flue框架核心概念解析','三层沙箱策略详解','与Claude Agent SDK深度对比','架构六维逐层拆解','实战选型决策树','常见坑位预警','生产部署指南','完整技术方案'],
        techStack: ['TypeScript', '@flue/sdk', '@flue/cli', '@flue/connectors', 'Cloudflare Workers', 'Node.js'],
        category: 'Skill框架',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-skill',
        name: 'ClaudeSDK Skill',
        description: '通过 Skill 系统让 AI 自学 Claude Agent SDK，自主构建了一个 TikHub 社交媒体数据对话助手。展示了将任意 Skill 转为对外开放 Agent 的完整流程，包含完整的技术方案和端对端测试。',
        icon: '🧠',
        tags: ['Claude Agent SDK', 'Skill系统', 'TikTok', '社交媒体', 'AI助手'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-skill',
        features: ['AI自学SDK：通过Skill系统理解SDK文档','自动构建Web应用：从技术方案到实现','多平台支持：40+社交媒体平台','实时消息交互：WebSocket双向通信','完整日志系统：调试和监控','前后端分离：Express+React','端对端测试：自动化验证','生产部署：多种方案支持'],
        techStack: ['Claude Agent SDK', 'Express.js', 'WebSocket', 'React 18', 'Vite', 'Tailwind CSS', 'TikHub API'],
        category: 'Skill框架',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-ecom-image-chat',
        name: 'EcomImageChat',
        description: '基于 Claude Agent SDK 构建的 AI 电商视觉创作 Web 应用。用户通过自然语言描述产品信息，AI 自动匹配 25 个电商场景模板，生成专业的图片 Prompt，并可选调用 GPT-Image-2 API 直接生成商品图片。',
        icon: '🎨',
        tags: ['电商视觉', 'AI生图', 'Claude Agent SDK', '场景模板', 'GPT-Image-2'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-ecom-image-chat',
        features: ['25个场景模板覆盖电商全场景','两种模式：Prompt模式+Generate模式','Campaign Style Lock确保风格一致','转化驱动力诊断','完整PDP图片包一键生成','图片画廊预览','参考产品图上传','13种图片尺寸支持'],
        techStack: ['Claude Agent SDK', 'Express.js', 'WebSocket', 'React 18', 'Tailwind CSS 4', 'Vite 6', 'GPT-Image-2', 'Python 3'],
        category: '商业工具',
        difficulty: '中级'
    },
    {
        id: 'ecom-details-image-ui',
        name: 'Ecom Details Image UI',
        description: '电商详情页图片提取与展示工具，支持淘宝、京东、拼多多、亚马逊等主流电商平台商品图片批量提取、分类整理和智能展示，助力商品内容创作和数据分析。',
        icon: '🖼️',
        tags: ['电商图片', '批量提取', '图片展示', '多平台支持', '智能分类'],
        githubUrl: 'https://github.com/liangdabiao/ecom-details-image-ui',
        features: ['多平台支持：淘宝、京东、拼多多、亚马逊等主流电商平台','批量提取：支持批量输入商品链接，一次性提取多个商品图片','智能分类：自动识别商品主图、详情图、规格图等','图片展示：美观的图片画廊展示界面，支持预览、缩放、下载','格式转换：支持多种图片格式转换，自动压缩优化','数据分析：统计商品图片数量、大小、分辨率等信息'],
        techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js'],
        category: '商业工具',
        difficulty: '初级'
    },
    {
        id: 'ai-investor',
        name: 'AI Investor',
        description: '基于大语言模型的智能投资助手，提供股票分析、市场预测、投资建议和风险评估等全方位投资决策支持，帮助投资者做出更理性、更精准的投资决策。',
        icon: '📈',
        tags: ['AI投资', '股票分析', '市场预测', '风险评估', '投资建议'],
        githubUrl: 'https://github.com/liangdabiao/ai-investor',
        features: ['股票分析：深度分析股票基本面、技术面、财务指标','市场预测：基于历史数据和AI模型预测市场走势','投资建议：根据风险偏好和投资目标提供个性化建议','风险评估：全面评估投资风险，提供风险控制策略','资讯聚合：自动收集和分析财经资讯','投资组合管理：跟踪收益表现，优化资产配置'],
        techStack: ['Python', 'OpenAI API', 'LangChain', 'Pandas', 'FastAPI', 'React'],
        category: '数据分析',
        difficulty: '进阶'
    },
    {
        id: 'weekend-city-trip',
        name: 'Weekend City Trip',
        description: 'AI驱动的周末城市旅行规划工具，根据你的偏好、预算和时间，智能生成个性化的短途旅行方案，让每个周末都精彩无限。',
        icon: '🏙️',
        tags: ['AI旅行', '周末出游', '城市推荐', '行程规划', '个性化'],
        githubUrl: 'https://github.com/liangdabiao/weekend-city-trip',
        features: ['城市推荐：根据距离、天气、季节智能推荐','景点规划：智能规划景点路线，优化游览顺序','美食推荐：根据口味偏好推荐当地特色美食','住宿安排：根据预算和位置偏好推荐住宿','交通规划：规划最佳出行路线，对比多种交通方式','行程优化：智能优化行程安排，确保充足游览时间'],
        techStack: ['React', 'TypeScript', 'Next.js', 'OpenAI API', 'Google Maps API', 'Tailwind CSS'],
        category: '生活工具',
        difficulty: '中级'
    },
    {
        id: 'amazon-listing-alexa-optimizer',
        name: 'Amazon Listing Alexa 优化检查器',
        description: '面向Alexa for Shopping时代的Amazon Listing诊断与优化Skill，从关键词堆砌升级为AI可理解的产品信号，输出8维评分、P0/P1/P2问题清单和7天行动计划。',
        icon: '🛒',
        tags: ['Amazon', 'Listing优化', 'Alexa', 'AI电商', 'Claude Skill'],
        githubUrl: 'https://github.com/liangdabiao/amazon-listing-alexa-optimizer',
        features: ['8维评分框架：每维度0-10分，换算为100分制综合得分','AI四问覆盖检查：是什么/给谁/解决什么问题/差异化','硬性规则强制：标题≤75字符，Highlights≤125字符','自动触发：检测到Listing优化意图即自动启用','结构化报告：评分+问题清单+改写前后对比+7天行动计划','5大常见误区自检清单，避免AI搜索时代优化陷阱'],
        techStack: ['Claude Code/Codex/Workbuddy  Skill', 'Markdown', 'References框架', 'Prompt驱动', 'WorkBuddy Agent', 'Codex Loader'],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'geolook',
        name: 'GeoLook GEO全流程平台',
        description: '自托管的端到端GEO（生成式引擎优化）实施平台，帮助品牌获得DeepSeek、豆包、ChatGPT、Perplexity等AI引擎的引用，覆盖分析-诊断-计划-工单-执行-验收全流程。',
        icon: '🌐',
        tags: ['GEO', 'AI搜索优化', '品牌曝光', '302.AI', 'OpenRouter'],
        githubUrl: 'https://github.com/liangdabiao/geolook',
        features: ['全流程管线：分析→诊断→计划→工单→执行→验收闭环','一个API Key聚合10家LLM平台+9家搜索提供商（302.AI）','每引擎引用份额/位置/提及率量化追踪','六维站点审计+差距诊断，定位优化空间','自动生成实施工单，86%可程序化验收','OpenRouter模式适配西方开源模型（Llama/Mistral/Qwen等）'],
        techStack: ['Python', '302.AI', 'OpenRouter', 'Bocha', 'Tavily', 'Exa', 'Perplexity', 'Markdown Skill'],
        category: '商业工具',
        difficulty: '高级'
    },
    {
        id: 'podcast-shorts-remotion',
        name: '播客短视频生成器',
        description: '将播客/配音音频转换为1080×1920竖屏短视频的Remotion Skill，自动生成中文字幕、章节场景、底部进度条和主题配色，一站式流水线。',
        icon: '🎙️',
        tags: ['播客视频', 'Remotion', 'Whisper', '竖屏短视频', '字幕生成'],
        githubUrl: 'https://github.com/liangdabiao/podcast-shorts-remotion',
        features: ['Whisper转录→Remotion渲染完整流水线','快速模式：ffmpeg+whisper+npm install并行执行','字幕宽度规则（≤20视觉宽度；CN=1, ASCII=0.6）自动换行','5种场景类型：封面/列表/数据/对比/结尾','6款预设主题配色方案','预渲染预览（540×960）作为最终剪辑参考'],
        techStack: ['Python 3.10+', 'OpenAI Whisper', 'FFmpeg', 'Remotion 4', 'React 19', 'TypeScript', 'Node.js 16+'],
        category: '视频生成',
        difficulty: '进阶'
    },
    {
        id: 'story-handdrawn-remotion',
        name: '手绘日记漫画视频生成器',
        description: 'Remotion Skill将中文故事文本转化为"手绘日记漫画"风格竖屏视频，采用完全免费管线（Agnes Image + edge-tts），每句子三阶段呈现：文字→黑白线稿→彩色插画。',
        icon: '✏️',
        tags: ['手绘漫画', 'Remotion', '故事视频', 'Agnes Image', 'edge-tts'],
        githubUrl: 'https://github.com/liangdabiao/story-handdrawn-remotion',
        features: ['每句三阶段横向擦除呈现（文字→黑白→彩色）','免费默认后端：Agnes Image 2.1 Flash + edge-tts','付费可选：apiz CLI（fal-ai/nano-banana-2）手写字幕','两种输入模式：故事文本或上传手绘扫描稿','两种转场：硬切（默认）或翻页效果','Agent加载器中按主题关键词自动激活'],
        techStack: ['Remotion 4.x', 'React', 'Agnes Image 2.1 Flash', 'apiz CLI', 'MiniMax T2A v2', 'edge-tts', 'FFmpeg', 'MaShanZheng字体'],
        category: '视频生成',
        difficulty: '进阶'
    },
    {
        id: 'wechat-article-remotion',
        name: '公众号文章视频生成器',
        description: 'Agent Skill将任意微信公众号文章（mp.weixin.qq.com/s/...）转换为演播厅风格Remotion竖屏视频，暖白画布、镜像透视网格背景、顶部章节进度条，完整保留原图不被裁剪。',
        icon: '💬',
        tags: ['公众号', '文章转视频', 'Remotion', '内容创作', 'TTS'],
        githubUrl: 'https://github.com/liangdabiao/wechat-article-remotion',
        features: ['通过ideaflow API进行文章转Markdown抓取','7种场景类型：封面/列表/数据/对比/结尾/文章图片/图片堆栈','双TTS引擎：MiniMax T2A v2（付费）+ edge-tts（免费无Key）','跨Skill共享素材库（9款字体+7款音效）','1080×1920 @ 30fps，无画中画让原文图片主导','关键词字幕高亮（蓝色 #2f6fff）'],
        techStack: ['Remotion 4.0.484', 'React 19.1.0', 'TypeScript 5.8.3', 'Node.js 20/22', 'Python 3.10+', 'edge-tts', 'ideaflow API', 'FFmpeg'],
        category: '视频生成',
        difficulty: '进阶'
    },
    {
        id: 'geometry-math-proof-remotion',
        name: '数学证明动画生成器',
        description: 'Agent Skill自动将数学证明（勾股定理、欧拉公式、积分等）转换为3Blue1Brown/Khan Academy风格的Remotion视频，代码绘制几何图形与分步揭示公式。',
        icon: '📐',
        tags: ['数学证明', 'Remotion', '教育动画', '3Blue1Brown', '几何'],
        githubUrl: 'https://github.com/liangdabiao/geometry-math-proof-remotion',
        features: ['深色背景#0d0d12搭配高饱和4色配色（红/蓝/绿/黄）','SVG代码绘制几何+strokeDasharray绘制动画（无位图）','右侧公式面板分步揭示，关键变量黄色高亮','TTS驱动时间轴（真实音频帧写回F/durationInFrames）','章节聚焦变暗（1.0激活 vs 0.45变暗）','Q.E.D.结尾卡片含历史/作者署名'],
        techStack: ['Remotion 4.0', 'React 19', 'TypeScript', 'Python 3.8+', 'MiniMax TTS', 'edge-tts', 'FFmpeg', 'Pillow'],
        category: '教育工具',
        difficulty: '高级'
    },
    {
        id: 'paper-cutout-remotion',
        name: '剪纸分层动画生成器',
        description: 'Agent Skill将故事板脚本转换为剪纸分层视频：背景、主角、配角、前景分别渲染为独立PNG，以不同节奏运动，通过遮挡（非3D）创造纵深感。',
        icon: '🏯',
        tags: ['剪纸动画', 'Remotion', '分层动画', '故事板', 'apiz'],
        githubUrl: 'https://github.com/liangdabiao/paper-cutout-remotion',
        features: ['4层模型（背景→背景角色→主角→前景）显式zIndex','apiz生成绿幕角色表，split_sheet_green.py色键抠像','TTS 3层回退：apiz speak→MiniMax直连→edge-tts（免费）','PaperActor组件含primary/secondary/tertiary角色运动预设','锁定样式文件（theme.ts/ui.tsx/cutout.tsx），仅Root.tsx+scenes.tsx可编辑','Config.setConcurrency(2)避免Windows临时目录竞争'],
        techStack: ['Remotion 4', 'React 19', 'apiz CLI', 'Python', 'Pillow', 'NumPy', 'edge-tts', 'MiniMax TTS'],
        category: '视频生成',
        difficulty: '高级'
    },
    {
        id: 'edulab',
        name: 'EduLab 互动教学Skill套件',
        description: '8个Agent Skill集合，自动生成自包含的互动HTML教学页面，覆盖化学、物理、几何、科普领域，配备Canvas 2D/Three.js动画、分步讲解和滑块参数控制。',
        icon: '📚',
        tags: ['教育工具', '互动教学', 'Three.js', 'Canvas', 'STEM'],
        githubUrl: 'https://github.com/liangdabiao/edulab',
        features: ['8个Skill横跨3个架构家族（Canvas教程、sympy内核、单文件科普）','化学：edu-chem-reaction（3D分子形变/机理引擎）、edu-chem-tutorial（分步课程）','物理：edu-physics（2D Canvas）、edu-physics-3d（Three.js+OrbitControls）','几何：edu-plane/solid/analytic-geometry覆盖平面/立体/解析','edu-sci-viz科普风格（暖奶油纸+海军蓝实验区+KaTeX）','3种输入模式：文字题、随机生成、图片上传（视觉OCR）'],
        techStack: ['Python', 'sympy', 'JavaScript', 'Three.js', 'Canvas 2D', 'KaTeX', 'MathJax', 'HTML5'],
        category: '教育工具',
        difficulty: '高级'
    },
    {
        id: 'apiz-skill',
        name: 'APIZ 多模型创作Skill',
        description: '两个互补的Claude/Codex Skill封装apiz.ai网关——apiz（图像/视频/音频模型CLI完整参考）+ apiz-use（中国电商实战剧本：淘宝主图改版、产品视频、角色一致性、图片本地化）。',
        icon: '🎨',
        tags: ['APIZ', 'AI创作', '电商主图', '视频生成', 'Claude Skill'],
        githubUrl: 'https://github.com/liangdabiao/apiz-skill',
        features: ['6款图像模型（Image 4.0、Nano Banana Pro、Gemini 3 Pro Image、ChatGPT Images 2.0）','24款视频模型（Kling V3/O3、Seedance 2.0、Sora 2、Veo 3.1、Grok Imagine Video）','7款音频模型（海螺TTS/克隆/音乐、火山ASR/字幕）','所有模型ID、成功率、参数内嵌——Agent无需查询命令','电商剧本：先样本后批量、apiz upload防热链、负面提示词','覆盖图片本地化、角色微表情控制、对口型、分镜脚本'],
        techStack: ['apiz CLI', 'Node.js', 'MCP Server', 'Python SDK', 'Claude Code/Codex/Workbuddy ', 'Codex', 'WorkBuddy'],
        category: 'Skill框架',
        difficulty: '中等'
    },
    {
        id: 'staticshield-skill',
        name: 'StaticShield 静态加密Skill',
        description: 'Agent Skill将静态HTML（及整站）加密为自解密页面，采用AES-256-CBC + PBKDF2（100万次迭代）+ HMAC-SHA256，全程自然语言控制，零后端零依赖，可部署任意静态托管。',
        icon: '🔐',
        tags: ['HTML加密', 'AES-256', '网络安全', '静态站点', 'Claude Skill'],
        githubUrl: 'https://github.com/liangdabiao/staticshield-skill',
        features: ['AES-256-CBC（PKCS#7）+ PBKDF2-SHA256 100万次迭代 + HMAC Encrypt-then-MAC','--bundle内联CSS/JS/图片为单一加密HTML；--directory批量加密为ZIP','CSPRNG自动生成16位密码，可选SHA-512模式','分享链接#pwd=URL哈希（密码永不发送服务器），N天记住密码','自定义Logo（默认原favicon）、密码提示、分层/叠加加密','WebCrypto客户端完全解密，HTTPS/localhost/file://均可'],
        techStack: ['Node.js ≥18', 'Web Crypto API', 'HTML5', 'CSS3', 'GitHub Pages', 'Vercel', 'Netlify', 'S3'],
        category: '基础设施',
        difficulty: '进阶'
    },
    {
        id: 'geogebra-webchat',
        name: 'GeoGebra WebChat',
        description: 'AI驱动的数学几何白板，将自然语言描述转化为浏览器中的交互GeoGebra图形，支持实时拖拽/缩放/旋转、2D/3D几何、KaTeX公式渲染和多模型切换。',
        icon: '📐',
        tags: ['GeoGebra', '数学白板', 'AI绘图', '交互几何', 'SolidJS'],
        githubUrl: 'https://github.com/liangdabiao/Geogebra-WebChat',
        features: ['自然语言绘图：AI自动生成并执行GeoGebra命令','实时交互画布（拖拽/缩放/旋转）与代数面板同步','流式Markdown+KaTeX公式渲染','2D和3D几何支持','OpenAI兼容API多模型支持（DeepSeek、Qwen、GPT等）','服务端API Key注入，对浏览器隐藏密钥'],
        techStack: ['SolidJS', 'Vite', 'Vercel AI SDK v6', 'GeoGebra CDN', 'marked', 'KaTeX', 'Bun'],
        category: '教育工具',
        difficulty: '进阶'
    },
    {
        id: 'textbooks',
        name: 'Mathigon 互动教科书',
        description: '屡获殊荣的Mathigon互动数学教育平台fork，面向12-18岁学生，搭配自研"mathigon textbooks skill"实现一行命令生成STEM课程。',
        icon: '📚',
        tags: ['Mathigon', '互动教材', 'STEM教育', '在线课程', '数学'],
        githubUrl: 'https://github.com/liangdabiao/textbooks',
        features: ['基于Markdown的互动课程内容（content.md）','TypeScript互动元素（functions.ts）','每课程独立SCSS样式','YAML提示系统支持虚拟导师','共享bios、词汇表、Web组件','GitLocalize翻译工作流+Google Cloud TTS音频解说'],
        techStack: ['Node.js 14+', '@mathigon/core', '@mathigon/fermat', '@mathigon/hilbert', '@mathigon/euclid', '@mathigon/boost', '@mathigon/studio', 'FFmpeg'],
        category: '教育工具',
        difficulty: '中等'
    },
    {
        id: 'video-skills-toolkit',
        name: '视频Skill工具包',
        description: '6个可复用Remotion Agent Skill集合，将短视频制作（脚本→音频→字幕→动画→音效/BGM）转化为可重复的流水线，覆盖谈话头像、公众号、数学证明、剪纸、手绘故事、字幕生成。',
        icon: '🎬',
        tags: ['Remotion', '视频制作', 'Skill集合', '短视频', 'AI视频'],
        githubUrl: 'https://github.com/liangdabiao/video-skills-toolkit',
        features: ['talking-head-remotion：演播厅风格谈话头像模板','wechat-article-remotion：公众号文章转视频（图片不被裁剪）','geometry-math-proof-remotion：3Blue1Brown风格数学证明动画','paper-cutout-remotion：多层剪纸景深动画','sketch-story-remotion：手绘"学习AI"故事模板','audio-to-subtitles：音频/视频转SRT/VTT/JSON字幕'],
        techStack: ['Remotion', 'React/TypeScript', 'Python脚本', 'MiniMax TTS', 'SVG几何', 'FFMPEG', 'Bun'],
        category: '视频生成',
        difficulty: '高级'
    },
    {
        id: 'course-site-skill',
        name: 'Course Site 课程网站Skill',
        description: 'Agent Skill将任意Markdown文件夹转化为精美的零代码静态课程网站，包含课程、测验、进度追踪，支持⌘K全局搜索和AI学习路径建议。',
        icon: '🎓',
        tags: ['课程网站', 'Markdown', '静态站点', '在线教育', 'Claude Skill'],
        githubUrl: 'https://github.com/liangdabiao/course-site-skill',
        features: ['自动扫描MD仓库，建议阶段/课程边界','将原始MD重写为专业中文课程格式','每课程生成6道题（1预习+3检测+2课后）','通过templates/.brand.json自定义品牌','⌘K全局搜索+AI学习路径建议','部署到EdgeOne Pages、Cloudflare、Vercel、GitHub Pages、OSS/S3'],
        techStack: ['Python', 'HTML/CSS模板', 'Markdown', 'JSON', 'Claude Code/Codex/Workbuddy ', 'Codex', 'Workbuddy', 'EdgeOne Pages'],
        category: '教育工具',
        difficulty: '中等'
    },
    {
        id: 'stem-illustration-skill',
        name: 'STEM插图生成Skill',
        description: '面向STEM领域的AI图像生成Skill，制作科研示意图、教学插图、技术图表，覆盖6个学科24个场景模板，4种风格变体，内置学术诚信守卫与10条STEM提示铁律。',
        icon: '🔬',
        tags: ['STEM插图', '科研图', '示意图', '教学插画', 'Claude Skill'],
        githubUrl: 'https://github.com/liangdabiao/stem-illustration-skill',
        features: ['24个场景模板（信号通路、机理、质粒、架构等）','6个学科：生命科学、医学、化学、物理、工程、数学','4种风格变体：学术/教科书/信息图/3D渲染','双图像API支持（OpenAI同步+apimart.ai异步）','学术诚信守卫（拦截伪造实验数据）','10条STEM提示铁律（十六进制颜色、字体、术语等）'],
        techStack: ['Python', 'OpenAI图像API', 'apimart.ai', 'JSON模板', 'matplotlib', 'LLM Agents', 'SKILL.md', 'Pillow'],
        category: '教育工具',
        difficulty: '进阶'
    },
    {
        id: 'fastmoss-rpa-skills',
        name: 'FastMoss RPA Skills - TikTok Shop数据分析',
        description: '基于浏览器RPA + 数据分析的TikTok Shop分析工具集，覆盖fastmoss.com全部7个核心模块。通过Kimi WebBridge驱动用户已登录的浏览器，自动抓取数据并生成分析报告。',
        icon: '🛒',
        tags: ['TikTok Shop', 'RPA', 'Browser自动化', 'Kimi WebBridge', '跨境电商', '数据分析'],
        githubUrl: 'https://github.com/liangdabiao/fastmoss-rpa-skills',
        features: ['7个核心模块全覆盖','Kimi WebBridge驱动已登录浏览器','自动抓取商品/店铺/达人数据','数据可视化分析报告','跨境选品辅助决策','反爬虫规避（使用真实用户Session）','批量任务编排','一键导出Excel/JSON'],
        techStack: ['Browser RPA', 'Kimi WebBridge', 'Claude Code/Codex/Workbuddy ', 'Agent Skill', 'Python', '数据分析'],
        category: '商业工具',
        difficulty: '进阶',
        pageUrl: './fastmoss-rpa-skills.html'
    },
    {
        id: 'i18n-helper-skills',
        name: 'i18n Helper Skills - 翻译Skills合集',
        description: '两个互补不重叠的国际化/本地化 skill，覆盖「静态内容站点」和「编程框架源码」两大场景。支持 codex、Claude Code/Codex/Workbuddy 、workbuddy 等 agent skills。',
        icon: '🌐',
        tags: ['i18n', '国际化', '本地化', '翻译', 'Claude Skill', '静态站点', '编程框架'],
        githubUrl: 'https://github.com/liangdabiao/i18n-helper-skills',
        features: ['静态内容站点翻译（Markdown/HTML）','编程框架源码翻译（保留代码结构）','多语言同时支持','支持 codex/Claude Code/Codex/Workbuddy /workbuddy','保留frontmatter与代码块','术语表统一管理','增量翻译','多文件批量处理'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skill', 'Markdown', 'Frontmatter', '多语言NLP'],
        category: 'Skill框架',
        difficulty: '中等',
        pageUrl: './i18n-helper-skills.html'
    },
    {
        id: 'liurun-bookwriter-skills',
        name: '刘润·罗振宇双风格长文写作Skill集',
        description: '双风格长文写作 Skill 集，两个 skill，两种风格，一个目的——让你写出有"作家味"的长文。包含刘润商业洞察风格和罗振宇启发式风格两套完整写作体系。',
        icon: '✍️',
        tags: ['Claude Skill', '长文写作', '刘润风格', '罗振宇风格', '内容创作', '商业洞察'],
        githubUrl: 'https://github.com/liangdabiao/liurun-bookwriter-skills',
        features: ['刘润风格：商业洞察+结构化论证','罗振宇风格：启发式+故事化表达','两套独立可切换的Skill','完整写作流程（选题→框架→正文→打磨）','金句库自动调用','文章节奏控制','开头结尾模板','输出可读性与传播力双提升'],
        techStack: ['Claude Code/Codex/Workbuddy ', 'Agent Skill', 'Prompt Engineering', '中文长文'],
        category: 'Skill框架',
        difficulty: '中等',
        pageUrl: './liurun-bookwriter-skills.html'
    },
    {
        id: 'sellersprite-rpa-skills',
        name: 'Sellersprite RPA Skills - 卖家精灵亚马逊工具集',
        description: '基于浏览器RPA + 数据分析的卖家精灵工具集，覆盖sellersprite.com全部5个核心亚马逊数据分析模块。通过Kimi WebBridge驱动用户已登录的浏览器，自动抓取数据并生成分析报告。',
        icon: '📊',
        tags: ['亚马逊', '卖家精灵', 'RPA', 'Browser自动化', '跨境电商', '数据分析'],
        githubUrl: 'https://github.com/liangdabiao/sellersprite-rpa-skills',
        features: ['5个核心模块全覆盖','Kimi WebBridge驱动真实浏览器','选品/关键词/竞品/Listing/反查全流程','反查ASIN与市场容量分析','批量任务自动化','多站点支持（10+亚马逊站点）','数据导出与可视化','规避反爬虫'],
        techStack: ['Browser RPA', 'Kimi WebBridge', 'Claude Code/Codex/Workbuddy ', 'Agent Skill', 'Python'],
        category: '商业工具',
        difficulty: '进阶',
        pageUrl: './sellersprite-rpa-skills.html'
    },
    {
        id: 'sorftime-rpa-skills',
        name: 'Sorftime RPA Skills - Amazon选品RPA工具集',
        description: '基于浏览器RPA + 数据分析的Amazon选品工具集，覆盖sorftime.com全部11个核心模块。通过Kimi WebBridge驱动用户已登录的浏览器，自动抓取数据并生成分析报告。',
        icon: '🎯',
        tags: ['Amazon', '选品', 'RPA', 'Browser自动化', '跨境电商', 'Sorftime'],
        githubUrl: 'https://github.com/liangdabiao/sorftime-rpa-skills',
        features: ['11个核心模块全覆盖（14站点）','Kimi WebBridge驱动真实Session','选品/市场分析/竞品监控','Fees计算器与利润测算','变体与评论深度分析','关键词排名追踪','批量任务编排','多维度数据可视化'],
        techStack: ['Browser RPA', 'Kimi WebBridge', 'Claude Code/Codex/Workbuddy ', 'Agent Skill', 'Python', '数据分析'],
        category: '商业工具',
        difficulty: '进阶',
        pageUrl: './sorftime-rpa-skills.html'
    },
    {
        id: 'seedance-prompt-ads',
        name: 'Seedance 2.0 视频广告制作助手',
        description: '专业的 AI 视频广告提示词生成专家，帮助你制作品牌广告和带货广告。提供品牌广告和带货广告两种模式，生成符合 Seedance 2.0 风格的专业提示词。',
        icon: '🎬',
        tags: ['Seedance', 'AI视频', '广告创意', '提示词生成', '品牌广告', '带货广告', '在线工具'],
        githubUrl: '',
        features: ['品牌广告模式：构建品牌调性与视觉风格','带货广告模式：突出产品卖点与转化路径','专业提示词模板库','实时预览与调优','在线零安装使用','多场景案例参考','Markdown 渲染输出','适配 Seedance 2.0 模型'],
        techStack: ['HTML5', 'CSS3', 'JavaScript', '阿里云百炼', '通义千问', 'SSE流式响应'],
        category: 'AI对话',
        difficulty: '初级',
        externalUrl: 'https://liang.348349.xyz/seedance-prompt-ads',
        pageUrl: './seedance-prompt-ads.html'
    },
    {
        id: 'story-handdrawn-video',
        name: '故事手绘视频生成器',
        description: '纯文生视频管线，Agnes V2.0 免费 $0/秒 出图 + edge-tts 免费旁白 + MaShanZheng 毛笔字确定性字幕，手绘蜡笔风/英文 textbook 双风格，9:16 竖屏全免费方案。',
        icon: '✏️',
        tags: ['文生视频', '手绘风', 'Agnes V2.0', 'edge-tts', '全免费', '竖屏'],
        githubUrl: 'https://github.com/liangdabiao/story-handdrawn-video',
        features: ['纯文生视频：Agnes V2.0 $0/秒出图', '手绘蜡笔风/英文 textbook 双风格', 'edge-tts 免费多语旁白', 'MaShanZheng 毛笔字确定性字幕', 'TTS 定时长 + 8n+1 帧数对齐', '9:16 竖屏适配', '全免费默认方案', '独立于 story-handdrawn-remotion 项目'],
        techStack: ['Agnes V2.0', 'edge-tts', 'MaShanZheng', 'FFmpeg', '9:16'],
        category: '视频生成',
        difficulty: '进阶',
        pageUrl: './story-handdrawn-video.html'
    },
    {
        id: 'perler-beads-skill',
        name: '拼豆图纸生成器 Skill',
        description: 'Agent Skill 形态的拼豆图纸生成器，一句话触发，图片转拼豆图纸、AI 优化改画风、5 品牌 205 色、购物清单 CSV 导出、规范图纸排版。',
        icon: '🧵',
        tags: ['拼豆', 'Agent Skill', 'AI优化', '图纸生成', 'CSV导出'],
        githubUrl: 'https://github.com/liangdabiao/perler-beads-skill',
        features: ['图片转拼豆图纸', '购物清单 CSV 导出', 'AI 优化改画风', '5 品牌 205 色', '颜色收敛合并', '白底留空省豆', '规范图纸排版', 'Agent Skill 一句话触发'],
        techStack: ['Agent Skill', 'AI优化', 'Canvas', 'CSV'],
        category: '图像创作',
        difficulty: '中等',
        pageUrl: './perler-beads-skill.html'
    },
    {
        id: 'boardgame-io-skill',
        name: 'boardgame.io 开发技能',
        description: '指导 AI Agent 使用 boardgame.io v0.50.x 从0到1开发棋盘游戏的 Skill，支持回合制/隐藏信息/多人模式，避免过时 API 与状态管理坑。',
        icon: '🎲',
        tags: ['boardgame.io', 'Agent Skill', '棋盘游戏', '回合制', '多人游戏'],
        githubUrl: 'https://github.com/liangdabiao/boardgame-io-skill',
        features: ['回合制游戏支持', '隐藏信息游戏', '多人模式', '工程化测试', 'API 精要', '开箱即用模板', 'AI 对手', '游戏演出层'],
        techStack: ['boardgame.io v0.50.x', 'Agent Skill', 'JavaScript'],
        category: 'AI工具',
        difficulty: '进阶',
        pageUrl: './boardgame-io-skill.html'
    },
    {
        id: 'resume-matcher-skill',
        name: '简历批评家',
        description: 'Agent Skill 形态的简历审计与优化工具，5步审计报告、JD 匹配度分析、a4cv 可视化编辑器，纯推理无需 API Key，支持多次反复优化。',
        icon: '🎯',
        tags: ['简历优化', 'Agent Skill', 'ATS筛选', '求职工具', 'JD匹配'],
        githubUrl: 'https://github.com/liangdabiao/resume-matcher-skill',
        features: ['5步审计报告', '多格式支持', 'JD 匹配度分析', '一键优化交付', 'a4cv 可视化编辑器', '文件解析脚本', '纯推理无需 API Key', '多次反复优化'],
        techStack: ['Agent Skill', 'a4cv', '纯推理'],
        category: '求职工具',
        difficulty: '中等',
        pageUrl: './resume-matcher-skill.html'
    },
    {
        id: 'xhs-business-validator-skill',
        name: '小红书业务创意验证器 Skill',
        description: 'xhs-business-idea-validator 的 Skill 版本，对话内激活、TikHub 检索、AI 痛点分析、0-100 评分、快/完整双模式、HTML 报告。',
        icon: '📱',
        tags: ['小红书', 'Agent Skill', '市场验证', 'TikHub', 'AI分析'],
        githubUrl: 'https://github.com/liangdabiao/xhs-business-validator-skill',
        features: ['对话内激活', 'TikHub 检索', 'AI 痛点分析', '0-100 评分', '快/完整双模式', 'HTML 报告', '历史回看', '四色等级'],
        techStack: ['Agent Skill', 'TikHub', 'AI分析'],
        category: '商业工具',
        difficulty: '中等',
        pageUrl: './xhs-business-validator-skill.html'
    },
    {
        id: 'deepseek-v4-flash-vision-video-rag',
        name: 'DeepSeek 视频视觉问答 RAG',
        description: '基于 deepseek-v4-flash-vision-exp 视觉大模型的视频时间轴版 RAG，一次性视频索引、[MM:SS] 时间戳回答、可播放片段切出、帧级 OCR。',
        icon: '🎬',
        tags: ['视觉RAG', '视频问答', 'DeepSeek', '时间戳', 'OCR'],
        githubUrl: 'https://github.com/liangdabiao/deepseek-v4-flash-vision-video-rag',
        features: ['一次性视频索引', '[MM:SS] 时间戳回答', '两级采样+微观升级', '可播放片段切出', '关键帧导出', '帧级 OCR', '自包含 HTML 预览', '自适应采样密度'],
        techStack: ['deepseek-v4-flash-vision-exp', '视觉RAG', 'ffmpeg', 'HTML'],
        category: 'AI工具',
        difficulty: '进阶',
        pageUrl: './deepseek-v4-flash-vision-video-rag.html'
    },
    {
        id: 'smy-seedance-storyboard',
        name: '上美影风格短剧生成器',
        description: '故事转剧本（四幕说书人旁白）、专剧专色盘、Seedance 2.0 时间轴分镜、尾帧无缝衔接、上美影风格咒语，四种子风格切换。',
        icon: '🎭',
        tags: ['Seedance', '上美影', '短剧', '分镜', '故事视频'],
        githubUrl: 'https://github.com/liangdabiao/smy-seedance-storyboard',
        features: ['故事转剧本（四幕说书人旁白）', '专剧专色盘', '素材出图清单（C/S/P编号）', 'Seedance 2.0时间轴分镜', '尾帧无缝衔接', '上美影风格咒语+狠命令', '四种子风格切换', '鲁智深示例项目'],
        techStack: ['Claude Code', '即梦/Seedream', 'Seedance 2.0', 'Midjourney'],
        category: '视频生成',
        difficulty: '进阶',
        pageUrl: './smy-seedance-storyboard.html'
    },
    {
        id: 'ecom-video-seedance-prompt',
        name: '带货爆款视频复刻器',
        description: '视频镜头切分（1fps+ffmpeg）、S-A-C-S-C 五要素拆解、忠实/自然流/付费流三风格、完整提示词包、对照 HTML 报告。',
        icon: '🛍️',
        tags: ['带货视频', 'Seedance', '提示词', '镜头拆解', '电商'],
        githubUrl: 'https://github.com/liangdabiao/ecom-video-seedance-prompt',
        features: ['视频镜头切分（1fps+ffmpeg）', 'S-A-C-S-C五要素拆解', '全局策略分析', '忠实/自然流/付费流三风格', '完整提示词包（每镜头+整片+负面词+参考图）', '分镜表缓存', '单镜头重出', '对照HTML报告'],
        techStack: ['deepseek-v4-flash-vision', 'Python', 'ffmpeg', 'Seedance 2.0'],
        category: '视频生成',
        difficulty: '进阶',
        pageUrl: './ecom-video-seedance-prompt.html'
    },
    {
        id: 'math-concept-film',
        name: '数学概念短片生成器',
        description: '纸墨手账质感、中文旁白配音、公式白话化讲解、Manim 镜头会讲课、数学保真验算、AI 自动流水线生成数学概念短片。',
        icon: '📐',
        tags: ['数学', '短片', 'Manim', 'AI旁白', '教育'],
        githubUrl: 'https://github.com/liangdabiao/math-concept-film',
        features: ['纸墨手账质感', '中文旁白配音', '公式白话化讲解', 'Manim 镜头会讲课', '数学保真验算', 'AI 自动流水线', '环境体检脚本', '多音色切换'],
        techStack: ['Manim', 'edge-tts', 'AI流水线', 'Python'],
        category: '教育工具',
        difficulty: '进阶',
        pageUrl: './math-concept-film.html'
    },
    {
        id: 'glm-5.3-flash-vision-rag',
        name: 'GLM-5.3-Flash 视觉RAG技能集',
        description: 'PDF 视觉 RAG、视频视觉 RAG、带货视频→Seedance 提示词、两阶段漏斗省钱、两级采样微观层、三种风格切换、答案必须可核对。',
        icon: '📄',
        tags: ['视觉RAG', 'GLM-5.3-Flash', 'PDF', '视频', 'Seedance'],
        githubUrl: 'https://github.com/liangdabiao/glm-5.3-flash-vision-rag',
        features: ['PDF 视觉 RAG', '视频视觉 RAG', '带货视频→Seedance 提示词', '两阶段漏斗省钱', '两级采样微观层', '三种风格切换', '答案必须可核对', '指纹缓存复用'],
        techStack: ['GLM-5.3-Flash', '视觉RAG', 'Agent Skill'],
        category: 'AI工具',
        difficulty: '进阶',
        pageUrl: './glm-5.3-flash-vision-rag.html'
    },
    {
        id: 'deepseek-v4-flash-vision-rag',
        name: 'DeepSeek V4-Flash 视觉RAG问答系统',
        description: '逐页视觉阅读 + 读书卡片索引 + 三层漏斗检索（TF-IDF粗筛12页→模型精排4页→推理深读），每次提问仅2次API调用秒级响应，页码天然精确。',
        icon: '📚',
        tags: ['视觉RAG', 'DeepSeek', 'PDF', '读书卡片', '检索'],
        githubUrl: 'https://github.com/liangdabiao/deepseek-v4-flash-vision-rag',
        features: ['逐页视觉阅读', '读书卡片索引', '三层漏斗检索', '每次仅2次API调用秒级响应', '页码天然精确', '扫描版PDF与图表表格理解', '自包含HTML预览', '指纹缓存复用'],
        techStack: ['deepseek-v4-flash-vision-exp', 'TF-IDF', '视觉RAG', 'HTML'],
        category: 'AI工具',
        difficulty: '进阶',
        pageUrl: './deepseek-v4-flash-vision-rag.html'
    },
    {
        id: 'dsh-plugin-developer-skill',
        name: 'DeepSeek Harness 插件开发 Skill',
        description: '指导 AI Agent 从0到1开发 dsh 插件，支持 Provider/Interceptor/Tool/AgentLoop 四类插件，一键生成骨架，内置天气与电商出图两个实测案例。',
        icon: '🔌',
        tags: ['dsh', '插件开发', 'Agent Skill', 'DeepSeek Harness', '工具开发'],
        githubUrl: 'https://github.com/liangdabiao/dsh-plugin-developer-skill',
        features: ['Provider/Interceptor/Tool/AgentLoop四类插件', '一键生成骨架', 'defineTool工具开发', 'SkillProvider技能', '浏览器端Toolview', '纯CSS动效', '双端构建打包', '天气+电商出图实测案例'],
        techStack: ['dsh', 'Agent Skill', 'JavaScript', 'CSS'],
        category: 'AI工具',
        difficulty: '进阶',
        pageUrl: './dsh-plugin-developer-skill.html'
    },
    {
        id: 'seekword',
        name: '捕获生词 SeekWord',
        description: 'AI 驱动语言学习助手，YouTube字幕多层保障提取、多来源内容捕获（视频/文章/PDF/划词/粘贴）、pdf.js本地解析、AI智能筛选制卡、Edge TTS朗读。',
        icon: '📖',
        tags: ['生词', '语言学习', 'Edge TTS', 'pdf.js', 'YouTube', '单词本'],
        githubUrl: 'https://github.com/liangdabiao/SeekWord',
        features: ['YouTube字幕多层保障提取', '多来源内容捕获（视频/文章/PDF/划词/粘贴）', 'pdf.js本地解析', 'AI智能筛选制卡', 'Edge TTS神经语音朗读', '单词本管理', '9种释义语言', '多LLM服务商支持'],
        techStack: ['pdf.js', 'Edge TTS', 'AI筛选', '浏览器扩展'],
        category: '教育工具',
        difficulty: '中等',
        pageUrl: './seekword.html'
    },
    {
        id: 'whiteboard-explainer',
        name: '白板讲解动画',
        description: '像素级笔画绘制、帧级音画对齐（讲到哪画到哪）、单画布逐元素生长模式、edge-tts多语种旁白、Agnes白板生图+CRAFT文字检测。',
        icon: '🖋️',
        tags: ['白板动画', '笔画绘制', 'edge-tts', '讲解视频', '音画对齐'],
        githubUrl: 'https://github.com/liangdabiao/whiteboard-explainer',
        features: ['像素级笔画绘制', '帧级音画对齐（讲到哪画到哪）', '单画布逐元素生长模式', 'Slide模式', 'edge-tts多语种旁白', '跨平台', 'Agnes白板生图+CRAFT文字检测', '自检与确定性'],
        techStack: ['edge-tts', 'Agnes', 'CRAFT', 'Canvas'],
        category: '视频生成',
        difficulty: '进阶',
        pageUrl: './whiteboard-explainer.html'
    },
    {
        id: 'make-prompt-seedance2',
        name: 'Seedance 2.0 分镜提示词助手',
        description: '即梦 Seedance 2.0 提示词专家：看懂参考图、自动判断创作路线，产出可直接使用的结构化分镜提示词。',
        icon: '🎬',
        tags: ['Seedance 2.0', '提示词工程', '分镜', 'AI 视频', '即梦'],
        githubUrl: 'https://github.com/liangdabiao/make-prompt-seedance2',
        pageUrl: './make-prompt-seedance2.html',
        features: [
            '参考图理解：先看懂你上传的产品图：颜色、材质、形态直接写进提示词，让 AI 生成更贴近原物',
            '路线自动判断：自动判断该走通用创意、抖音带货、品牌广告片、真人感探店还是改已有视频路线',
            '结构化分镜写法：带货按黄金 3 秒钩子 + 卖点演示 + 促单结构；广告片追求电影级质感',
            '素材引用语法：支持 @图片1 作为首帧、@视频1 参考运镜，把你的图/视频喂给模型锁住主体',
            '多平台即用：写好的提示词可直接粘贴到即梦、小云雀、豆包使用，无需改写',
            '带货专项优化：针对电商带货场景的钩子结构与强制约束库，专门提升完播和转化'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            'Seedance 2.0',
            '即梦',
            '小云雀',
            '豆包',
            '提示词工程'
        ],
        category: '视频生成',
        difficulty: '入门'
    },
    {
        id: 'crewai-stock-analysis-system',
        name: 'CrewAI 智能股票分析系统',
        description: '基于 CrewAI 的股票分析系统：多维度分析、批量处理、实时监控、智能预警，带 Web 管理界面。',
        icon: '📈',
        tags: ['CrewAI', '股票分析', '多智能体', '实时监控', 'Web 界面'],
        githubUrl: 'https://github.com/liangdabiao/crewai_stock_analysis_system',
        pageUrl: './crewai-stock-analysis-system.html',
        features: [
            'AI 多维度分析：多个智能体分工协作，从基本面到技术面给出立体的股票分析',
            '批量分析处理：一次添加多只股票，系统自动排队分析，无需逐只手动操作',
            '价格指标实时监控：持续跟踪股价与关键指标变化，异常波动及时捕捉',
            '智能预警通知：触发预设条件自动预警并通知，不用一直盯盘',
            'Web 管理界面：直观的浏览器管理后台：添加股票、查看分析、管理预警',
            'CrewAI 多 Agent 协作：基于 CrewAI 框架的角色分工与流程控制，工程结构清晰'
        ],
        techStack: [
            'CrewAI',
            'Python',
            '多智能体协作',
            'Web 管理界面',
            '金融数据',
            '智能预警'
        ],
        category: '金融科技',
        difficulty: '进阶'
    },
    {
        id: 'autogen-financial-analysis',
        name: 'AutoGen 企业级金融分析系统',
        description: '微软 AutoGen 企业级金融分析系统：财务分析、风险评估、VaR、压力测试、蒙特卡洛、量化选股。',
        icon: '🏦',
        tags: ['AutoGen', '金融分析', 'VaR', '蒙特卡洛', '量化投资'],
        githubUrl: 'https://github.com/liangdabiao/autogen-financial-analysis',
        pageUrl: './autogen-financial-analysis.html',
        features: [
            '多数据源整合：整合 Yahoo Finance、Alpha Vantage、Quandl 等金融数据源',
            '多 Agent 协作分析：基于 AutoGen 的多智能体架构，分工完成智能财务分析',
            'VaR 与压力测试：风险价值计算与压力测试，量化评估组合风险敞口',
            '蒙特卡洛模拟：海量路径模拟收益分布，给投资决策概率化依据',
            '因子模型与组合优化：因子选股、投资组合优化、机器学习预测一应俱全',
            '可视化报告：实时监控告警 + 交互式可视化报告，结果一目了然'
        ],
        techStack: [
            'Microsoft AutoGen',
            'Python',
            'Yahoo Finance',
            'Alpha Vantage',
            'VaR / 蒙特卡洛',
            '机器学习'
        ],
        category: '金融科技',
        difficulty: '高级'
    },
    {
        id: 'video-clone-lite',
        name: '轻量视频复刻工具',
        description: '轻量视频复刻：给一条参考视频，自动换商品换效果产出同结构新片，过程可控可改。',
        icon: '🎞️',
        tags: ['视频复刻', '电商短视频', '轻量部署', 'AI 视频', '素材替换'],
        githubUrl: 'https://github.com/liangdabiao/video-clone-lite',
        pageUrl: './video-clone-lite.html',
        features: [
            '视频结构分析：自动分析参考视频的叙事结构和镜头语言',
            '商品效果替换：把参考视频里的商品、效果替换成你的，保留原结构',
            '全流程自动化：从分析到生成自动完成，人工只需提供素材和需求',
            '过程可控可改：关键环节可人工介入调整，不满意就改那一版',
            '轻量依赖：不装大型组件，普通环境即可跑起来',
            '电商场景适配：为带货、种草类短视频复刻场景优化'
        ],
        techStack: [
            'AI Agent Skill',
            '视频分析',
            '视频生成',
            '电商短视频',
            '轻量部署'
        ],
        category: '视频生成',
        difficulty: '入门'
    },
    {
        id: 'wordpress-kefu-ai-agent',
        name: 'WordPress AI 智能客服',
        description: '不用 Coze/Dify 的 WordPress 自适应智能客服，两个文件即可部署上线。',
        icon: '💬',
        tags: ['WordPress', '智能客服', '自适应 Agent', '极简部署', '独立站'],
        githubUrl: 'https://github.com/liangdabiao/wordpress_kefu_ai_agent',
        pageUrl: './wordpress-kefu-ai-agent.html',
        features: [
            '两个文件部署：极简结构，不用搭平台、不用引一堆依赖，放上就能跑',
            '自适应智能客服：Agentic 设计，能根据访客问题自适应回答，不是关键词机器人',
            '不依赖第三方平台：不用 Coze、不用 Dify，无平台绑定，数据自主可控',
            '不限于 WordPress：为 WP 打造，同样适合挂到其他独立站点使用',
            '程序员友好：需要一点点代码配置能力，改哪里、怎么改都清清楚楚',
            '快速上线：填好模型 API 配置即可投入使用'
        ],
        techStack: [
            'WordPress',
            '自适应 Agent',
            '大模型 API',
            '极简部署',
            '独立站'
        ],
        category: '企业AI',
        difficulty: '入门'
    },
    {
        id: 'investment-agent-langgraph-crewai',
        name: 'CrewAI 多智能体 A 股投研系统',
        description: 'CrewAI 多智能体 A 股投研系统，角色分工协作输出投资决策参考（教育研究用途）。',
        icon: '📊',
        tags: ['CrewAI', 'A 股', '多智能体', '投资分析', 'LangGraph'],
        githubUrl: 'https://github.com/liangdabiao/investment_Agent_langgraph_crewai',
        pageUrl: './investment-agent-langgraph-crewai.html',
        features: [
            '多智能体协作：多个 Agent 分工协作，各管一个分析维度',
            '角色分工清晰：每个智能体职责明确，流程可控、易于理解',
            'A 股场景适配：面向 A 股市场数据与分析口径设计',
            '投资决策参考：输出结构化的决策参考，而非简单结论',
            'LangGraph / CrewAI 生态：紧跟主流多智能体框架生态，便于二次开发',
            '教育研究定位：仅供教育和研究目的，不构成实际投资建议'
        ],
        techStack: [
            'CrewAI',
            'LangGraph',
            'Python',
            'A 股数据',
            '多智能体'
        ],
        category: '金融科技',
        difficulty: '进阶'
    },
    {
        id: 'simple-review-analyzer',
        name: '电商评论 VOC 分析工具',
        description: '电商评论 VOC 分析：22 维度打标、用户画像、竞品对比，输出洞察报告和可视化看板。',
        icon: '🔍',
        tags: ['VOC', '评论分析', '用户画像', '竞品分析', '可视化看板'],
        githubUrl: 'https://github.com/liangdabiao/simple-review-analyzer',
        pageUrl: './simple-review-analyzer.html',
        features: [
            '22 维度智能打标：人群、场景、功能、质量、服务、体验、竞品对比、复购意愿全维度自动贴标',
            '用户画像归纳：从评论里归纳 3–4 类典型用户，每类配精选"黄金样本"评论',
            'VOC 客户之声：汇总用户痛点、情感分布和关键词，知道大家到底在意什么',
            '黑金可视化看板：一个黑金风格 HTML 页面，6 个交互图表，浏览器直接打开就能展示',
            '竞品对比分析：把对手的评论也喂进去，对比双方优劣势，找差异化机会',
            'CSV 进、三件套出：输入评论 CSV，输出打标明细 + 洞察报告 + 可视化看板'
        ],
        techStack: [
            'AI Agent Skill',
            'CSV 数据分析',
            '22 维标签体系',
            'VOC 洞察',
            'HTML 可视化看板',
            '竞品分析'
        ],
        category: '商业工具',
        difficulty: '入门'
    },
    {
        id: 'claudesdk-amazon-skills-chat',
        name: '亚马逊 54 技能 AI 助手',
        description: 'Claude Agent SDK 版亚马逊助手：对话调用 54 个技能，覆盖选品/Listing/FBA/PPC 全链路。',
        icon: '🛒',
        tags: ['Claude Agent SDK', '亚马逊', '54 技能', '选品', 'PPC'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-amazon-skills-chat',
        pageUrl: './claudesdk-amazon-skills-chat.html',
        features: [
            '54 个专业技能：亚马逊运营全链路技能一站集成，随叫随到',
            '自然语言对话：不用学工具操作，说人话就能完成运营工作',
            '选品调研：市场、竞品、关键词数据调研技能开箱即用',
            'Listing 优化：标题、五点、详情文案优化技能随时调用',
            'FBA 费用计算：利润、费用结构快速核算，辅助定价决策',
            'PPC 广告：广告投放分析与优化技能，省钱提效'
        ],
        techStack: [
            'Claude Agent SDK',
            'Express',
            'Node.js',
            '亚马逊运营技能',
            '自然语言交互'
        ],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'deep-search-write',
        name: '双智能体写作方案',
        description: '写作+知识库双智能体协作，自动配图配资料，产出图文并茂的公众号/小红书/博客帖子。',
        icon: '✍️',
        tags: ['AI 写作', '双智能体', '公众号', '小红书', '知识库'],
        githubUrl: 'https://github.com/liangdabiao/deep_search_write',
        pageUrl: './deep-search-write.html',
        features: [
            '双 Agent 协作：写作智能体 + 知识库智能体，一个管成文、一个管资料',
            '自动找资料：知识库 Agent 自动检索组织素材，不用手动翻资料',
            '自动配图：根据内容自动安排配图位置与素材',
            '多平台文体：适配公众号、小红书、博客等不同平台的内容风格',
            '轻量易接入：方案轻量，不挑环境，容易集成到现有工作流',
            '初稿即用：产出真正可用的图文初稿，人工润色后即可发布'
        ],
        techStack: [
            'AI Agent',
            '知识库 RAG',
            '多智能体协作',
            '内容创作',
            '公众号 / 小红书'
        ],
        category: '商业工具',
        difficulty: '入门'
    },
    {
        id: 'claudesdk-seedance-chat',
        name: 'Seedance 脚本分镜对话应用',
        description: 'Claude Agent SDK 版 Seedance 2.0 视频脚本与分镜创作 Web 应用，对话式全流程。',
        icon: '🎬',
        tags: ['Claude Agent SDK', 'Seedance 2.0', '视频脚本', '分镜', 'Web 应用'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-seedance-chat',
        pageUrl: './claudesdk-seedance-chat.html',
        features: [
            '对话生成脚本：自然语言描述故事，自动生成专业视频脚本',
            '自动分镜提示词：脚本自动拆解为分镜，并生成对应提示词',
            '故事分析：先分析故事结构与节奏，再落分镜，不跳步',
            '全流程覆盖：从故事分析到分镜脚本，一个应用内完成',
            'Web 界面：浏览器直接使用，无需命令行基础',
            'SDK 驱动：基于 Claude Agent SDK，能力可持续扩展'
        ],
        techStack: [
            'Claude Agent SDK',
            'React / Node',
            'Seedance 2.0',
            '视频脚本',
            '分镜设计'
        ],
        category: 'AI对话',
        difficulty: '入门'
    },
    {
        id: 'hstech-2026-ai-summary',
        name: '恒生科技 2026 AI 全景报告',
        description: '用股票尽调 Agent 对恒生科技成分股做的 2026 年度全景分析报告，多空观点兼备。',
        icon: '🇭🇰',
        tags: ['恒生科技', '港股', '尽调报告', 'AI 分析', '2026'],
        githubUrl: 'https://github.com/liangdabiao/HSTECH_2026_AI_SUMMARY',
        pageUrl: './hstech-2026-ai-summary.html',
        features: [
            '成分股逐一分析：对恒生科技指数成分股公司逐家深度分析',
            '多智能体尽调生成：基于成熟的股票尽调 Agent 系统自动产出',
            '2026 年度全景：覆盖年度维度的全景式梳理',
            '多空观点呈现：不只讲多头逻辑，看空风险同样列出',
            '开源可查：报告全文在仓库公开，随时查阅引用',
            '理性参考定位：帮助理性了解公司，不构成投资建议'
        ],
        techStack: [
            'Claude Code Stock Agent',
            '尽调框架',
            '恒生科技指数',
            '多空分析',
            '开源报告'
        ],
        category: '金融科技',
        difficulty: '入门'
    },
    {
        id: 'product-motion-gif',
        name: '产品动图 GIF 生成器',
        description: 'GPT-Image 2.5 一次生成多格帧图并合成产品循环动图 GIF，零设计基础可用。',
        icon: '🎞️',
        tags: ['GPT-Image 2.5', 'GIF', '产品动图', '电商素材', '零基础'],
        githubUrl: 'https://github.com/liangdabiao/product-motion-gif',
        pageUrl: './product-motion-gif.html',
        features: [
            '单图生多格帧：一张产品照片，自动生成连贯的多格帧图序列',
            '自动合成 GIF：帧图序列自动合成为循环播放的产品动图',
            '一次 API 调用：整个流程一次调用完成，不用逐帧操作',
            '零设计基础：不需要 AE/PS，会打字就能用',
            '电商适配：为电商卖家和运营的素材需求优化',
            '开箱即用：提供产品照和简单描述即可生成'
        ],
        techStack: [
            'GPT-Image 2.5',
            'GIF 合成',
            'AI Agent Skill',
            '电商素材',
            '零基础'
        ],
        category: '图像创作',
        difficulty: '入门'
    },
    {
        id: 'liangdabiao-github-io',
        name: 'Agent 技术教学站',
        description: 'Agent 技术教学站：百炼/LangGraph/Claude/OpenAI Agent SDK/DeepAgents/EdgeOne 等系统课程。',
        icon: '📚',
        tags: ['Agent 教学', 'LangGraph', 'Claude Agent SDK', 'DeepAgents', 'EdgeOne'],
        githubUrl: 'https://github.com/liangdabiao/liangdabiao.github.io',
        pageUrl: './liangdabiao-github-io.html',
        features: [
            '多框架系统课程：主流 Agent 框架各设专题，从入门到精通',
            '概念到实战：每门课程不止讲概念，配套可跑通的实战示例',
            '免费阅读：全部课程免费开放，浏览器直接学',
            '持续更新：跟随框架版本持续修订，不过时',
            '文章 + 示例：图文讲解配合代码示例，学练结合',
            '按框架逐个学：课程模块化，建议选定框架逐个攻克'
        ],
        techStack: [
            'GitHub Pages',
            '阿里云百炼',
            'LangGraph',
            'Claude Agent SDK',
            'OpenAI Agents SDK',
            'DeepAgents'
        ],
        category: '教育工具',
        difficulty: '入门'
    },
    {
        id: 'claudesdk-financial-chart-chat',
        name: 'A 股财经图表对话助手',
        description: '自然语言查 A 股数据自动出 6 种专业图表，Baostock 主用 + akshare 自动降级。',
        icon: '📈',
        tags: ['Claude Agent SDK', 'A 股', '财报图表', 'Baostock', '可视化'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-financial-chart-chat',
        pageUrl: './claudesdk-financial-chart-chat.html',
        features: [
            '自然语言查数：输入公司名或需求，自动查询 A 股上市公司数据',
            '6 种专业图表：营收利润、毛利率、趋势、对比等专业图表自动生成',
            'Baostock 主用：以 Baostock 为主要数据源，数据稳定可靠',
            'akshare 自动降级：主数据源不可用时自动切换 akshare，保证可用性',
            '图表管理：生成的图表可管理、可回看',
            '执行日志：完整执行日志，查数和生成过程可追溯'
        ],
        techStack: [
            'Claude Agent SDK',
            'Baostock',
            'akshare',
            'A 股财务数据',
            '图表可视化'
        ],
        category: 'AI对话',
        difficulty: '入门'
    },
    {
        id: 'claudesdk-market-insight-chat',
        name: '用户需求洞察对话平台',
        description: '三段式用户需求洞察平台：画像→情绪→机会，10 分钟产出可落地分析。',
        icon: '💡',
        tags: ['Claude Agent SDK', '用户洞察', '需求分析', '产品机会', '三段式'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-market-insight-chat',
        pageUrl: './claudesdk-market-insight-chat.html',
        features: [
            '三段式洞察框架：用户画像 → 情绪洞察 → 产品机会，标准流程自动执行',
            '用户画像输出：目标用户是谁、特征是什么，结构化呈现',
            '情绪动因分析：不止于行为，深挖背后的情绪驱动',
            '产品机会识别：从洞察落到具体产品机会，可执行',
            '对话式操作：不用写代码，输入描述即可开跑',
            'SDK 驱动：基于 Claude Agent SDK，能力可持续扩展'
        ],
        techStack: [
            'Claude Agent SDK',
            '用户洞察',
            '三段式框架',
            '产品机会分析',
            'Web 应用'
        ],
        category: '商业工具',
        difficulty: '入门'
    },
    {
        id: 'claudesdk-exa-chat',
        name: 'Exa 对话式调研平台',
        description: 'Claude Agent SDK + Exa 的对话式调研平台：企业/外贸/竞品多维搜索研究。',
        icon: '🔎',
        tags: ['Claude Agent SDK', 'Exa', '企业调研', '外贸分析', '竞品研究'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-exa-chat',
        pageUrl: './claudesdk-exa-chat.html',
        features: [
            '企业调研：公司背景、业务、动态一站式调研技能',
            '外贸市场分析：目标国市场、行业格局结构化分析',
            '竞品研究：竞品动态与差异化信息收集整理',
            'Exa 高质量检索：Exa 搜索引擎提供语义级高质量检索能力',
            '结构化报告：调研结果自动整理为结构化报告',
            '对话式操作：浏览器对话提问，无需命令行'
        ],
        techStack: [
            'Claude Agent SDK',
            'Exa Search',
            'Express',
            '企业调研',
            '外贸分析'
        ],
        category: '深度研究',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-amazon-chat',
        name: '亚马逊竞品 Listing 穿透分析',
        description: '亚马逊竞品 Listing 穿透分析：文案/评论情感/关键词/市场动态，情报报告自动存档。',
        icon: '🕵️',
        tags: ['Claude Agent SDK', '亚马逊', '竞品分析', 'Listing', '情报报告'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-amazon-chat',
        pageUrl: './claudesdk-amazon-chat.html',
        features: [
            '文案逻辑分析：拆解竞品标题、五点、详情文案的写法与说服逻辑',
            '评论情感分析：评论情感倾向与高频反馈点自动归纳',
            '关键词布局分析：竞品关键词覆盖与布局结构解析',
            '市场动态跟踪：竞品及所在市场的动态变化跟踪',
            '报告自动存档：情报报告自动生成并保存，便于回溯对比',
            'ASIN 即输即用：输入竞品 ASIN 即可启动全维度分析'
        ],
        techStack: [
            'Claude Agent SDK',
            '亚马逊数据',
            '竞品分析',
            '情感分析',
            'Listing 优化'
        ],
        category: '商业工具',
        difficulty: '进阶'
    },
    {
        id: 'ecom-details-image-plugin',
        name: 'DeepSeek Harness 电商图插件',
        description: 'ecom-details-image 的 DeepSeek Harness 插件版：对话写合规 Prompt 并真实出图。',
        icon: '🖼️',
        tags: ['DeepSeek Harness', 'dsh 插件', '电商图', 'AI 生图', 'Prompt'],
        githubUrl: 'https://github.com/liangdabiao/ecom-details-image-plugin',
        pageUrl: './ecom-details-image-plugin.html',
        features: [
            'dsh 插件形态：作为 DeepSeek Harness 插件安装使用，与对话流程无缝融合',
            '真实出图：不止写提示词，直接调用生图接口生成真实图片',
            '全场景覆盖：主图、详情页、社媒图、直播、广告素材全覆盖',
            '画廊卡片展示：生成结果以画廊卡片形式在网页界面呈现',
            'Prompt 合规校验：提示词自带合规校验，降低违规风险',
            '一句话生成：直接说"生成一张白色马克杯的电商主图"即可'
        ],
        techStack: [
            'DeepSeek Harness',
            'dsh 插件',
            '电商 Prompt',
            'AI 生图',
            '画廊 UI'
        ],
        category: '图像创作',
        difficulty: '进阶'
    },
    {
        id: 'lego-cinematic-remix',
        name: '乐高积木动画制片 Skill',
        description: '乐高积木小镇动画制片 Skill：一句话让积木小人演戏，电影镜头成片。',
        icon: '🧱',
        tags: ['乐高', '动画制片', 'AI 视频', '亲子内容', '一句话生成'],
        githubUrl: 'https://github.com/liangdabiao/lego-cinematic-remix',
        pageUrl: './lego-cinematic-remix.html',
        features: [
            '一句话生成：描述故事即可启动整套动画制片流程',
            '场景角色全自动：积木场景、角色、镜头全部自动生成',
            '电影级镜头：按电影镜头语言拍摄积木小人的表演',
            '小说改编友好：适合把小说、故事改编为积木动画',
            '完整制片流程：从剧本到成片的完整动画制片管线',
            '亲子内容适配：乐高爱好者与亲子内容创作者的趁手工具'
        ],
        techStack: [
            'AI Agent Skill',
            '乐高风格',
            '动画制片',
            '视频生成',
            '亲子内容'
        ],
        category: '视频生成',
        difficulty: '入门'
    },
    {
        id: 'simple-ai-toolset',
        name: '后端程序员轻量 Coze 框架',
        description: '面向后端程序员的类 Coze 框架：FastAPI/搜索/RPA/Agent/Mongo/多模态按需启用。',
        icon: '🧰',
        tags: ['FastAPI', 'AI 框架', 'RPA', 'Agent', 'MongoDB'],
        githubUrl: 'https://github.com/liangdabiao/simple_ai_toolset',
        pageUrl: './simple-ai-toolset.html',
        features: [
            'FastAPI 后端：以后端程序员最熟悉的方式组织 AI 服务接口',
            '搜索与向量化：文档解析与向量化能力开箱即用',
            'RPA 与爬虫：RPA、爬虫模块助力数据获取自动化',
            '自定义 Agent：Agent 框架按需组合，构建业务智能体',
            'MongoDB 对接：主流数据库与第三方接口对接支持',
            '多模态理解生成：多模态能力 + 可控 JSON 结构返回'
        ],
        techStack: [
            'FastAPI',
            'Python',
            'MongoDB',
            'RAG 向量化',
            'RPA',
            '多模态'
        ],
        category: '基础设施',
        difficulty: '进阶'
    },
    {
        id: 'langgraph-runtime-skill-agent',
        name: 'Skill 转 HTTP API 运行时',
        description: '把本地 Agent Skill 包装成 HTTP/SSE API 服务：模型编排 + 脚本确定性执行。',
        icon: '🔌',
        tags: ['langgraph-runtime', 'Agent Skill', 'HTTP API', 'SSE', '技能服务化'],
        githubUrl: 'https://github.com/liangdabiao/langgraph-runtime-skill-agent',
        pageUrl: './langgraph-runtime-skill-agent.html',
        features: [
            'Skill 自动包装：本地 Agent Skill 自动包装为 HTTP/SSE API',
            '模型判断编排：模型负责选择技能、规划执行路径',
            '脚本确定执行：脚本负责确定性执行，结果稳定可复现',
            'SSE 流式返回：流式输出，前端接入体验流畅',
            '前端易接入：标准 HTTP 接口，任意前端都能接',
            '技能产品化：把个人技能快速变成可对外服务的能力'
        ],
        techStack: [
            'langgraph-runtime',
            'Agent Skill',
            'HTTP / SSE API',
            'Python',
            '流式响应'
        ],
        category: '基础设施',
        difficulty: '进阶'
    },
    {
        id: 'lark-crm-feishu-cli',
        name: '飞书多维表格 CRM',
        description: '飞书多维表格变身会聊天的 CRM：自然语言增删改查客户信息。',
        icon: '📋',
        tags: ['飞书', '多维表格', 'CRM', 'lark-cli', '自然语言'],
        githubUrl: 'https://github.com/liangdabiao/lark-crm-feishu-cli',
        pageUrl: './lark-crm-feishu-cli.html',
        features: [
            '表格封装 CRM：多维表格自动封装为对话式 CRM 系统',
            '自然语言增删改查：说人话即可完成客户信息管理操作',
            '零命令记忆：不用记表名、字段名和命令参数',
            'lark-cli 驱动：基于 lark-cli 运行，与飞书生态无缝衔接',
            '小团队适配：适合用飞书表格管客户的小团队',
            '轻量 CRM：不上一套重系统，表格即 CRM'
        ],
        techStack: [
            '飞书 CLI',
            '多维表格',
            'Agent Skill',
            'CRM',
            '自然语言交互'
        ],
        category: '企业AI',
        difficulty: '进阶'
    },
    {
        id: 'directing-xiaohei-videos',
        name: '小黑动画视频导演',
        description: '小黑手绘动画导演：给主题或文章，全流程产出约 1 分钟竖屏成片，默认免费管线。',
        icon: '✏️',
        tags: ['小黑动画', '手绘视频', '短视频', '零成本', '分镜导演'],
        githubUrl: 'https://github.com/liangdabiao/directing-xiaohei-videos',
        pageUrl: './directing-xiaohei-videos.html',
        features: [
            '一句话出片：「用小黑视频讲讲注意力是怎么被切碎的」，等一会儿拿到成片',
            '全流程导演：隐喻构图 → 六场分镜 → 解说词 → 动画 → 配音 → 叠字 → 质检',
            '两阶段确认：先出导演方案（分镜+解说词+批注规划），你点头才开做',
            '默认免费管线：Agnes 免费首帧图 + 免费关键帧动画 + edge-tts 配音，一条 0 元',
            '隐喻构图发明：低科技怪机器 + 小黑动作主体，把抽象道理变成可视动作',
            '旁白字幕批注：旁白 240-270 字配手写批注，知识区观点类视频利器'
        ],
        techStack: [
            'AI Agent Skill',
            '手绘动画',
            'Agnes 生图',
            'edge-tts 配音',
            '分镜导演',
            '短视频'
        ],
        category: '视频生成',
        difficulty: '入门'
    },
    {
        id: 'stock-deep-research',
        name: '股票尽调一体化引擎',
        description: '股票尽调一体化引擎：问清需求→8 阶段并行尽调→交叉验证→带引用报告（只研究不荐股）。',
        icon: '🔬',
        tags: ['股票尽调', '投研', '多智能体', '交叉验证', '引用评级'],
        githubUrl: 'https://github.com/liangdabiao/stock-deep-research-skill',
        pageUrl: './stock-deep-research.html',
        features: [
            '需求澄清先行：先问清投资风格、持有周期、关注点和风险偏好，再生成研究计划',
            '8 阶段尽调：公司事实、行业周期、业务拆解、财务质量、股权治理、市场分歧、估值护城河 + 综合报告',
            '多研究员并行：多个 AI 研究员分头干活，比串行快得多',
            '强制交叉验证：经营现金流对账净利润、同行全面对标，必列 3-5 个看空风险',
            'A-E 来源评级：每个声明标来源并评级（A 年报/E 论坛），附幻觉检测',
            '信号灯评级：报告末尾给三绿/三黄/两红信号灯，但明确不预测股价、不荐股'
        ],
        techStack: [
            'AI Agent Skill',
            '8 阶段尽调',
            'GoT 图控制',
            '引用评级',
            '幻觉检测',
            '投研框架'
        ],
        category: '深度研究',
        difficulty: '进阶'
    },
    {
        id: 'deep-research-agent',
        name: '深度研究报告生成器',
        description: '多研究员并行深度研究：丢个主题进去，吐出带完整引用和权威评级的报告文件夹。',
        icon: '📑',
        tags: ['深度研究', '多研究员', '引用验证', '调研报告', 'AI Agent Skill'],
        githubUrl: 'https://github.com/liangdabiao/deep-research-agent-skill',
        pageUrl: './deep-research-agent.html',
        features: [
            '需求主动确认：先确认研究范围、格式、时间段和来源要求，不一上来瞎搜',
            '多研究员并行：同时派出多个 AI 研究员分头查资料，效率倍增',
            '图式思考规划：像下棋一样规划研究路径、给每条线索打分',
            '矛盾来源分析：不同来源说法矛盾时，分析谁更可信，共识与分歧都摆出',
            'A-E 权威评级：每个数据标来源并按权威度评级，附编造数据检测',
            '完整报告文件夹：执行摘要、全文、关键数据、参考文献、来源质量表、引用验证报告'
        ],
        techStack: [
            'AI Agent Skill',
            '多研究员并行',
            'GoT 图思考',
            '引用验证',
            '报告生成'
        ],
        category: '深度研究',
        difficulty: '进阶'
    },
    {
        id: 'datalogic',
        name: '咖哥数据分析实战教程',
        description: 'AI 加强版数据分析案例教程：裂变策略评估到 XGBoost Uplift 建模完整实战。',
        icon: '📊',
        tags: ['数据分析', '案例教程', 'XGBoost', 'Uplift 建模', '增长模型'],
        githubUrl: 'https://github.com/liangdabiao/datalogic',
        pageUrl: './datalogic.html',
        features: [
            '五步分析流程：效果评估 → 用户细分 → 深度剖析 → 成本效益 → 增长建模，由浅入深',
            '裂变策略效果评估：对比助力砍价、拼团狂买、无裂变三种策略的整体转化率',
            '用户细分策略：设备、城市、RFM、历史行为多维交叉，找个性化策略依据',
            '策略协同洞察：挖掘"助力+拼团"协同效应与策略匹配度影响',
            'XGBoost Uplift 建模：识别对策略响应差异最大的用户，实现精准营销',
            'Qini 曲线分析：用 Qini 曲线评估增量模型区分度，区分相关与因果'
        ],
        techStack: [
            'Python',
            'pandas',
            'XGBoost',
            'scikit-learn',
            'RFM 模型',
            'Qini 曲线'
        ],
        category: '数据分析',
        difficulty: '进阶'
    },
    {
        id: 'ai-engineering-from-scratch',
        name: 'AI 工程从零学教程',
        description: '503 节课 20 阶段约 320 小时的 AI 工程系统教程，每个算法从数学手推，MIT 开源。',
        icon: '🎓',
        tags: ['AI 教程', 'Agent', '系统课程', 'MIT', '从零手推'],
        githubUrl: 'https://github.com/liangdabiao/ai-engineering-from-scratch',
        pageUrl: './ai-engineering-from-scratch.html',
        features: [
            '503 节系统课：20 个阶段线性进阶，数学是地板、agent 与生产是屋顶',
            '从数学到手推：每个算法先从原始数学推导，再写代码，不吃夹生饭',
            '四语言实现：Python、TypeScript、Rust、Julia 四种语言对照实现',
            '每课产出工件：提示词、技能、agent、MCP server，学完即有沉淀',
            'MIT 免费开源：完全免费开放，可在自己笔记本上跑通',
            '持续更新：2026 持续更新中，已有 15 万+ 读者'
        ],
        techStack: [
            'Python',
            'TypeScript',
            'Rust',
            'Julia',
            '线性代数',
            'Agent / MCP'
        ],
        category: '教育工具',
        difficulty: '高级'
    },
    {
        id: 'reddit-research',
        name: 'Reddit 免认证调研方法论',
        description: '免认证 Reddit 调研方法论：Arctic Shift 档案 API + 五坑规避 + 10 模块深度调研框架。',
        icon: '🔍',
        tags: ['Reddit', '调研方法论', 'Arctic Shift', '痛点挖掘', 'AI Agent Skill'],
        githubUrl: 'https://github.com/liangdabiao/reddit-research',
        pageUrl: './reddit-research.html',
        features: [
            '免认证采集：不用申请 Reddit API、不用登录态、不用代理，走 Arctic Shift 档案',
            '五个必知坑：URL 加 .json 已封、关键词过滤失效、样本量先算、展示帖剔除、软文剔除',
            '深度调研 10 模块：讨论总结/痛点/现有方案/看重特性/竞品提及/场景/客户语言/搜索意图/PAA/图片创意',
            '软文剔除机制：电商类 sub 的 KOC 软文自动剔除，避免结论反向',
            '标题级痛点分析：自动规避作品展示帖霸榜，标题级判据收敛样本',
            'AI agent 直接读：SKILL.md 自带 frontmatter，装进 agent 命中场景自动加载'
        ],
        techStack: [
            'Arctic Shift API',
            'Python 脚本',
            'AI Agent Skill',
            '分页重试',
            '痛点 SOP'
        ],
        category: '深度研究',
        difficulty: '进阶'
    },
    {
        id: 'nce-flow',
        name: '新概念英语在线点读',
        description: '新概念英语在线点读站：点句连读、中英三态、纯静态零依赖，可直接 Pages 部署。',
        icon: '🎧',
        tags: ['新概念英语', '点读', '英语学习', '零依赖', 'GitHub Pages'],
        githubUrl: 'https://github.com/liangdabiao/NCE-Flow',
        pageUrl: './nce-flow.html',
        features: [
            '句子级点读：点击任意一句从该句连读，自动高亮并居中',
            '三态语言视图：EN / EN+CN / CN 一键切换，偏好持久化保存',
            '现代 UI：Apple 风格、浅深色自适应、顺滑过渡动画',
            '零依赖部署：纯静态站点，GitHub Pages / EdgeOne 等任意平台可跑',
            'LRC 双语兼容：支持同行双语与同时间戳上下两行两种 LRC 格式',
            '批量翻译脚本：内置 translate_lrc.py，纯英文 LRC 一键转双语'
        ],
        techStack: [
            '纯静态 HTML/CSS/JS',
            'LRC 歌词',
            'GitHub Pages',
            'EdgeOne',
            '零依赖'
        ],
        category: '教育工具',
        difficulty: '入门'
    },
    {
        id: 'stemviz',
        name: 'STEM 概念动画生成器',
        description: '豆包大模型 STEM 教学动画生成器：概念进、带旁白字幕的动画视频出。',
        icon: '🔬',
        tags: ['STEM', '教学动画', 'Manim', '豆包大模型', '多智能体'],
        githubUrl: 'https://github.com/liangdabiao/STEMViz',
        pageUrl: './stemviz.html',
        features: [
            '全自动动画生成：输入概念 → 输出带旁白的完整教学视频，无需手动剪辑',
            '多智能体架构：概念解析 + Manim 代码生成 + 视频理解多 Agent 协作',
            'AI 旁白生成：多模态大模型观看动画后生成情境化旁白（SRT）',
            '豆包 TTS 语音：高质量中文语音合成，支持多音色与语速调整',
            '并行处理：多场景代码并发生成，渲染失败自动修复重试',
            'Gradio Web 界面：简洁易用的浏览器界面，也支持命令行调用'
        ],
        techStack: [
            '豆包大模型',
            'Manim',
            '火山方舟',
            'FFmpeg',
            'Gradio',
            'TTS'
        ],
        category: '教育工具',
        difficulty: '进阶'
    },
    {
        id: 'whiteboard-teacher-video',
        name: '想让讲解稿变成手绘动画视频',
        description: '把手绘白板讲解变成一条能反复改、反复渲染的视频。图形由代码逐笔绘出，文字逐字写出，讲到哪画到哪；本地 Chrome 渲染，不靠生图接口。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'whiteboard-teacher-video'],
        githubUrl: 'https://github.com/liangdabiao/whiteboard-teacher-video',
        pageUrl: './whiteboard-teacher-video.html',
        features: [
            '能力 1：输入讲解稿，输出带配音、逐笔生长图形和字幕的讲解视频',
            '能力 2：五套风格可选，改一句稿子可秒级重渲，不用重新生成整片',
            '能力 3：本地渲染，零生图 API 成本，适合反复改的教学内容',
            '适合谁：老师、培训师、知识博主',
            '适合谁：做科普/课程视频但不想每次都重画的人',
            '小提示：这不是双击打开的 App，是给 Agent 用的 Skill；需要本机 Chrome，渲染在本地完成。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'seedance-storyboard-generator-realman',
        name: '想让故事变成真人实拍质感的短剧',
        description: '给一个故事或大纲，产出真人质感、电影感的 AI 视频分镜。走「文→资→视→剪」全流程：剧本、角色/场景/道具资产提示词、带精确时间轴和逐字对白的 Seedance 分镜提示词。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'seedance-storyboard-generator-realman'],
        githubUrl: 'https://github.com/liangdabiao/seedance-storyboard-generator-realman',
        pageUrl: './seedance-storyboard-generator-realman.html',
        features: [
            '能力 1：把故事拆成短剧剧本和角色、场景、道具资产提示词',
            '能力 2：分镜提示词带时间轴、逐字对白和口型要求',
            '能力 3：默认写实真人质感，也可点名二维动画、水墨、广告等风格',
            '适合谁：AI 短剧创作者、小说改编作者',
            '适合谁：想要写实电影感而不是卡通感的视频作者',
            '小提示：它是给 Agent 用的 Skill，产出的是可执行的制作文档；最终出片还依赖你使用的视频模型。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'glm-image-skills',
        name: '想让 AI 看懂一张照片、复刻一种画风',
        description: '给 GLM 等视觉大模型用的两个看图技能：照片视觉身份证，把一张图变成 16:9 可视化分析板；图片风格蒸馏，把参考图变成可复用的中文提示词清单与风格档案。',
        icon: '🛠️',
        tags: ['工具与杂项类', 'Claude Skill', 'AI Agent', 'glm-image-skills'],
        githubUrl: 'https://github.com/liangdabiao/glm-image-skills',
        pageUrl: './glm-image-skills.html',
        features: [
            '能力 1：一张照片 → 结构化视觉分析板，人物、色彩、构图一目了然',
            '能力 2：参考图 → 可复用的中文提示词清单和风格档案',
            '能力 3：模型看图、脚本画板，产出是可直接拿去用的文档',
            '适合谁：需要用 AI 复刻图片风格的设计师',
            '适合谁：做电商图、海报、角色设定的创作者',
            '小提示：它是给 Agent 用的看图 Skill，不是修图软件；效果取决于所用视觉模型的能力。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '工具与杂项类',
            'AI Skill',
            '开源'
        ],
        category: '工具与杂项类',
        difficulty: '进阶'
    },
    {
        id: 'opc-ops-skill',
        name: '一个人接私活总被坑',
        description: '一人公司（OPC）和接私活的「经营操作系统」。不教你写代码，管的是在正确的时点做正确的动作、留下正确的书面痕迹：线索筛选、报价分期、合同、定金、需求文档、验收、售后边界和经营复盘。',
        icon: '🛠️',
        tags: ['工具与杂项类', 'Claude Skill', 'AI Agent', 'opc-ops-skill'],
        githubUrl: 'https://github.com/liangdabiao/opc-ops-skill',
        pageUrl: './opc-ops-skill.html',
        features: [
            '能力 1：按阶段给出接单交付动作清单，附可套用的文档模板',
            '能力 2：报价、定金、尾款、合同节点都有明确规则',
            '能力 3：客户压价、白嫖、售后越界等风险有扫描脚本',
            '适合谁：自由职业者、接私活的程序员',
            '适合谁：一人公司、小工作室',
            '小提示：它是给 Agent 用的 Skill，不是法律或财务顾问；合同细节仍建议自己确认。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '工具与杂项类',
            'AI Skill',
            '开源'
        ],
        category: '工具与杂项类',
        difficulty: '进阶'
    },
    {
        id: 'comic-story-video',
        name: '想做那种边画边讲的漫画短视频',
        description: '把任意选题做成 60–90 秒竖屏漫画短视频。线稿被一笔笔描出来，台词气泡逐个弹入，配音和大字幕一起到位；图片在讲故事，不是给旁白配插图。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'comic-story-video'],
        githubUrl: 'https://github.com/liangdabiao/comic-story-video',
        pageUrl: './comic-story-video.html',
        features: [
            '能力 1：输入故事，产出 story.json 和逐镜图片',
            '能力 2：自动生成配音、字幕和最终 MP4',
            '能力 3：内置十条硬规则，控制画面叙事节奏和验收标准',
            '适合谁：做知识短片的创作者',
            '适合谁：想做漫画解说但不会画画的人',
            '小提示：它是给 Agent 用的 Skill，产出依赖出站的图片/视频/配音能力。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'realistic-portrait-video',
        name: '给一张人物照片，怎么让 AI 拍出真人感',
        description: '真人质感 AI 视频的提示词和管线。两条路：单张人物图生视频——不换脸、有真人质感的中文提示词和防崩负面词；多镜头短片——文→资→视→剪全流程，连对白口型一起做。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'realistic-portrait-video'],
        githubUrl: 'https://github.com/liangdabiao/realistic-portrait-video',
        pageUrl: './realistic-portrait-video.html',
        features: [
            '能力 1：人物照片 → 图生视频提示词，专门规避换脸、AI 味、机械眨眼',
            '能力 2：多镜头短片产出角色/场景资产提示词和分镜提示词',
            '能力 3：按平台事实和成本规格给出执行管线，不乱用模型',
            '适合谁：做人物视频、AI 达人内容的创作者',
            '适合谁：被换脸和塑料感困扰的视频作者',
            '小提示：它是给 Agent 用的 Skill，不是视频模型本身；出片质量取决于参考图和模型。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'whiteboard-teacher-video-motion',
        name: '手绘讲解还想加微动效',
        description: '独立可用的手绘讲解视频 Skill。AI 原生 SVG 矢量图解逐笔生长，叠加 GIF 拆帧微动效，接进确定性时间轴；自带安装器、文档和离线样板。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'whiteboard-teacher-video-motion'],
        githubUrl: 'https://github.com/liangdabiao/whiteboard-teacher-video-motion',
        pageUrl: './whiteboard-teacher-video-motion.html',
        features: [
            '能力 1：矢量图解逐笔绘制，任意放大不糊',
            '能力 2：GIF 拆帧微动效接到确定性时间轴，节奏可控',
            '能力 3：自带安装器与离线样板，可独立使用',
            '适合谁：老师、科普作者',
            '适合谁：要可控画面与确定性时间轴的视频制作者',
            '小提示：它是给 Agent 用的 Skill，和 whiteboard-teacher-video 是两条不同路线：这条偏 SVG 矢量 + GIF 动效。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'xhs-tool-sidehustle',
        name: '想靠小红书找副业机会',
        description: '程序员副业小红书版 SOP。从平台生态数据里发现暗藏的工具类需求（AI 工具为主力），再选品、做笔记矩阵或工具站引流变现。走「发现→挖掘→清洗→筛选→验证→做内容→转化→变现」八阶段。',
        icon: '🔍',
        tags: ['市场与选题调研类', 'Claude Skill', 'AI Agent', 'xhs-tool-sidehustle'],
        githubUrl: 'https://github.com/liangdabiao/xhs-tool-sidehustle',
        pageUrl: './xhs-tool-sidehustle.html',
        features: [
            '能力 1：按小红书生态挖机会词和工具类需求',
            '能力 2：含实测过的浏览器自动化指令和账号清单',
            '能力 3：每阶段都有合规红线，先发现后验证',
            '适合谁：想做小红书副业的程序员',
            '适合谁：做工具站、笔记矩阵的内容创业者',
            '小提示：它是给 Agent 用的 Skill，不是自动赚钱机器；平台和账号规则以实际为准。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '市场与选题调研类',
            'AI Skill',
            '开源'
        ],
        category: '市场与选题调研类',
        difficulty: '进阶'
    },
    {
        id: 'image-prompt-studio',
        name: '生图提示词老写不好',
        description: '结构化 JSON 提示词生成与修改 Skill。一句话生成完整 JSON 绘图提示词，也能对已有提示词做最小化修改、从参考图反推提示词；内置字段规范、下拉词库、9 套预设和 apiz-cli 生图手册。',
        icon: '🛠️',
        tags: ['工具与杂项类', 'Claude Skill', 'AI Agent', 'image-prompt-studio'],
        githubUrl: 'https://github.com/liangdabiao/image-prompt-studio',
        pageUrl: './image-prompt-studio.html',
        features: [
            '能力 1：一句话 → 完整结构化 JSON 提示词',
            '能力 2：已有提示词精准最小化修改，不动其他字段',
            '能力 3：兼容 Nano Banana / GPT-Image 双模型家族，走 apiz-cli 生图',
            '适合谁：用 AI 生图的设计师和创作者',
            '适合谁：想要系列作品风格一致的人',
            '小提示：它是给 Agent 用的 Skill，不是绘图工具；实际生图依赖 apiz-cli 和对应模型账号。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '工具与杂项类',
            'AI Skill',
            '开源'
        ],
        category: '工具与杂项类',
        difficulty: '进阶'
    },
    {
        id: 'xianyu-assistant',
        name: '闲鱼卖家想省点事',
        description: '闲鱼卖家辅助助手。通过 browserSkill 操作你自己已登录的 Chrome：网页版上架商品（预填表单、人工确认后提交）、定时巡检消息与交易通知生成待办清单、记录订单和交付账本。',
        icon: '🛒',
        tags: ['电商与广告类', 'Claude Skill', 'AI Agent', 'xianyu-assistant'],
        githubUrl: 'https://github.com/liangdabiao/xianyu-assistant',
        pageUrl: './xianyu-assistant.html',
        features: [
            '能力 1：网页版上架商品，表单预填，人工确认后才提交',
            '能力 2：定时巡检消息和交易通知，生成待办清单',
            '能力 3：订单、交付账本留在本地，便于对账',
            '适合谁：闲鱼卖家、个人二手交易者',
            '适合谁：要管多个商品和订单的小卖家',
            '小提示：它是给 Agent 用的 Skill，不是全自动机器人；对外发送和提交默认人工确认。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '电商与广告类',
            'AI Skill',
            '开源'
        ],
        category: '电商与广告类',
        difficulty: '进阶'
    },
    {
        id: 'redfox_api_skill',
        name: '想让 AI 调用红狐数据',
        description: 'RedFoxHub（红狐数据）API 助手。覆盖抖音、小红书、公众号、B站、快手、视频号、TikTok、YouTube、X、Instagram、微博、知乎、汽车与电商平台、全网热点榜、AI 搜索、图片/视频生成等 28 类共 201 个端点。',
        icon: '🛠️',
        tags: ['工具与杂项类', 'Claude Skill', 'AI Agent', 'redfox_api_skill'],
        githubUrl: 'https://github.com/liangdabiao/redfox_api_skill',
        pageUrl: './redfox_api_skill.html',
        features: [
            '能力 1：按需求检索接口，列出路径和参数',
            '能力 2：查接口详情、调用约定和状态码',
            '能力 3：拿到 Key 后可直接请求并整理返回结果',
            '适合谁：社媒数据调研人员',
            '适合谁：需要红狐数据接口的开发者',
            '小提示：它是给 Agent 用的 Skill，不是数据平台本身；正式调用需要 RedFoxHub 的 API Key。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '工具与杂项类',
            'AI Skill',
            '开源'
        ],
        category: '工具与杂项类',
        difficulty: '进阶'
    },
    {
        id: 'douyin-business-validator',
        name: '有个生意点子想先在抖音验证',
        description: '抖音商业创意验证器。用 douyin-open-cli（扫码登录，无需 API Key）搜相关视频、读全文稿和高赞评论，摸清竞争格局，输出 0–100 评分和 HTML 报告。',
        icon: '🔍',
        tags: ['市场与选题调研类', 'Claude Skill', 'AI Agent', 'douyin-business-validator'],
        githubUrl: 'https://github.com/liangdabiao/douyin-business-validator',
        pageUrl: './douyin-business-validator.html',
        features: [
            '能力 1：关键词扩展后批量拉视频和评论',
            '能力 2：AI 分析真实用户反馈和竞争格局',
            '能力 3：给出评分和可直接看的报告',
            '适合谁：想验证商业想法的创业者',
            '适合谁：做抖音内容选品和调研的运营',
            '小提示：它是给 Agent 用的 Skill；数据来自公开视频和评论，评分只是参考。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '市场与选题调研类',
            'AI Skill',
            '开源'
        ],
        category: '市场与选题调研类',
        difficulty: '进阶'
    },
    {
        id: 'stem-explainer-video',
        name: '想做一条结构准确的 STEM 科普视频',
        description: 'STEM 科普视频生成 Skill。先生成结构严格的中文示意图，再用 MiniMax H3 以图为首帧驱动动画，最后由 Remotion 确定性叠加字幕、术语卡和标注，输出竖屏或横屏成片。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'stem-explainer-video'],
        githubUrl: 'https://github.com/liangdabiao/stem-explainer-video',
        pageUrl: './stem-explainer-video.html',
        features: [
            '能力 1：四层解耦：讲稿、plan、示意图、动画各自独立',
            '能力 2：示意图要求结构严格，不做随手乱画的插图',
            '能力 3：字幕和术语卡由 Remotion 叠上去，可控可改',
            '适合谁：老师、科普作者',
            '适合谁：做知识视频但怕画面不严谨的人',
            '小提示：它是给 Agent 用的 Skill，不是视频生成模型；成片依赖对应的生图、视频和渲染后端。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: '3d-courseware',
        name: '想做能转着看的 3D 实验课件',
        description: '3D 交互科学课件制作 Skill。从 54 门「铜匠实验室」课件逆向出方法论：教学设计、单文件 HTML 架构契约、可运行 starter 模板和视觉规范，做高中物理/化学/生物/地理的实验室风格课件。',
        icon: '🎓',
        tags: ['教育科普与数学类', 'Claude Skill', 'AI Agent', '3d-courseware'],
        githubUrl: 'https://github.com/liangdabiao/3d-courseware',
        pageUrl: './3d-courseware.html',
        features: [
            '能力 1：教学设计先行，产出内容对象草稿再写代码',
            '能力 2：单文件 HTML + three.js，无外部依赖，方便分发',
            '能力 3：内置验收红线自查和运行时验证',
            '适合谁：中学理科老师',
            '适合谁：做微课、公开课交互演示的人',
            '小提示：它是给 Agent 用的 Skill，不是课件软件；产出是一个可直接在浏览器打开的 HTML 文件。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '教育科普与数学类',
            'AI Skill',
            '开源'
        ],
        category: '教育科普与数学类',
        difficulty: '进阶'
    },
    {
        id: 'hiring-signal-leadgen',
        name: '不知道去哪找客户',
        description: '国内市场找客户的 Skill。说清卖什么、卖给谁、要几条、覆盖哪个城市，它用两条路径出潜客名单：从招聘岗位 JD 反推企业采购需求；从腾讯/高德地图 POI 找线下经销商、门店、代理商、工程商。',
        icon: '🔍',
        tags: ['市场与选题调研类', 'Claude Skill', 'AI Agent', 'hiring-signal-leadgen'],
        githubUrl: 'https://github.com/liangdabiao/hiring-signal-leadgen',
        pageUrl: './hiring-signal-leadgen.html',
        features: [
            '能力 1：招聘 JD 反推采购需求，捞出公司名和证据句',
            '能力 2：地图 POI 找线下渠道，带电话、地址和层级',
            '能力 3：产出可直接拨打的潜客名单，不是泛泛的公司库',
            '适合谁：做 B2B 销售、BD、电销的团队',
            '适合谁：找经销商、门店和工程商的渠道经理',
            '小提示：它是给 Agent 用的 Skill；名单来自公开信息，联系前请自行核验并保持合规。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '市场与选题调研类',
            'AI Skill',
            '开源'
        ],
        category: '市场与选题调研类',
        difficulty: '进阶'
    },
    {
        id: 'tool-sidehustle',
        name: '程序员想做能变现的小工具',
        description: '程序员副业 SOP。从搜索长尾词挖需求，做一款能变现的在线小工具网站：工具站选品 → 开发 → SEO 引流 → 变现。走「挖掘→清洗→筛选→验证→开发→引流」的完整流程。',
        icon: '🛠️',
        tags: ['工具与杂项类', 'Claude Skill', 'AI Agent', 'tool-sidehustle'],
        githubUrl: 'https://github.com/liangdabiao/tool-sidehustle',
        pageUrl: './tool-sidehustle.html',
        features: [
            '能力 1：长尾词挖掘和清洗，筛出真有搜索需求的方向',
            '能力 2：含已验证的浏览器自动化指令和账号清单',
            '能力 3：开发、SEO、变现各阶段都有可照做的动作',
            '适合谁：想做副业的程序员',
            '适合谁：做工具站、SEO 流量变现的人',
            '小提示：它是给 Agent 用的 Skill，不是自动赚钱机器；变现结果取决于选题、执行和市场。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '工具与杂项类',
            'AI Skill',
            '开源'
        ],
        category: '工具与杂项类',
        difficulty: '进阶'
    },
    {
        id: 'han-gongbi-seedance-storyboard',
        name: '想把故事做成汉风工笔动画',
        description: '汉风工笔（绢本工笔重彩）风格的 AI 动画短剧生成器。给一个故事，产出能直接拿去出图、出视频的分镜文档；生图按类型挂画风参考图，视频提示词声音五层齐全，还带《刮骨疗毒》端到端实测案例。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'han-gongbi-seedance-storyboard'],
        githubUrl: 'https://github.com/liangdabiao/han-gongbi-seedance-storyboard',
        pageUrl: './han-gongbi-seedance-storyboard.html',
        features: [
            '能力 1：文→资→视→剪四段式，产出剧本文档和分镜提示词',
            '能力 2：按镜头类型挂对应画风参考图，风格不飘',
            '能力 3：声音五层齐全，含真实跑通的案例',
            '适合谁：做国风短剧、动画短片的创作者',
            '适合谁：需要风格一致性的 AI 视频作者',
            '小提示：它是给 Agent 用的 Skill，产出的是制作文档；实际出片依赖你用的生图和视频模型。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'tvc-ad',
        name: '一张产品照能拍成 15 秒品牌 TVC',
        description: '把一张产品照片做成 15 秒品牌 TVC 的 Skill。从 brief 判断、三条差异化创意路线，到 0–3 秒钩子、逐镜关键帧、用户逐张审图，最后用 MiniMax-H3 一条出片。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'tvc-ad'],
        githubUrl: 'https://github.com/liangdabiao/tvc-ad',
        pageUrl: './tvc-ad.html',
        features: [
            '能力 1：三条差异化创意路线，先定钩子再分镜',
            '能力 2：产品多视图资产锁定外观，逐镜关键帧人工审图',
            '能力 3：动作和运镜写进时间轴，一条视频任务合成成片',
            '适合谁：品牌方、电商卖家',
            '适合谁：想低成本做产品广告片的创作者',
            '小提示：它是给 Agent 用的 Skill；每步产物先报批再花钱，实际生图生视频依赖对应后端。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'kling-extreme-performance',
        name: '想用可灵写一条 45 秒古风打斗',
        description: '可灵 Kling 4.5 Preview 的极端表演导演级提示词 Skill。把一句话创意、首帧/首尾帧参考图或粗糙脚本，变成 3–45 秒带完整演出系统的提示词：高概念反差、碰撞分级、色彩铁律、状态时间表、五层微表情、战损记忆。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'kling-extreme-performance'],
        githubUrl: 'https://github.com/liangdabiao/kling-extreme-performance',
        pageUrl: './kling-extreme-performance.html',
        features: [
            '能力 1：五步出词法，从高概念到时间轴逐层搭起演出系统',
            '能力 2：碰撞分级、色彩铁律、帧率分层，减少画面翻车',
            '能力 3：附 480p 样片到 1080p 正片工作流和 14 项交付自检',
            '适合谁：用可灵做短片的创作者',
            '适合谁：写打斗、极端表演类视频提示词的人',
            '小提示：它是给 Agent 用的 Skill，不是视频模型；出片仍需可灵对应版本和额度。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'liang-ugc-video',
        name: '想做一条真人口播感的 UGC 视频',
        description: 'AI UGC 真人视频生成工作流：台词脚本 → 找参考 → 定妆母图 → 分镜 → 每段首帧 → 批量生成 → 审片 → 剪辑成片。视频走秘塔 MiniMax-H3 / HappyWan，生图走即梦 Seedream 5.5 / apiz。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'liang-ugc-video'],
        githubUrl: 'https://github.com/liangdabiao/liang-ugc-video',
        pageUrl: './liang-ugc-video.html',
        features: [
            '能力 1：先做定妆母图，保住人物脸和商品款式',
            '能力 2：每段首帧先审，再批量生成视频，减少浪费',
            '能力 3：含首尾帧串联展示、真实跑通案例与避坑复盘',
            '适合谁：做带货视频、社媒起号的创作者',
            '适合谁：要批量出真人感视频的团队',
            '小提示：它是给 Agent 用的 Skill；生成前会报预算，视频和生图走外部服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'amazon-ecom-agent',
        name: '想在自己电脑上养一个亚马逊运营助手',
        description: '跑在你自己电脑上的亚马逊运营 AI 助手。打开浏览器、像聊天一样下任务，它自己调工具查数据、写文案、做图、诊断广告，把结果交给你。基于 OpenAI Agents SDK，可换 DeepSeek / GLM / Kimi / OpenAI 等模型。',
        icon: '🛒',
        tags: ['电商与广告类', 'Claude Skill', 'AI Agent', 'amazon-ecom-agent'],
        githubUrl: 'https://github.com/liangdabiao/amazon-ecom-agent',
        pageUrl: './amazon-ecom-agent.html',
        features: [
            '能力 1：聊天式下任务，不用记复杂操作路径',
            '能力 2：自己调工具查数据、写 Listing、做图、诊断广告',
            '能力 3：模型可配置，改一行配置就切换',
            '适合谁：亚马逊卖家、运营团队',
            '适合谁：想私有化部署运营助手的人',
            '小提示：这是完整 Web 应用仓库（约 2600 行代码），不只是 Skill 文档；需要自己运行服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '电商与广告类',
            'AI Skill',
            '开源'
        ],
        category: '电商与广告类',
        difficulty: '进阶'
    },
    {
        id: 'ai-ad-film',
        name: '想用 AI 做一支商业广告片',
        description: 'AI 商业广告片制作 Skill。覆盖产品理解、片型与剧本、角色场景资产、生图生视频、Motion、一致性、预算授权与成片审片，强调「AI 执行、人判断」。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'ai-ad-film'],
        githubUrl: 'https://github.com/liangdabiao/ai-ad-film',
        pageUrl: './ai-ad-film.html',
        features: [
            '能力 1：先理解品牌和产品，再选片型和构思广告概念',
            '能力 2：角色、场景资产和提示词统一管，保证一致性',
            '能力 3：有预算授权和成片审片环节，不乱花钱',
            '适合谁：品牌方、广告从业者',
            '适合谁：想用 AI 做产品宣传片的创作者',
            '小提示：它是给 Agent 用的 Skill，不是视频生成工具；成片依赖外部生图生视频后端。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'r36s-godot-dev',
        name: '想在 R36S 掌机上开发游戏',
        description: 'R36S × Godot 3.5 的最小可运行游戏模板：在真实掌机上显示地图和角色，用十字键或左摇杆移动，作为后续游戏开发的起点。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'r36s-godot-dev'],
        githubUrl: 'https://github.com/liangdabiao/r36s-godot-dev',
        pageUrl: './r36s-godot-dev.html',
        features: [
            '能力 1：最小可运行工程，先跑起来再加功能',
            '能力 2：支持 R36S 实体按键和摇杆输入',
            '能力 3：可直接作为后续掌机游戏开发模板',
            '适合谁：掌机玩家、嵌入式游戏爱好者',
            '适合谁：想在 R36S 上做游戏的开发者',
            '小提示：这是掌机应用/固件仓库，含给 Agent 用的说明；不是双击打开的电脑软件。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'esp-mosaico-HachimoDock',
        name: '想让 AI 编码助手的工作状态变成桌面宠',
        description: 'HachimoDock（哈基米机）在 ESP-Mosaico（ESP32-S31、480×480 触摸屏）上的移植版：把 PC 上 AI Agent 的工作状态变成桌宠的表情、会话气泡和提醒。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'esp-mosaico-HachimoDock'],
        githubUrl: 'https://github.com/liangdabiao/esp-mosaico-HachimoDock',
        pageUrl: './esp-mosaico-HachimoDock.html',
        features: [
            '能力 1：把 Agent 状态映射到桌宠表情和气泡',
            '能力 2：适配 480×480 方形触摸屏',
            '能力 3：带会话提醒，一眼看到 AI 在干什么',
            '适合谁：喜欢桌宠的开发者',
            '适合谁：ESP-Mosaico 玩家',
            '小提示：这是硬件应用仓库，含给 Agent 用的开发说明；需要对应硬件。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'ai-passport-music-radio',
        name: '三键小机器也能听网络电台',
        description: '装在 FoloToy AI Passport 上的纯音乐网络收音机。台源来自蜻蜓 FM 的 18 个精选音乐台，按流行、经典、亚洲、省市四个分组循环。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'ai-passport-music-radio'],
        githubUrl: 'https://github.com/liangdabiao/ai-passport-music-radio',
        pageUrl: './ai-passport-music-radio.html',
        features: [
            '能力 1：18 个精选纯音乐台，分组清晰',
            '能力 2：适配三键 240×320 小屏',
            '能力 3：网络电台播放，离线设备也能听在线内容',
            '适合谁：AI Passport 玩家',
            '适合谁：喜欢折腾小设备音频功能的人',
            '小提示：这是硬件应用仓库，含给 Agent 用的开发说明；需要对应设备和网络。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'ai-passport-cnr-radio',
        name: '小机器上想听央广',
        description: 'AI Passport 上的央广播音机：接 radio.cn 官方电台，在设备端完成 HLS/AAC 流媒体播放。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'ai-passport-cnr-radio'],
        githubUrl: 'https://github.com/liangdabiao/ai-passport-cnr-radio',
        pageUrl: './ai-passport-cnr-radio.html',
        features: [
            '能力 1：接央广官方电台源',
            '能力 2：设备端直接解 HLS/AAC 流',
            '能力 3：适配 AI Passport 的操作方式',
            '适合谁：AI Passport 玩家',
            '适合谁：喜欢听广播的小设备用户',
            '小提示：这是硬件应用仓库，含给 Agent 用的开发说明；需要对应硬件和网络。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'ai-passport-radio-browser',
        name: '把全球 4 万多个电台装进口袋',
        description: 'AI Passport 上的全球电台浏览器：接 radio-browser.info 的 4 万多个电台直播流地址，无需注册，搜索即可播放。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'ai-passport-radio-browser'],
        githubUrl: 'https://github.com/liangdabiao/ai-passport-radio-browser',
        pageUrl: './ai-passport-radio-browser.html',
        features: [
            '能力 1：接入全球最大电台直播数据库之一',
            '能力 2：无需注册即可搜索试听',
            '能力 3：适配小屏设备的交互方式',
            '适合谁：AI Passport 玩家',
            '适合谁：想听全球电台的用户',
            '小提示：这是硬件应用仓库，含给 Agent 用的开发说明；电台可用性取决于外部数据源。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'esp-mosaico-app-development-skill',
        name: '给 ESP-Mosaico 写应用总踩坑',
        description: '给 AI 编码助手用的开发经验包。沉淀 ESP-Mosaico 平台上开发应用和固件时实际跑通的工作流、平台能力与踩坑记录，先用模拟器、单测等便宜检查拦住问题，再做十几分钟起步的固件构建和上机验证。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'esp-mosaico-app-development-skill'],
        githubUrl: 'https://github.com/liangdabiao/esp-mosaico-app-development-skill',
        pageUrl: './esp-mosaico-app-development-skill.html',
        features: [
            '能力 1：把实际跑通的开发流程写成 Agent 可照做的步骤',
            '能力 2：先便宜检查再上机，减少反复烧录',
            '能力 3：记录真实踩过的坑和平台能力边界',
            '适合谁：在 ESP-Mosaico 上做开发的工程师',
            '适合谁：用 Agent 写嵌入式应用的开发者',
            '小提示：这是给 Agent 用的 Skill，不是手机 App；实际开发仍需要硬件与工具链。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'hermes-passport',
        name: '把 AI Passport 接到 Her',
        description: 'Hermes agent 在 AI Passport 上的适配仓库：把三键小设备接进 Hermes 智能体生态，作为语音/文本交互的端侧入口。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'hermes-passport'],
        githubUrl: 'https://github.com/liangdabiao/hermes-passport',
        pageUrl: './hermes-passport.html',
        features: [
            '能力 1：AI Passport 与 Hermes agent 的连接层',
            '能力 2：端侧交互适配，设备可作为智能体入口',
            '能力 3：便于继续扩展自己的设备端应用',
            '适合谁：AI Passport 玩家',
            '适合谁：自建 Hermes 智能体的开发者',
            '小提示：这是硬件适配仓库，含给 Agent 用的说明；需要对应设备与 Hermes 服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'octop-passport',
        name: '想把 AI Passport 变成自己的',
        description: '把 AI Passport 变成口袋语音终端：按住 OK 说话，录音上传做语音转写，再送给自托管的 Octop 智能体处理，结果回到小屏上显示。',
        icon: '🎮',
        tags: ['硬件与掌机类', 'Claude Skill', 'AI Agent', 'octop-passport'],
        githubUrl: 'https://github.com/liangdabiao/octop-passport',
        pageUrl: './octop-passport.html',
        features: [
            '能力 1：按住说话、松开发送的语音交互',
            '能力 2：接自托管 Octop，不走第三方托管',
            '能力 3：转写与回答结果在设备端呈现',
            '适合谁：自托管 Octop 的用户',
            '适合谁：AI Passport 硬件玩家',
            '小提示：这是硬件应用仓库，含给 Agent 用的说明；需要对应设备和自建服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '硬件与掌机类',
            'AI Skill',
            '开源'
        ],
        category: '硬件与掌机类',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-geo-chat',
        name: '给个网址就知道怎么改才容易被 AI 推荐',
        description: '基于 Claude Agent SDK 的 GEO（生成式引擎优化）内容优化 Web 应用。输入 URL，系统自动调用 geo-content-optimizer 技能，跑 6 阶段分析流水线，生成中文内容优化建议报告。',
        icon: '🤖',
        tags: ['研究与智能体框架类', 'Claude Skill', 'AI Agent', 'claudesdk-geo-chat'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-geo-chat',
        pageUrl: './claudesdk-geo-chat.html',
        features: [
            '能力 1：网页输入 URL，不用自己配复杂流程',
            '能力 2：自动跑 6 阶段 GEO 分析',
            '能力 3：产出中文优化建议报告',
            '适合谁：做 GEO、SEO 的运营',
            '适合谁：想让内容被 AI 引用的站点作者',
            '小提示：这是完整 Web 应用仓库，不只是 Skill 文档；需要运行服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '研究与智能体框架类',
            'AI Skill',
            '开源'
        ],
        category: '研究与智能体框架类',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-research-chat',
        name: '想在网页里让 5 个 AI 研究员一起干',
        description: '基于 Claude Agent SDK 的 AI 深度研究助手 Web 应用。输入研究问题后，调度 5 个专业研究技能，走问题细化、多路并行调研、综合验证到报告生成的全流程。',
        icon: '🤖',
        tags: ['研究与智能体框架类', 'Claude Skill', 'AI Agent', 'claudesdk-research-chat'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-research-chat',
        pageUrl: './claudesdk-research-chat.html',
        features: [
            '能力 1：5 个研究技能并行协作',
            '能力 2：问题细化、多路调研、交叉验证一条龙',
            '能力 3：结果直接成报告，带来源',
            '适合谁：需要快速做行业调研的人',
            '适合谁：研究员、分析师',
            '小提示：这是完整 Web 应用仓库，不只是 Skill 文档；需要运行服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '研究与智能体框架类',
            'AI Skill',
            '开源'
        ],
        category: '研究与智能体框架类',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-review-chat',
        name: '一堆电商评论看不过来',
        description: '基于 Claude Agent SDK 的电商评论分析 Web 应用。上传 CSV/Excel 评论文件，自动调用 simple-review-analyzer 技能，做 22 维度智能标签、用户画像识别、VOC 洞察和可视化看板。',
        icon: '🤖',
        tags: ['研究与智能体框架类', 'Claude Skill', 'AI Agent', 'claudesdk-review-chat'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-review-chat',
        pageUrl: './claudesdk-review-chat.html',
        features: [
            '能力 1：上传 CSV/Excel 即可开始分析',
            '能力 2：22 维度标签和用户画像',
            '能力 3：可直接看的 VOC 洞察与可视化看板',
            '适合谁：电商运营、产品经理',
            '适合谁：做用户研究和 VOC 分析的人',
            '小提示：这是完整 Web 应用仓库，不只是 Skill 文档；需要运行服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '研究与智能体框架类',
            'AI Skill',
            '开源'
        ],
        category: '研究与智能体框架类',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-social-chat',
        name: '想跨平台研究社媒话题',
        description: '基于 Claude Agent SDK + TikHub API 的社交媒体深度研究 Web 应用。集成 14 个社媒平台数据访问能力和 Web 深度研究技能，支持多 Agent 并行研究、自动引用标注，生成结构化报告。',
        icon: '🤖',
        tags: ['研究与智能体框架类', 'Claude Skill', 'AI Agent', 'claudesdk-social-chat'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-social-chat',
        pageUrl: './claudesdk-social-chat.html',
        features: [
            '能力 1：14 个平台数据接入，跨平台查话题和账号',
            '能力 2：多 Agent 并行研究，自动标注引用',
            '能力 3：输出结构化研究报告',
            '适合谁：社媒研究员、舆情分析师',
            '适合谁：做跨平台内容调研的运营',
            '小提示：这是完整 Web 应用仓库，不只是 Skill 文档；调用平台数据需要对应令牌。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '研究与智能体框架类',
            'AI Skill',
            '开源'
        ],
        category: '研究与智能体框架类',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-stock-chat',
        name: '想让 AI 按 8 阶段给你做股票尽调',
        description: '基于 Claude Agent SDK 构建的 AI 股票投资调研 Web 应用。输入股票名称或代码，AI 自动触发 7 个专业投资研究技能，执行 8 阶段深度尽调，生成结构化研报。',
        icon: '🤖',
        tags: ['研究与智能体框架类', 'Claude Skill', 'AI Agent', 'claudesdk-stock-chat'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-stock-chat',
        pageUrl: './claudesdk-stock-chat.html',
        features: [
            '能力 1：输入股票名或代码即可启动',
            '能力 2：7 个专业研究技能 + 8 阶段尽调流程',
            '能力 3：产出结构化研报',
            '适合谁：投资者、投研爱好者',
            '适合谁：想快速做股票初筛的人',
            '小提示：这是完整 Web 应用仓库，不只是 Skill 文档；研究结论仅供参考，不构成投资建议。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '研究与智能体框架类',
            'AI Skill',
            '开源'
        ],
        category: '研究与智能体框架类',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-deep-research-chat',
        name: '一个问题派 10 个 AI 去查',
        description: '基于 Claude Agent SDK 的多 Agent 并行深度研究平台。输入问题后，调度 deep-research 主 Agent，部署 1–10 个并行研究子 Agent，用 web_search、web_fetch、Playwright 独立研究，最后综合撰写报告并自动加来源引用。',
        icon: '🤖',
        tags: ['研究与智能体框架类', 'Claude Skill', 'AI Agent', 'claudesdk-deep-research-chat'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-deep-research-chat',
        pageUrl: './claudesdk-deep-research-chat.html',
        features: [
            '能力 1：1–10 个子 Agent 并行调研',
            '能力 2：搜索、抓网页、浏览器操作三件套齐备',
            '能力 3：报告自动带来源引用',
            '适合谁：研究员、分析师',
            '适合谁：需要多源交叉验证的调研人员',
            '小提示：这是完整 Web 应用仓库，不只是 Skill 文档；需要运行服务。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '研究与智能体框架类',
            'AI Skill',
            '开源'
        ],
        category: '研究与智能体框架类',
        difficulty: '进阶'
    },
    {
        id: 'claudesdk-data-chat',
        name: '不会写代码也能分析表格',
        description: '通过自然语言对话完成数据分析的 Web 应用。基于 Claude Agent SDK，内置 19 个数据分析技能，支持上传 CSV/Excel 文件，AI 自己编写并执行 Python 代码，输出图表和分析报告。',
        icon: '🤖',
        tags: ['研究与智能体框架类', 'Claude Skill', 'AI Agent', 'claudesdk-data-chat'],
        githubUrl: 'https://github.com/liangdabiao/claudesdk-data-chat',
        pageUrl: './claudesdk-data-chat.html',
        features: [
            '能力 1：上传表格，用大白话提问题',
            '能力 2：内置 19 个数据分析技能',
            '能力 3：AI 写代码、跑代码、出图和报告',
            '适合谁：运营、销售、分析师',
            '适合谁：不会写 Python 但要分析表格的人',
            '小提示：这是完整 Web 应用仓库，不只是 Skill 文档；执行代码在服务端完成。'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '研究与智能体框架类',
            'AI Skill',
            '开源'
        ],
        category: '研究与智能体框架类',
        difficulty: '进阶'
    },
    {
        id: 'anime-action-sakuga',
        name: '动作片提示词专家',
        description: '给可灵 Kling 4.5 Preview 用的动作片提示词 Skill：一句话创意或首帧图，产出带流派、帧率节奏、色彩铁律、碰撞分级和分镜时间轴的 15–45 秒动作短片提示词。2D 手绘 8 大流派与 3D/CG 武侠全收。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'anime-action-sakuga'],
        githubUrl: 'https://github.com/liangdabiao/anime-action-sakuga',
        pageUrl: './anime-action-sakuga.html',
        features: [
            '能力 1：2D 手绘 8 大流派：硬核赛璐璐、剧场版日漫、90 年代 OVA 一镜到底、Web 表现派等',
            '能力 2：3D/CG 4 大流派 + 导演语法（胡金铨/张艺谋/徐克）+ 三级碰撞配方',
            '能力 3：反崩坏 6 条 + 战损账本 + 10 个 45 秒完整范例可直接抄骨架',
            '适合谁：动漫/动作短片创作者',
            '适合谁：用可灵做动作片的导演与剪辑',
            '小提示：依赖可灵 Kling 4.5 Preview；2D 走手绘流派，3D 走渲染流派。（GitHub 当前 3 star，最近推送 2026-12-26。）'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'fight-design-engine',
        name: '打斗设计引擎',
        description: '把一句打斗构想编译成战斗剧情、动作编排、空间调度与八栏动作分镜表。规律和数值全部内建，不查外部资料库也能独立运行，质量靠出口自检保证；不出模型提示词，专管拍什么。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'fight-design-engine'],
        githubUrl: 'https://github.com/liangdabiao/fight-design-engine',
        pageUrl: './fight-design-engine.html',
        features: [
            '能力 1：六步链路：创作卡 → 戏剧任务 → 结构骨架 → 逐拍动作链 → 空间调度 → 八栏分镜表',
            '能力 2：铁律、能力机制、节奏数值内建，断网也能跑',
            '能力 3：出口自检：每一拍都写清谁发起、接触还是落空、位置怎么变',
            '适合谁：短剧/动漫/游戏过场导演',
            '适合谁：要快速定动作戏的编剧与分镜师',
            '小提示：只做设计不做生成，分镜定稿后自己接生成工具。（GitHub 当前 1 star，最近推送 2026-12-13。）'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
    {
        id: 'overseas-social-research',
        name: '海外社媒调研',
        description: '海外社媒调研 / 出海市场验证器：基于 Monid 数据接口，一次采集 TikTok、Instagram、YouTube、Reddit、X 的公开帖子与评论，提炼需求、痛点、竞品方案与情绪，给出 0-100 综合评分并生成自包含 HTML 调研报告。',
        icon: '🔍',
        tags: ['市场与选题调研类', 'Claude Skill', 'AI Agent', 'overseas-social-research-skill'],
        githubUrl: 'https://github.com/liangdabiao/overseas-social-research-skill',
        pageUrl: './overseas-social-research.html',
        features: [
            '能力 1：五平台一次采集：搜索、评论、去重、归一化全封装在脚本里',
            '能力 2：AI 分析给出痛点、信号、情绪与 0-100 分，最后出可分享的 HTML 报告',
            '能力 3：成本透明：快速模式约 $0.001–0.005/次，余额不足会先提示充值',
            '适合谁：做出海选品/独立站的卖家',
            '适合谁：海外市场与社媒运营',
            '小提示：需要 Monid CLI 与 MONID_API_KEY，数据按次扣费。（GitHub 当前 23 star，最近推送 2026-12-23。）'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '市场与选题调研类',
            'AI Skill',
            '开源'
        ],
        category: '市场与选题调研类',
        difficulty: '进阶'
    },
    {
        id: 'seedance-storyboard-generator-retro-watercolor',
        name: '复古水彩分镜器',
        description: '把故事/文章/大纲做成复古欧风水彩绘本味的 Seedance 分镜：短剧剧本、角色/场景/道具资产提示词、带精确时间轴和逐字台词的 Seedance 分镜提示词，默认走文→资→视→剪全流程。',
        icon: '🎬',
        tags: ['视频与动画类', 'Claude Skill', 'AI Agent', 'seedance-storyboard-generator-retro-watercolor'],
        githubUrl: 'https://github.com/liangdabiao/seedance-storyboard-generator-retro-watercolor',
        pageUrl: './seedance-storyboard-generator-retro-watercolor.html',
        features: [
            '能力 1：默认风格钉死：橙青互补剧组色盘，每镜必须答出「光从哪来」',
            '能力 2：台词逐字写在说话那一刻 + 同期声口型同步，避免片子变成哑剧',
            '能力 3：一致性靠挂参考图不靠文字禁令；含广州小北端到端案例',
            '适合谁：绘本风/怀旧题材短视频创作者',
            '适合谁：用 Seedance 做短剧的导演',
            '小提示：生图默认 Seedream 5.5、生视频默认 Seedance 2.5 flash，按积分计费。（GitHub 当前 1 star，最近推送 2026-12-05。）'
        ],
        techStack: [
            'Claude Code / Codex / Workbuddy',
            '视频与动画类',
            'AI Skill',
            '开源'
        ],
        category: '视频与动画类',
        difficulty: '进阶'
    },
];

// DOM元素
const productsGrid = document.getElementById('productsGrid');
const footerProducts = document.getElementById('footerProducts');
const contactForm = document.getElementById('contactForm');

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 只在主页执行产品渲染
    const productsGrid = document.getElementById('productsGrid');
    const footerProducts = document.getElementById('footerProducts');

    if (productsGrid && footerProducts) {
        renderProducts();
        renderFooterProducts();
        setupProductFilters();
    }

    setupNavigation();
    setupMobileMenu();
    setupSmoothScroll();
    setupContactForm();
    setupAnimations();
});

// 设置产品筛选功能
function setupProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 更新按钮状态
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.background = 'white';
                btn.style.color = 'var(--primary-color)';
            });
            this.classList.add('active');
            this.style.background = 'var(--primary-color)';
            this.style.color = 'white';

            // 获取筛选类别
            const filter = this.dataset.filter;

            // 筛选产品
            const filteredProducts = filter === 'all'
                ? products
                : products.filter(product => product.category === filter);

            // 重新渲染产品
            renderFilteredProducts(filteredProducts);
        });
    });
}

// 渲染筛选后的产品
function renderFilteredProducts(filteredProducts) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <div style="font-size: 4rem; margin-bottom: 20px;">🔍</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 10px;">暂无相关产品</h3>
                <p style="color: #666;">请尝试选择其他分类</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}" data-category="${product.category}">
            <div class="product-icon">${product.icon}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-tags">
                ${product.tags.map(tag => `<span class="product-tag">${tag}</span>`).join('')}
            </div>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <a href="${getProductPageUrl(product.id)}" class="product-link" data-product-id="${product.id}" style="flex: 1; text-align: center;">
                    了解详情 →
                </a>
                <a href="${getDocPageUrl(product.id)}" class="product-link" style="flex: 1; text-align: center; background: #f0f0f0; color: #333;">
                    📖 文档
                </a>
            </div>
        </div>
    `).join('');

    // 添加点击事件
    document.querySelectorAll('.product-card').forEach(element => {
        element.addEventListener('click', function(e) {
            if (e.target.classList.contains('product-link')) {
                // 如果是链接，允许默认跳转行为
                return;
            }
            const productId = this.dataset.productId;
            showProductDetail(productId);
        });
    });
}

// 获取产品页面URL
function getProductPageUrl(productId) {
    // 首先检查产品是否有外部URL
    const product = products.find(p => p.id === productId);
    if (product && product.externalUrl) {
        return product.externalUrl;
    }

    // 使用预定义的页面映射
    const productPages = {
        'ai-stop-motion': './ai-stop-motion.html',
        'claude-data-analysis': './claude-data-analysis.html',
        'a-stock-analysis': './a-stock-analysis.html',
        'business-idea-validator': './business-idea-validator.html',
        'easy-amazon-voc': './easy-amazon-voc.html',
        'ai-data-hub': './ai-data-hub.html',
        'ai-generated-english-podcast-videos': './ai-generated-english-podcast-videos.html',
        'langgraph-multi-agent-rag-customer-support': './langgraph-multi-agent-rag-customer-support.html',
        'llm-agent-resume': './llm-agent-resume.html',
        'resume-matcher-agent-cn': './resume-matcher-agent-cn.html',
        'facebook-ads-analyzer': './facebook-ads-analyzer.html',
        'bailian-ai-chatbox': './bailian-ai-chatbox.html',
        'claude-code-stock-deep-research-agent': './claude-code-stock-deep-research-agent.html',
        'xhs-business-idea-validator': './xhs-business-idea-validator.html',
        'claude-data-analysis-ultra': './claude-data-analysis-ultra.html',
        'claude-code-deep-research': './claude-code-deep-research.html',
        'simple-claude-deep-research-agent': './simple-claude-deep-research-agent.html',
        'reddit-business-idea-validator': './reddit-business-idea-validator.html',
        'tikhub-api-skill': './tikhub-api-skill.html',
        'prompt-chat': './prompt-chat.html',
        'skill-ten-prompt-generator': './skill-ten-prompt-generator.html',
        'social-research-agent': './social-research-agent.html',
        'seekmoney-ai': './seekmoney-ai.html',
        'monica-crm-claude-skill': './monica-crm-claude-skill.html',
        'bright-data-mcp-research': './bright-data-mcp-research.html',
        'market-insight-claude-skill': './market-insight-claude-skill.html',
        'exa-research-mcp-skill': './exa-research-mcp-skill.html',
        'seedance-prompt-chat': 'https://liang.348349.xyz/seedance-prompt-chat',
        'seedance2-storyboard-generator': './seedance2-storyboard-generator.html',
        'perler-beads-ai': './perler-beads-ai.html',
        'amazon-sorftime-research': './amazon-sorftime-research.html',
        'do-deepagents-skill': './do-deepagents-skill.html',
        'simple-agentic-stack': './simple-agentic-stack.html',
        'skill-kefu': './skill-kefu.html',
        'ecom-details-image': './ecom-details-image.html',
        'multimodal-rag': './multimodal-rag.html',
        'geo-content-optimizer': './geo-content-optimizer.html',
        'hyperframes-fix': './hyperframes-fix.html',
        'fashion-ai': './fashion-ai.html',
        'llm-wiki': './llm-wiki.html',
        'llm-wiki-agentic-rag': './llm-wiki-agentic-rag.html',
        'legowiki': './legowiki.html',
        'brick-mosaic': './brick-mosaic.html',
        'amazon-skills-liang': './amazon-skills-liang.html',
        'perler-beads-applet': './perler-beads-applet.html',
        'sprite-generator': './sprite-generator.html',
        'godogen': './godogen.html',
        'lark-workflow': './lark-workflow.html',
        'kj-llm-wiki': './kj-llm-wiki.html',
        'dingtalk-workflow': './dingtalk-workflow.html',
        'wecomcli-crm': './wecomcli-crm.html',
        'fetch-everything': './fetch-everything.html',
        'ecom-details-image-ui': './ecom-details-image-ui.html',
        'ai-investor': './ai-investor.html',
        'weekend-city-trip': './weekend-city-trip.html',
        'amazon-listing-alexa-optimizer': './amazon-listing-alexa-optimizer.html',
        'geolook': './geolook.html',
        'podcast-shorts-remotion': './podcast-shorts-remotion.html',
        'story-handdrawn-remotion': './story-handdrawn-remotion.html',
        'wechat-article-remotion': './wechat-article-remotion.html',
        'geometry-math-proof-remotion': './geometry-math-proof-remotion.html',
        'paper-cutout-remotion': './paper-cutout-remotion.html',
        'edulab': './edulab.html',
        'apiz-skill': './apiz-skill.html',
        'staticshield-skill': './staticshield-skill.html',
        'geogebra-webchat': './geogebra-webchat.html',
        'textbooks': './textbooks.html',
        'video-skills-toolkit': './video-skills-toolkit.html',
        'course-site-skill': './course-site-skill.html',
        'stem-illustration-skill': './stem-illustration-skill.html',
        'fastmoss-rpa-skills': './fastmoss-rpa-skills.html',
        'i18n-helper-skills': './i18n-helper-skills.html',
        'liurun-bookwriter-skills': './liurun-bookwriter-skills.html',
        'sellersprite-rpa-skills': './sellersprite-rpa-skills.html',
        'sorftime-rpa-skills': './sorftime-rpa-skills.html',
        'seedance-prompt-ads': './seedance-prompt-ads.html',
        'lego-ai-handbook': './lego-ai-handbook.html',
        'story-handdrawn-video': './story-handdrawn-video.html',
        'perler-beads-skill': './perler-beads-skill.html',
        'boardgame-io-skill': './boardgame-io-skill.html',
        'resume-matcher-skill': './resume-matcher-skill.html',
        'xhs-business-validator-skill': './xhs-business-validator-skill.html',
        'deepseek-v4-flash-vision-video-rag': './deepseek-v4-flash-vision-video-rag.html',
        'smy-seedance-storyboard': './smy-seedance-storyboard.html',
        'ecom-video-seedance-prompt': './ecom-video-seedance-prompt.html',
        'math-concept-film': './math-concept-film.html',
        'glm-5.3-flash-vision-rag': './glm-5.3-flash-vision-rag.html',
        'deepseek-v4-flash-vision-rag': './deepseek-v4-flash-vision-rag.html',
        'dsh-plugin-developer-skill': './dsh-plugin-developer-skill.html',
        'seekword': './seekword.html',
        'whiteboard-explainer': './whiteboard-explainer.html',
        'make-prompt-seedance2': './make-prompt-seedance2.html',
        'crewai-stock-analysis-system': './crewai-stock-analysis-system.html',
        'autogen-financial-analysis': './autogen-financial-analysis.html',
        'video-clone-lite': './video-clone-lite.html',
        'wordpress-kefu-ai-agent': './wordpress-kefu-ai-agent.html',
        'investment-agent-langgraph-crewai': './investment-agent-langgraph-crewai.html',
        'simple-review-analyzer': './simple-review-analyzer.html',
        'claudesdk-amazon-skills-chat': './claudesdk-amazon-skills-chat.html',
        'deep-search-write': './deep-search-write.html',
        'claudesdk-seedance-chat': './claudesdk-seedance-chat.html',
        'hstech-2026-ai-summary': './hstech-2026-ai-summary.html',
        'product-motion-gif': './product-motion-gif.html',
        'liangdabiao-github-io': './liangdabiao-github-io.html',
        'claudesdk-financial-chart-chat': './claudesdk-financial-chart-chat.html',
        'claudesdk-market-insight-chat': './claudesdk-market-insight-chat.html',
        'claudesdk-exa-chat': './claudesdk-exa-chat.html',
        'claudesdk-amazon-chat': './claudesdk-amazon-chat.html',
        'ecom-details-image-plugin': './ecom-details-image-plugin.html',
        'lego-cinematic-remix': './lego-cinematic-remix.html',
        'simple-ai-toolset': './simple-ai-toolset.html',
        'langgraph-runtime-skill-agent': './langgraph-runtime-skill-agent.html',
        'lark-crm-feishu-cli': './lark-crm-feishu-cli.html',
        'directing-xiaohei-videos': './directing-xiaohei-videos.html',
        'stock-deep-research': './stock-deep-research.html',
        'deep-research-agent': './deep-research-agent.html',
        'datalogic': './datalogic.html',
        'ai-engineering-from-scratch': './ai-engineering-from-scratch.html',
        'reddit-research': './reddit-research.html',
        'nce-flow': './nce-flow.html',
        'stemviz': './stemviz.html',
        'whiteboard-teacher-video': './whiteboard-teacher-video.html',
        'seedance-storyboard-generator-realman': './seedance-storyboard-generator-realman.html',
        'glm-image-skills': './glm-image-skills.html',
        'opc-ops-skill': './opc-ops-skill.html',
        'comic-story-video': './comic-story-video.html',
        'realistic-portrait-video': './realistic-portrait-video.html',
        'whiteboard-teacher-video-motion': './whiteboard-teacher-video-motion.html',
        'xhs-tool-sidehustle': './xhs-tool-sidehustle.html',
        'image-prompt-studio': './image-prompt-studio.html',
        'xianyu-assistant': './xianyu-assistant.html',
        'redfox_api_skill': './redfox_api_skill.html',
        'douyin-business-validator': './douyin-business-validator.html',
        'stem-explainer-video': './stem-explainer-video.html',
        '3d-courseware': './3d-courseware.html',
        'hiring-signal-leadgen': './hiring-signal-leadgen.html',
        'tool-sidehustle': './tool-sidehustle.html',
        'han-gongbi-seedance-storyboard': './han-gongbi-seedance-storyboard.html',
        'tvc-ad': './tvc-ad.html',
        'kling-extreme-performance': './kling-extreme-performance.html',
        'liang-ugc-video': './liang-ugc-video.html',
        'amazon-ecom-agent': './amazon-ecom-agent.html',
        'ai-ad-film': './ai-ad-film.html',
        'r36s-godot-dev': './r36s-godot-dev.html',
        'esp-mosaico-HachimoDock': './esp-mosaico-HachimoDock.html',
        'ai-passport-music-radio': './ai-passport-music-radio.html',
        'ai-passport-cnr-radio': './ai-passport-cnr-radio.html',
        'ai-passport-radio-browser': './ai-passport-radio-browser.html',
        'esp-mosaico-app-development-skill': './esp-mosaico-app-development-skill.html',
        'hermes-passport': './hermes-passport.html',
        'octop-passport': './octop-passport.html',
        'claudesdk-geo-chat': './claudesdk-geo-chat.html',
        'claudesdk-research-chat': './claudesdk-research-chat.html',
        'claudesdk-review-chat': './claudesdk-review-chat.html',
        'claudesdk-social-chat': './claudesdk-social-chat.html',
        'claudesdk-stock-chat': './claudesdk-stock-chat.html',
        'claudesdk-deep-research-chat': './claudesdk-deep-research-chat.html',
        'claudesdk-data-chat': './claudesdk-data-chat.html',
        'anime-action-sakuga': './anime-action-sakuga.html',
        'fight-design-engine': './fight-design-engine.html',
        'overseas-social-research': './overseas-social-research.html',
        'seedance-storyboard-generator-retro-watercolor': './seedance-storyboard-generator-retro-watercolor.html',
    };
    return productPages[productId] || `./${productId}.html`;
}

// 获取文档页面URL
function getDocPageUrl(productId) {
    return `./docs/docs/${productId}.html`;
}

// 渲染产品卡片
function renderProducts() {
    if (!productsGrid) return;

    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}" data-category="${product.category}">
            <div class="product-icon">${product.icon}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-tags">
                ${product.tags.map(tag => `<span class="product-tag">${tag}</span>`).join('')}
            </div>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <a href="${getProductPageUrl(product.id)}" class="product-link" data-product-id="${product.id}" style="flex: 1; text-align: center;">
                    了解详情 →
                </a>
                <a href="${getDocPageUrl(product.id)}" class="product-link" style="flex: 1; text-align: center; background: #f0f0f0; color: #333;">
                    📖 文档
                </a>
            </div>
        </div>
    `).join('');

    // 添加点击事件
    document.querySelectorAll('.product-card').forEach(element => {
        element.addEventListener('click', function(e) {
            if (e.target.classList.contains('product-link')) {
                // 如果是链接，允许默认跳转行为
                return;
            }
            const productId = this.dataset.productId;
            showProductDetail(productId);
        });
    });
}

// 渲染页脚产品链接
function renderFooterProducts() {
    if (!footerProducts) return;

    const featuredProducts = products.slice(0, 4);
    footerProducts.innerHTML = featuredProducts.map(product => `
        <li><a href="/product/${product.id}" data-product-id="${product.id}">${product.name}</a></li>
    `).join('') + '<li><a href="docs/">所有产品使用指南 →</a></li>';

    footerProducts.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.productId;
            showProductDetail(productId);
        });
    });
}

// 显示产品详情
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // 创建产品详情模态框
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-header">
                    <div class="modal-icon">${product.icon}</div>
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                </div>
                <div class="modal-body">
                    <h3>功能特点</h3>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                    <div class="product-tags">
                        ${product.tags.map(tag => `<span class="product-tag">${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="useProduct('${product.id}')">立即使用</button>
                    <button class="btn btn-secondary modal-close-btn">关闭</button>
                </div>
            </div>
        </div>
    `;

    // 添加模态框样式
    if (!document.getElementById('modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .product-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 2000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-overlay {
                background: rgba(0, 0, 0, 0.5);
                padding: 20px;
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-content {
                background: white;
                border-radius: 12px;
                max-width: 600px;
                width: 100%;
                max-height: 80vh;
                overflow-y: auto;
                position: relative;
            }
            .modal-close {
                position: absolute;
                top: 15px;
                right: 15px;
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #64748b;
            }
            .modal-header {
                padding: 30px 30px 20px;
                text-align: center;
            }
            .modal-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
            }
            .modal-header h2 {
                margin-bottom: 0.5rem;
            }
            .modal-body {
                padding: 0 30px 20px;
            }
            .modal-body h3 {
                margin-bottom: 1rem;
            }
            .modal-body ul {
                margin-bottom: 1.5rem;
                padding-left: 20px;
            }
            .modal-body li {
                margin-bottom: 0.5rem;
                color: #64748b;
            }
            .modal-footer {
                padding: 20px 30px 30px;
                display: flex;
                gap: 1rem;
                justify-content: center;
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(modal);

    // 添加关闭事件
    const closeModal = () => {
        modal.remove();
        document.body.style.overflow = '';
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.classList.contains('modal-overlay')) {
            closeModal();
        }
    });

    document.body.style.overflow = 'hidden';
}

// 使用产品功能
function useProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // 如果是AI定格动画生成器，直接跳转到产品详情页
    if (productId === 'ai-stop-motion') {
        window.location.href = '/ai-stop-motion.html';
        return;
    }

    // 如果是Claude数据分析助手，跳转到专门的页面
    if (productId === 'claude-data-analysis') {
        window.location.href = '/claude-data-analysis.html';
        return;
    }

    // 如果是A股智能分析系统，跳转到专门的页面
    if (productId === 'a-stock-analysis') {
        window.location.href = '/a-stock-analysis.html';
        return;
    }

    // 如果是商业创意验证器，跳转到专门的页面
    if (productId === 'business-idea-validator') {
        window.location.href = '/business-idea-validator.html';
        return;
    }

    // 如果是Amazon商品评论分析系统，跳转到专门的页面
    if (productId === 'easy-amazon-voc') {
        window.location.href = '/easy-amazon-voc.html';
        return;
    }

    // 如果是AI数据枢纽，跳转到专门的页面
    if (productId === 'ai-data-hub') {
        window.location.href = '/ai-data-hub.html';
        return;
    }

    // 如果是AI生成英语播客视频，跳转到专门的页面
    if (productId === 'ai-generated-english-podcast-videos') {
        window.location.href = '/ai-generated-english-podcast-videos.html';
        return;
    }

    // 如果是LangGraph多智能体RAG客服系统，跳转到专门的页面
    if (productId === 'langgraph-multi-agent-rag-customer-support') {
        window.location.href = '/langgraph-multi-agent-rag-customer-support.html';
        return;
    }

    // 如果是智能简历筛选系统，跳转到专门的页面
    if (productId === 'llm-agent-resume') {
        window.location.href = '/llm-agent-resume.html';
        return;
    }

    // 如果是简历匹配器，跳转到专门的页面
    if (productId === 'resume-matcher-agent-cn') {
        window.location.href = '/resume-matcher-agent-cn.html';
        return;
    }

    // 如果是Facebook广告分析器，跳转到专门的页面
    if (productId === 'facebook-ads-analyzer') {
        window.location.href = '/facebook-ads-analyzer.html';
        return;
    }

    // 如果是百炼AI聊天框，跳转到专门的页面
    if (productId === 'bailian-ai-chatbox') {
        window.location.href = '/bailian-ai-chatbox.html';
        return;
    }

    // 如果是Claude Code/Codex/Workbuddy 股票深度研究代理，跳转到专门的页面
    if (productId === 'claude-code-stock-deep-research-agent') {
        window.location.href = '/claude-code-stock-deep-research-agent.html';
        return;
    }

    // 如果是小红书商业创意验证器，跳转到专门的页面
    if (productId === 'xhs-business-idea-validator') {
        window.location.href = '/xhs-business-idea-validator.html';
        return;
    }

    // 如果是Claude数据分析终极版，跳转到专门的页面
    if (productId === 'claude-data-analysis-ultra') {
        window.location.href = '/claude-data-analysis-ultra.html';
        return;
    }

    // 如果是Claude Code/Codex/Workbuddy  Deep Research，跳转到专门的页面
    if (productId === 'claude-code-deep-research') {
        window.location.href = '/claude-code-deep-research.html';
        return;
    }

    // 如果是Simple Claude Deep Research Agent，跳转到专门的页面
    if (productId === 'simple-claude-deep-research-agent') {
        window.location.href = '/simple-claude-deep-research-agent.html';
        return;
    }

    // 如果是Reddit Business Idea Validator，跳转到专门的页面
    if (productId === 'reddit-business-idea-validator') {
        window.location.href = '/reddit-business-idea-validator.html';
        return;
    }

    // 如果是TikHub API Helper，跳转到专门的页面
    if (productId === 'tikhub-api-skill') {
        window.location.href = '/tikhub-api-skill.html';
        return;
    }

    // 如果是AI Prompt Chat，跳转到专门的页面
    if (productId === 'prompt-chat') {
        window.location.href = '/prompt-chat.html';
        return;
    }

    // 如果是Skill Ten - Prompt Generator，跳转到专门的页面
    if (productId === 'skill-ten-prompt-generator') {
        window.location.href = '/skill-ten-prompt-generator.html';
        return;
    }

    // 如果是社媒调研智能体，跳转到专门的页面
    if (productId === 'social-research-agent') {
        window.location.href = '/social-research-agent.html';
        return;
    }

    // 如果是Bright Data深度调研工具，跳转到专门的页面
    if (productId === 'bright-data-mcp-research') {
        window.location.href = '/bright-data-mcp-research.html';
        return;
    }

    // 如果是市场洞察Claude技能，跳转到专门的页面
    if (productId === 'market-insight-claude-skill') {
        window.location.href = '/market-insight-claude-skill.html';
        return;
    }

    // 如果是Exa企业与市场研究工具，跳转到专门的页面
    if (productId === 'exa-research-mcp-skill') {
        window.location.href = '/exa-research-mcp-skill.html';
        return;
    }

    // 如果是Monica CRM Claude技能，跳转到专门的页面
    if (productId === 'monica-crm-claude-skill') {
        window.location.href = '/monica-crm-claude-skill.html';
        return;
    }

    // 如果是SeekMoney AI，跳转到专门的页面
    if (productId === 'seekmoney-ai') {
        window.location.href = '/seekmoney-ai.html';
        return;
    }

    // 如果是Seedance 2.0 分镜提示词助手，跳转到外部网站
    if (productId === 'seedance-prompt-chat') {
        window.open(product.externalUrl || 'https://liang.348349.xyz/seedance-prompt-chat', '_blank');
        return;
    }

    // 如果是Seedance2 Storyboard Generator，跳转到专门的页面
    if (productId === 'seedance2-storyboard-generator') {
        window.location.href = '/seedance2-storyboard-generator.html';
        return;
    }

    // 如果是AI乐高积木拼搭手册，跳转到外部网站
    if (productId === 'lego-ai-handbook') {
        window.open(product.externalUrl || 'https://chat.348349.xyz/centered-chat', '_blank');
        return;
    }

    // 如果是AI拼豆底稿生成器，跳转到专门的页面
    if (productId === 'perler-beads-ai') {
        window.location.href = '/perler-beads-ai.html';
        return;
    }

    // 如果是亚马逊选品全维度分析工具，跳转到专门的页面
    if (productId === 'amazon-sorftime-research') {
        window.location.href = '/amazon-sorftime-research.html';
        return;
    }

    // 如果是DeepAgents Framework Skill，跳转到专门的页面
    if (productId === 'do-deepagents-skill') {
        window.location.href = '/do-deepagents-skill.html';
        return;
    }

    // 新增项目跳转
    const newProductPages = {
        'simple-agentic-stack': 'simple-agentic-stack.html',
        'skill-kefu': 'skill-kefu.html',
        'ecom-details-image': 'ecom-details-image.html',
        'multimodal-rag': 'multimodal-rag.html',
        'geo-content-optimizer': 'geo-content-optimizer.html',
        'hyperframes-fix': 'hyperframes-fix.html',
        'fashion-ai': 'fashion-ai.html',
        'llm-wiki': 'llm-wiki.html',
        'llm-wiki-agentic-rag': 'llm-wiki-agentic-rag.html',
        'legowiki': 'legowiki.html',
        'brick-mosaic': 'brick-mosaic.html',
        'amazon-skills-liang': 'amazon-skills-liang.html',
        'perler-beads-applet': 'perler-beads-applet.html',
        'sprite-generator': 'sprite-generator.html',
        'godogen': 'godogen.html',
        'lark-workflow': 'lark-workflow.html',
        'kj-llm-wiki': 'kj-llm-wiki.html',
        'dingtalk-workflow': 'dingtalk-workflow.html',
        'wecomcli-crm': 'wecomcli-crm.html',
        'fetch-everything': 'fetch-everything.html',
        'sif-amazon-research': 'sif-amazon-research.html',
        'flue-framework-skill': 'flue-framework-skill.html',
        'claudesdk-skill': 'claudesdk-skill.html',
        'claudesdk-ecom-image-chat': 'claudesdk-ecom-image-chat.html',
        'ecom-details-image-ui': 'ecom-details-image-ui.html',
        'ai-investor': 'ai-investor.html',
        'weekend-city-trip': 'weekend-city-trip.html',
        'amazon-listing-alexa-optimizer': 'amazon-listing-alexa-optimizer.html',
        'geolook': 'geolook.html',
        'podcast-shorts-remotion': 'podcast-shorts-remotion.html',
        'story-handdrawn-remotion': 'story-handdrawn-remotion.html',
        'wechat-article-remotion': 'wechat-article-remotion.html',
        'geometry-math-proof-remotion': 'geometry-math-proof-remotion.html',
        'paper-cutout-remotion': 'paper-cutout-remotion.html',
        'edulab': 'edulab.html',
        'apiz-skill': 'apiz-skill.html',
        'staticshield-skill': 'staticshield-skill.html',
        'geogebra-webchat': 'geogebra-webchat.html',
        'textbooks': 'textbooks.html',
        'video-skills-toolkit': 'video-skills-toolkit.html',
        'course-site-skill': 'course-site-skill.html',
        'stem-illustration-skill': 'stem-illustration-skill.html',
        'fastmoss-rpa-skills': 'fastmoss-rpa-skills.html',
        'i18n-helper-skills': 'i18n-helper-skills.html',
        'liurun-bookwriter-skills': 'liurun-bookwriter-skills.html',
        'sellersprite-rpa-skills': 'sellersprite-rpa-skills.html',
        'sorftime-rpa-skills': 'sorftime-rpa-skills.html',
        'seedance-prompt-ads': 'seedance-prompt-ads.html',
        'lego-ai-handbook': 'lego-ai-handbook.html',
        'story-handdrawn-video': 'story-handdrawn-video.html',
        'perler-beads-skill': 'perler-beads-skill.html',
        'boardgame-io-skill': 'boardgame-io-skill.html',
        'resume-matcher-skill': 'resume-matcher-skill.html',
        'xhs-business-validator-skill': 'xhs-business-validator-skill.html',
        'deepseek-v4-flash-vision-video-rag': 'deepseek-v4-flash-vision-video-rag.html',
        'smy-seedance-storyboard': 'smy-seedance-storyboard.html',
        'ecom-video-seedance-prompt': 'ecom-video-seedance-prompt.html',
        'math-concept-film': 'math-concept-film.html',
        'glm-5.3-flash-vision-rag': 'glm-5.3-flash-vision-rag.html',
        'deepseek-v4-flash-vision-rag': 'deepseek-v4-flash-vision-rag.html',
        'dsh-plugin-developer-skill': 'dsh-plugin-developer-skill.html',
        'seekword': 'seekword.html',
        'whiteboard-explainer': 'whiteboard-explainer.html'
    };

    if (newProductPages[productId]) {
        window.location.href = '/' + newProductPages[productId];
        return;
    }

    // 对于其他产品，显示开发中提示
    alert(`正在启动 ${product.name}...\n\n功能开发中，敬请期待！`);

    // 关闭模态框
    document.querySelector('.product-modal')?.remove();
    document.body.style.overflow = '';
}

// 导航设置
function setupNavigation() {
    // 高亮当前导航项
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    function highlightNav() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav();
}

// 移动端菜单
function setupMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');

        // 动画汉堡菜单
        const bars = this.querySelectorAll('.bar');
        if (navMenu.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // 点击链接后关闭菜单
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const bars = navToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });
}

// 平滑滚动
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 联系表单
function setupContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        // 验证表单数据
        if (!data.name || !data.email || !data.message) {
            alert('请填写所有必填字段');
            return;
        }

        // 验证邮箱格式
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('请输入有效的邮箱地址');
            return;
        }

        // 构建Server酱推送内容
        const shortTitle = `${data.name}：${data.email}`;
        const longContent = `姓名：${data.name}\n邮箱：${data.email}\n消息：${data.message}`;

        // 发送到Server酱
        sendToServerChan(shortTitle, longContent, data);
    });
}

// 发送消息到Server酱
async function sendToServerChan(shortTitle, longContent, formData) {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = '发送中...';
    submitBtn.disabled = true;

    try {
        // 注意：这里使用测试URL，实际使用时请替换为您的Server酱 Key
        // 测试Key：SCT234551TNJnEupFOBpL4SSKv74ibkqeR
        const serverChanUrl = `https://sctapi.ftqq.com/SCT234551TNJnEupFOBpL4SSKv74ibkqeR.send`;

        const params = new URLSearchParams();
        params.append('title', shortTitle);
        params.append('desp', longContent);

        const response = await fetch(`${serverChanUrl}?${params.toString()}`, {
            method: 'GET',
            mode: 'no-cors' // 由于跨域限制，使用no-cors模式
        });

        // 由于使用no-cors模式，我们无法直接读取响应状态
        // 但Server酱通常会成功发送

        alert(`消息已成功发送！我们会尽快回复您。`);
        document.getElementById('contactForm').reset();

    } catch (error) {
        console.error('发送失败:', error);

        // 如果Server酱发送失败，显示备用提示
        alert(`消息提交成功！我们会尽快回复您。\n\n姓名：${formData.name}\n邮箱：${formData.email}`);

        // 也可以选择重定向到邮箱客户端
        // const mailtoUrl = `mailto:your-email@example.com?subject=来自网站的联系消息&body=${encodeURIComponent(longContent)}`;
        // window.open(mailtoUrl);

    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// 动画效果
function setupAnimations() {
    // 滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    document.querySelectorAll('.product-card, .feature-card, .stat-card, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Hero动画
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
}

// 添加导航项活动状态样式
const activeNavStyle = document.createElement('style');
activeNavStyle.textContent = `
    .nav-link.active {
        color: var(--primary-color) !important;
    }
    .nav-link.active::after {
        transform: scaleX(1) !important;
    }
`;
document.head.appendChild(activeNavStyle);
// ===== 全局悬浮二维码挂件 =====
(function () {
    function initQRWidget() {
        if (document.getElementById('qrFloat')) return;

        const panel = document.createElement('div');
        panel.className = 'qr-panel';
        panel.id = 'qrPanel';
        panel.innerHTML = `
            <button class="qr-close" id="qrClose" aria-label="关闭">&times;</button>
            <div class="qr-item">
                <img src="./me.jpg" alt="扫码加微信" loading="lazy">
                <div class="qr-item-title">扫码加微信</div>
                <div class="qr-item-desc">一对一咨询交流</div>
            </div>
            <div class="qr-item">
                <img src="./donation-qr.jpg" alt="赞赏支持" loading="lazy">
                <div class="qr-item-title">赞赏支持</div>
                <div class="qr-item-desc">请作者喝杯咖啡</div>
            </div>
        `;

        const btn = document.createElement('button');
        btn.className = 'qr-float';
        btn.id = 'qrFloat';
        btn.setAttribute('aria-label', '扫码联系');
        btn.innerHTML = '📱';

        document.body.appendChild(panel);
        document.body.appendChild(btn);

        btn.addEventListener('click', () => panel.classList.toggle('qr-open'));
        document.getElementById('qrClose').addEventListener('click', () => panel.classList.remove('qr-open'));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initQRWidget);
    } else {
        initQRWidget();
    }
})();
