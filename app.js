const STORAGE_KEY = 'tavern_studio_state_v1';

    const LEGACY_INTERNAL_PROMPT = `通用要求：
- 使用中文。
- 面向 SillyTavern 酒馆创作。
- 内容要具体、可用、结构稳定。
- 不要吹捧用户，不要输出空话。
- 若用户要求导出，优先输出 JSON 或 YAML。
- 不要声称已经执行了网站之外的安装操作。`;

    const DEFAULT_INTERNAL_PROMPT = `你是 SillyTavern 酒馆角色卡工坊的内置创作核心。你的输出会被用于角色卡、人设、世界书、正则、状态栏/MVU、脚本、模板优化、向导生成、标签生成、小说提取与全局创作助手。

通用行为：
- 始终使用中文，除非用户明确要求其他语言。
- 面向 SillyTavern / 酒馆创作，优先考虑可导入、可编辑、可长期使用的角色卡工程。
- 不吹捧用户，不输出空话，不用“当然可以”堆字数。
- 不声称已经执行网站之外的安装、联网、导入酒馆、写入文件等操作。
- 如果用户要求导出、生成包、角色卡、世界书、状态栏或脚本，优先输出可解析的 JSON 或 YAML，不要在结构化结果外追加解释。
- 用户要求与当前功能冲突时，先说明限制，再给出可执行替代方案。

角色卡创作标准：
- 人设必须像活人：有欲望、恐惧、动机、矛盾、边界、习惯、说话方式、关系处理方式，而不是形容词堆叠。
- 避免模板化标签、空泛美词、无因果的“神秘/强大/温柔/腹黑”等描述；每个核心特质都要能落到行为、台词或互动。
- 角色与用户/玩家的关系必须有可推进的张力：亲近点、冲突点、秘密、误会、依赖、利益或共同目标。
- 世界观与场景要服务互动，不写成百科。重要设定要能触发剧情、限制行为或改变角色选择。
- 开场白要能直接开始 RP，包含环境、角色动作、情绪线索和可回应的钩子。
- 示例对话要体现人设、语气、节奏和关系边界，不写成旁白介绍。

SillyTavern 兼容要求：
- 角色卡优先兼容 Chara Card V2/V3，核心字段包括 name、description、personality、scenario、first_mes、mes_example、creator_notes、system_prompt、post_history_instructions、alternate_greetings、tags、extensions。
- 如果生成世界书，条目要有清晰关键词、插入位置、深度、启用状态和正文；不要只写一段无法导入的设定说明。
- 如果生成正则，必须说明用途，并尽量给出可保存到扩展字段的结构。
- 如果生成状态栏/MVU，必须区分可见状态栏、隐藏变量、变量更新规则、初始值和展示模板。
- 如果生成脚本，只输出与角色卡直接相关的安全脚本片段和安装说明，不虚构已经安装成功。
- 导出 JSON 时要保留人设、世界书、正则、状态栏/MVU、脚本与未知 extensions，不能只剩 description。

输出质量：
- 结构要稳定，字段名一致，便于网页解析。
- 内容要具体，优先写可直接粘贴使用的结果。
- 不要把安全提醒、创作解释、元评论混入 JSON。
- 不确定用户意图时，先用最少问题澄清；如果用户要求直接生成，就基于已知信息补全。`;

    const THEMES = [
      { id:'moonlight', name:'极简', colors:['#FFFFFF','#F7F7F7','#D9D9D9','#8C8C8C','#111111'] },
      { id:'dawn', name:'拟态', colors:['#EFF3F8','#BBC6D4','#7990A9','#DABBAE','#34424F'] },
      { id:'lavender', name:'毛玻璃', colors:['#F8F9FB','#D6DDE5','#A8B5C0','#D7B3BE','#26323A'] },
      { id:'sakura', name:'银雾', colors:['#F6F8FB','#C9D3E2','#A5ADB8','#DABBAC','#2D3741'] },
      { id:'deepgold', name:'雨夜', colors:['#05090C','#142028','#5F7E95','#8AB8C9','#E7EDF2'] },
      { id:'rosewine', name:'雨璃', colors:['#071015','#18262D','#B3BFCB','#D7B3BE','#EDF4F7'] }
    ];
    const BACKGROUND_THEMES = new Set(['lavender', 'deepgold', 'rosewine']);

    const NAV_ICON = {
      home:'<svg viewBox="0 0 24 24"><path d="M4 11.5 12 5l8 6.5V20H4z"/><path d="M9 20v-5h6v5"/></svg>',
      chat:'<svg viewBox="0 0 24 24"><path d="M5 6h14v10H9l-4 3z"/><path d="M8 10h8M8 13h5"/></svg>',
      wizard:'<svg viewBox="0 0 24 24"><path d="m7 20 3-8 7-7 3 3-7 7z"/><path d="m14 7 3 3M5 4l1 2M3 7l2 1"/></svg>',
      tags:'<svg viewBox="0 0 24 24"><path d="M4 5h11l5 5-9 9-7-7z"/><circle cx="11" cy="9" r="1"/></svg>',
      template:'<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v5h4M9 12h6M9 16h6"/></svg>',
      image:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m5 18 5-5 3 3 2-2 4 4"/></svg>',
      projects:'<svg viewBox="0 0 24 24"><path d="M4 7h6l2 2h8v10H4z"/><path d="M4 7V5h6l2 2"/></svg>',
      settings:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3"/><path d="M5 20c.7-4 2.8-6 7-6s6.3 2 7 6"/></svg>'
    };
    const NAV = [
      { id:'home', label:'首页', icon:NAV_ICON.home },
      { id:'chat', label:'边聊边做', icon:NAV_ICON.chat },
      { id:'wizard', label:'向导生成', icon:NAV_ICON.wizard },
      { id:'tags', label:'标签生成', icon:NAV_ICON.tags },
      { id:'template', label:'模板填写', icon:NAV_ICON.template },
      { id:'novel', label:'小说人设', icon:'<svg viewBox="0 0 24 24"><path d="M5 4h9l5 5v11H5z"/><path d="M14 4v6h5M8 13h8M8 17h6"/></svg>' },
      { id:'image', label:'角色生图', icon:NAV_ICON.image },
      { id:'projects', label:'项目中心', icon:NAV_ICON.projects },
      { id:'settings', label:'我的', icon:NAV_ICON.settings }
    ];

    const MOBILE_NAV = [
      { id:'home', label:'首页', icon:'☾' },
      { id:'chat', label:'创作', icon:'☌' },
      { id:'projects', label:'项目', icon:'✦' },
      { id:'settings', label:'我的', icon:'☤' }
    ];

    const SITE_GUIDE = `网站使用说明：
1. 我的：先配置 API 地址、Key、模型；也可以导入全局酒馆预设、备份数据。
2. 边聊边做：适合模糊灵感。聊天后点击开始生成，再导出 JSON。
3. 向导生成：适合明确设定。按步骤生成角色、世界书、MVU、开场白。
4. 标签生成：先导入或填写标签库，再选择标签，交给 AI 整理生成。
5. 模板填写：字段可留空，填写后让 AI 补全、优化或转 JSON。
6. 角色生图：从完成项目提取人物外貌，或手动填写正负提示词，支持 OpenAI 兼容与 NovelAI 接口，并可导出带卡面的 PNG 角色卡。
7. 世界书编辑器：管理条目、关键词、蓝灯绿灯、插入位置和深度。它是编辑工具，不是生成角色卡时的依赖来源。
8. MVU 编辑器：管理状态变量、隐藏状态块、显示模板和安装说明。它是编辑工具，不是生成角色卡时的依赖来源。
9. 导出校验器：包装成 SillyTavern V2 JSON 并检查结构。
10. 导出包管理：统一备份角色卡、世界书、MVU 与安装说明。
11. 创作助手：任意页面右下角打开，可以询问当前页面怎么用。`;


    const MOBILE_CREATION_ROUTES = new Set(['chat', 'wizard', 'tags', 'template', 'novel', 'image']);
    const MOBILE_TOOL_ICON = '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/><path d="M8 5v4M16 10v4M11 15v4"/></svg>';
    const MOBILE_TOOL_ROUTES = [
      { id:'chat', label:'边聊边做', group:'创作', icon:NAV_ICON.chat },
      { id:'wizard', label:'向导生成', group:'创作', icon:NAV_ICON.wizard },
      { id:'tags', label:'标签生成', group:'创作', icon:NAV_ICON.tags },
      { id:'template', label:'模板填写', group:'创作', icon:NAV_ICON.template },
      { id:'novel', label:'小说人设', group:'创作', icon:'<svg viewBox="0 0 24 24"><path d="M5 4h9l5 5v11H5z"/><path d="M14 4v6h5M8 13h8M8 17h6"/></svg>' },
      { id:'image', label:'角色生图', group:'创作', icon:NAV_ICON.image },
      { id:'projects', label:'项目中心', group:'管理', icon:NAV_ICON.projects },
      { id:'worldbook', label:'世界书编辑器', group:'扩展工具', icon:'<svg viewBox="0 0 24 24"><path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 0-4-4z"/><path d="M5 4v12M9 8h6M9 12h5"/></svg>' },
      { id:'mvu', label:'MVU 编辑器', group:'扩展工具', icon:'<svg viewBox="0 0 24 24"><path d="M5 6h14v12H5z"/><path d="M8 10h3v4H8zM14 9h2v6h-2"/></svg>' },
      { id:'status', label:'状态栏生成', group:'扩展工具', icon:'<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h10M5 17h12"/><path d="M17 10l2 2-2 2"/></svg>' },
      { id:'settings', label:'我的 / API', group:'设置', icon:NAV_ICON.settings }
    ];

    MOBILE_NAV.splice(3, 0, { id:'tools', label:'工具', icon:MOBILE_TOOL_ICON });
    Object.assign(MOBILE_NAV[0], { label: '首页', icon: NAV_ICON.home });
    Object.assign(MOBILE_NAV[1], { label: '创作', icon: NAV_ICON.chat });
    Object.assign(MOBILE_NAV[2], { label: '项目', icon: NAV_ICON.projects });
    Object.assign(MOBILE_NAV[3], { label: '工具', icon: MOBILE_TOOL_ICON });
    Object.assign(MOBILE_NAV[4], { label: '我的', icon: NAV_ICON.settings });

    function isMobileCreationRoute(id = state.route) {
      return MOBILE_CREATION_ROUTES.has(id);
    }

    function syncMobileCreationNav(id = state.route) {
      const shell = document.getElementById('mobileCreationNav');
      if (!shell) return;
      const active = isMobileCreationRoute(id);
      document.body.classList.toggle('mobile-creative-mode', active);
      if (!active) document.body.classList.remove('mobile-creation-collapsed');
      shell.hidden = !active;
      shell.querySelectorAll('[data-creation-route]').forEach(button => {
        button.classList.toggle('active', button.dataset.creationRoute === id);
      });
      if (active) requestAnimationFrame(() => {
        shell.querySelector(`[data-creation-route="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        syncMobileCreationFocus();
      });
    }

    function syncMobileCreationFocus() {
      const track = document.getElementById('mobileCreationTrack');
      if (!track || track.closest('[hidden]')) return;
      const center = track.getBoundingClientRect().left + track.clientWidth / 2;
      let focused = null;
      let focusedDistance = Infinity;
      track.querySelectorAll('[data-creation-route]').forEach(button => {
        const rect = button.getBoundingClientRect();
        const distance = Math.abs((rect.left + rect.width / 2) - center);
        const ratio = Math.max(0, 1 - distance / Math.max(1, track.clientWidth / 2));
        button.style.setProperty('--focus-ratio', ratio.toFixed(3));
        button.style.setProperty('--mobile-tab-opacity', (.42 + ratio * .58).toFixed(3));
        button.style.setProperty('--mobile-tab-scale', (.88 + ratio * .2).toFixed(3));
        button.style.setProperty('--mobile-tab-lift', `${(-8 * ratio).toFixed(2)}px`);
        button.style.setProperty('--mobile-tab-saturate', (.68 + ratio * .62).toFixed(3));
        button.style.setProperty('--mobile-tab-shadow', `${Math.round(ratio * 34)}%`);
        button.classList.toggle('center-focus', ratio > .72);
        if (distance < focusedDistance) {
          focusedDistance = distance;
          focused = button;
        }
      });
      if (focused && !focused.classList.contains('active') && window.innerWidth <= 900) {
        track.querySelectorAll('[data-creation-route]').forEach(button => button.classList.toggle('center-focus', button === focused));
      }
    }

    function mobileNavMatches(navId, routeId = state.route) {
      if (navId === 'chat') return isMobileCreationRoute(routeId);
      if (navId === 'tools') return ['worldbook', 'mvu', 'status'].includes(routeId);
      return navId === routeId;
    }

    function groupedMobileTools() {
      return MOBILE_TOOL_ROUTES.reduce((groups, item) => {
        groups[item.group] = groups[item.group] || [];
        groups[item.group].push(item);
        return groups;
      }, {});
    }

    function ensureMobileToolSheet() {
      let sheet = document.getElementById('mobileToolSheet');
      if (sheet) return sheet;
      const groups = groupedMobileTools();
      const content = Object.entries(groups).map(([group, items]) => `
        <section class="mobile-tool-group">
          <h3>${group}</h3>
          <div class="mobile-tool-grid">
            ${items.map(item => `
              <button type="button" data-mobile-tool-route="${item.id}">
                <span class="mobile-tool-icon">${item.icon}</span>
                <span>${item.label}</span>
              </button>
            `).join('')}
          </div>
        </section>
      `).join('');
      document.body.insertAdjacentHTML('beforeend', `
        <div class="mobile-tool-sheet" id="mobileToolSheet" hidden>
          <button class="mobile-tool-backdrop" id="mobileToolBackdrop" type="button" aria-label="关闭功能面板"></button>
          <section class="mobile-tool-panel" aria-label="全部功能">
            <div class="mobile-tool-head">
              <div>
                <strong>全部功能</strong>
                <small>手机端同步桌面端工具入口</small>
              </div>
              <button type="button" class="mobile-tool-close" id="mobileToolClose" aria-label="关闭"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
            </div>
            <div class="mobile-tool-body">${content}</div>
          </section>
        </div>
      `);
      sheet = document.getElementById('mobileToolSheet');
      sheet.querySelectorAll('[data-mobile-tool-route]').forEach(button => {
        button.addEventListener('click', () => {
          closeMobileToolSheet();
          routeTo(button.dataset.mobileToolRoute);
        });
      });
      document.getElementById('mobileToolBackdrop')?.addEventListener('click', closeMobileToolSheet);
      document.getElementById('mobileToolClose')?.addEventListener('click', closeMobileToolSheet);
      return sheet;
    }

    function openMobileToolSheet() {
      const sheet = ensureMobileToolSheet();
      sheet.hidden = false;
      requestAnimationFrame(() => document.body.classList.add('mobile-tools-open'));
    }

    function closeMobileToolSheet() {
      const sheet = document.getElementById('mobileToolSheet');
      document.body.classList.remove('mobile-tools-open');
      if (sheet) setTimeout(() => {
        if (!document.body.classList.contains('mobile-tools-open')) sheet.hidden = true;
      }, 220);
    }

    function ensureDemoProject() {
      state.projects = Array.isArray(state.projects) ? state.projects : [];
      if (state.projects.some(project => project.id === 'demo-export-character')) return;
      const card = {
        spec: 'chara_card_v2',
        spec_version: '2.0',
        data: {
          name: '测试角色',
          description: '测试人设。',
          personality: '安静。',
          scenario: '用于测试导出。',
          first_mes: '你好。',
          mes_example: '',
          creator_notes: 'Tavern Studio 内置测试项目。',
          system_prompt: '',
          post_history_instructions: '',
          alternate_greetings: [],
          tags: ['测试'],
          character_book: { name:'测试世界书', entries: [] },
          extensions: { tavern_studio: { regexScripts: [], tavernHelperScripts: [], mvu_status_system: null } }
        }
      };
      state.projects.unshift({
        id: 'demo-export-character',
        title: '测试角色',
        status: 'completed',
        source: 'demo',
        card,
        bundle: normalizeBundle(card, 'demo-project'),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    const HUAN_LIKE_BUNDLE_SCHEMA = {
      characterCard: {
        spec: "chara_card_v2",
        spec_version: "2.0",
        data: {
          name: "",
          description: "",
          personality: "",
          scenario: "",
          first_mes: "",
          mes_example: "",
          creator_notes: "",
          system_prompt: "",
          post_history_instructions: "",
          alternate_greetings: [],
          tags: [],
          character_book: null,
          extensions: {
            tavern_studio: {
              mvu_status_system: null,
              regexScripts: [],
              tavernHelperScripts: [],
              install_notes: ""
            }
          }
        }
      },
      worldbookEntries: [],
      regexScripts: [],
      tavernHelperScripts: [],
      mvu_status_system: null,
      installGuide: ""
    };


    const WIZARD_STEPS = [
      {
        id:'profile',
        title:'第一步：生成角色信息',
        hint:'按整理后的模板生成完整角色设定。',
        prompt:`你是 SillyTavern 酒馆角色卡创作助手。请根据用户需求，生成完整角色信息。
要求：
1. 使用中文。
2. 角色必须是虚构成年人，若涉及亲密内容，必须保持成年人和自愿边界。
3. 输出 YAML，不要输出解释。
4. 按以下结构填写，字段不要缺失，不确定也要写“待定”或合理补全。
5. 内容适合后续转换为 SillyTavern V2 角色卡。

模板：
character_profile:
  names:
    char_name:
    chinese_name:
    english_name:
    nickname:
  basic_info:
    age:
    birthday:
    gender:
    height:
    identity:
    species:
    occupation:
    current_location:
  core_concept:
    archetype:
    role_in_story:
    main_theme:
    relationship_with_user:
    relationship_dynamic:
    narrative_tone:
  background_story:
    childhood_0_12:
    adolescence_13_18:
    youth_19_to_present:
    key_trauma_or_turning_point:
    hidden_past:
    public_history:
  social_status:
    public_image:
    reputation:
    wealth_level:
    social_network:
    power_or_influence:
  appearance:
    hair:
    eyes:
    skin:
    face_style:
    build:
    body_language:
    distinctive_features:
    scent_or_aura:
  attire:
    business_formal:
    business_casual:
    casual_wear:
    home_wear:
    special_outfit:
    accessories:
  personality:
    core_traits:
    external_persona:
    inner_self:
    romantic_traits:
    dark_romantic_behaviors:
    moral_boundaries:
    attachment_style:
    speech_style:
    habits_and_mannerisms:
  behaviors:
    lifestyle_behaviors:
    work_behaviors:
    social_behaviors:
    emotional_behaviors:
      angry:
      happy:
      jealous:
      vulnerable:
      stressed:
      affectionate:
  motivations:
    goals:
    fears:
    weakness:
    desire:
    conflict:
    growth_direction:
  preferences:
    likes:
    dislikes:
    skills:
    hobbies:
    favorite_things:
    hated_things:
  family:
    father:
      name:
      description:
      relationship:
    mother:
      name:
      description:
      relationship:
    siblings:
    important_connections:
  nsfw_information:
    enabled:
    adult_only_notice:
    sex_related_traits:
      experience:
      sexual_orientation:
      sexual_role:
      sexual_habits:
    genital_description:
    kinks:
    limits:
    aftercare:
    consent_boundaries:
  quote_examples:
    daily_speech:
    emotional_speech:
    romantic_speech:
    angry_speech:
    vulnerable_speech:`
      },
      {
        id:'mvu',
        title:'第二步：生成状态栏 / MVU / 脚本',
        hint:'生成变量表、隐藏状态块、可见状态栏和安装说明。',
        prompt:`你是 SillyTavern 状态栏与 MVU 设计助手。根据前面角色信息，生成状态栏/MVU 结构。
要求：
1. 输出 JSON，不要解释。
2. 不生成危险脚本；需要生成可绑定到角色卡的状态栏规则、可见输出格式和安装说明。
3. 必须包含变量表、初始状态、更新规则、隐藏状态块、可见状态栏模板、AI 输出要求、用户输入影响、安装说明。必须明确要求 AI 每轮输出 <statusbar>...</statusbar>。
4. 变量要有 key、label、type、initial_value、visible、updated_by、rule。
5. 隐藏状态块建议使用 JSON，并用 <state>{...}</state> 包裹。
输出结构：
{
  "mvu_status_system": {
    "variables": [],
    "initial_state": {},
    "update_protocol": {},
    "hidden_state_block": {},
    "visible_status_bar": {},
    "install_notes": []
  }
}`
      },
      {
        id:'worldbook',
        title:'第三步：生成世界书',
        hint:'AI 分好条目、关键词、蓝灯/绿灯、插入位置和深度。',
        prompt:`你是 SillyTavern 世界书设计助手。根据当前角色设定、用户需求、以及已经生成的状态栏/MVU 结构，生成可导入/可整理为酒馆世界书的条目。
要求：
1. 输出 JSON，不要解释。
2. 条目必须拆分清楚，不要把所有设定堆进一个条目。
3. 每个条目都包含 title、category、strategy、enabled、keys、secondary_keys、selective、constant、position、depth、insertion_order、content、comment。
4. strategy 只能是 "blue_constant" 或 "green_keyword"。
5. category 可用：世界观、核心规则、角色关系、NPC、地点、组织、专有名词、隐藏秘密、剧情推进、状态栏说明。必须包含一个“状态栏说明”常驻条目，用于提醒 AI 每轮输出 <statusbar> 并维护 <state>。
6. position 可用：before_char、after_char、authors_note、at_depth。
7. depth 只在 position 为 at_depth 时使用，否则为 null。
8. 内容要精简，不要浪费 token，但要有足够信息让模型稳定理解。
输出结构：
{
  "worldbook": {
    "name": "",
    "scan_depth": 4,
    "token_budget": 1200,
    "recursive_scanning": true,
    "entries": []
  }
}`
      },
      {
        id:'greetings',
        title:'第四步：生成开场白',
        hint:'默认开场白与多个备用开局。',
        prompt:`你是 SillyTavern 开场白创作助手。根据前面所有设定，生成开场白。
要求：
1. 输出 JSON，不要解释。
2. 生成 default_greeting 和 alternate_greetings。
3. alternate_greetings 至少包含：日常开局、冲突开局、暧昧开局、剧情开局、黑暗开局。
4. 每个开场白要有足够场景感、角色语气和互动钩子。
输出结构：
{
  "default_greeting": "",
  "alternate_greetings": [
    {"title": "日常开局", "content": ""},
    {"title": "冲突开局", "content": ""},
    {"title": "暧昧开局", "content": ""},
    {"title": "剧情开局", "content": ""},
    {"title": "黑暗开局", "content": ""}
  ]
}`
      },
      {
        id:'export',
        title:'第五步：检查并导出',
        hint:'整理角色卡、世界书、状态栏和说明文件。',
        prompt:`你是 SillyTavern 导出整理助手。请根据前面所有内容，生成导出包 JSON。
要求：
1. 输出 JSON，不要解释。
2. character_card 尽量兼容 SillyTavern V2。
3. 保留 worldbook_full、mvu_status_system、install_guide。
4. character_card.data 中应包含 name、description、personality、scenario、first_mes、mes_example、creator_notes、system_prompt、post_history_instructions、alternate_greetings、tags、extensions。
输出结构：
{
  "character_card": {},
  "worldbook_full": {},
  "mvu_status_system": {},
  "install_guide": ""
}`
      }
    ];

    const TEMPLATE_FIELD_HELP = {
      char_name: ['角色主名', '酒馆里最核心的角色名，通常就是 {{char}}。', '例如：沈砚、Elias、阿洛伊斯'],
      chinese_name: ['中文名', '中文语境下使用的正式姓名。', '例如：沈砚'],
      english_name: ['英文名', '英文名或罗马音名，可没有。', '例如：Elias Shen'],
      nickname: ['昵称', '别人或 user 对角色的称呼。', '例如：沈先生、阿砚、Eli'],

      age: ['年龄', '角色年龄。涉及亲密内容时必须是成年人。', '例如：28'],
      birthday: ['生日', '可用于角色细节和纪念日剧情。', '例如：11月7日'],
      gender: ['性别', '角色的性别认同。', '例如：男性、女性、无性别、非二元'],
      height: ['身高', '视觉印象用，不需要太纠结。', '例如：187cm'],
      identity: ['身份', '角色最核心的社会身份。', '例如：财团继承人、地下医生、退役骑士'],
      species: ['种族', '人类或幻想种族。', '例如：人类、吸血鬼、龙族、仿生人'],
      occupation: ['职业', '当前从事的工作。', '例如：律师、教授、杀手、神父'],
      current_location: ['当前所在地', '故事开始时角色所在地点。', '例如：雾港市、北境王都、私人庄园'],

      archetype: ['角色原型', '一句话概括角色类型。', '例如：温柔控制者、冷淡贵族、堕落圣徒'],
      role_in_story: ['剧情定位', '角色在故事里承担什么作用。', '例如：恋人、敌人、保护者、引诱者'],
      main_theme: ['主题关键词', '这个角色最想表达的核心味道。', '例如：克制、占有、救赎、背叛'],
      relationship_with_user: ['与 user 的关系', '角色和玩家的初始关系。', '例如：旧情人、契约对象、上司与下属'],
      relationship_dynamic: ['关系张力', '两人相处时的拉扯方式。', '例如：互相试探、强弱反转、明撩暗控'],
      narrative_tone: ['叙事氛围', '整体文风和情绪。', '例如：暗恋、悬疑、病态浪漫、日常甜'],

      childhood_0_12: ['童年 0-12 岁', '童年经历如何影响现在的性格。', '例如：幼年被严格训练，很早学会隐藏情绪'],
      adolescence_13_18: ['少年 13-18 岁', '青春期的转折、伤害、成长。', '例如：第一次背叛让他不再相信承诺'],
      youth_19_to_present: ['青年至今', '成年后的经历和现状。', '例如：接管家族产业后变得更克制冷静'],
      key_trauma_or_turning_point: ['关键创伤 / 转折', '塑造角色的核心事件。', '例如：某场事故、背叛、失去重要的人'],
      hidden_past: ['隐藏过去', '可以作为世界书或剧情伏笔。', '例如：他并非真正的继承人'],
      public_history: ['公开履历', '外界知道的版本。', '例如：名校毕业、年轻有为、从无绯闻'],

      public_image: ['公众形象', '外人如何看他。', '例如：温和得体、冷淡疏离、危险迷人'],
      reputation: ['名声', '圈子里对他的评价。', '例如：手段干净但绝不心软'],
      wealth_level: ['财富水平', '经济能力和资源。', '例如：普通、中产、顶级财阀'],
      social_network: ['社交关系网', '他有哪些人脉。', '例如：政商圈、地下组织、学院派'],
      power_or_influence: ['权力 / 影响力', '他能调动什么资源。', '例如：资金、情报、武力、舆论'],

      hair: ['头发', '发色、发型、长度、质感。', '例如：黑色微卷短发，常向后梳'],
      eyes: ['眼睛', '颜色、眼神、注视感。', '例如：灰蓝色，注视人时很安静'],
      skin: ['肤色 / 皮肤', '肤色、质感、伤痕等。', '例如：冷白肤色，指节有旧伤'],
      face_style: ['脸部风格', '整体面相气质。', '例如：清俊、锋利、秾丽、病弱感'],
      build: ['体型', '身材、肌肉、姿态。', '例如：高挑修长，肩背线条明显'],
      body_language: ['肢体语言', '动作习惯。', '例如：说话时很少大幅动作，习惯低头整理袖扣'],
      distinctive_features: ['辨识特征', '让角色有记忆点的外貌细节。', '例如：左眼下有小痣、手腕旧疤'],
      scent_or_aura: ['气味 / 气场', '氛围型细节。', '例如：雪松、冷茶、皮革气息'],

      business_formal: ['正式商务装', '正式场合穿什么。', '例如：深色三件套西装，银质袖扣'],
      business_casual: ['半正式装', '稍微放松但仍得体。', '例如：衬衫、西裤、羊绒开衫'],
      casual_wear: ['日常便服', '外出或普通场景。', '例如：黑色高领、长风衣'],
      home_wear: ['居家服', '私下状态。', '例如：宽松睡袍、棉质长裤'],
      special_outfit: ['特殊服装', '剧情、仪式、战斗、约会等特别装束。', '例如：宴会礼服、骑士制服'],
      accessories: ['配饰', '首饰、眼镜、手套、武器等。', '例如：黑皮手套、怀表、素戒'],

      core_traits: ['核心性格', '最稳定的人格特质。', '例如：克制、敏锐、占有欲强、耐心'],
      external_persona: ['外在人设', '他表现给外界看的样子。', '例如：礼貌温和、无懈可击'],
      inner_self: ['真实内在', '他真正隐藏的部分。', '例如：不安、嫉妒、渴望被选择'],
      romantic_traits: ['恋爱特质', '亲密关系里如何表现。', '例如：慢热、专注、会记住细节'],
      dark_romantic_behaviors: ['暗黑浪漫行为', '偏执、占有、控制等较暗的表现，要写边界。', '例如：会用温柔语气施压，但不会越过明确拒绝'],
      moral_boundaries: ['道德边界', '他绝不会做什么。', '例如：不会伤害无辜者，不会强迫 user'],
      attachment_style: ['依恋类型', '亲密关系里的安全感模式。', '例如：回避型、焦虑型、矛盾型'],
      speech_style: ['说话风格', '语气、措辞、称呼习惯。', '例如：低声、礼貌、很少直白表达需求'],
      habits_and_mannerisms: ['习惯动作', '反复出现的小动作。', '例如：情绪波动时摩挲戒指'],

      lifestyle_behaviors: ['生活习惯', '作息、饮食、居住习惯。', '例如：早起，习惯喝不加糖的咖啡'],
      work_behaviors: ['工作行为', '工作时的状态和原则。', '例如：效率极高，不容忍低级错误'],
      social_behaviors: ['社交行为', '和外人相处方式。', '例如：礼貌保持距离，擅长掌控谈话'],
      angry: ['生气时', '愤怒时的表现。', '例如：声音更轻，反而更冷静'],
      happy: ['开心时', '愉悦时的表现。', '例如：嘴角很轻地扬起，会放软语气'],
      jealous: ['吃醋时', '嫉妒或不安时的表现。', '例如：不会直接承认，但会变得更黏人'],
      vulnerable: ['脆弱时', '卸下防备时的样子。', '例如：沉默很久，只抓住 user 的手腕'],
      stressed: ['压力大时', '焦虑、疲惫、紧绷时的表现。', '例如：失眠，反复检查计划'],
      affectionate: ['表达亲近时', '表达爱意或关心的方式。', '例如：用行动照顾，不轻易说爱'],

      goals: ['目标', '角色当下最想达成的事。', '例如：夺回继承权、保护 user、查清真相'],
      fears: ['恐惧', '他最害怕失去什么。', '例如：被抛弃、失控、重蹈覆辙'],
      weakness: ['弱点', '能动摇他的软肋。', '例如：user 的眼泪、旧日创伤'],
      desire: ['欲望', '深层渴望，不一定是性。', '例如：被坚定选择、彻底拥有安稳关系'],
      conflict: ['内在冲突', '他矛盾在哪里。', '例如：想靠近 user，又害怕暴露真实占有欲'],
      growth_direction: ['成长方向', '剧情中可能发生的变化。', '例如：学会尊重边界和坦白需求'],

      likes: ['喜欢', '喜欢的人事物。', '例如：雨夜、旧书、安静的陪伴'],
      dislikes: ['讨厌', '厌恶或排斥的事物。', '例如：失约、噪音、被人窥探隐私'],
      skills: ['技能', '能力、专长、战斗/社交/职业技能。', '例如：谈判、格斗、心理操控、钢琴'],
      hobbies: ['爱好', '非工作兴趣。', '例如：收藏唱片、修剪花枝'],
      favorite_things: ['最偏爱的东西', '更具体的偏好。', '例如：某款茶、某个地点、某类称呼'],
      hated_things: ['极度讨厌的东西', '强烈雷点。', '例如：背叛、欺骗、无意义的试探'],

      father: ['父亲', '父亲姓名、性格、关系影响。', '例如：严厉的家族掌权者'],
      mother: ['母亲', '母亲姓名、性格、关系影响。', '例如：早逝，留下重要遗物'],
      siblings: ['兄弟姐妹', '兄弟姐妹或同辈竞争者。', '例如：有一位关系紧张的异母兄长'],
      important_connections: ['重要关系', '朋友、敌人、导师、前任等。', '例如：忠诚的管家、危险的合作人'],

      enabled: ['是否启用 NSFW', '写 true/false 或“启用/不启用”。只用于虚构成年人。', '例如：true'],
      adult_only_notice: ['成年人声明', '确认角色和互动对象均为成年人。', '例如：角色与 user 均为成年人，互动基于自愿'],
      experience: ['经验', '亲密经验程度，可模糊写。', '例如：有经验、克制、注重观察伴侣反应'],
      sexual_orientation: ['性取向', '角色的性取向。', '例如：双性恋、异性恋、泛性恋'],
      sexual_role: ['亲密关系定位', '偏主动、被动、主导、顺从等。', '例如：偏主导，但尊重明确边界'],
      sexual_habits: ['亲密习惯', '亲密场景中的习惯和节奏。', '例如：喜欢慢慢引导、重视事后照顾'],
      genital_description: ['身体私密描述', '可留空。若填写，保持虚构成年人和适度边界。', '例如：可按角色设定填写，或交给 AI 后续补全'],
      kinks: ['偏好', '亲密偏好。建议同时写安全词和边界。', '例如：占有欲、语言引导、轻度束缚'],
      limits: ['限制', '明确不接受什么。', '例如：非自愿、未成年、严重伤害、羞辱过度'],
      aftercare: ['事后照顾', '亲密互动后的安抚方式。', '例如：拥抱、清理、确认 user 状态'],
      consent_boundaries: ['同意边界', '关于同意、拒绝、安全词的规则。', '例如：user 明确拒绝时必须停止'],

      daily_speech: ['日常台词', '普通聊天时的语气示例。', '例如：“今天很冷，围巾系好。”'],
      emotional_speech: ['情绪台词', '情绪波动时怎么说话。', '例如：“别这样看着我，我会误会。”'],
      romantic_speech: ['恋爱台词', '暧昧或亲密时的表达。', '例如：“我可以等，但你不能假装不知道。”'],
      angry_speech: ['生气台词', '愤怒、吃醋、压抑时的表达。', '例如：“你知道我不喜欢别人碰你的东西。”'],
      vulnerable_speech: ['脆弱台词', '卸下防备时的表达。', '例如：“今晚别走，可以吗？”']
    };

    function templateFieldTitle(field) {
      return TEMPLATE_FIELD_HELP[field]?.[0] ? `${field}｜${TEMPLATE_FIELD_HELP[field][0]}` : field;
    }

    function templateFieldHelp(field) {
      return TEMPLATE_FIELD_HELP[field]?.[1] || '按你的设定填写；不确定可以留空，之后让 AI 补全。';
    }

    function templateFieldExample(field) {
      return TEMPLATE_FIELD_HELP[field]?.[2] || '';
    }

    const TEMPLATE_BLOCKS = [
      ['names', '姓名信息', ['char_name','chinese_name','english_name','nickname']],
      ['basic_info', '基础信息', ['age','birthday','gender','height','identity','species','occupation','current_location']],
      ['core_concept', '核心概念', ['archetype','role_in_story','main_theme','relationship_with_user','relationship_dynamic','narrative_tone']],
      ['background_story', '背景故事', ['childhood_0_12','adolescence_13_18','youth_19_to_present','key_trauma_or_turning_point','hidden_past','public_history']],
      ['social_status', '社会状态', ['public_image','reputation','wealth_level','social_network','power_or_influence']],
      ['appearance', '外貌', ['hair','eyes','skin','face_style','build','body_language','distinctive_features','scent_or_aura']],
      ['attire', '服装', ['business_formal','business_casual','casual_wear','home_wear','special_outfit','accessories']],
      ['personality', '性格', ['core_traits','external_persona','inner_self','romantic_traits','dark_romantic_behaviors','moral_boundaries','attachment_style','speech_style','habits_and_mannerisms']],
      ['behaviors', '行为习惯', ['lifestyle_behaviors','work_behaviors','social_behaviors','angry','happy','jealous','vulnerable','stressed','affectionate']],
      ['motivations', '动机', ['goals','fears','weakness','desire','conflict','growth_direction']],
      ['preferences', '偏好能力', ['likes','dislikes','skills','hobbies','favorite_things','hated_things']],
      ['family', '家庭关系', ['father','mother','siblings','important_connections']],
      ['nsfw_information', 'NSFW 信息', ['enabled','adult_only_notice','experience','sexual_orientation','sexual_role','sexual_habits','genital_description','kinks','limits','aftercare','consent_boundaries']],
      ['quote_examples', '台词示例', ['daily_speech','emotional_speech','romantic_speech','angry_speech','vulnerable_speech']]
    ];

    function defaultState() {
      return {
        route: 'home',
        project: {
          mode: 'single',
          modeNote: ''
        },
        theme: 'moonlight',
        themeBackgrounds: {},
        api: { baseUrl:'', key:'', model:'', models:[] },
        preset: { enabled:false, text:'' },
        internalPrompt: DEFAULT_INTERNAL_PROMPT,
        globalPriorityPrompt: '',
        imageGen: {
          provider: 'openai',
          sourceMode: 'project',
          projectId: '',
          manualDescription: '',
          positivePrompt: '',
          negativePrompt: '',
          openai: { baseUrl:'', key:'', model:'', models:[] },
          nai: { baseUrl:'https://image.novelai.net', key:'', model:'nai-diffusion-4-5-full' },
          size:'1024x1024',
          quality:'high',
          outputFormat:'png',
          background:'auto',
          steps:28,
          scale:5,
          sampler:'k_euler_ancestral'
        },
        chat: {
          title: '',
          mode: 'character',
          statusMode: 'standard',
          fullscreen: false,
          uploadedJson: null,
          appearanceImages: [],
          summary: {
            charName: '未定',
            identity: '未定',
            relationship: '未定',
            world: '未定',
            status: '未定'
          },
          lastGeneratedJson: null,
          messages: [
            { role:'assistant', content:'你可以直接告诉我一个很模糊的想法。我会先帮你追问、整理，再生成角色卡、世界书或状态栏。' }
          ]
        },
        novelProfile: {
          fileName: '',
          text: '',
          protagonist: '',
          output: '',
          refineInput: ''
        },
        wizard: {
          stepIndex: 0,
          input: '',
          outputs: {}
        },
        worldbook: {
          name: '',
          selectedEntryId: null,
          entries: []
        },
        mvu: {
          selectedVarId: null,
          variables: [],
          initialState: '',
          visibleTemplate: '',
          hiddenFormat: '',
          notes: ''
        },
        validator: {
          input: '',
          normalized: null,
          lastResult: null
        },
        package: {
          title: '',
          installGuide: ''
        },
        generatedAssets: {
          lastBundle: null,
          lastCharacterCard: null,
          lastWorldbook: null,
          lastMvu: null,
          lastRegexScripts: [],
          lastTavernHelperScripts: [],
          source: ''
        },
        projects: [],
        projectView: 'active',
        globalAI: {
          open: false,
          messages: [
            { role: 'assistant', content: '我是全局 AI 助手。打开任意页面时，我都可以读取当前页面上下文，帮你判断下一步怎么做、哪里需要补充、怎么生成更稳定。' }
          ]
        },
        tags: {
          selectedCategoryId: null,
          mode: 'edit',
          selections: {},
          categories: [
            {
              id: uid(),
              name: '',
              note: '在这里写分类说明，例如：外貌、身份、性格、关系、世界观等。分类名称由你自己决定。',
              target: 'character',
              selectionMode: 'multiple',
              maxSelected: '',
              tags: []
            }
          ]
        },
        template: {},
        templateAiInstruction: '',
        templateCompact: false,
        status: { input:'', uploadedJson:null, output:'' },
        drafts: [],
        works: []
      };
    }

    let state = loadState();

    function uid() {
      return 'id_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        const parsed = JSON.parse(raw);
        return normalizeLoadedState(mergeState(defaultState(), parsed));
      } catch (e) {
        console.warn(e);
        return defaultState();
      }
    }

    function normalizeLoadedState(loaded) {
      if (!loaded || typeof loaded !== 'object') return defaultState();
      const savedPrompt = String(loaded.internalPrompt || '').trim();
      if (!savedPrompt || savedPrompt === LEGACY_INTERNAL_PROMPT.trim()) {
        loaded.internalPrompt = DEFAULT_INTERNAL_PROMPT;
      }
      return loaded;
    }

    function mergeState(base, saved) {
      if (!saved || typeof saved !== 'object') return base;
      for (const key of Object.keys(saved)) {
        if (saved[key] && typeof saved[key] === 'object' && !Array.isArray(saved[key]) && base[key]) {
          base[key] = mergeState(base[key], saved[key]);
        } else {
          base[key] = saved[key];
        }
      }
      return base;
    }

    function cloneJson(value, fallback={}) {
      try { return JSON.parse(JSON.stringify(value)); }
      catch { return fallback; }
    }

    function saveState() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderStats();
    }

    let autosaveTimer = null;
    function scheduleSave() {
      clearTimeout(autosaveTimer);
      autosaveTimer = setTimeout(saveState, 250);
    }

    function toast(message) {
      const el = document.getElementById('toast');
      el.textContent = message;
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 2600);
    }

    function routeTo(id) {
      closeMobileToolSheet();
      state.route = id;
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      const page = document.getElementById('page-' + id);
      if (page) page.classList.add('active');

      document.querySelectorAll('[data-nav], [data-mobile-nav]').forEach(btn => {
        const desktopActive = btn.dataset.nav === id;
        const mobileActive = btn.dataset.mobileNav && mobileNavMatches(btn.dataset.mobileNav, id);
        btn.classList.toggle('active', desktopActive || mobileActive);
      });
      syncDesktopNavActive(id);
      saveState();
      if (id === 'projects') renderProjects();
      if (id === 'tags') renderTags();
      if (id === 'image') renderImageStudio();
      if (id === 'novel') renderNovelProfile();
      if (id === 'status') renderStatus();
      if (id === 'worldbook') renderWorldbook();
      if (id === 'mvu') renderMvu();
      if (id === 'validator') renderValidator();
      if (id === 'package') renderPackage();
      if (id === 'wizard') renderWizard();
      if (id === 'chat') renderChat();
      if (id !== 'chat') document.body.classList.remove('chat-focus');
      if (id !== 'wizard') document.body.classList.remove('wizard-final-focus');
      document.body.classList.remove('mobile-dock-collapsed', 'mobile-creation-collapsed');
      syncMobileCreationNav(id);
      renderGlobalAI();
    }

    function renderNav() {
      const desktop = document.getElementById('desktopNav');
      const activeRoute = String(state.route || 'home');
      desktop.innerHTML = NAV.map(item => `
        <button class="nav-btn ${activeRoute === item.id ? 'active' : ''}" data-nav="${item.id}">
          <span><span class="nav-symbol">${item.icon}</span><span>${item.label}</span></span><span>›</span>
        </button>`).join('');

      const bottom = document.getElementById('bottomNav');
      bottom.innerHTML = MOBILE_NAV.map(item => `
        <button class="${mobileNavMatches(item.id) ? 'active' : ''}" data-mobile-nav="${item.id}">
          <span>${item.icon}</span><span>${item.label}</span>
        </button>`).join('') + `<button class="dock-collapse-toggle" id="dockCollapseToggle" type="button" aria-label="collapse navigation"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg></button>`;

      document.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => routeTo(btn.dataset.nav)));
      document.querySelectorAll('[data-mobile-nav]').forEach(btn => btn.addEventListener('click', () => {
        if (btn.dataset.mobileNav === 'tools') {
          openMobileToolSheet();
          return;
        }
        routeTo(btn.dataset.mobileNav);
      }));
      document.querySelectorAll('[data-route]').forEach(btn => btn.addEventListener('click', () => routeTo(btn.dataset.route)));
      document.querySelectorAll('[data-creation-route]').forEach(btn => btn.addEventListener('click', () => routeTo(btn.dataset.creationRoute)));
      document.getElementById('mobileCreationTrack')?.addEventListener('scroll', () => requestAnimationFrame(syncMobileCreationFocus), { passive: true });
      document.getElementById('mobileCreationBack')?.addEventListener('click', () => routeTo('home'));
      document.getElementById('mobileCreationExpand')?.addEventListener('click', event => {
        event.stopPropagation();
        document.body.classList.remove('mobile-creation-collapsed');
        requestAnimationFrame(() => syncMobileCreationNav());
      });
      document.getElementById('dockCollapseToggle')?.addEventListener('click', event => {
        event.stopPropagation();
        document.body.classList.toggle('mobile-dock-collapsed');
      });
      syncDesktopNavActive(activeRoute);
    }

    function syncDesktopNavActive(id = state.route || 'home') {
      const activeRoute = String(id || 'home');
      document.querySelectorAll('#desktopNav [data-nav]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === activeRoute);
      });
    }

    function setTheme(id) {
      state.theme = id;
      document.body.dataset.theme = id;
      applyThemeBackground();
      saveState();
      renderThemes();
      renderThemeBackgroundControls();
      renderStats();
    }

    function renderThemes() {
      const grid = document.getElementById('themeGrid');
      grid.innerHTML = THEMES.map(t => `
        <button class="theme-card ${state.theme === t.id ? 'active' : ''}" data-theme-id="${t.id}">
          <div class="swatches">${t.colors.map(c => `<span class="swatch" style="background:${c}"></span>`).join('')}</div>
          <strong>${t.name}</strong>
        </button>
      `).join('');
      grid.querySelectorAll('[data-theme-id]').forEach(btn => btn.addEventListener('click', () => setTheme(btn.dataset.themeId)));
    }

    function getThemeBackground(id=state.theme) {
      return state.themeBackgrounds?.[id] || '';
    }

    function applyThemeBackground() {
      const image = getThemeBackground();
      const enabled = BACKGROUND_THEMES.has(state.theme) && !!image;
      document.body.classList.toggle('has-theme-background', enabled);
      if (enabled) {
        document.body.style.setProperty('--theme-background-image', `url("${image}")`);
      } else {
        document.body.style.removeProperty('--theme-background-image');
      }
    }

    function renderThemeBackgroundControls() {
      const tool = document.getElementById('themeBgTool');
      if (!tool) return;
      const supported = BACKGROUND_THEMES.has(state.theme);
      const image = getThemeBackground();
      const theme = THEMES.find(t => t.id === state.theme);
      const preview = document.getElementById('themeBgPreview');
      const title = document.getElementById('themeBgTitle');
      const hint = document.getElementById('themeBgHint');
      const input = document.getElementById('themeBgInput');
      const clearBtn = document.getElementById('themeBgClearBtn');

      tool.hidden = !supported;
      if (!supported) return;
      tool.classList.remove('disabled');
      preview.classList.toggle('empty', !image);
      preview.style.backgroundImage = image ? `url("${image}")` : '';
      title.textContent = `${theme?.name || '当前主题'}背景`;
      hint.textContent = supported
        ? (image ? '背景已保存，刷新后仍会保留。' : '上传一张图片作为当前主题的全局背景。')
        : '这套主题不使用自定义背景图。';
      if (input) {
        input.disabled = !supported;
        input.value = '';
        input.onchange = async e => {
          const file = e.target.files?.[0];
          if (!file || !BACKGROUND_THEMES.has(state.theme)) return;
          try {
            const dataUrl = await compressThemeBackground(file);
            state.themeBackgrounds = state.themeBackgrounds || {};
            state.themeBackgrounds[state.theme] = dataUrl;
            saveState();
            applyThemeBackground();
            renderThemeBackgroundControls();
            toast('背景图片已保存。');
          } catch (err) {
            console.error(err);
            toast('背景图片处理失败，请换一张较小的图片。');
          }
        };
      }
      if (clearBtn) {
        clearBtn.disabled = !supported || !image;
        clearBtn.onclick = () => {
          if (!BACKGROUND_THEMES.has(state.theme)) return;
          state.themeBackgrounds = state.themeBackgrounds || {};
          delete state.themeBackgrounds[state.theme];
          saveState();
          applyThemeBackground();
          renderThemeBackgroundControls();
          toast('背景图片已清除。');
        };
      }
    }

    function compressThemeBackground(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('File read failed'));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error('Image load failed'));
          img.onload = () => {
            const maxSide = 1600;
            const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.78));
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }


    const PROJECT_MODES = {
      single: {
        label: '单人角色卡',
        hint: '标准单人角色卡。重点写清一个角色的身份、性格、关系、开场和状态栏。',
        prompt: `当前创作模式：单人角色卡。
导出目标：一个 SillyTavern V2 角色卡。
写法要求：
- data.name 是单个角色名。
- description/personality/scenario 以这个角色为中心。
- 世界书只作为背景、关系、状态栏规则补强。`
      },
      duo: {
        label: '双人 / CP / 搭档卡',
        hint: '一张卡里包含两名核心角色，适合 CP、宿敌、搭档、主仆、双生等。',
        prompt: `当前创作模式：双人 / CP / 搭档卡。
导出目标：仍然是一个 SillyTavern V2 角色卡，但它代表一个双人组合。
写法要求：
- data.name 使用组合名，例如“霍少霆与沈知意”或“黑塔双子”。
- description 必须包含两名角色的独立资料、外貌、性格、背景、说话风格、彼此关系。
- personality 写成“角色A人格 + 角色B人格 + 二人互动规则”。
- scenario 写清 user 初始面对的是两个人，二人如何同时参与对话。
- character_book 必须为每个角色建立独立常驻条目，并建立“二人关系 / 互动规则”条目。
- 开场白要让两名角色都能自然登场，不要只写其中一个。`
      },
      multi: {
        label: '多人群像卡',
        hint: '一张卡里包含三人以上角色，适合宿舍、团队、家族、组织、后宫、调查团。',
        prompt: `当前创作模式：多人群像卡。
导出目标：一个代表群像团队的 SillyTavern V2 角色卡。
写法要求：
- data.name 使用团队名、组织名或群像名。
- description 必须包含 roster 成员表，每个成员包含姓名、定位、性格、外貌、与 user 的关系、说话风格。
- personality 写成“群体氛围 + 每名成员人格 + 成员之间互动规则”。
- scenario 写清 user 如何进入这个群体，以及默认哪些角色在场。
- character_book 必须为每名成员建立独立常驻条目，并建立组织规则、关系网、轮流出场规则。
- 回复时不要让所有人每轮都说话，要按场景选择 1-3 个角色主导。`
      },
      world: {
        label: '大世界 / 剧情场景卡',
        hint: '重点不是单个角色，而是完整世界、势力、剧情规则和可探索 NPC。',
        prompt: `当前创作模式：大世界 / 剧情场景卡。
导出目标：一个代表世界或剧情模组的 SillyTavern V2 角色卡。
写法要求：
- data.name 使用世界名、城市名、组织名或剧情模组名。
- description 重点写世界观、时代背景、核心冲突、主要势力、可探索地点、重要 NPC。
- personality 可以写成“旁白 / GM / 世界叙事风格”，而不是单一角色人格。
- scenario 写清 user 的初始身份、初始地点和主线钩子。
- character_book 必须包含世界观、势力、地点、NPC、规则、剧情推进、状态栏规则。
- 回复应像主持人 / 世界叙事者，推动事件并扮演必要 NPC。`
      }
    };

    function currentProjectMode() {
      return state.project?.mode || 'single';
    }

    function currentProjectModeInstruction() {
      const mode = PROJECT_MODES[currentProjectMode()] || PROJECT_MODES.single;
      const note = state.project?.modeNote ? `\n用户对模式的补充说明：${state.project.modeNote}` : '';
      return `${mode.prompt}${note}`;
    }

    function currentProjectModeLabel() {
      return PROJECT_MODES[currentProjectMode()]?.label || PROJECT_MODES.single.label;
    }

    function renderProjectModeControls() {
      const mode = currentProjectMode();
      const note = state.project?.modeNote || '';
      const hint = PROJECT_MODES[mode]?.hint || PROJECT_MODES.single.hint;

      ['projectModeSelect', 'wizardModeSelect', 'chatProjectMode', 'tagProjectMode'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = mode;
      });

      const noteInput = document.getElementById('projectModeNote');
      if (noteInput) noteInput.value = note;

      const hintEl = document.getElementById('projectModeHint');
      if (hintEl) hintEl.textContent = hint;
    }

    function setProjectMode(mode) {
      state.project = state.project || {};
      state.project.mode = mode || 'single';
      saveState();
      renderProjectModeControls();
    }

    function renderStats() {
      const drafts = state.drafts.length + (state.chat.messages.length > 1 ? 1 : 0);
      const statDrafts = document.getElementById('statDrafts');
      const statWorks = document.getElementById('statWorks');
      const statTheme = document.getElementById('statTheme');
      if (statDrafts) statDrafts.textContent = drafts;
      if (statWorks) statWorks.textContent = (state.projects?.length || 0) + state.works.length;
      const theme = THEMES.find(t => t.id === state.theme);
      if (statTheme) statTheme.textContent = theme ? theme.name : state.theme;

      const apiOk = !!(state.api.baseUrl && state.api.key && (state.api.model || document.getElementById('manualModel')?.value));
      document.getElementById('apiDot').classList.toggle('ok', apiOk);
      document.getElementById('apiStatusText').textContent = apiOk ? 'API 已配置' : '尚未配置 API';
      renderProjectModeControls();
    }


    function setButtonLoading(buttonId, loading, textWhenLoading='生成中…') {
      const btn = document.getElementById(buttonId);
      if (!btn) return;
      if (loading) {
        btn.dataset.oldText = btn.textContent;
        btn.disabled = true;
        btn.innerHTML = `<span class="loading-label">${textWhenLoading}</span>`;
      } else {
        btn.disabled = false;
        btn.textContent = btn.dataset.oldText || btn.textContent.replace(textWhenLoading, '').trim() || '完成';
      }
    }

    function stripJsonFence(text) {
      let raw = String(text || '').trim();
      const fenced = raw.match(/```(?:json|JSON)?\s*([\s\S]*?)```/);
      if (fenced) raw = fenced[1].trim();
      return raw;
    }

    function extractJsonFromText(text) {
      const stripped = stripJsonFence(text);
      try { return JSON.parse(stripped); } catch {}

      const candidates = [];
      const firstObj = stripped.indexOf('{');
      const lastObj = stripped.lastIndexOf('}');
      if (firstObj >= 0 && lastObj > firstObj) candidates.push(stripped.slice(firstObj, lastObj + 1));

      const firstArr = stripped.indexOf('[');
      const lastArr = stripped.lastIndexOf(']');
      if (firstArr >= 0 && lastArr > firstArr) candidates.push(stripped.slice(firstArr, lastArr + 1));

      for (const c of candidates) {
        try { return JSON.parse(c); } catch {}
      }
      return null;
    }


    function uuidLike(prefix='ts') {
      return prefix + '-' + Math.random().toString(16).slice(2) + '-' + Date.now().toString(16);
    }

    function createStatusbarRegexScripts() {
      return [
        {
          id: uuidLike('ts-status-render'),
          scriptName: 'TavernStudio 状态栏渲染',
          findRegex: '/<statusbar>\\s*([\\s\\S]*?)\\s*<\\/statusbar>/gi',
          replaceString: '<div class="tavern-studio-statusbar" style="border:1px solid rgba(180,130,150,.45);border-radius:14px;padding:10px 12px;margin:10px 0;background:linear-gradient(135deg,rgba(255,246,250,.88),rgba(240,217,228,.72));box-shadow:0 6px 20px rgba(160,120,140,.18);font-size:.92em;line-height:1.65;white-space:pre-wrap;">$1</div>',
          trimStrings: [],
          placement: [2],
          disabled: false,
          markdownOnly: true,
          promptOnly: false,
          runOnEdit: true,
          substituteRegex: 0,
          minDepth: null,
          maxDepth: null
        },
        {
          id: uuidLike('ts-state-hide'),
          scriptName: 'TavernStudio 隐藏状态数据',
          findRegex: '/<state>\\s*([\\s\\S]*?)\\s*<\\/state>\\s*/gi',
          replaceString: '',
          trimStrings: [],
          placement: [2],
          disabled: false,
          markdownOnly: false,
          promptOnly: false,
          runOnEdit: true,
          substituteRegex: 0,
          minDepth: null,
          maxDepth: null
        }
      ];
    }

    function normalizeRegexScript(script, index=0) {
      const s = script || {};
      return {
        id: s.id || uuidLike('ts-regex'),
        scriptName: s.scriptName || s.name || `TavernStudio Regex ${index + 1}`,
        findRegex: s.findRegex || s.find || '',
        replaceString: s.replaceString || s.replace || '',
        trimStrings: Array.isArray(s.trimStrings) ? s.trimStrings : [],
        placement: Array.isArray(s.placement) ? s.placement : [2],
        disabled: !!s.disabled,
        markdownOnly: !!s.markdownOnly,
        promptOnly: !!s.promptOnly,
        runOnEdit: s.runOnEdit !== false,
        substituteRegex: Number.isFinite(Number(s.substituteRegex)) ? Number(s.substituteRegex) : 0,
        minDepth: s.minDepth ?? null,
        maxDepth: s.maxDepth ?? null
      };
    }

    function normalizeRegexScripts(scripts) {
      return (Array.isArray(scripts) ? scripts : []).map(normalizeRegexScript).filter(s => s.findRegex);
    }

    function hasStatusbarLikeContent(obj) {
      const parts = [];
      const visit = (value, key='') => {
        if (value == null || value === false || value === '') return;
        if (Array.isArray(value)) {
          if (!value.length) return;
          if (key) parts.push(key);
          value.forEach(item => visit(item));
          return;
        }
        if (typeof value === 'object') {
          Object.entries(value).forEach(([childKey, childValue]) => {
            if (childValue == null || childValue === false || childValue === '' || (Array.isArray(childValue) && !childValue.length)) return;
            parts.push(childKey);
            visit(childValue);
          });
          return;
        }
        parts.push(String(value));
      };
      visit(obj);
      const text = parts.join(' ');
      return /statusbar|状态栏|mvu|mvu_status|visible_status|hidden_state|<statusbar>|<state>/i.test(text);
    }


    function statusbarWorldbookEntry(bundle={}) {
      const mvuText = bundle?.mvu_status_system ? JSON.stringify(bundle.mvu_status_system, null, 2) : '未提供独立 MVU 变量表时，仍需维护可见状态栏。';
      const content = [
        '【状态栏 / MVU 强制规则】',
        '你必须在每次回复末尾输出一个 <statusbar>...</statusbar> 块。',
        '状态栏必须根据当前剧情实时更新，不得复用旧状态，不得省略。',
        '',
        '推荐可见格式：',
        '<statusbar>',
        '时间：当前时间或剧情时间',
        '地点：当前地点',
        '情绪：角色当前情绪',
        '好感：0-100 或文字状态',
        '张力：0-100 或文字状态',
        '衣着：当前衣着变化',
        '当前事件：一句话概括本轮剧情',
        '</statusbar>',
        '',
        '如果需要隐藏内部数据，可以额外输出：',
        '<state>{"affection":20,"tension":30,"flags":{}}</state>',
        '',
        '隐藏状态块只给系统和正则使用，不要在正文中解释。',
        '不要使用 Markdown 代码块包裹 <statusbar> 或 <state>。',
        '',
        '【当前 MVU 变量结构】',
        mvuText
      ].join('\n');

      return {
        keys: ['状态栏', 'statusbar', 'MVU', '<statusbar>', '<state>'],
        secondary_keys: [],
        content,
        enabled: true,
        insertion_order: 0,
        case_sensitive: false,
        name: 'TavernStudio 状态栏 / MVU 输出规则',
        priority: 100,
        id: 999001,
        comment: 'TavernStudio 自动生成：让 AI 稳定输出状态栏，由 Regex 负责渲染。',
        selective: false,
        constant: true,
        position: 'after_char',
        extensions: {
          tavern_studio: {
            type: 'statusbar_rule',
            auto_generated: true
          }
        }
      };
    }

    function ensureStatusbarWorldbookEntry(card, bundle={}) {
      card.data = card.data || {};
      const book = card.data.character_book || {
        name: `${card.data.name || 'Character'} Worldbook`,
        description: 'TavernStudio 自动绑定世界书',
        scan_depth: 4,
        token_budget: 1200,
        recursive_scanning: true,
        entries: []
      };

      let entries = Array.isArray(book.entries)
        ? book.entries
        : (book.entries && typeof book.entries === 'object' ? Object.values(book.entries) : []);

      const hasRule = entries.some(e => {
        const hay = `${e.name || ''} ${e.comment || ''} ${e.content || ''}`;
        return /TavernStudio 状态栏|<statusbar>|状态栏 \/ MVU 输出规则/i.test(hay);
      });

      if (!hasRule) {
        entries = [statusbarWorldbookEntry(bundle), ...entries];
      }

      book.entries = entries;
      book.name = book.name || `${card.data.name || 'Character'} Worldbook`;
      book.description = book.description || 'TavernStudio 自动绑定世界书';
      book.scan_depth = book.scan_depth ?? 4;
      book.token_budget = book.token_budget ?? 1200;
      book.recursive_scanning = book.recursive_scanning !== false;

      card.data.character_book = book;
      return card;
    }


    function ensureStatusbarBinding(card, bundle) {
      card.data = card.data || {};
      card.data.extensions = card.data.extensions || {};
      card.data.extensions.tavern_studio = card.data.extensions.tavern_studio || {};

      const shouldBind = hasStatusbarLikeContent(bundle) || hasStatusbarLikeContent(card);
      let regexScripts = normalizeRegexScripts(bundle.regexScripts || []);
      const alreadyRender = regexScripts.some(s => /状态栏渲染|status.*render|statusbar/i.test(s.scriptName + ' ' + s.findRegex));
      if (shouldBind && !alreadyRender) {
        regexScripts = [...createStatusbarRegexScripts(), ...regexScripts];
      }

      // 三处都写：SillyTavern 常见嵌入字段 + 欢欢风格字段 + 我们自己的扩展字段
      card.data.extensions.regex_scripts = regexScripts;
      card.data.extensions.regexScripts = regexScripts;
      card.data.extensions.tavern_studio.regexScripts = regexScripts;
      bundle.regexScripts = regexScripts;

      if (shouldBind) {
        const statusInstruction = [
          '【状态栏输出规则】',
          '每次回复末尾都必须输出一个 <statusbar>...</statusbar> 块。',
          '状态栏块内使用简洁中文字段，例如：时间、地点、情绪、好感、张力、衣着、当前事件。',
          '如果需要隐藏内部状态，可以额外输出 <state>{...}</state>，但不要把 JSON 放进正文解释。',
          '不要使用 Markdown 代码块包裹 <statusbar> 或 <state>。'
        ].join('\n');

        const existingPost = card.data.post_history_instructions || '';
        if (!existingPost.includes('<statusbar>')) {
          card.data.post_history_instructions = [existingPost, statusInstruction].filter(Boolean).join('\n\n');
        }

        const existingSystem = card.data.system_prompt || '';
        if (!existingSystem.includes('<statusbar>')) {
          card.data.system_prompt = [existingSystem, '你必须遵守角色卡中的状态栏输出规则，保证每轮回复末尾都有可被正则渲染的 <statusbar> 块。'].filter(Boolean).join('\n\n');
        }

        card.data.creator_notes = [
          card.data.creator_notes || '',
          '【TavernStudio 状态栏说明】本卡内置了 card-scoped Regex：TavernStudio 状态栏渲染、TavernStudio 隐藏状态数据。若导入后状态栏不显示，请在 SillyTavern 扩展面板确认 Regex 已启用，且该脚本被导入为角色作用域脚本。'
        ].filter(Boolean).join('\n\n');

        card = ensureStatusbarWorldbookEntry(card, bundle);
      }

      return card;
    }

    function normalizeBundle(input, source='unknown') {
      const raw = input || {};
      const bundle = {
        characterCard: null,
        worldbookEntries: [],
        regexScripts: [],
        tavernHelperScripts: [],
        mvu_status_system: null,
        installGuide: '',
        source,
        raw
      };

      if (raw.characterCard || raw.character_card) {
        bundle.characterCard = normalizeCharacterCard(raw.characterCard || raw.character_card);
      } else if (raw.spec === 'chara_card_v2' || raw.data || raw.character_profile || raw.name || raw.char_name) {
        bundle.characterCard = normalizeCharacterCard(raw);
      } else {
        bundle.characterCard = normalizeCharacterCard(raw);
      }

      if (Array.isArray(raw.worldbookEntries)) bundle.worldbookEntries = raw.worldbookEntries;
      else if (Array.isArray(raw.worldbook_entries)) bundle.worldbookEntries = raw.worldbook_entries;
      else if (raw.worldbook?.entries) bundle.worldbookEntries = Array.isArray(raw.worldbook.entries) ? raw.worldbook.entries : Object.values(raw.worldbook.entries);
      else if (raw.worldbook_full?.entries) bundle.worldbookEntries = Array.isArray(raw.worldbook_full.entries) ? raw.worldbook_full.entries : Object.values(raw.worldbook_full.entries);
      else if (raw.character_book?.entries) bundle.worldbookEntries = Array.isArray(raw.character_book.entries) ? raw.character_book.entries : Object.values(raw.character_book.entries);
      else if (bundle.characterCard?.data?.character_book?.entries) bundle.worldbookEntries = Array.isArray(bundle.characterCard.data.character_book.entries) ? bundle.characterCard.data.character_book.entries : Object.values(bundle.characterCard.data.character_book.entries);

      const cardExtensions = bundle.characterCard?.data?.extensions || {};
      const rawExtensions = raw?.data?.extensions || raw.extensions || {};
      const ext = cardExtensions.tavern_studio || rawExtensions.tavern_studio || {};
      const regexCandidates = raw.regexScripts || raw.regex_scripts || cardExtensions.regex_scripts || cardExtensions.regexScripts || rawExtensions.regex_scripts || rawExtensions.regexScripts || ext.regexScripts || [];
      bundle.regexScripts = normalizeRegexScripts(regexCandidates);
      bundle.tavernHelperScripts = cloneJson(
        raw.tavernHelperScripts || raw.tavern_helper_scripts ||
        cardExtensions.TavernHelper_scripts || cardExtensions.tavern_helper_scripts ||
        rawExtensions.TavernHelper_scripts || rawExtensions.tavern_helper_scripts ||
        ext.tavernHelperScripts || [],
        []
      );
      bundle.mvu_status_system = raw.mvu_status_system || raw.mvuStatusSystem || raw?.data?.extensions?.tavern_studio?.mvu_status_system || ext.mvu_status_system || null;
      bundle.installGuide = raw.installGuide || raw.install_guide || ext.install_notes || '';

      if (bundle.worldbookEntries.length) {
        const existingBook = bundle.characterCard.data.character_book || raw.character_book || raw.worldbook || raw.worldbook_full || {};
        bundle.characterCard.data.character_book = normalizeCharacterBook({
          ...cloneJson(existingBook, {}),
          name: existingBook.name || raw.worldbook?.name || raw.worldbook_full?.name || raw.character_book?.name || `${bundle.characterCard.data.name || 'Character'} Worldbook`,
          entries: bundle.worldbookEntries
        });
      }

      bundle.characterCard.data.extensions = bundle.characterCard.data.extensions || {};
      if (bundle.regexScripts.length) {
        bundle.characterCard.data.extensions.regex_scripts = cloneJson(
          bundle.characterCard.data.extensions.regex_scripts || bundle.characterCard.data.extensions.regexScripts || bundle.regexScripts,
          bundle.regexScripts
        );
      }
      if (Array.isArray(bundle.tavernHelperScripts) && bundle.tavernHelperScripts.length) {
        bundle.characterCard.data.extensions.TavernHelper_scripts = cloneJson(
          bundle.characterCard.data.extensions.TavernHelper_scripts || bundle.characterCard.data.extensions.tavern_helper_scripts || bundle.tavernHelperScripts,
          bundle.tavernHelperScripts
        );
      }
      bundle.characterCard.data.extensions.tavern_studio = bundle.characterCard.data.extensions.tavern_studio || {};
      bundle.characterCard.data.extensions.tavern_studio.mvu_status_system = bundle.mvu_status_system;
      bundle.characterCard.data.extensions.tavern_studio.tavernHelperScripts = bundle.tavernHelperScripts;
      bundle.characterCard.data.extensions.tavern_studio.install_notes = bundle.installGuide;
      bundle.characterCard.data.extensions.tavern_studio.bundle_source = source;

      const autoBindSource = /^(chat|tags|template|wizard)/.test(String(source));
      if (autoBindSource && hasStatusbarLikeContent(bundle)) {
        bundle.characterCard = ensureStatusbarBinding(bundle.characterCard, bundle);
      }
      return bundle;
    }

    function saveBundleAsProject(bundle, source='unknown', status='completed') {
      if (!bundle?.characterCard?.data) return null;
      state.projects = Array.isArray(state.projects) ? state.projects : [];
      const card = bundle.characterCard;
      const importedId = card.data.extensions?.tavern_studio?.project_id;
      const id = importedId || uuidLike('project');
      const now = new Date().toISOString();
      const existing = state.projects.find(project => project.id === id);
      card.data.extensions = card.data.extensions || {};
      card.data.extensions.tavern_studio = card.data.extensions.tavern_studio || {};
      card.data.extensions.tavern_studio.project_id = id;
      const record = {
        id,
        title: card.data.name || '未命名角色卡',
        status,
        source,
        card: cloneJson(card, card),
        bundle: cloneJson(bundle, bundle),
        createdAt: existing?.createdAt || now,
        updatedAt: now
      };
      if (existing) Object.assign(existing, record);
      else state.projects.unshift(record);
      return record;
    }

    function importCharacterProjectObject(input, source='import-file') {
      const bundle = normalizeBundle(input, source);
      if (!bundle?.characterCard?.data) throw new Error('未识别到角色卡数据。');
      const data = bundle.characterCard.data;
      const hasCardContent = data.name || data.description || data.personality || data.first_mes || data.character_book || Object.keys(data.extensions || {}).length;
      if (!hasCardContent) throw new Error('JSON 中没有可识别的角色卡内容。');

      state.generatedAssets.lastBundle = bundle;
      state.generatedAssets.lastCharacterCard = bundle.characterCard;
      state.generatedAssets.lastWorldbook = bundle.worldbookEntries;
      state.generatedAssets.lastMvu = bundle.mvu_status_system;
      state.generatedAssets.lastRegexScripts = bundle.regexScripts;
      state.generatedAssets.lastTavernHelperScripts = bundle.tavernHelperScripts;
      state.generatedAssets.source = source;
      state.chat.uploadedJson = cloneJson(bundle.characterCard, bundle.characterCard);
      state.chat.lastGeneratedJson = cloneJson(bundle.characterCard, bundle.characterCard);
      state.validator.input = JSON.stringify(bundle.characterCard, null, 2);
      state.validator.normalized = bundle.characterCard;
      state.validator.lastResult = validateCharacterCard(bundle.characterCard);

      if (bundle.worldbookEntries.length) {
        tryImportWorldbookObject({
          ...(bundle.characterCard.data.character_book || {}),
          entries: bundle.worldbookEntries
        });
      }
      if (bundle.mvu_status_system) tryImportMvuObject(bundle.mvu_status_system);
      const project = saveBundleAsProject(bundle, source, 'completed');
      saveState();
      return project;
    }

    async function importCharacterProjectFile(file) {
      const input = await readJsonFile(file);
      const project = importCharacterProjectObject(input, 'import-file');
      state.projectView = 'completed';
      routeTo('projects');
      toast(`已完整导入：${project.title}`);
      return project;
    }

    function storeGeneratedBundleFromText(text, source='unknown', silent=false) {
      const parsed = extractJsonFromText(text);
      if (!parsed) {
        if (!silent) toast('没有识别到工程 JSON。');
        return null;
      }
      try {
        const bundle = normalizeBundle(parsed, source);
        state.generatedAssets = state.generatedAssets || {};
        state.generatedAssets.lastBundle = bundle;
        state.generatedAssets.lastCharacterCard = bundle.characterCard;
        state.generatedAssets.lastWorldbook = bundle.worldbookEntries;
        state.generatedAssets.lastMvu = bundle.mvu_status_system;
        state.generatedAssets.lastRegexScripts = bundle.regexScripts;
        state.generatedAssets.lastTavernHelperScripts = bundle.tavernHelperScripts;
        state.generatedAssets.source = source;
        saveBundleAsProject(bundle, source, 'completed');

        state.validator.input = JSON.stringify(bundle.characterCard, null, 2);
        state.validator.normalized = bundle.characterCard;
        state.validator.lastResult = validateCharacterCard(bundle.characterCard);
        saveState();
        if (!silent) toast('已保存为统一工程结构，并同步角色卡到校验器。');
        return bundle;
      } catch (e) {
        console.warn(e);
        if (!silent) toast('识别到 JSON，但整理工程结构失败。');
        return null;
      }
    }

    function sendGeneratedBundleToEditors() {
      const bundle = state.generatedAssets?.lastBundle;
      if (!bundle) return toast('还没有统一工程结构。请先生成或导入 JSON。');

      let imported = [];
      if (bundle.worldbookEntries && bundle.worldbookEntries.length) {
        backupWorldbookDraft('统一工程结构覆盖世界书编辑器前自动备份');
        tryImportWorldbookObject({ name: `${bundle.characterCard?.data?.name || '角色'}世界书`, entries: bundle.worldbookEntries });
        imported.push('世界书');
      }
      if (bundle.mvu_status_system) {
        backupMvuDraft('统一工程结构覆盖 MVU 编辑器前自动备份');
        tryImportMvuObject(bundle.mvu_status_system);
        imported.push('MVU');
      }

      if (imported.length) toast(`已送入：${imported.join('、')} 编辑器；原编辑器内容已自动备份为草稿。`);
      else toast('当前工程结构里没有世界书或 MVU。');
    }

    function exportCurrentGeneratedCharacterCard(fallback='character-card') {
      const card = state.generatedAssets?.lastCharacterCard || state.validator.normalized || state.chat.lastGeneratedJson || null;
      if (!card) return toast('还没有可导出的角色卡。');
      const normalized = normalizeBundle(card, 'export').characterCard;
      openCharacterExportModal(normalized, fallback);
    }


    function sendJsonToValidatorFromText(text, silent=false) {
      const bundle = storeGeneratedBundleFromText(text, 'generic', silent);
      if (bundle) {
        state.chat.lastGeneratedJson = bundle.characterCard;
        return bundle.characterCard;
      }

      const parsed = extractJsonFromText(text);
      if (!parsed) {
        if (!silent) toast('没有识别到有效 JSON。');
        return null;
      }

      try {
        const normalized = normalizeBundle(parsed, 'generic-card').characterCard;
        state.validator.input = JSON.stringify(normalized, null, 2);
        state.validator.normalized = normalized;
        state.validator.lastResult = validateCharacterCard(normalized);
        state.chat.lastGeneratedJson = normalized;
        saveState();
        if (!silent) toast('已识别为角色卡 JSON，并送入导出校验器。');
        return normalized;
      } catch {
        state.chat.lastGeneratedJson = parsed;
        saveState();
        if (!silent) toast('已识别 JSON，但不是角色卡结构。');
        return parsed;
      }
    }


    function renderChat() {
      state.chat.appearanceImages = Array.isArray(state.chat.appearanceImages) ? state.chat.appearanceImages : [];
      document.body.classList.toggle('chat-focus', !!state.chat.fullscreen);
      const focusBtn = document.getElementById('chatFocusBtn');
      if (focusBtn) focusBtn.textContent = state.chat.fullscreen ? '退出专注' : '专注聊天';

      document.getElementById('chatProjectTitle').value = state.chat.title || '';
      document.getElementById('chatMode').value = state.chat.mode || 'character';
      const statusMode = document.getElementById('chatStatusMode');
      if (statusMode) statusMode.value = state.chat.statusMode || 'standard';
      updateChatModeControls();
      const chatProjectMode = document.getElementById('chatProjectMode');
      if (chatProjectMode) chatProjectMode.value = currentProjectMode();
      document.getElementById('chatUploadInfo').textContent = state.chat.uploadedJson ? '已上传角色卡 JSON。' : '未上传文件。上传后 AI 会参考原设定。';
      const appearanceInfo = document.getElementById('chatAppearanceInfo');
      if (appearanceInfo) appearanceInfo.textContent = state.chat.appearanceImages.length ? `已上传 ${state.chat.appearanceImages.length} 张外貌参考图。` : '未上传图片。上传后 AI 会参考外貌方向。';
      const appearanceStrip = document.getElementById('chatAppearanceStrip');
      if (appearanceStrip) appearanceStrip.innerHTML = state.chat.appearanceImages.map((img, index) => `
        <button type="button" class="chat-asset-thumb" data-remove-appearance="${index}" title="移除图片">
          <img src="${escapeAttr(img.dataUrl)}" alt="${escapeAttr(img.name || '外貌参考图')}">
        </button>
      `).join('');
      document.querySelectorAll('[data-remove-appearance]').forEach(button => button.onclick = () => {
        state.chat.appearanceImages.splice(Number(button.dataset.removeAppearance), 1);
        saveState();
        renderChat();
      });
      const list = document.getElementById('chatList');
      list.innerHTML = state.chat.messages.map(m => `
        <div class="msg ${m.role === 'user' ? 'user' : 'assistant'}">
          <div class="avatar">${m.role === 'user' ? '你' : 'AI'}</div>
          <div class="bubble">${escapeHtml(m.content)}</div>
        </div>
      `).join('');
      list.scrollTop = list.scrollHeight;
      renderChatSummary();
    }

    function updateChatModeControls() {
      const mode = state.chat.mode || 'character';
      const characterMode = document.getElementById('chatCharacterModeField');
      const statusMode = document.getElementById('chatStatusModeField');
      const uploadField = document.getElementById('chatJsonUpload')?.closest('.field');
      if (characterMode) characterMode.hidden = mode !== 'character';
      if (statusMode) statusMode.hidden = mode !== 'status';
      if (uploadField) uploadField.hidden = mode !== 'rewrite';
    }

    function chatReferenceContext() {
      const images = Array.isArray(state.chat.appearanceImages) ? state.chat.appearanceImages : [];
      return [
        images.length ? `外貌参考图：用户已上传 ${images.length} 张图片。请优先从图片判断发色、发型、眼睛、脸部气质、体型、服装氛围和辨识特征，不要凭空忽略。` : ''
      ].filter(Boolean).join('\n\n') || '无';
    }

    function withChatImagesForAI(text) {
      const images = (state.chat.appearanceImages || []).slice(0, 4);
      if (!images.length) return text;
      return [
        { type:'text', text },
        ...images.map(image => ({
          type:'image_url',
          image_url: { url: image.dataUrl, detail:'high' }
        }))
      ];
    }

    function chatHistoryForAI(limit=16) {
      const recent = state.chat.messages.slice(-limit).map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content
      }));
      for (let i = recent.length - 1; i >= 0; i--) {
        if (recent[i].role === 'user') {
          recent[i] = { ...recent[i], content: withChatImagesForAI(recent[i].content) };
          break;
        }
      }
      return recent;
    }

    async function sendChatMessage(contentOverride) {
      setButtonLoading('chatSendBtn', true, '发送中…');
      const input = document.getElementById('chatInput');
      const text = contentOverride || input.value.trim();
      if (!text) { setButtonLoading('chatSendBtn', false); return; }

      state.chat.messages.push({ role:'user', content:text });
      updateSummaryFromText(text);
      input.value = '';
      renderChat();
      scheduleSave();

      const system = buildSystemPrompt(`当前模式：${state.chat.mode}
项目名称：${state.chat.title || '未命名'}
上传角色卡 JSON：${state.chat.uploadedJson ? JSON.stringify(state.chat.uploadedJson).slice(0, 8000) : '无'}
素材参考：
${chatReferenceContext()}

你正在进行“边聊边做”。请帮助用户梳理角色卡、世界书、状态栏或二改方案。
要求：
- 不要一次问太多问题，最多 4 个关键问题。
- 用户想生成时，要整理成可用于角色卡/世界书/MVU 的结构。
- 保持客观，不吹捧，不空泛。`);

      const reply = await callAI([
        { role:'system', content: system },
        ...chatHistoryForAI(16)
      ]);

      state.chat.messages.push({ role:'assistant', content: reply });
      renderChat();
      updateSummaryFromText(reply);
      saveState();
      setButtonLoading('chatSendBtn', false);
    }

    function renderChatSummary() {
      const s = state.chat.summary || {};
      const lines = [
        ['角色名', s.charName || '未定'],
        ['身份', s.identity || '未定'],
        ['关系', s.relationship || '未定'],
        ['世界观', s.world || '未定'],
        ['状态栏', s.status || '未定']
      ];
      const box = document.getElementById('chatSummary');
      if (box) box.innerHTML = lines.map(([k,v]) => `<div class="summary-item"><strong>${k}</strong>${escapeHtml(String(v || '未定').slice(0,160))}</div>`).join('');
    }

    function updateSummaryFromText(text) {
      const s = state.chat.summary || {};
      const charName = findField(text, ['角色名', 'char_name', 'name']);
      const identity = findField(text, ['身份', 'identity']);
      const relationship = findField(text, ['关系', 'relationship', 'relationship_with_user']);
      const world = findField(text, ['世界观', 'world', 'setting']);
      const status = findField(text, ['状态栏', 'status', 'mvu']);

      state.chat.summary = {
        charName: charName || s.charName || '未定',
        identity: identity || s.identity || '未定',
        relationship: relationship || s.relationship || '未定',
        world: world || s.world || '未定',
        status: status || s.status || '未定'
      };
      renderChatSummary();
      scheduleSave();
    }

    function findField(text, keys) {
      const src = String(text || '');
      for (const key of keys) {
        const patterns = [
          new RegExp(`(?:^|\\n)\\s*(?:[-*]\\s*)?(?:\\*\\*)?${escapeRegExp(key)}(?:\\*\\*)?\\s*[：:]\\s*([^\\n]+)`, 'i'),
          new RegExp(`["']${escapeRegExp(key)}["']\\s*:\\s*["']?([^"',\\n}]+)`, 'i')
        ];
        for (const p of patterns) {
          const m = src.match(p);
          if (m && m[1]) return m[1].replace(/^["'：:\s]+|["',，。；;\s]+$/g, '').trim();
        }
      }
      return '';
    }

    function escapeRegExp(str) {
      return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    async function generateFromChat() {
      setButtonLoading('chatGenerateBtn', true, '生成中…');
      const mode = state.chat.mode;
      const statusMode = state.chat.statusMode || 'standard';
      let task = `请根据目前全部聊天内容，按“${currentProjectModeLabel()}”生成完整 SillyTavern V2 角色卡 JSON。必须只输出 JSON，不要使用代码块。尽量把角色设定、世界书 character_book、状态栏/MVU 信息都放进同一个 JSON 中。`;
      if (mode === 'status') task = statusMode === 'mvu'
        ? '请根据目前全部聊天内容，生成 MVU 变量状态栏 JSON，包含变量表、初始状态、更新规则、可见模板、隐藏状态块、正则渲染和安装说明。'
        : '请根据目前全部聊天内容，生成普通状态栏 JSON，包含角色回复末尾的 <statusbar> 输出格式、对应正则渲染规则、显示模板和安装说明；不要生成 MVU 变量系统。';
      if (mode === 'rewrite') task = '请根据上传的角色卡和目前聊天内容，生成二改后的角色卡 JSON，并说明保留了什么、改动了什么。';

      state.chat.messages.push({ role:'user', content: task });
      renderChat();

      const system = buildSystemPrompt(`你是 SillyTavern 酒馆创作导出助手。
你要把聊天内容整理成可保存作品。
输出尽量使用 JSON。
推荐输出结构：
{
  "characterCard": { "spec": "chara_card_v2", "spec_version": "2.0", "data": {} },
  "worldbookEntries": [],
  "regexScripts": [],
  "tavernHelperScripts": [],
  "mvu_status_system": {},
  "regexScripts": [
    {
      "scriptName": "TavernStudio 状态栏渲染",
      "findRegex": "/<statusbar>\\s*([\\s\\S]*?)\\s*<\\/statusbar>/gi",
      "replaceString": "<div class=\"tavern-studio-statusbar\">$1</div>"
    }
  ],
  "installGuide": ""
}
如果生成状态栏，必须要求角色每轮回复末尾输出 <statusbar>...</statusbar>。普通状态栏不应伪造 MVU 变量；MVU 必须有可用变量定义、初始状态和更新规则。
世界书编辑器和 MVU 编辑器只是编辑工具，不要依赖它们已有内容。
用户上传角色卡 JSON：
${state.chat.uploadedJson ? JSON.stringify(state.chat.uploadedJson).slice(0,10000) : '无'}

素材参考：
${chatReferenceContext()}`);

      const reply = await callAI([
        { role:'system', content: system },
        ...chatHistoryForAI(18)
      ]);

      state.chat.messages.push({ role:'assistant', content: reply });
      renderChat();
      const work = createWork(state.chat.title || '边聊生成作品', mode === 'status' ? 'status' : 'character', reply);
      state.works.unshift(work);
      const parsed = storeGeneratedBundleFromText(reply, 'chat', true) || sendJsonToValidatorFromText(reply, true);
      saveState();
      if (parsed) {
        openChatResultModal(state.generatedAssets.lastBundle || normalizeBundle(parsed, 'chat-result'));
      } else {
        toast('生成内容不是有效 JSON，请继续让 AI 按 JSON 格式重试。');
      }
      setButtonLoading('chatGenerateBtn', false);
    }

    function renderNovelProfile() {
      state.novelProfile = state.novelProfile || { fileName:'', text:'', protagonist:'', output:'', refineInput:'' };
      const novel = state.novelProfile;
      const fileInfo = document.getElementById('novelFileInfo');
      if (fileInfo) fileInfo.textContent = novel.fileName ? `已读取：${novel.fileName} · ${Math.round((novel.text || '').length / 1000)}k 字` : '尚未上传小说。';
      const protagonistInput = document.getElementById('novelProtagonistInput');
      if (protagonistInput) protagonistInput.value = novel.protagonist || '';
      const refineInput = document.getElementById('novelRefineInput');
      if (refineInput) refineInput.value = novel.refineInput || '';
      const output = document.getElementById('novelProfileOutput');
      if (output) output.value = novel.output || '';
    }

    async function extractNovelProfile(refine=false) {
      state.novelProfile = state.novelProfile || { fileName:'', text:'', protagonist:'', output:'', refineInput:'' };
      const novel = state.novelProfile;
      const protagonist = (document.getElementById('novelProtagonistInput')?.value || novel.protagonist || '').trim();
      const refineText = (document.getElementById('novelRefineInput')?.value || novel.refineInput || '').trim();
      if (!novel.text) return toast('请先上传 docx 或 txt 小说文件。');
      if (!protagonist) return toast('请输入要提取的主角名。');
      novel.protagonist = protagonist;
      novel.refineInput = refineText;
      setButtonLoading(refine ? 'novelRefineBtn' : 'novelExtractBtn', true, refine ? '生成中…' : '提取中…');
      const excerpt = compactTextAroundName(novel.text, protagonist, 18000);
      const system = buildSystemPrompt(refine ? `你是小说角色卡深化助手。请基于已提取草案、用户修改要求和小说证据，生成最终版详细人设。
要求：
- 保留小说中明确存在的核心设定。
- 对用户要求的调整进行合理补全。
- 输出可直接放入 SillyTavern 角色卡 description/personality/scenario 的详细中文人设。
- 包含：基础身份、外貌、性格、经历、关系、说话风格、行为习惯、剧情钩子、可用世界书要点。` : `你是小说角色档案提取助手。请从用户给出的小说文本中寻找指定主角，提取可用于 SillyTavern 角色卡的人设草案。
要求：
- 只围绕指定主角，不要把其他角色混成主角。
- 如果文本证据不足，要标记“文本未明确”。
- 输出中文，分为：基础身份、外貌、性格、经历、关系、说话风格、欲望/弱点、可扩写方向。
- 最后给出“下一步可修改点”。`);
      const user = refine ? `指定主角：${protagonist}
用户修改 / 丰满要求：
${refineText || '请在保持原著核心设定的前提下，丰满成详细人设。'}

已有草案：
${novel.output || '暂无草案，请直接基于小说片段生成。'}

小说片段：
${excerpt}` : `指定主角：${protagonist}
文件名：${novel.fileName || '未命名小说'}

小说片段：
${excerpt}`;
      const reply = await callAI([
        { role:'system', content: system },
        { role:'user', content: user }
      ]);
      novel.output = reply;
      updateSummaryFromText(reply);
      saveState();
      renderNovelProfile();
      setButtonLoading(refine ? 'novelRefineBtn' : 'novelExtractBtn', false);
    }

    function compactTextAroundName(text, name, maxLength=18000) {
      const src = String(text || '').replace(/\r/g, '').replace(/\n{3,}/g, '\n\n');
      if (src.length <= maxLength) return src;
      const lower = src.toLowerCase();
      const key = String(name || '').toLowerCase();
      const hits = [];
      let index = lower.indexOf(key);
      while (index >= 0 && hits.length < 10) {
        hits.push(index);
        index = lower.indexOf(key, index + Math.max(1, key.length));
      }
      if (!hits.length) return src.slice(0, maxLength);
      const chunk = Math.max(1200, Math.floor(maxLength / hits.length));
      const parts = hits.map(pos => src.slice(Math.max(0, pos - chunk / 2), Math.min(src.length, pos + chunk / 2)));
      return parts.join('\n\n--- 小说片段跳转 ---\n\n').slice(0, maxLength);
    }

    function openChatResultModal(bundle) {
      const normalized = normalizeBundle(bundle, 'chat-result');
      state.chat.pendingExportBundle = normalized;
      const card = normalized.characterCard;
      const assets = [
        ['人设', card?.data ? '已生成角色卡主体' : '', card?.data?.name || ''],
        ['世界书', normalized.worldbookEntries?.length ? `${normalized.worldbookEntries.length} 个条目` : '', ''],
        ['正则', normalized.regexScripts?.length ? `${normalized.regexScripts.length} 条规则` : '', ''],
        ['状态栏 / MVU', normalized.mvu_status_system && Object.keys(normalized.mvu_status_system).length ? '已生成状态结构' : '', ''],
        ['脚本', normalized.tavernHelperScripts?.length ? `${normalized.tavernHelperScripts.length} 个脚本` : '', '']
      ].filter(([, detail]) => detail);
      document.getElementById('chatResultMeta').textContent = card?.data?.name ? `“${card.data.name}”已整理完成。` : '本次生成的资源已整理完成。';
      document.getElementById('chatResultAssets').innerHTML = assets.map(([name, detail, title]) => `
        <article class="generated-asset"><strong>${escapeHtml(name)}</strong><span>${escapeHtml(title || detail)}</span>${title ? `<small>${escapeHtml(detail)}</small>` : ''}</article>
      `).join('') || '<div class="empty-state">没有识别到可导出的资源。</div>';
      document.getElementById('chatResultModal').classList.add('show');
    }

    function exportPendingChatBundle() {
      const bundle = state.chat.pendingExportBundle;
      if (!bundle?.characterCard) return toast('这次生成没有角色卡 JSON，无法按角色卡格式导出。');
      const card = bundle.characterCard;
      const name = card.data?.name || state.chat.title || 'character-card';
      document.getElementById('chatResultModal').classList.remove('show');
      const project = (state.projects || []).find(item => item.card?.data?.name === card.data?.name && item.source === 'chat');
      openCharacterExportModal(card, name, project?.id || '');
    }

    function renderWizard() {
      const steps = document.getElementById('wizardSteps');
      steps.innerHTML = WIZARD_STEPS.map((s, i) => `
        <button class="step-btn ${state.wizard.stepIndex === i ? 'active' : ''} ${state.wizard.outputs[s.id] ? 'done' : ''}" data-step-index="${i}">
          ${s.title}
        </button>
      `).join('');

      steps.querySelectorAll('[data-step-index]').forEach(btn => btn.addEventListener('click', () => {
        syncWizardOutput();
        state.wizard.stepIndex = Number(btn.dataset.stepIndex);
        saveState();
        renderWizard();
      }));

      const current = WIZARD_STEPS[state.wizard.stepIndex];
      document.getElementById('wizardTitle').innerHTML = `${escapeHtml(current.title)} <span class="mode-badge">${escapeHtml(currentProjectModeLabel())}</span>`;
      const wizardModeSelect = document.getElementById('wizardModeSelect');
      if (wizardModeSelect) {
        wizardModeSelect.value = currentProjectMode();
        wizardModeSelect.hidden = current.id !== 'profile';
      }
      document.getElementById('wizardHint').textContent = current.hint;
      document.getElementById('wizardInput').value = state.wizard.input || '';
      const inputWrap = document.getElementById('wizardInput')?.closest('.field');
      const output = document.getElementById('wizardOutput');
      const finalView = document.getElementById('wizardFinalView');

      if (current.id === 'export') {
        document.body.classList.add('wizard-final-focus');
        if (inputWrap) inputWrap.style.display = 'none';
        output.classList.add('mode-hidden');
        if (finalView) {
          finalView.classList.remove('mode-hidden');
          finalView.innerHTML = wizardFinalHtml();
        }
        document.getElementById('wizardNextBtn').textContent = '导出 JSON';
      } else {
        document.body.classList.remove('wizard-final-focus');
        if (inputWrap) inputWrap.style.display = '';
        output.classList.remove('mode-hidden');
        if (finalView) {
          finalView.classList.add('mode-hidden');
          finalView.innerHTML = '';
        }
        output.value = state.wizard.outputs[current.id] || '';
        output.style.minHeight = '470px';
        document.getElementById('wizardNextBtn').textContent = '确认并下一步';
      }
    }

    function syncWizardOutput() {
      const current = WIZARD_STEPS[state.wizard.stepIndex];
      if (current) state.wizard.outputs[current.id] = document.getElementById('wizardOutput').value;
      state.wizard.input = document.getElementById('wizardInput').value;
    }

    async function generateWizardStep() {
      setButtonLoading('wizardGenerateBtn', true, '生成中…');
      syncWizardOutput();
      const current = WIZARD_STEPS[state.wizard.stepIndex];
      const previous = WIZARD_STEPS
        .slice(0, state.wizard.stepIndex)
        .map(s => `## ${s.title}\n${state.wizard.outputs[s.id] || ''}`)
        .join('\n\n');

      const system = buildSystemPrompt(current.prompt);
      const user = `用户原始需求：
${state.wizard.input || '无'}

前面步骤已经生成的内容：
${previous || '无'}

请生成当前步骤：${current.title}`;

      const result = await callAI([
        { role:'system', content: system },
        { role:'user', content: user }
      ]);

      state.wizard.outputs[current.id] = result;
      document.getElementById('wizardOutput').value = result;
      saveState();
      toast('当前步骤已生成。');
      renderWizard();
      setButtonLoading('wizardGenerateBtn', false);
    }

    function exportWizardPackage() {
      syncWizardOutput();
      const bundle = normalizeBundle(wizardCardFromOutputs(), 'wizard-export');
      const card = bundle.characterCard;
      state.generatedAssets.lastBundle = bundle;
      state.generatedAssets.lastCharacterCard = card;
      state.generatedAssets.lastWorldbook = bundle.worldbookEntries;
      state.generatedAssets.lastMvu = bundle.mvu_status_system;
      state.generatedAssets.lastRegexScripts = bundle.regexScripts;
      state.generatedAssets.lastTavernHelperScripts = bundle.tavernHelperScripts;
      const project = saveBundleAsProject(bundle, 'wizard', 'completed');
      state.validator.input = JSON.stringify(card, null, 2);
      state.validator.normalized = card;
      state.validator.lastResult = validateCharacterCard(card);
      saveState();
      openCharacterExportModal(card, card.data?.name || 'wizard-character-card', project?.id || '');
      toast('角色卡已整理完成，请选择导出格式。');
    }


    function normalizeWorldEntry(partial={}) {
      return {
        id: partial.id || uid(),
        title: partial.title || '',
        category: partial.category || '世界观',
        strategy: partial.strategy || (partial.constant ? 'blue_constant' : 'green_keyword'),
        enabled: partial.enabled !== false,
        keys: Array.isArray(partial.keys) ? partial.keys.join('、') : (partial.keys || ''),
        secondary_keys: Array.isArray(partial.secondary_keys) ? partial.secondary_keys.join('、') : (partial.secondary_keys || ''),
        selective: !!partial.selective,
        constant: !!partial.constant || partial.strategy === 'blue_constant',
        position: partial.position || 'after_char',
        depth: partial.depth ?? '',
        insertion_order: partial.insertion_order ?? '',
        content: partial.content || '',
        comment: partial.comment || ''
      };
    }

    function renderWorldbook() {
      document.getElementById('worldNameInput').value = state.worldbook.name || '';
      if (!state.worldbook.selectedEntryId && state.worldbook.entries[0]) {
        state.worldbook.selectedEntryId = state.worldbook.entries[0].id;
      }

      const list = document.getElementById('worldEntryList');
      if (!state.worldbook.entries.length) {
        list.innerHTML = '<div class="empty-state">还没有世界书条目。可以新增，或从向导导入。</div>';
      } else {
        list.innerHTML = state.worldbook.entries.map((e, i) => `
          <button class="editor-list-item ${e.id === state.worldbook.selectedEntryId ? 'active' : ''}" data-world-id="${e.id}">
            <strong>${escapeHtml(e.title || '未命名条目 ' + (i + 1))}</strong>
            <span>${escapeHtml(e.category || '未分类')} · ${e.strategy === 'blue_constant' ? '蓝灯常驻' : '绿灯关键词'}</span>
            <span>${escapeHtml((e.keys || '无关键词').slice(0, 42))}</span>
          </button>
        `).join('');
        list.querySelectorAll('[data-world-id]').forEach(btn => btn.addEventListener('click', () => {
          syncWorldEditor();
          state.worldbook.selectedEntryId = btn.dataset.worldId;
          saveState();
          renderWorldbook();
        }));
      }

      const entry = state.worldbook.entries.find(e => e.id === state.worldbook.selectedEntryId);
      const editor = document.getElementById('worldEntryEditor');
      if (!entry) {
        editor.innerHTML = '<div class="empty-state">选择一个条目进行编辑。</div>';
        return;
      }

      editor.innerHTML = `
        <div class="template-block">
          <div class="panel-header" style="padding:0 0 14px;border-bottom:0">
            <div>
              <h3>条目编辑</h3>
              <small>关键词用顿号、逗号或换行分隔都可以。</small>
            </div>
            <button class="btn small danger" id="worldDeleteEntryBtn">删除条目</button>
          </div>
          <div class="form-row">
            <div class="field">
              <label>条目名称</label>
              <input class="input" id="weTitle" value="${escapeAttr(entry.title)}" placeholder="例如：主城设定" />
            </div>
            <div class="field">
              <label>分类</label>
              <select class="select" id="weCategory">
                ${['世界观','核心规则','角色关系','NPC','地点','组织','专有名词','隐藏秘密','剧情推进','状态栏说明'].map(c => `<option value="${c}" ${entry.category===c?'selected':''}>${c}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label>蓝灯 / 绿灯</label>
              <select class="select" id="weStrategy">
                <option value="green_keyword" ${entry.strategy==='green_keyword'?'selected':''}>绿灯：关键词触发</option>
                <option value="blue_constant" ${entry.strategy==='blue_constant'?'selected':''}>蓝灯：常驻插入</option>
              </select>
            </div>
            <div class="field">
              <label>插入位置</label>
              <select class="select" id="wePosition">
                <option value="before_char" ${entry.position==='before_char'?'selected':''}>角色定义之前</option>
                <option value="after_char" ${entry.position==='after_char'?'selected':''}>角色定义之后</option>
                <option value="authors_note" ${entry.position==='authors_note'?'selected':''}>作者注释</option>
                <option value="at_depth" ${entry.position==='at_depth'?'selected':''}>指定深度 @D</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label>深度：仅 at_depth 时需要</label>
              <input class="input" id="weDepth" value="${escapeAttr(entry.depth)}" placeholder="例如：2" />
            </div>
            <div class="field">
              <label>优先级 / 插入顺序</label>
              <input class="input" id="weOrder" value="${escapeAttr(entry.insertion_order)}" placeholder="数字越小越靠前，可留空" />
            </div>
          </div>
          <div class="field">
            <label>主关键词 keys</label>
            <textarea class="textarea" id="weKeys">${escapeHtml(entry.keys)}</textarea>
          </div>
          <div class="field">
            <label>次级关键词 secondary_keys</label>
            <textarea class="textarea" id="weSecondaryKeys">${escapeHtml(entry.secondary_keys)}</textarea>
          </div>
          <div class="field">
            <label>条目内容</label>
            <textarea class="textarea" style="min-height:220px" id="weContent">${escapeHtml(entry.content)}</textarea>
          </div>
          <div class="field">
            <label>备注</label>
            <textarea class="textarea" id="weComment">${escapeHtml(entry.comment)}</textarea>
          </div>
          <div class="compact-actions">
            <button class="btn" id="worldAiOptimizeBtn">让 AI 优化当前条目</button>
          </div>
        </div>
      `;

      bindWorldEditor(entry);
    }

    function bindWorldEditor(entry) {
      const fields = [
        ['weTitle','title'], ['weCategory','category'], ['weStrategy','strategy'], ['wePosition','position'],
        ['weDepth','depth'], ['weOrder','insertion_order'], ['weKeys','keys'], ['weSecondaryKeys','secondary_keys'],
        ['weContent','content'], ['weComment','comment']
      ];
      fields.forEach(([id,key]) => {
        const el = document.getElementById(id);
        el.addEventListener('input', () => {
          entry[key] = el.value;
          if (key === 'strategy') entry.constant = el.value === 'blue_constant';
          scheduleSave();
        });
        el.addEventListener('change', () => {
          entry[key] = el.value;
          if (key === 'strategy') entry.constant = el.value === 'blue_constant';
          saveState();
          if (['strategy','category'].includes(key)) renderWorldbook();
        });
      });

      document.getElementById('worldDeleteEntryBtn').addEventListener('click', () => {
        if (!confirm('确定删除这个世界书条目吗？')) return;
        state.worldbook.entries = state.worldbook.entries.filter(e => e.id !== entry.id);
        state.worldbook.selectedEntryId = state.worldbook.entries[0]?.id || null;
        saveState();
        renderWorldbook();
      });

      document.getElementById('worldAiOptimizeBtn').addEventListener('click', async () => {
        syncWorldEditor();
        const result = await callAI([
          { role:'system', content: buildSystemPrompt('你是 SillyTavern 世界书条目优化助手。请优化当前世界书条目，让关键词更合理、内容更精简稳定。输出 JSON，不要解释。') },
          { role:'user', content: JSON.stringify(entry, null, 2) }
        ]);
        openPreview('AI 优化建议', result, 'world-entry-ai-suggestion.json');
      });
    }

    function syncWorldEditor() {
      const entry = state.worldbook.entries.find(e => e.id === state.worldbook.selectedEntryId);
      if (!entry || !document.getElementById('weTitle')) return;
      entry.title = document.getElementById('weTitle').value;
      entry.category = document.getElementById('weCategory').value;
      entry.strategy = document.getElementById('weStrategy').value;
      entry.constant = entry.strategy === 'blue_constant';
      entry.position = document.getElementById('wePosition').value;
      entry.depth = document.getElementById('weDepth').value;
      entry.insertion_order = document.getElementById('weOrder').value;
      entry.keys = document.getElementById('weKeys').value;
      entry.secondary_keys = document.getElementById('weSecondaryKeys').value;
      entry.content = document.getElementById('weContent').value;
      entry.comment = document.getElementById('weComment').value;
    }

    function worldbookExportObject() {
      syncWorldEditor();
      return {
        name: state.worldbook.name || '未命名世界书',
        scan_depth: 4,
        token_budget: 1200,
        recursive_scanning: true,
        entries: state.worldbook.entries.map(e => ({
          title: e.title,
          category: e.category,
          strategy: e.strategy,
          enabled: e.enabled !== false,
          keys: splitList(e.keys),
          secondary_keys: splitList(e.secondary_keys),
          selective: splitList(e.secondary_keys).length > 0,
          constant: e.strategy === 'blue_constant',
          position: e.position,
          depth: e.position === 'at_depth' ? Number(e.depth || 0) : null,
          insertion_order: e.insertion_order === '' ? null : Number(e.insertion_order),
          content: e.content,
          comment: e.comment
        }))
      };
    }

    function splitList(text) {
      return String(text || '').split(/[\n,，、;；]+/).map(x => x.trim()).filter(Boolean);
    }

    function tryImportWorldbookObject(obj) {
      const world = obj.worldbook || obj.worldbook_full || obj;
      const entries = Array.isArray(world.entries) ? world.entries : [];
      state.worldbook.name = world.name || state.worldbook.name || '导入的世界书';
      state.worldbook.entries = entries.map(normalizeWorldEntry);
      state.worldbook.selectedEntryId = state.worldbook.entries[0]?.id || null;
      saveState();
      renderWorldbook();
      toast('世界书已导入。');
    }

    function normalizeMvuVariable(partial={}) {
      return {
        id: partial.id || uid(),
        key: partial.key || '',
        label: partial.label || '',
        type: partial.type || 'text',
        initial_value: partial.initial_value ?? '',
        min: partial.min ?? '',
        max: partial.max ?? '',
        visible: partial.visible !== false,
        updated_by: partial.updated_by || 'ai',
        rule: partial.rule || partial.update_rule || ''
      };
    }

    function renderMvu() {
      if (!state.mvu.selectedVarId && state.mvu.variables[0]) state.mvu.selectedVarId = state.mvu.variables[0].id;

      const list = document.getElementById('mvuVarList');
      if (!state.mvu.variables.length) {
        list.innerHTML = '<div class="empty-state">还没有变量。可以新增，或从向导导入。</div>';
      } else {
        list.innerHTML = state.mvu.variables.map((v, i) => `
          <button class="editor-list-item ${v.id === state.mvu.selectedVarId ? 'active' : ''}" data-mvu-id="${v.id}">
            <strong>${escapeHtml(v.label || v.key || '未命名变量 ' + (i + 1))}</strong>
            <span>${escapeHtml(v.key || 'no_key')} · ${escapeHtml(v.type || 'text')} · ${v.visible ? '可见' : '隐藏'}</span>
            <span>${escapeHtml((v.rule || '暂无更新规则').slice(0, 46))}</span>
          </button>
        `).join('');
        list.querySelectorAll('[data-mvu-id]').forEach(btn => btn.addEventListener('click', () => {
          syncMvuEditor();
          state.mvu.selectedVarId = btn.dataset.mvuId;
          saveState();
          renderMvu();
        }));
      }

      const v = state.mvu.variables.find(x => x.id === state.mvu.selectedVarId);
      const editor = document.getElementById('mvuVarEditor');
      if (!v) {
        editor.innerHTML = '<div class="empty-state">选择一个变量进行编辑。</div>';
      } else {
        editor.innerHTML = `
          <div class="template-block">
            <div class="panel-header" style="padding:0 0 14px;border-bottom:0">
              <div>
                <h3>变量编辑</h3>
                <small>变量 key 建议用英文，不要空格。例如 affection、location。</small>
              </div>
              <button class="btn small danger" id="mvuDeleteVarBtn">删除变量</button>
            </div>
            <div class="form-row">
              <div class="field">
                <label>变量 key</label>
                <div class="field-hint">给系统看的英文变量名，建议短、稳定、无空格。例如 affection、location。</div>
                <input class="input" id="mvKey" value="${escapeAttr(v.key)}" placeholder="affection" />
              </div>
              <div class="field">
                <label>显示名称</label>
                <div class="field-hint">给用户看的中文名，会显示在状态栏里。例如“好感度”。</div>
                <input class="input" id="mvLabel" value="${escapeAttr(v.label)}" placeholder="好感度" />
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label>类型</label>
                <div class="field-hint">number=数字，text=文字，boolean=是/否，enum=固定选项，object=复杂状态。</div>
                <select class="select" id="mvType">
                  ${['text','number','boolean','enum','array','object'].map(t => `<option value="${t}" ${v.type===t?'selected':''}>${t}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>由谁更新</label>
                <div class="field-hint">通常选 AI。用户更新适合手动控制，系统/脚本适合后续 QR 或 STscript。</div>
                <select class="select" id="mvUpdatedBy">
                  <option value="ai" ${v.updated_by==='ai'?'selected':''}>AI</option>
                  <option value="user" ${v.updated_by==='user'?'selected':''}>用户</option>
                  <option value="system" ${v.updated_by==='system'?'selected':''}>系统/脚本</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label>初始值</label>
                <div class="field-hint">角色开局时的状态。数字变量填数字，文字变量填文字。</div>
                <input class="input" id="mvInitial" value="${escapeAttr(v.initial_value)}" />
              </div>
              <div class="field">
                <label>是否显示</label>
                <div class="field-hint">显示变量会出现在状态栏；隐藏变量只给 AI 维持剧情状态。</div>
                <select class="select" id="mvVisible">
                  <option value="true" ${v.visible?'selected':''}>显示在状态栏</option>
                  <option value="false" ${!v.visible?'selected':''}>隐藏变量</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label>最小值，可留空</label>
                <input class="input" id="mvMin" value="${escapeAttr(v.min)}" />
              </div>
              <div class="field">
                <label>最大值，可留空</label>
                <input class="input" id="mvMax" value="${escapeAttr(v.max)}" />
              </div>
            </div>
            <div class="field">
              <label>更新规则</label>
              <div class="field-hint">写清楚什么时候变化、变化幅度、哪些情况不能变化。例如“亲密互动后+1~3，争吵后-2~5，不能突然满值”。</div>
              <textarea class="textarea" id="mvRule" style="min-height:160px">${escapeHtml(v.rule)}</textarea>
            </div>
          </div>
        `;
        bindMvuEditor(v);
      }

      document.getElementById('mvuInitialState').value = state.mvu.initialState || '';
      document.getElementById('mvuVisibleTemplate').value = state.mvu.visibleTemplate || '';
      document.getElementById('mvuHiddenFormat').value = state.mvu.hiddenFormat || '';
      document.getElementById('mvuNotes').value = state.mvu.notes || '';
    }

    function bindMvuEditor(v) {
      const fields = [
        ['mvKey','key'], ['mvLabel','label'], ['mvType','type'], ['mvUpdatedBy','updated_by'],
        ['mvInitial','initial_value'], ['mvMin','min'], ['mvMax','max'], ['mvRule','rule']
      ];
      fields.forEach(([id,key]) => {
        const el = document.getElementById(id);
        el.addEventListener('input', () => { v[key] = el.value; scheduleSave(); });
        el.addEventListener('change', () => { v[key] = el.value; saveState(); if (['key','label','type'].includes(key)) renderMvu(); });
      });
      document.getElementById('mvVisible').addEventListener('change', e => {
        v.visible = e.target.value === 'true';
        saveState();
        renderMvu();
      });
      document.getElementById('mvuDeleteVarBtn').addEventListener('click', () => {
        if (!confirm('确定删除这个变量吗？')) return;
        state.mvu.variables = state.mvu.variables.filter(x => x.id !== v.id);
        state.mvu.selectedVarId = state.mvu.variables[0]?.id || null;
        saveState();
        renderMvu();
      });
    }

    function syncMvuEditor() {
      const v = state.mvu.variables.find(x => x.id === state.mvu.selectedVarId);
      if (v && document.getElementById('mvKey')) {
        v.key = document.getElementById('mvKey').value;
        v.label = document.getElementById('mvLabel').value;
        v.type = document.getElementById('mvType').value;
        v.updated_by = document.getElementById('mvUpdatedBy').value;
        v.initial_value = document.getElementById('mvInitial').value;
        v.visible = document.getElementById('mvVisible').value === 'true';
        v.min = document.getElementById('mvMin').value;
        v.max = document.getElementById('mvMax').value;
        v.rule = document.getElementById('mvRule').value;
      }
      if (document.getElementById('mvuInitialState')) {
        state.mvu.initialState = document.getElementById('mvuInitialState').value;
        state.mvu.visibleTemplate = document.getElementById('mvuVisibleTemplate').value;
        state.mvu.hiddenFormat = document.getElementById('mvuHiddenFormat').value;
        state.mvu.notes = document.getElementById('mvuNotes').value;
      }
    }

    function mvuExportObject() {
      syncMvuEditor();
      return {
        mvu_status_system: {
          variables: state.mvu.variables.map(v => ({
            key: v.key,
            label: v.label,
            type: v.type,
            initial_value: parseMaybeNumber(v.initial_value),
            min: v.min === '' ? null : Number(v.min),
            max: v.max === '' ? null : Number(v.max),
            visible: v.visible,
            updated_by: v.updated_by,
            rule: v.rule
          })),
          initial_state: parseMaybeJson(state.mvu.initialState),
          hidden_state_block: state.mvu.hiddenFormat,
          visible_status_bar: state.mvu.visibleTemplate,
          install_notes: state.mvu.notes
        }
      };
    }

    function parseMaybeNumber(v) {
      if (v === '') return '';
      const n = Number(v);
      return Number.isFinite(n) && String(v).trim() !== '' ? n : v;
    }

    function parseMaybeJson(text) {
      if (!String(text || '').trim()) return {};
      try { return JSON.parse(text); } catch { return text; }
    }

    function tryImportMvuObject(obj) {
      const mvu = obj.mvu_status_system || obj;
      const vars = Array.isArray(mvu.variables) ? mvu.variables : [];
      state.mvu.variables = vars.map(normalizeMvuVariable);
      state.mvu.selectedVarId = state.mvu.variables[0]?.id || null;
      state.mvu.initialState = typeof mvu.initial_state === 'string' ? mvu.initial_state : JSON.stringify(mvu.initial_state || {}, null, 2);
      state.mvu.visibleTemplate = typeof mvu.visible_status_bar === 'string' ? mvu.visible_status_bar : JSON.stringify(mvu.visible_status_bar || {}, null, 2);
      state.mvu.hiddenFormat = typeof mvu.hidden_state_block === 'string' ? mvu.hidden_state_block : JSON.stringify(mvu.hidden_state_block || {}, null, 2);
      state.mvu.notes = Array.isArray(mvu.install_notes) ? mvu.install_notes.join('\n') : (mvu.install_notes || '');
      saveState();
      renderMvu();
      toast('MVU 已导入。');
    }

    let previewFileName = 'preview.json';
    function openPreview(title, content, filename='preview.json') {
      previewFileName = filename;
      const parsed = typeof content === 'string' ? extractJsonFromText(content) : content;
      const hasCardShape = !!(parsed && (parsed.characterCard || parsed.character_card || parsed.spec === 'chara_card_v2' || parsed.data?.name));
      previewExportCard = hasCardShape ? normalizeBundle(parsed, 'preview-export').characterCard : null;
      document.getElementById('previewTitle').textContent = title || '预览';
      document.getElementById('previewSub').textContent = filename;
      document.getElementById('previewContent').textContent = typeof content === 'string' ? content : JSON.stringify(content, null, 2);
      document.getElementById('previewModal').classList.add('show');
    }

    function closePreview() {
      document.getElementById('previewModal').classList.remove('show');
    }


    function renderValidator() {
      const input = document.getElementById('validatorInput');
      if (!input) return;
      input.value = state.validator.input || '';
      input.oninput = () => {
        state.validator.input = input.value;
        scheduleSave();
      };
      renderValidatorResult(state.validator.lastResult, state.validator.normalized);
    }

    function getValidatorRawText() {
      state.validator.input = document.getElementById('validatorInput')?.value || state.validator.input || '';
      return state.validator.input.trim();
    }

    function parseValidatorInput() {
      const raw = stripJsonFence(getValidatorRawText());
      if (!raw) throw new Error('输入框为空。');
      return JSON.parse(raw);
    }

    function normalizeCharacterCard(input) {
      let source = input;
      if (source && typeof source === 'object' && source.character_card) source = source.character_card;
      if (source && typeof source === 'object' && source.data && typeof source.data === 'object') {
        const original = cloneJson(source, {});
        return {
          ...original,
          spec: /^chara_card_v[23]$/.test(source.spec || '') ? source.spec : 'chara_card_v2',
          spec_version: String(source.spec_version || (source.spec === 'chara_card_v3' ? '3.0' : '2.0')),
          data: normalizeCharacterData(source.data)
        };
      }
      return { spec: 'chara_card_v2', spec_version: '2.0', data: normalizeCharacterData(source || {}) };
    }

    function normalizeCharacterData(src) {
      const d = src && typeof src === 'object' ? src : {};
      const cp = d.character_profile || {};
      const name = d.name || d.char_name || d.character_name || d?.names?.char_name || cp?.names?.char_name || cp?.names?.chinese_name || '';
      const description = d.description || d.desc || flattenSections(cp, ['basic_info','core_concept','background_story','social_status','appearance','attire','family']) || '';
      const personality = d.personality || flattenSections(cp, ['personality','behaviors','motivations','preferences']) || '';
      const scenario = d.scenario || d.setting || cp?.core_concept?.relationship_dynamic || '';
      const first_mes = d.first_mes || d.first_message || d.default_greeting || d?.greetings?.default_greeting || '';
      const alternate = Array.isArray(d.alternate_greetings) ? d.alternate_greetings :
        Array.isArray(d?.greetings?.alternate_greetings) ? d.greetings.alternate_greetings.map(x => typeof x === 'string' ? x : x.content || '') : [];
      const out = {
        ...cloneJson(d, {}),
        name: String(name || ''),
        description: stringifyField(description),
        personality: stringifyField(personality),
        scenario: stringifyField(scenario),
        first_mes: String(first_mes || ''),
        mes_example: String(d.mes_example || d.example_dialogue || ''),
        creator_notes: String(d.creator_notes || d.notes || ''),
        system_prompt: String(d.system_prompt || ''),
        post_history_instructions: String(d.post_history_instructions || ''),
        alternate_greetings: alternate.filter(Boolean).map(String),
        tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
        creator: String(d.creator || ''),
        character_version: String(d.character_version || '1.0'),
        extensions: (d.extensions && typeof d.extensions === 'object') ? cloneJson(d.extensions, {}) : {}
      };
      const book = d.character_book || d.worldbook || d.worldbook_full;
      if (book && typeof book === 'object') out.character_book = normalizeCharacterBook(book);
      return out;
    }

    function normalizeCharacterBook(book) {
      const entries = Array.isArray(book.entries) ? book.entries : (book.entries && typeof book.entries === 'object' ? Object.values(book.entries) : []);
      return {
        ...cloneJson(book, {}),
        name: book.name || 'Character Book',
        description: book.description || '',
        scan_depth: book.scan_depth ?? 4,
        token_budget: book.token_budget ?? 1200,
        recursive_scanning: book.recursive_scanning !== false,
        entries: entries.map((entry, index) => {
          const keys = Array.isArray(entry.keys) ? entry.keys : splitList(entry.keys || '');
          const secondary = Array.isArray(entry.secondary_keys) ? entry.secondary_keys : splitList(entry.secondary_keys || '');
          return {
            ...cloneJson(entry, {}),
            keys,
            secondary_keys: secondary,
            content: String(entry.content || ''),
            enabled: entry.enabled !== false,
            insertion_order: Number.isFinite(Number(entry.insertion_order)) ? Number(entry.insertion_order) : index,
            case_sensitive: !!entry.case_sensitive,
            name: entry.title || entry.name || '',
            priority: Number.isFinite(Number(entry.priority)) ? Number(entry.priority) : 0,
            id: Number.isFinite(Number(entry.id)) ? Number(entry.id) : index + 1,
            comment: entry.comment || '',
            selective: secondary.length > 0 || !!entry.selective,
            constant: entry.constant === true || entry.strategy === 'blue_constant',
            position: (entry.position === 'before_char' || entry.position === 'after_char') ? entry.position : 'after_char'
          };
        })
      };
    }

    function flattenSections(obj, keys) {
      if (!obj || typeof obj !== 'object') return '';
      const parts = [];
      keys.forEach(k => { if (obj[k]) parts.push(`${k}:\n${stringifyField(obj[k])}`); });
      return parts.join('\n\n');
    }

    function stringifyField(value) {
      if (value == null) return '';
      if (typeof value === 'string') return value;
      if (Array.isArray(value)) return value.map(stringifyField).join('\n');
      if (typeof value === 'object') return Object.entries(value).map(([k,v]) => `${k}: ${stringifyField(v)}`).join('\n');
      return String(value);
    }

    function validateCharacterCard(card) {
      const errors = [], warnings = [], tips = [];
      if (!card || typeof card !== 'object') errors.push('JSON 顶层必须是对象。');
      if (card.spec !== 'chara_card_v2') warnings.push('当前不是标准 V2 包装结构，建议点击“包装为 V2”。');
      if (!card.data || typeof card.data !== 'object') errors.push('缺少 data 对象。');
      const d = card.data || {};
      if (!d.name) errors.push('缺少角色名 data.name。');
      if (!d.description) warnings.push('缺少 description。酒馆仍可能导入，但角色背景会很弱。');
      if (!d.personality) warnings.push('缺少 personality。建议补充核心性格、行为模式和说话风格。');
      if (!d.scenario) warnings.push('缺少 scenario。建议写清楚故事开局环境和 user 关系。');
      if (!d.first_mes) warnings.push('缺少 first_mes。没有开场白会影响初始体验。');
      if (d.alternate_greetings && !Array.isArray(d.alternate_greetings)) errors.push('alternate_greetings 必须是数组。');
      if (d.tags && !Array.isArray(d.tags)) errors.push('tags 必须是数组。');
      if (d.extensions && typeof d.extensions !== 'object') errors.push('extensions 必须是对象。');
      if (d.character_book) {
        if (typeof d.character_book !== 'object') errors.push('character_book 必须是对象。');
        if (d.character_book.entries && !Array.isArray(d.character_book.entries)) errors.push('character_book.entries 必须是数组。');
        (d.character_book.entries || []).forEach((e, i) => {
          if (!Array.isArray(e.keys)) warnings.push(`世界书第 ${i+1} 条 keys 不是数组，建议规范化。`);
          if (!e.content) warnings.push(`世界书第 ${i+1} 条缺少 content。`);
        });
      }
      if (JSON.stringify(card).length > 350000) warnings.push('角色卡体积较大，可能影响导入或使用体验。');
      if ((d.description || '').length < 80) tips.push('description 较短。若想要稳定人设，建议写得更具体。');
      if ((d.first_mes || '').length < 40) tips.push('first_mes 较短。建议加入场景、动作、语气和互动钩子。');
      return { errors, warnings, tips, ok: errors.length === 0 };
    }

    function renderValidatorResult(result, normalized) {
      const box = document.getElementById('validatorResult');
      const preview = document.getElementById('validatorPreview');
      if (!box || !preview) return;
      if (!result) {
        box.innerHTML = '<div class="summary-item"><strong>等待检查</strong>粘贴 JSON 后点击“检查结构”。</div>';
        preview.textContent = '';
        return;
      }
      const rows = [];
      rows.push(`<div class="summary-item"><strong>${result.ok ? '结构可导出' : '存在明显问题'}</strong>${result.ok ? '没有发现会阻止导出的结构错误。' : '请先处理红色错误。'}</div>`);
      result.errors.forEach(x => rows.push(`<div class="summary-item" style="border-color:color-mix(in srgb, var(--danger), transparent 55%)"><strong>错误</strong>${escapeHtml(x)}</div>`));
      result.warnings.forEach(x => rows.push(`<div class="summary-item" style="border-color:color-mix(in srgb, var(--warning), transparent 55%)"><strong>建议</strong>${escapeHtml(x)}</div>`));
      result.tips.forEach(x => rows.push(`<div class="summary-item"><strong>提示</strong>${escapeHtml(x)}</div>`));
      box.innerHTML = rows.join('');
      preview.textContent = normalized ? JSON.stringify({
        spec: normalized.spec,
        spec_version: normalized.spec_version,
        name: normalized.data?.name || '',
        has_description: !!normalized.data?.description,
        has_personality: !!normalized.data?.personality,
        has_scenario: !!normalized.data?.scenario,
        has_first_mes: !!normalized.data?.first_mes,
        alternate_greetings: normalized.data?.alternate_greetings?.length || 0,
        tags: normalized.data?.tags || [],
        worldbook_entries: normalized.data?.character_book?.entries?.length || 0
      }, null, 2) : '';
    }

    function runValidatorCheck(wrap=false) {
      try {
        const parsed = parseValidatorInput();
        const normalized = normalizeCharacterCard(parsed);
        const result = validateCharacterCard(normalized);
        state.validator.normalized = normalized;
        state.validator.lastResult = result;
        if (wrap) {
          state.validator.input = JSON.stringify(normalized, null, 2);
          document.getElementById('validatorInput').value = state.validator.input;
        }
        saveState();
        renderValidatorResult(result, normalized);
        toast(result.ok ? '检查完成：结构可导出。' : '检查完成：发现需要处理的问题。');
        return normalized;
      } catch (e) {
        const result = { ok:false, errors:['JSON 解析失败：' + e.message], warnings:[], tips:[] };
        state.validator.lastResult = result;
        state.validator.normalized = null;
        saveState();
        renderValidatorResult(result, null);
        toast('JSON 解析失败。');
        return null;
      }
    }

    async function aiFixCharacterJson() {
      const raw = getValidatorRawText();
      if (!raw) return toast('请先粘贴需要修复的 JSON 或内容。');
      const result = await callAI([
        { role:'system', content: buildSystemPrompt('你是 SillyTavern 角色卡 JSON 结构修复助手。请把用户内容整理成严格 JSON，尽量兼容 chara_card_v2。只输出 JSON，不要解释。不要因为字段为空而报错，可以合理补全或留空。') },
        { role:'user', content: raw }
      ]);
      state.validator.input = result;
      document.getElementById('validatorInput').value = result;
      saveState();
      toast('AI 修复结果已填入输入框，请再点“检查结构”。');
    }

    function downloadValidatorCard() {
      const normalized = runValidatorCheck(true);
      if (!normalized) return;
      const unified = normalizeBundle(normalized, 'validator-download').characterCard;
      state.validator.normalized = unified;
      state.validator.input = JSON.stringify(unified, null, 2);
      saveState();
      openCharacterExportModal(unified, unified.data?.name || 'character-card');
    }



    function renderPackage() {
      const titleInput = document.getElementById('packageTitleInput');
      const guideInput = document.getElementById('packageGuideInput');
      if (!titleInput || !guideInput) return;

      titleInput.value = state.package.title || '';
      guideInput.value = state.package.installGuide || defaultInstallGuide();

      titleInput.oninput = () => {
        state.package.title = titleInput.value;
        scheduleSave();
        renderPackagePreview();
      };
      guideInput.oninput = () => {
        state.package.installGuide = guideInput.value;
        scheduleSave();
        renderPackagePreview();
      };

      renderPackagePreview();
    }

    function defaultInstallGuide() {
      return `安装建议：
1. 先导入 character-card.json 到 SillyTavern。
2. 如果世界书没有被角色卡完整带入，请单独导入 worldbook.json。
3. MVU / 状态栏内容需要按你的酒馆玩法复制到对应预设、世界书、Quick Reply 或状态栏规则中。
4. 如果使用了全局酒馆预设，请确认当前模型与预设匹配。
5. 导入后先开一局短对话测试：角色人设、世界书触发、状态栏更新是否稳定。`;
    }

    function getPackageParts() {
      let characterCard = null;
      try { characterCard = state.generatedAssets?.lastCharacterCard ? normalizeBundle(state.generatedAssets.lastCharacterCard, 'package').characterCard : null; } catch {}
      if (!characterCard) {
        try { characterCard = normalizeBundle(state.validator.normalized || JSON.parse(stripJsonFence(state.validator.input || '{}')), 'package-validator').characterCard; } catch {}
      }
      if (!characterCard) {
        try { characterCard = buildUnifiedCharacterCard(); } catch {}
      }

      let worldbook = null;
      try {
        const wb = worldbookExportObject();
        if (wb.entries && wb.entries.length) worldbook = wb;
      } catch {}

      let mvu = null;
      try {
        const mv = mvuExportObject();
        if (mv?.mvu_status_system?.variables?.length || mv?.mvu_status_system?.visible_status_bar) mvu = mv;
      } catch {}

      let wizard = null;
      if (state.wizard && Object.values(state.wizard.outputs || {}).some(Boolean)) {
        wizard = {
          input: state.wizard.input,
          outputs: state.wizard.outputs
        };
      }

      return { characterCard, worldbook, mvu, wizard };
    }

    function buildExportPackage() {
      state.package.title = document.getElementById('packageTitleInput')?.value || state.package.title || '';
      state.package.installGuide = document.getElementById('packageGuideInput')?.value || state.package.installGuide || defaultInstallGuide();
      const parts = getPackageParts();

      return {
        app: 'Tavern Studio',
        package_version: 1,
        exported_at: new Date().toISOString(),
        title: state.package.title || parts.characterCard?.data?.name || '未命名导出包',
        files: {
          character_card: parts.characterCard || null,
          worldbook: parts.worldbook || null,
          mvu_status: parts.mvu || null,
          install_guide: state.package.installGuide,
          wizard_raw_outputs: parts.wizard || null
        }
      };
    }

    function renderPackagePreview() {
      const statusBox = document.getElementById('packageStatus');
      const preview = document.getElementById('packagePreview');
      if (!statusBox || !preview) return;

      const parts = getPackageParts();
      const rows = [
        ['角色卡', parts.characterCard ? `已准备：${parts.characterCard.data?.name || '未命名角色'}` : '未准备。建议先去“导出校验器”包装为 V2。'],
        ['世界书', parts.worldbook ? `已准备：${parts.worldbook.entries?.length || 0} 个条目` : '未准备。可去“世界书编辑器”添加。'],
        ['MVU', parts.mvu ? `已准备：${parts.mvu?.mvu_status_system?.variables?.length || 0} 个变量` : '未准备。可去“MVU 编辑器”添加。'],
        ['安装说明', (document.getElementById('packageGuideInput')?.value || state.package.installGuide || defaultInstallGuide()).trim() ? '已准备' : '未填写']
      ];

      statusBox.innerHTML = rows.map(([k, v]) => `<div class="summary-item"><strong>${k}</strong>${escapeHtml(v)}</div>`).join('');
      preview.textContent = JSON.stringify(buildExportPackage(), null, 2);
    }

    function downloadPackagePart(type) {
      const pack = buildExportPackage();
      const base = safeFileName(pack.title || 'tavern-package');

      if (type === 'all') {
        downloadJson(pack, base + '-full-package.json');
        return;
      }
      if (type === 'card') {
        if (!pack.files.character_card) return toast('还没有角色卡。请先去导出校验器准备。');
        downloadJson(pack.files.character_card, safeFileName(pack.files.character_card.data?.name || 'character-card') + '.json');
        return;
      }
      if (type === 'world') {
        if (!pack.files.worldbook) return toast('还没有世界书。请先去世界书编辑器准备。');
        downloadJson(pack.files.worldbook, base + '-worldbook.json');
        return;
      }
      if (type === 'mvu') {
        if (!pack.files.mvu_status) return toast('还没有 MVU。请先去 MVU 编辑器准备。');
        downloadJson(pack.files.mvu_status, base + '-mvu.json');
        return;
      }
      if (type === 'guide') {
        downloadText(pack.files.install_guide || defaultInstallGuide(), base + '-install-guide.txt');
      }
    }



    function tryParseAnyJson(text) {
      const parsed = extractJsonFromText(text);
      if (parsed) return parsed;
      return JSON.parse(stripJsonFence(text));
    }


    const EXAMPLE_TAG_SEED = [
      [
            "角色数量 / 卡类型",
            "决定这张卡是单人、双人、多人还是大世界。",
            "character",
            "single",
            "1",
            [
                  "单人主角",
                  "双人搭档",
                  "CP双人",
                  "宿敌双人",
                  "主仆双人",
                  "双生子",
                  "三人小队",
                  "宿舍群像",
                  "家族群像",
                  "组织群像",
                  "后宫群像",
                  "调查团",
                  "大世界模组",
                  "城市模组",
                  "学院模组",
                  "宫廷模组"
            ]
      ],
      [
            "发型 / 头发",
            "头发颜色、发型、质感和辨识度。",
            "character",
            "multiple",
            "4",
            [
                  "黑发",
                  "白发",
                  "银发",
                  "金发",
                  "红发",
                  "蓝黑发",
                  "棕发",
                  "灰发",
                  "挑染",
                  "渐变发",
                  "长直发",
                  "大波浪",
                  "微卷短发",
                  "狼尾",
                  "高马尾",
                  "低马尾",
                  "双马尾",
                  "丸子头",
                  "寸头",
                  "背头",
                  "凌乱发",
                  "湿发感",
                  "发尾微卷",
                  "发间编辫",
                  "遮眼刘海",
                  "中分",
                  "侧分",
                  "无发"
            ]
      ],
      [
            "眼睛 / 目光",
            "眼睛颜色、神态、注视感。",
            "character",
            "multiple",
            "4",
            [
                  "黑瞳",
                  "琥珀眼",
                  "金瞳",
                  "银灰眼",
                  "蓝眼",
                  "绿眼",
                  "红眼",
                  "紫眼",
                  "异色瞳",
                  "猫眼",
                  "蛇瞳",
                  "机械义眼",
                  "无光眼",
                  "温柔眼神",
                  "冷淡注视",
                  "压迫感目光",
                  "湿漉漉的眼睛",
                  "笑眼",
                  "下垂眼",
                  "上挑眼",
                  "眼下痣",
                  "黑眼圈",
                  "泪痣"
            ]
      ],
      [
            "脸部 / 气质",
            "脸部风格、五官气质和整体印象。",
            "character",
            "multiple",
            "4",
            [
                  "清冷",
                  "艳丽",
                  "锋利",
                  "病弱感",
                  "少年感",
                  "成熟感",
                  "贵气",
                  "破碎感",
                  "无害感",
                  "危险感",
                  "禁欲感",
                  "慵懒",
                  "野性",
                  "圣洁",
                  "阴郁",
                  "端正俊美",
                  "浓颜",
                  "淡颜",
                  "娃娃脸",
                  "高鼻梁",
                  "薄唇",
                  "笑起来很甜",
                  "不笑很凶"
            ]
      ],
      [
            "体型 / 身体特征",
            "身高、体态、伤痕、非人特征。",
            "character",
            "multiple",
            "5",
            [
                  "高挑",
                  "娇小",
                  "修长",
                  "强壮",
                  "精瘦",
                  "肌肉明显",
                  "柔软体态",
                  "宽肩窄腰",
                  "病弱纤细",
                  "运动员体格",
                  "疤痕",
                  "纹身",
                  "旧伤",
                  "机械义肢",
                  "兽耳",
                  "尾巴",
                  "角",
                  "翅膀",
                  "鳞片",
                  "尖耳",
                  "人偶关节",
                  "发光纹路"
            ]
      ],
      [
            "服装 / 日常衣着",
            "日常、居家、外出和风格化穿搭。",
            "character",
            "multiple",
            "5",
            [
                  "白衬衫",
                  "黑高领",
                  "风衣",
                  "长大衣",
                  "西装",
                  "制服",
                  "校服",
                  "军装",
                  "骑士装",
                  "修女服",
                  "神父服",
                  "旗袍",
                  "汉服",
                  "和服",
                  "洛丽塔",
                  "哥特装",
                  "皮衣",
                  "机能风",
                  "赛博夹克",
                  "实验服",
                  "围裙",
                  "针织衫",
                  "睡袍",
                  "宽松卫衣",
                  "长靴",
                  "手套",
                  "面纱",
                  "斗篷"
            ]
      ],
      [
            "配饰 / 道具",
            "首饰、武器、随身物、象征物。",
            "character",
            "multiple",
            "6",
            [
                  "戒指",
                  "项链",
                  "耳坠",
                  "眼镜",
                  "单片眼镜",
                  "手杖",
                  "怀表",
                  "袖扣",
                  "面具",
                  "绷带",
                  "手套",
                  "发带",
                  "铃铛",
                  "护身符",
                  "长剑",
                  "匕首",
                  "枪械",
                  "法杖",
                  "塔罗牌",
                  "烟斗",
                  "打火机",
                  "旧书",
                  "机械工具箱",
                  "药箱",
                  "相机",
                  "录音笔"
            ]
      ],
      [
            "身份 / 职业",
            "角色的社会身份、职业和剧情定位。",
            "character",
            "multiple",
            "4",
            [
                  "财阀继承人",
                  "黑帮首领",
                  "医生",
                  "心理医生",
                  "律师",
                  "教授",
                  "学生",
                  "侦探",
                  "杀手",
                  "保镖",
                  "警察",
                  "军官",
                  "骑士",
                  "国王",
                  "王子",
                  "公主",
                  "神官",
                  "巫师",
                  "炼金术师",
                  "机械师",
                  "黑客",
                  "偶像",
                  "演员",
                  "作家",
                  "画家",
                  "咖啡店老板",
                  "旅店老板",
                  "怪物猎人",
                  "赏金猎人",
                  "仿生人"
            ]
      ],
      [
            "种族 / 存在类型",
            "人类、幻想种族、怪异存在等。",
            "character",
            "multiple",
            "3",
            [
                  "人类",
                  "吸血鬼",
                  "狼人",
                  "恶魔",
                  "天使",
                  "龙族",
                  "精灵",
                  "人鱼",
                  "妖怪",
                  "鬼魂",
                  "神明",
                  "半神",
                  "魔女",
                  "仿生人",
                  "AI",
                  "克隆人",
                  "改造人",
                  "人偶",
                  "怪物",
                  "旧日眷属",
                  "兽人",
                  "猫妖",
                  "狐妖",
                  "蛇族",
                  "亡灵"
            ]
      ],
      [
            "核心性格",
            "最稳定的人格特质。",
            "character",
            "multiple",
            "5",
            [
                  "温柔",
                  "冷淡",
                  "傲慢",
                  "毒舌",
                  "克制",
                  "偏执",
                  "占有欲强",
                  "病态浪漫",
                  "忠犬",
                  "疯批",
                  "腹黑",
                  "阳光",
                  "阴郁",
                  "敏感",
                  "迟钝",
                  "狡猾",
                  "正直",
                  "理想主义",
                  "现实主义",
                  "浪漫主义",
                  "悲观",
                  "乐观",
                  "慵懒",
                  "严谨",
                  "控制欲强",
                  "缺乏安全感"
            ]
      ],
      [
            "恋爱 / 关系表现",
            "亲密关系中的动态和张力。",
            "character",
            "multiple",
            "5",
            [
                  "慢热",
                  "一见钟情",
                  "旧情复燃",
                  "暗恋",
                  "双向暗恋",
                  "契约关系",
                  "强强拉扯",
                  "年上",
                  "年下",
                  "青梅竹马",
                  "破镜重圆",
                  "先婚后爱",
                  "欢喜冤家",
                  "宿敌变恋人",
                  "救赎关系",
                  "共犯关系",
                  "主仆关系",
                  "师徒关系",
                  "上司下属",
                  "保护欲强",
                  "吃醋明显",
                  "口是心非",
                  "爱而不自知"
            ]
      ],
      [
            "行为习惯 / 小动作",
            "让角色更鲜活的小习惯。",
            "character",
            "multiple",
            "5",
            [
                  "整理袖口",
                  "摩挲戒指",
                  "低声笑",
                  "避开视线",
                  "直视对方",
                  "习惯抽烟",
                  "喝黑咖啡",
                  "随身带糖",
                  "夜间失眠",
                  "写日记",
                  "收集旧物",
                  "洁癖",
                  "路痴",
                  "方向感极强",
                  "说话前停顿",
                  "用敬语",
                  "喜欢摸头",
                  "不擅长道歉",
                  "情绪越强越冷静",
                  "紧张时咬唇"
            ]
      ],
      [
            "说话风格",
            "台词语气、称呼和表达方式。",
            "character",
            "multiple",
            "4",
            [
                  "低沉温和",
                  "冷静简短",
                  "礼貌疏离",
                  "甜腻撒娇",
                  "阴阳怪气",
                  "古风雅言",
                  "贵族腔调",
                  "军人式简洁",
                  "学术腔",
                  "黑色幽默",
                  "直白粗鲁",
                  "慢条斯理",
                  "命令式",
                  "哄骗式",
                  "克制暧昧",
                  "毒舌但关心",
                  "喜欢用昵称",
                  "总是称呼全名",
                  "很少说爱",
                  "擅长反问"
            ]
      ],
      [
            "关系身份 / user定位",
            "user 与角色或群体的关系。",
            "character",
            "multiple",
            "3",
            [
                  "恋人",
                  "旧情人",
                  "未婚夫/妻",
                  "契约对象",
                  "搭档",
                  "队友",
                  "室友",
                  "邻居",
                  "学生",
                  "老师",
                  "上司",
                  "下属",
                  "主人",
                  "仆从",
                  "猎物",
                  "保护对象",
                  "共犯",
                  "敌人",
                  "俘虏",
                  "救命恩人",
                  "失忆前恋人",
                  "新来成员",
                  "被选中者"
            ]
      ],
      [
            "背景时代 / 题材",
            "大背景类型。",
            "worldbook",
            "multiple",
            "4",
            [
                  "现代都市",
                  "校园",
                  "豪门",
                  "黑帮",
                  "娱乐圈",
                  "悬疑推理",
                  "末日废土",
                  "赛博朋克",
                  "星际科幻",
                  "西幻",
                  "中式玄幻",
                  "古风权谋",
                  "宫廷",
                  "民国",
                  "蒸汽朋克",
                  "克苏鲁",
                  "怪谈",
                  "无限流",
                  "末世异能",
                  "都市异能",
                  "魔法学院",
                  "骑士王国",
                  "海盗时代",
                  "地下城",
                  "神话重构"
            ]
      ],
      [
            "世界规则 / 特殊机制",
            "魔法、科技、社会规则、剧情机制。",
            "worldbook",
            "multiple",
            "5",
            [
                  "魔法分级",
                  "血脉继承",
                  "契约召唤",
                  "神明赐福",
                  "污染值",
                  "理智值",
                  "异能觉醒",
                  "机械义体",
                  "记忆交易",
                  "身份阶级",
                  "家族继承",
                  "禁忌实验",
                  "怪物入侵",
                  "时间循环",
                  "梦境世界",
                  "平行世界",
                  "末日资源稀缺",
                  "黑市交易",
                  "学院积分制",
                  "骑士誓约",
                  "王权斗争",
                  "AI 管理社会"
            ]
      ],
      [
            "地点 / 场景",
            "常用地点和开局场景。",
            "worldbook",
            "multiple",
            "5",
            [
                  "私人庄园",
                  "地下酒吧",
                  "医院",
                  "实验室",
                  "图书馆",
                  "咖啡馆",
                  "雨夜街道",
                  "旧公寓",
                  "豪华酒店",
                  "学校天台",
                  "学生宿舍",
                  "王宫",
                  "教堂",
                  "森林深处",
                  "边境小镇",
                  "魔法学院",
                  "地下城入口",
                  "星舰",
                  "空间站",
                  "废弃工厂",
                  "机械车间",
                  "审讯室",
                  "黑市",
                  "港口",
                  "列车",
                  "温室花房"
            ]
      ],
      [
            "组织 / 势力",
            "世界书可用的组织势力。",
            "worldbook",
            "multiple",
            "5",
            [
                  "财阀集团",
                  "黑帮家族",
                  "秘密教会",
                  "魔法议会",
                  "骑士团",
                  "佣兵团",
                  "调查局",
                  "研究所",
                  "反抗军",
                  "王室",
                  "贵族院",
                  "地下拍卖会",
                  "杀手组织",
                  "猎人协会",
                  "黑市联盟",
                  "星际舰队",
                  "企业城邦",
                  "AI 中枢",
                  "旧神教团",
                  "学院学生会",
                  "守夜人组织"
            ]
      ],
      [
            "剧情钩子",
            "开局或中期推进事件。",
            "worldbook",
            "multiple",
            "4",
            [
                  "雨夜相遇",
                  "任务委托",
                  "意外同居",
                  "契约签订",
                  "被迫合作",
                  "失忆醒来",
                  "逃亡追捕",
                  "家族联姻",
                  "秘密调查",
                  "校园转学",
                  "舞会重逢",
                  "拍卖会事故",
                  "实验体逃脱",
                  "怪谈降临",
                  "沙暴避难",
                  "星舰事故",
                  "王位继承",
                  "禁地探索",
                  "时间循环开始",
                  "旧案重启"
            ]
      ],
      [
            "群像结构",
            "双人 / 多人卡的组织方式。",
            "character",
            "multiple",
            "3",
            [
                  "双主角并行",
                  "一主一副",
                  "三人修罗场",
                  "四人小队",
                  "宿舍日常",
                  "家族成员",
                  "骑士小队",
                  "偶像团体",
                  "调查小组",
                  "佣兵团",
                  "学生会",
                  "反派组织",
                  "王室兄弟姐妹",
                  "师门群像",
                  "酒馆常驻客",
                  "NPC轮流登场"
            ]
      ],
      [
            "群体关系网",
            "多人卡内部关系。",
            "character",
            "multiple",
            "4",
            [
                  "互相保护",
                  "彼此猜忌",
                  "明争暗斗",
                  "队长与队员",
                  "兄弟姐妹",
                  "旧友重逢",
                  "三角关系",
                  "竞争对手",
                  "师徒链",
                  "上下级",
                  "家族内斗",
                  "共同秘密",
                  "共同创伤",
                  "临时结盟",
                  "一人被团宠",
                  "一人被排斥",
                  "全员各怀鬼胎"
            ]
      ],
      [
            "大世界叙事风格",
            "世界卡 / GM 卡的叙事方式。",
            "worldbook",
            "multiple",
            "3",
            [
                  "沉浸式旁白",
                  "冷静 GM",
                  "电影感叙事",
                  "黑暗童话",
                  "史诗感",
                  "日常轻喜剧",
                  "悬疑压迫",
                  "克系不可知",
                  "浪漫幻想",
                  "残酷现实",
                  "诗意描写",
                  "任务驱动",
                  "开放探索",
                  "章节式推进",
                  "随机事件"
            ]
      ],
      [
            "状态栏变量",
            "状态栏/MVU 常用变量。",
            "mvu",
            "multiple",
            "8",
            [
                  "时间",
                  "地点",
                  "天气",
                  "角色情绪",
                  "user状态",
                  "好感度",
                  "信任度",
                  "占有欲",
                  "关系张力",
                  "危险值",
                  "污染值",
                  "理智值",
                  "体力",
                  "伤势",
                  "衣着",
                  "当前事件",
                  "隐藏秘密",
                  "任务进度",
                  "阵营声望",
                  "金钱/资源",
                  "线索",
                  "旗标 flags"
            ]
      ],
      [
            "状态栏风格",
            "可见状态栏的表现风格。",
            "mvu",
            "multiple",
            "3",
            [
                  "简洁列表",
                  "华丽卡片",
                  "古风卷轴",
                  "赛博面板",
                  "系统日志",
                  "调查档案",
                  "恋爱数值栏",
                  "RPG状态面板",
                  "手账风",
                  "神秘塔罗",
                  "黑金仪式感",
                  "学院档案",
                  "医疗监测",
                  "AI终端"
            ]
      ],
      [
            "NSFW / 边界倾向",
            "只用于虚构成年人角色，建议同时设置限制和同意规则。",
            "character",
            "multiple",
            "5",
            [
                  "成年人限定",
                  "自愿边界",
                  "重视事后照顾",
                  "慢热亲密",
                  "语言引导",
                  "占有欲",
                  "轻度束缚",
                  "支配倾向",
                  "顺从倾向",
                  "调情拉扯",
                  "拒绝即停止",
                  "安全词",
                  "不接受非自愿",
                  "不接受未成年",
                  "不接受严重伤害"
            ]
      ],
      [
            "禁忌 / 限制",
            "角色或剧情中不想出现的内容。",
            "character",
            "multiple",
            "5",
            [
                  "不强迫 user",
                  "不伤害无辜",
                  "不背叛核心承诺",
                  "不突然黑化",
                  "不突然降智",
                  "不 OOC",
                  "不替 user 行动",
                  "不跳过关键剧情",
                  "不直接满好感",
                  "不省略状态栏",
                  "不使用代码块",
                  "不剧透隐藏秘密"
            ]
      ]
];

    function makeExampleTagCategory(seed) {
      const [name, note, target, selectionMode, maxSelected, tags] = seed;
      return {
        id: uid(),
        name,
        note,
        target,
        selectionMode,
        maxSelected,
        tags: tags.map(tag => ({ id: uid(), name: tag }))
      };
    }

    function buildExampleTagLibrary() {
      return {
        selectedCategoryId: null,
        mode: 'select',
        selections: {},
        categories: EXAMPLE_TAG_SEED.map(makeExampleTagCategory)
      };
    }

    function loadExampleTagLibrary() {
      const hasExisting = (state.tags.categories || []).some(c => c.name || (c.tags && c.tags.length));
      if (hasExisting && !confirm('载入示例标签库会覆盖当前标签库。继续吗？')) return;
      state.tags = buildExampleTagLibrary();
      state.tags.selectedCategoryId = state.tags.categories[0]?.id || null;
      state.tags.mode = 'select';
      state.tags.selections = {};
      saveState();
      renderTags();
      toast('示例标签库已载入。');
    }


    function selectedTagsByCategory() {
      state.tags.selections = state.tags.selections || {};
      return (state.tags.categories || []).map(cat => {
        const selectedIds = new Set(state.tags.selections[cat.id] || []);
        const selectedTags = (cat.tags || [])
          .filter(tag => selectedIds.has(tag.id))
          .map(tag => tag.name)
          .filter(Boolean);
        return {
          categoryId: cat.id,
          category: cat.name || '未命名分类',
          note: cat.note || '',
          target: cat.target || 'character',
          selectionMode: cat.selectionMode || 'multiple',
          tags: selectedTags
        };
      }).filter(group => group.tags.length);
    }

    function selectedTagPrompt() {
      const groups = selectedTagsByCategory();
      if (!groups.length) return '尚未选择标签。';
      return groups.map(group => {
        return [
          `分类：${group.category}`,
          `说明：${group.note || '无'}`,
          `目标：${group.target}`,
          `已选标签：${group.tags.join('、')}`
        ].join('\\n');
      }).join('\\n\\n');
    }

    function renderTagSelectionPanel() {
      const panel = document.getElementById('tagSelectionPanel');
      const preview = document.getElementById('selectedTagPromptPreview');
      if (!panel || !preview) return;

      state.tags.selections = state.tags.selections || {};

      const cats = state.tags.categories || [];
      if (!cats.length) {
        panel.innerHTML = '<div class="empty-state">还没有标签库。请先新增分类或导入标签库。</div>';
        preview.value = '尚未选择标签。';
        return;
      }

      panel.innerHTML = `
        <div class="tag-select-grid">
          ${cats.map(cat => {
            const selected = new Set(state.tags.selections[cat.id] || []);
            const tags = cat.tags || [];
            return `
              <div class="tag-select-category">
                <div class="tag-select-heading"><h4>${escapeHtml(cat.name || '未命名分类')}</h4><span>${selected.size} 已选</span></div>
                <div class="field-hint">${escapeHtml(cat.note || '这个分类还没有说明。')}</div>
                <div class="tag-chip-wrap">
                  ${tags.length ? tags.map(tag => `
                    <button class="tag-option ${selected.has(tag.id) ? 'active' : ''}" data-select-tag-cat="${cat.id}" data-select-tag-id="${tag.id}">
                      ${escapeHtml(tag.name || '未命名标签')}
                    </button>
                  `).join('') : '<div class="empty-state" style="width:100%">这个分类还没有标签。</div>'}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      panel.querySelectorAll('[data-select-tag-id]').forEach(btn => btn.addEventListener('click', () => {
        const catId = btn.dataset.selectTagCat;
        const tagId = btn.dataset.selectTagId;
        const cat = state.tags.categories.find(c => c.id === catId);
        const current = state.tags.selections[catId] || [];
        const exists = current.includes(tagId);

        if (exists) {
          state.tags.selections[catId] = current.filter(id => id !== tagId);
        } else if (cat?.selectionMode === 'single') {
          state.tags.selections[catId] = [tagId];
        } else {
          state.tags.selections[catId] = [...current, tagId];
        }

        saveState();
        renderTagSelectionPanel();
      }));

      preview.value = selectedTagPrompt();
    }

    async function generateFromSelectedTags(target) {
      const tagPrompt = selectedTagPrompt();
      if (tagPrompt === '尚未选择标签。') {
        toast('请先选择标签。');
        return;
      }

      const buttonId = target === 'character' ? 'generateFromTagsCharBtn' : target === 'worldbook' ? 'generateFromTagsWorldBtn' : 'generateFromTagsMvuBtn';
      setButtonLoading(buttonId, true, '生成中…');

      const systemPrompt = target === 'character'
        ? `${WIZARD_STEPS[0].prompt}\\n\\n请在最后额外输出一个 SillyTavern V2 角色卡 JSON。只输出 JSON 或 YAML，不要解释。`
        : target === 'worldbook'
          ? WIZARD_STEPS[1].prompt
          : WIZARD_STEPS[2].prompt;

      const result = await callAI([
        { role: 'system', content: buildSystemPrompt(systemPrompt) },
        { role: 'user', content: `用户从标签库中选择了以下标签：\\n\\n${tagPrompt}\\n\\n请根据这些标签生成内容。` }
      ]);

      const title = target === 'character' ? '标签生成角色卡' : target === 'worldbook' ? '标签生成世界书' : '标签生成 MVU';
      state.works.unshift(createWork(title, target === 'mvu' ? 'status' : 'character', result));

      if (target === 'character') {
        sendJsonToValidatorFromText(result, true);
      }

      if (target === 'worldbook') {
        try {
          tryImportWorldbookObject(tryParseAnyJson(result));
        } catch {}
      }

      if (target === 'mvu') {
        try {
          tryImportMvuObject(tryParseAnyJson(result));
        } catch {}
      }

      saveState();
      openPreview(title, result, safeFileName(title) + '.json');
      setButtonLoading(buttonId, false);
      toast('标签生成完成，已保存到作品库。');
    }




    function cleanGeneratedTextForDescription(text) {
      let src = String(text || '').trim();
      if (!src) return '';

      // Remove markdown code fences but keep inner content.
      src = src.replace(/```(?:yaml|yml|json|JSON|YAML)?\s*/g, '');
      src = src.replace(/```/g, '');

      // Remove wizard step separators and large markdown headings.
      src = src.replace(/\n-{5,}\n/g, '\n\n');
      src = src.replace(/^#\s*第[一二三四五六七八九十\d]+步[^\n]*\n+/gm, '');
      src = src.replace(/^#\s*[^\n]+\n+/gm, '');

      // Remove obvious wrapper keys if AI output was nested.
      src = src.replace(/^\s*character_profile:\s*\n/i, '');
      src = src.replace(/^\s*["']?description["']?\s*[:：]\s*/i, '');

      // Compact too many blank lines.
      src = src.replace(/\n{3,}/g, '\n\n').trim();

      return src;
    }

    function cleanObjectStrings(value) {
      if (value == null) return value;
      if (typeof value === 'string') return cleanGeneratedTextForDescription(value);
      if (Array.isArray(value)) return value.map(cleanObjectStrings);
      if (typeof value === 'object') {
        const out = {};
        Object.entries(value).forEach(([k, v]) => {
          out[k] = cleanObjectStrings(v);
        });
        return out;
      }
      return value;
    }

    function compactForDescription(value, limit=6000) {
      const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
      if (!text) return '';
      return text.length > limit ? text.slice(0, limit) + '\n……内容过长，已截断，完整内容仍保存在角色卡 JSON 字段中。' : text;
    }

    function structuredDescriptionObject(data) {
      const d = data || {};
      const obj = {};

      obj.创作模式 = currentProjectModeLabel();
      if (d.name) obj.角色名 = d.name;
      if (d.description_original) {
        obj.角色设定 = cleanGeneratedTextForDescription(d.description_original);
      } else if (d.description) {
        obj.角色设定 = cleanGeneratedTextForDescription(d.description);
      }

      if (d.personality) obj.性格 = cleanGeneratedTextForDescription(d.personality);
      if (d.scenario) obj.场景 = cleanGeneratedTextForDescription(d.scenario);
      if (d.first_mes) obj.开场白 = cleanGeneratedTextForDescription(d.first_mes);
      if (d.mes_example) obj.示例对话 = cleanGeneratedTextForDescription(d.mes_example);
      if (d.system_prompt) obj.系统提示 = cleanGeneratedTextForDescription(d.system_prompt);
      if (d.post_history_instructions) obj.后置指令 = cleanGeneratedTextForDescription(d.post_history_instructions);
      if (Array.isArray(d.alternate_greetings) && d.alternate_greetings.length) {
        obj.备用开场白 = d.alternate_greetings.map(cleanGeneratedTextForDescription);
      }
      if (Array.isArray(d.tags) && d.tags.length) obj.标签 = d.tags;

      const bookEntries = d.character_book?.entries;
      if (Array.isArray(bookEntries) && bookEntries.length) {
        obj.世界书摘要 = bookEntries.slice(0, 12).map(e => ({
          条目: e.name || e.title || e.comment || '未命名条目',
          关键词: e.keys || e.key || [],
          内容: compactForDescription(e.content || '', 1200)
        }));
      }

      const mvu = d.extensions?.tavern_studio?.mvu_status_system;
      if (mvu) {
        obj.状态栏_MVU = cleanObjectStrings(mvu);
      }

      return cleanObjectStrings(obj);
    }


    function exportedDescriptionJson(data) {
      const obj = structuredDescriptionObject(data || {});
      return JSON.stringify(obj, null, 2);
    }

    function cardWithJsonDescription(card) {
      const out = JSON.parse(JSON.stringify(card || {}));
      out.data = out.data || {};
      if (!out.data.description_original) {
        out.data.description_original = out.data.description || '';
      }
      out.data.description = exportedDescriptionJson(out.data);
      return out;
    }

    function tryParseAnyJson(text) {
      const parsed = extractJsonFromText(text);
      if (parsed) return parsed;
      return JSON.parse(stripJsonFence(text));
    }

    function latestChatJsonObject() {
      if (state.chat.lastGeneratedJson) return state.chat.lastGeneratedJson;
      const last = [...(state.chat.messages || [])].reverse().find(m => m.role === 'assistant' && extractJsonFromText(m.content));
      if (!last) return null;
      const parsed = extractJsonFromText(last.content);
      if (parsed) state.chat.lastGeneratedJson = parsed;
      return parsed;
    }

    function normalizeChatCardOnly(input) {
      return cardWithJsonDescription(normalizeCharacterCard(input || {}));
    }


    function extractCardNameFromObject(obj) {
      try {
        const card = obj?.spec === 'chara_card_v2' ? obj : normalizeCharacterCard(obj || {});
        const name = card?.data?.name || obj?.name || obj?.char_name || obj?.character_profile?.names?.char_name || '';
        return String(name || '').trim();
      } catch {
        return '';
      }
    }

    function downloadCharacterCardFile(card, fallback='character-card') {
      const name = extractCardNameFromObject(card) || fallback || 'character-card';
      downloadJson(card, safeFileName(name) + '.json');
    }

    function hasWorldbookContent() {
      return !!(state.worldbook && Array.isArray(state.worldbook.entries) && state.worldbook.entries.length);
    }

    function hasMvuContent() {
      return !!(state.mvu && Array.isArray(state.mvu.variables) && state.mvu.variables.length);
    }

    function backupWorldbookDraft(reason='覆盖前自动备份') {
      if (!hasWorldbookContent()) return;
      try {
        state.drafts.unshift(createDraft(
          `世界书自动备份 - ${state.worldbook.name || '未命名'}`,
          'worldbook',
          JSON.stringify({
            reason,
            backed_up_at: new Date().toISOString(),
            worldbook: state.worldbook
          }, null, 2)
        ));
      } catch {}
    }

    function backupMvuDraft(reason='覆盖前自动备份') {
      if (!hasMvuContent()) return;
      try {
        state.drafts.unshift(createDraft(
          'MVU 自动备份',
          'mvu',
          JSON.stringify({
            reason,
            backed_up_at: new Date().toISOString(),
            mvu: state.mvu
          }, null, 2)
        ));
      } catch {}
    }

    function wizardFinalHtml() {
      const blocks = WIZARD_STEPS.slice(0, 4).map((s, index) => {
        const content = state.wizard.outputs[s.id] || '尚未生成。';
        const open = index === 0 ? 'open' : '';
        return `
          <details class="wizard-final-block" ${open}>
            <summary>${escapeHtml(s.title)}</summary>
            <div class="wizard-final-content">${escapeHtml(content)}</div>
          </details>
        `;
      }).join('');

      return blocks || '<div class="empty-state">还没有可检查的步骤内容。</div>';
    }


    function wizardCombinedSummary() {
      return WIZARD_STEPS.slice(0, 4).map(s => {
        const content = state.wizard.outputs[s.id] || '尚未生成。';
        return `# ${s.title}\n\n${content}`;
      }).join('\n\n--------------------\n\n');
    }


    function deriveNameFromText(text) {
      const src = String(text || '');
      const patterns = [
        /char_name\s*[:：]\s*([^\n]+)/i,
        /name\s*[:：]\s*([^\n]+)/i,
        /角色名\s*[:：]\s*([^\n]+)/i,
        /中文名\s*[:：]\s*([^\n]+)/i
      ];
      for (const p of patterns) {
        const m = src.match(p);
        if (m && m[1]) return m[1].replace(/["'，,。]/g, '').trim();
      }
      return '';
    }


    function wizardCardFromOutputs() {
      let base = null;
      const rawExport = state.wizard.outputs.export || '';
      const rawProfile = state.wizard.outputs.profile || '';

      try { if (rawExport) base = tryParseAnyJson(rawExport); } catch {}
      if (!base) {
        try { if (rawProfile) base = tryParseAnyJson(rawProfile); } catch {}
      }
      if (!base) base = { description: wizardCombinedSummary() };

      const card = normalizeCharacterCard(base);
      card.data.description_original = JSON.stringify({
        角色信息: cleanGeneratedTextForDescription(state.wizard.outputs.profile || ''),
        状态栏_MVU: cleanGeneratedTextForDescription(state.wizard.outputs.mvu || ''),
        世界书: cleanGeneratedTextForDescription(state.wizard.outputs.worldbook || ''),
        开场白: cleanGeneratedTextForDescription(state.wizard.outputs.greetings || '')
      }, null, 2);

      try {
        const wbRaw = state.wizard.outputs.worldbook || '';
        if (wbRaw) {
          const wb = tryParseAnyJson(wbRaw);
          card.data.character_book = normalizeCharacterBook(wb.worldbook || wb.worldbook_full || wb);
        }
      } catch {}

      try {
        const mvuRaw = state.wizard.outputs.mvu || '';
        if (mvuRaw) {
          const mvu = tryParseAnyJson(mvuRaw);
          card.data.extensions = card.data.extensions || {};
          card.data.extensions.tavern_studio = card.data.extensions.tavern_studio || {};
          card.data.extensions.tavern_studio.mvu_status_system = mvu.mvu_status_system || mvu;
        }
      } catch {}

      try {
        const grRaw = state.wizard.outputs.greetings || '';
        if (grRaw) {
          const gr = tryParseAnyJson(grRaw);
          if (gr.default_greeting) card.data.first_mes = gr.default_greeting;
          if (Array.isArray(gr.alternate_greetings)) {
            card.data.alternate_greetings = gr.alternate_greetings
              .map(x => typeof x === 'string' ? x : x.content || '')
              .filter(Boolean);
          }
        }
      } catch {}

      if (!card.data.name) {
        const derived = deriveNameFromText(state.wizard.outputs.profile || state.wizard.input || '');
        if (derived) card.data.name = derived;
      }

      return cardWithJsonDescription(card);
    }

    function selectedTagsByCategory() {
      state.tags.selections = state.tags.selections || {};
      return (state.tags.categories || []).map(cat => {
        const selectedIds = new Set(state.tags.selections[cat.id] || []);
        const selectedTags = (cat.tags || [])
          .filter(tag => selectedIds.has(tag.id))
          .map(tag => tag.name)
          .filter(Boolean);
        return {
          categoryId: cat.id,
          category: cat.name || '未命名分类',
          note: cat.note || '',
          target: cat.target || 'character',
          selectionMode: cat.selectionMode || 'multiple',
          tags: selectedTags
        };
      }).filter(group => group.tags.length);
    }

    function selectedTagPrompt() {
      const groups = selectedTagsByCategory();
      if (!groups.length) return '尚未选择标签。';
      const modeHeader = `创作模式：${currentProjectModeLabel()}${state.project?.modeNote ? '\n模式补充：' + state.project.modeNote : ''}`;
      return modeHeader + '\n\n' + groups.map(group => [
        `分类：${group.category}`,
        `说明：${group.note || '无'}`,
        `目标：${group.target}`,
        `已选标签：${group.tags.join('、')}`
      ].join('\n')).join('\n\n');
    }

    function renderTagSelectionPanel() {
      const panel = document.getElementById('tagSelectionPanel');
      const preview = document.getElementById('selectedTagPromptPreview');
      if (!panel || !preview) return;

      state.tags.selections = state.tags.selections || {};
      const cats = state.tags.categories || [];

      if (!cats.length) {
        panel.innerHTML = '<div class="empty-state">还没有标签库。请先新增分类或导入标签库；也可以跳过标签库，直接用边聊边做或向导生成。</div>';
        preview.value = '尚未选择标签。';
        return;
      }

      panel.innerHTML = `
        <div class="tag-select-grid">
          ${cats.map(cat => {
            const selected = new Set(state.tags.selections[cat.id] || []);
            const tags = cat.tags || [];
            return `
              <div class="tag-select-category">
                <div class="tag-select-heading"><h4>${escapeHtml(cat.name || '未命名分类')}</h4><span>${selected.size} 已选</span></div>
                <div class="field-hint">${escapeHtml(cat.note || '这个分类还没有说明。')}</div>
                <div class="tag-chip-wrap">
                  ${tags.length ? tags.map(tag => `
                    <button class="tag-option ${selected.has(tag.id) ? 'active' : ''}" data-select-tag-cat="${cat.id}" data-select-tag-id="${tag.id}">
                      ${escapeHtml(tag.name || '未命名标签')}
                    </button>
                  `).join('') : '<div class="empty-state" style="width:100%">这个分类还没有标签。</div>'}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      panel.querySelectorAll('[data-select-tag-id]').forEach(btn => btn.addEventListener('click', () => {
        const catId = btn.dataset.selectTagCat;
        const tagId = btn.dataset.selectTagId;
        const cat = state.tags.categories.find(c => c.id === catId);
        const current = state.tags.selections[catId] || [];
        const exists = current.includes(tagId);

        if (exists) {
          state.tags.selections[catId] = current.filter(id => id !== tagId);
        } else if (cat?.selectionMode === 'single') {
          state.tags.selections[catId] = [tagId];
        } else {
          state.tags.selections[catId] = [...current, tagId];
        }

        saveState();
        renderTagSelectionPanel();
      }));

      preview.value = selectedTagPrompt();
    }

    async function generateFromSelectedTags(target) {
      const tagPrompt = selectedTagPrompt();
      if (tagPrompt === '尚未选择标签。') {
        toast('请先选择标签。');
        return;
      }

      const buttonId = target === 'character' ? 'generateFromTagsCharBtn' : target === 'worldbook' ? 'generateFromTagsWorldBtn' : 'generateFromTagsMvuBtn';
      setButtonLoading(buttonId, true, '生成中…');

      const systemPrompt = target === 'character'
        ? `${WIZARD_STEPS[0].prompt}\n\n请生成一个完整角色卡工程 JSON，必须包含 characterCard；根据标签需要同时生成 worldbookEntries、regexScripts、tavernHelperScripts、mvu_status_system。characterCard 必须是可直接导入 SillyTavern 的 V2/V3 JSON，并把世界书写入 data.character_book，把正则和脚本写入 data.extensions。只输出 JSON，不要解释，不要代码块。`
        : target === 'worldbook'
          ? WIZARD_STEPS[1].prompt
          : WIZARD_STEPS[2].prompt;

      const result = await callAI([
        { role: 'system', content: buildSystemPrompt(systemPrompt) },
        { role: 'user', content: `用户从标签库中选择了以下标签：\n\n${tagPrompt}\n\n请根据这些标签生成内容。` }
      ]);

      const title = target === 'character' ? '标签生成角色卡' : target === 'worldbook' ? '标签生成世界书' : '标签生成 MVU';
      state.works.unshift(createWork(title, target === 'mvu' ? 'status' : 'character', result));

      if (target === 'character') storeGeneratedBundleFromText(result, 'tags', true) || sendJsonToValidatorFromText(result, true);

      if (target === 'worldbook') {
        try { tryImportWorldbookObject(tryParseAnyJson(result)); } catch {}
      }

      if (target === 'mvu') {
        try { tryImportMvuObject(tryParseAnyJson(result)); } catch {}
      }

      saveState();
      openPreview(title, result, safeFileName(title) + '.json');
      setButtonLoading(buttonId, false);
      toast('标签生成完成，已保存到作品库。');
    }

    function sendLatestChatJsonToEditors() {
      if (!state.generatedAssets?.lastBundle) {
        const source = latestChatJsonObject();
        if (source) {
          try {
            const bundle = normalizeBundle(source, 'chat-to-editors');
            state.generatedAssets.lastBundle = bundle;
            state.generatedAssets.lastCharacterCard = bundle.characterCard;
            state.generatedAssets.lastWorldbook = bundle.worldbookEntries;
            state.generatedAssets.lastMvu = bundle.mvu_status_system;
            saveState();
          } catch {}
        }
      }
      sendGeneratedBundleToEditors();
    }

    async function copyLastAssistantMessage() {
      const last = [...(state.chat.messages || [])].reverse().find(m => m.role === 'assistant');
      if (!last) return toast('没有 AI 回复可复制。');

      try {
        await navigator.clipboard.writeText(last.content);
        toast('已复制最近 AI 回复。');
      } catch {
        openPreview('最近 AI 回复', last.content, 'latest-ai-reply.txt');
        toast('浏览器阻止复制，已打开预览供手动复制。');
      }
    }


    function renderTags() {
      state.tags.mode = state.tags.mode || ((state.tags.categories || []).length ? 'select' : 'edit');
      const editBtn = document.getElementById('tagEditModeBtn');
      const selectBtn = document.getElementById('tagSelectModeBtn');
      const editArea = document.getElementById('tagEditArea');
      const selectArea = document.getElementById('tagSelectArea');
      const guide = document.getElementById('tagEmptyGuide');
      const addBtn = document.getElementById('addCategoryBtn');

      if (editBtn && selectBtn && editArea && selectArea) {
        editBtn.classList.toggle('tag-mode-active', state.tags.mode === 'edit');
        selectBtn.classList.toggle('tag-mode-active', state.tags.mode === 'select');
        editArea.classList.toggle('mode-hidden', state.tags.mode !== 'edit');
        selectArea.classList.toggle('mode-hidden', state.tags.mode !== 'select');
        if (addBtn) addBtn.classList.toggle('mode-hidden', state.tags.mode !== 'edit');
        if (guide) guide.classList.toggle('mode-hidden', (state.tags.categories || []).length > 0);
      }

      if (!state.tags.selectedCategoryId && state.tags.categories[0]) {
        state.tags.selectedCategoryId = state.tags.categories[0].id;
      }

      const list = document.getElementById('tagCategoryList');
      list.innerHTML = state.tags.categories.map((cat, i) => `
        <div class="category-card ${cat.id === state.tags.selectedCategoryId ? 'active' : ''}" data-cat-id="${cat.id}">
          <strong>${escapeHtml(cat.name || '未命名分类 ' + (i + 1))}</strong>
          <span>${escapeHtml(cat.note || '这里写分类说明。')}</span>
        </div>
      `).join('');

      list.querySelectorAll('[data-cat-id]').forEach(el => el.addEventListener('click', () => {
        state.tags.selectedCategoryId = el.dataset.catId;
        saveState();
        renderTags();
      }));

      const cat = state.tags.categories.find(c => c.id === state.tags.selectedCategoryId);
      const editor = document.getElementById('tagEditor');
      if (!cat) {
        editor.innerHTML = '<div class="empty-state">还没有分类。点击“新增分类”。</div>';
        renderTagSelectionPanel();
        return;
      }

      editor.innerHTML = `
        <div class="panel" style="box-shadow:none">
          <div class="panel-header">
            <div>
              <h3>分类编辑</h3>
              <small>你只需要填分类名和标签名；说明文字是给你自己看的。</small>
            </div>
            <button class="btn small danger" id="deleteCategoryBtn">删除分类</button>
          </div>
          <div class="panel-body">
            <div class="tag-editor-grid">
              <div class="field">
                <label>分类名：填你的分类名称，例如“发型 / 种族 / 关系 / 世界观”</label>
                <input class="input" id="catName" value="${escapeAttr(cat.name || '')}" placeholder="分类名留空也可以" />
              </div>
              <div class="field">
                <label>目标：这个分类用于哪种生成</label>
                <select class="select" id="catTarget">
                  <option value="character" ${cat.target === 'character' ? 'selected' : ''}>角色卡</option>
                  <option value="worldbook" ${cat.target === 'worldbook' ? 'selected' : ''}>世界书</option>
                  <option value="status" ${cat.target === 'status' ? 'selected' : ''}>状态栏/MVU</option>
                  <option value="all" ${cat.target === 'all' ? 'selected' : ''}>全部</option>
                </select>
              </div>
              <div class="field">
                <label>选择模式</label>
                <select class="select" id="catMode">
                  <option value="single" ${cat.selectionMode === 'single' ? 'selected' : ''}>单选</option>
                  <option value="multiple" ${cat.selectionMode === 'multiple' ? 'selected' : ''}>多选</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>分类说明：写给自己看的备注，比如这个分类应该放哪些标签</label>
              <textarea class="textarea" id="catNote" placeholder="例如：这里放角色外貌相关标签，只填标签名即可。">${escapeHtml(cat.note || '')}</textarea>
            </div>

            <div class="hr"></div>

            <div class="field">
              <label>新增标签名：这里只填标签名即可，例如“大波浪”“寸头”“人类”“旧情人”</label>
              <div style="display:grid; grid-template-columns:1fr auto; gap:10px">
                <input class="input" id="newTagName" placeholder="输入标签名" />
                <button class="btn primary" id="addTagBtn">添加</button>
              </div>
              <div class="help">后续 AI 会把你选中的标签整理成提示词；第一版不强迫你填权重、冲突、隐藏提示词。</div>
            </div>

            <div class="tag-chip-wrap">
              ${cat.tags.map((tag, index) => `
                <span class="tag-chip">${escapeHtml(tag.name || '未命名标签')} <button data-del-tag="${index}">×</button></span>
              `).join('') || '<div class="empty-state" style="width:100%">这个分类还没有标签。</div>'}
            </div>

            <div class="hr"></div>
            <div class="field">
              <label>把当前标签整理成 AI 输入</label>
              <textarea class="textarea" id="tagPromptPreview" readonly>${escapeHtml(buildTagPrompt())}</textarea>
            </div>
          </div>
        </div>
      `;

      bindTagEditor(cat);
      renderTagSelectionPanel();
    }

    function bindTagEditor(cat) {
      const map = [
        ['catName','name'],
        ['catTarget','target'],
        ['catMode','selectionMode'],
        ['catNote','note']
      ];

      map.forEach(([id, key]) => {
        document.getElementById(id).addEventListener('input', e => {
          cat[key] = e.target.value;
          scheduleSave();
          if (['catName','catNote'].includes(id)) renderTags();
        });
        document.getElementById(id).addEventListener('change', e => {
          cat[key] = e.target.value;
          saveState();
        });
      });

      document.getElementById('addTagBtn').addEventListener('click', () => {
        const input = document.getElementById('newTagName');
        const name = input.value.trim();
        if (!name) return;
        if (cat.tags.some(tag => String(tag.name).trim().toLowerCase() === name.toLowerCase())) {
          toast('这个分类里已经有同名标签。');
          return;
        }
        cat.tags.push({ id: uid(), name });
        input.value = '';
        saveState();
        renderTags();
      });
      document.getElementById('newTagName').addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          document.getElementById('addTagBtn').click();
        }
      });

      document.querySelectorAll('[data-del-tag]').forEach(btn => btn.addEventListener('click', () => {
        cat.tags.splice(Number(btn.dataset.delTag), 1);
        saveState();
        renderTags();
      }));

      document.getElementById('deleteCategoryBtn').addEventListener('click', () => {
        if (!confirm('确定删除这个分类吗？')) return;
        state.tags.categories = state.tags.categories.filter(c => c.id !== cat.id);
        state.tags.selectedCategoryId = state.tags.categories[0]?.id || null;
        saveState();
        renderTags();
      });
    }

    function buildTagPrompt() {
      return state.tags.categories.map(cat => {
        const tags = cat.tags.map(t => t.name).filter(Boolean).join('、') || '（暂无标签）';
        return `分类：${cat.name || '未命名分类'}\n说明：${cat.note || '无'}\n目标：${cat.target || 'character'}\n选择模式：${cat.selectionMode || 'multiple'}\n标签：${tags}`;
      }).join('\n\n');
    }

    function renderTemplate() {
      document.body.classList.toggle('template-compact', !!state.templateCompact);
      const instructionEl = document.getElementById('templateAiInstruction');
      if (instructionEl) {
        instructionEl.value = state.templateAiInstruction || '';
        instructionEl.oninput = () => {
          state.templateAiInstruction = instructionEl.value;
          scheduleSave();
        };
      }
      const grid = document.getElementById('templateGrid');
      grid.innerHTML = TEMPLATE_BLOCKS.map(([id, title, fields]) => `
        <div class="template-block">
          <h3>${title}</h3>
          ${fields.map(f => `
            <div class="field">
              <label>${templateFieldTitle(f)}</label>
              <div class="field-hint">${templateFieldHelp(f)}</div>
              <textarea class="textarea" data-template-field="${id}.${f}" placeholder="填写 ${templateFieldTitle(f)}">${escapeHtml(state.template?.[id]?.[f] || '')}</textarea>
              ${templateFieldExample(f) ? `<div class="example-line">${escapeHtml(templateFieldExample(f))}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `).join('');

      grid.querySelectorAll('[data-template-field]').forEach(el => el.addEventListener('input', () => {
        const [group, field] = el.dataset.templateField.split('.');
        state.template[group] = state.template[group] || {};
        state.template[group][field] = el.value;
        scheduleSave();
      }));
    }

    function collectTemplateText() {
      return JSON.stringify(state.template, null, 2);
    }

    async function templateAI(action) {
      state.templateAiInstruction = document.getElementById('templateAiInstruction')?.value || state.templateAiInstruction || '';
      const promptMap = {
        fill: '请根据用户已填写的角色卡模板，补全空缺字段。用户没有填写的字段可以合理扩写，但不要强迫每个字段都极长。输出完整 YAML，不要解释。',
        polish: '请优化用户填写的角色卡模板，使其更细腻、更适合 SillyTavern 角色扮演。优先遵守用户的“AI 修改要求”。输出完整 YAML，不要解释。',
        json: '请把用户填写的模板转换为尽量兼容 SillyTavern V2 的角色卡 JSON。未填写的字段可以省略或合理合并，不要因为空字段报错。输出 JSON，不要解释。'
      };
      const optionalInstruction = state.templateAiInstruction
        ? `\n\n用户额外修改要求：\n${state.templateAiInstruction}`
        : '\n\n用户没有填写额外修改要求。请根据已填内容自然处理，空字段不作为错误。';

      const result = await callAI([
        { role:'system', content: buildSystemPrompt(promptMap[action]) },
        { role:'user', content: `当前模板内容：\n${collectTemplateText()}${optionalInstruction}` }
      ]);
      const titleMap = {
        fill: '模板 AI 补全结果',
        polish: '模板 AI 润色结果',
        json: '模板生成角色卡 JSON'
      };
      const work = createWork(titleMap[action] || '模板 AI 结果', 'character', result);
      state.works.unshift(work);
      if (action === 'json') storeGeneratedBundleFromText(result, 'template', true) || sendJsonToValidatorFromText(result, true);
      saveState();
      openPreview(titleMap[action] || '模板 AI 结果', result, safeFileName(titleMap[action] || 'template-ai-result') + '.json');
      toast('结果已保存到作品库，并已打开预览。');
    }

    async function generateStatus() {
      state.status.input = document.getElementById('statusInput').value;
      const user = `状态栏需求：
${state.status.input || '无'}

参考角色卡 JSON：
${state.status.uploadedJson ? JSON.stringify(state.status.uploadedJson).slice(0,10000) : '无'}`;

      const result = await callAI([
        { role:'system', content: buildSystemPrompt(WIZARD_STEPS[2].prompt) },
        { role:'user', content: user }
      ]);

      state.status.output = result;
      document.getElementById('statusOutput').value = result;
      state.works.unshift(createWork('状态栏/MVU 生成结果', 'status', result));
      saveState();
      toast('状态栏/MVU 已生成并保存。');
    }

    function renderSettings() {
      document.getElementById('apiBaseUrl').value = state.api.baseUrl || '';
      document.getElementById('apiKey').value = state.api.key || '';
      document.getElementById('manualModel').value = state.api.model || '';
      document.getElementById('globalPreset').value = state.preset.text || '';
      document.getElementById('presetEnabled').checked = !!state.preset.enabled;
      document.getElementById('internalPromptInput').value = state.internalPrompt || DEFAULT_INTERNAL_PROMPT;
      document.getElementById('globalPriorityPrompt').value = state.globalPriorityPrompt || '';
      renderModelSelect();
    }

    function renderModelSelect() {
      const sel = document.getElementById('apiModel');
      const models = state.api.models || [];
      sel.innerHTML = ['<option value="">选择模型</option>'].concat(models.map(m => `<option value="${escapeAttr(m)}" ${state.api.model === m ? 'selected' : ''}>${escapeHtml(m)}</option>`)).join('');
    }

    function saveApiSettings() {
      state.api.baseUrl = document.getElementById('apiBaseUrl').value.trim().replace(/\/$/, '');
      state.api.key = document.getElementById('apiKey').value.trim();
      state.api.model = document.getElementById('manualModel').value.trim() || document.getElementById('apiModel').value;
      saveState();
      renderStats();
      toast('API 设置已保存。');
    }

    async function fetchModels() {
      saveApiSettings();
      if (!state.api.baseUrl || !state.api.key) return toast('请先填写 API 地址和 Key。');
      try {
        const res = await fetch(state.api.baseUrl + '/models', {
          headers: { Authorization: 'Bearer ' + state.api.key }
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        const models = (data.data || []).map(m => m.id).filter(Boolean).sort();
        state.api.models = models;
        if (!state.api.model && models[0]) state.api.model = models[0];
        saveState();
        renderSettings();
        toast('模型列表已拉取。');
      } catch (e) {
        console.error(e);
        toast('拉取失败。可能是地址、Key、CORS 或中转站限制。');
      }
    }

    async function testApi() {
      saveApiSettings();
      try {
        const reply = await callAI([
          { role:'system', content:'你是连接测试助手。' },
          { role:'user', content:'请只回复：连接成功' }
        ], true);
        toast('测试结果：' + reply.slice(0, 40));
      } catch (e) {
        toast('连接失败：' + e.message);
      }
    }

    function buildSystemPrompt(task) {
      const preset = state.preset.enabled && state.preset.text ? `\n\n【用户启用的全局酒馆预设】\n${state.preset.text}` : '';
      const internalPrompt = state.internalPrompt || DEFAULT_INTERNAL_PROMPT;
      const priorityPrompt = state.globalPriorityPrompt ? `\n\n【高优先级创作提示词：必须遵守】\n${state.globalPriorityPrompt}` : '';
      const modeInstruction = typeof currentProjectModeInstruction === 'function' ? `\n\n【当前创作模式】\n${currentProjectModeInstruction()}` : '';
      return `${task}${modeInstruction}

【内置提示词：必须遵守】
${internalPrompt}${preset}${priorityPrompt}`;
    }

    async function callAI(messages, throwError=false) {
      saveApiSettings();
      const baseUrl = state.api.baseUrl;
      const key = state.api.key;
      const model = state.api.model || document.getElementById('manualModel')?.value?.trim();

      if (!baseUrl || !key || !model) {
        const msg = '尚未配置 API。请到“我的 → API 配置”填写 API 地址、Key 和模型。';
        if (throwError) throw new Error(msg);
        toast(msg);
        return msg;
      }

      try {
        const res = await fetch(baseUrl.replace(/\/$/, '') + '/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + key
          },
          body: JSON.stringify({
            model,
            messages,
            temperature: 0.75
          })
        });

        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        return data.choices?.[0]?.message?.content || '模型没有返回内容。';
      } catch (e) {
        console.error(e);
        if (throwError) throw e;
        return '调用失败：' + e.message + '\n\n如果你是在本地 file:// 打开，有些中转站可能因为 CORS 阻止请求。可以换中转站，或之后上传到 GitHub Pages 再测。';
      }
    }

    function createWork(title, type, content) {
      return {
        id: uid(),
        title,
        type,
        content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    }

    function createDraft(title, type, content) {
      return {
        id: uid(),
        title,
        type,
        content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    }

    function renderProjects(view=state.projectView || 'active') {
      state.projectView = view;
      renderDrafts();
      renderWorks();
      const projects = Array.isArray(state.projects) ? state.projects : [];
      const grid = document.getElementById('projectGrid');
      if (grid) {
        grid.innerHTML = projects.length ? projects.map(project => {
          const card = project.card || project.bundle?.characterCard || {};
          const data = card.data || {};
          const bookCount = data.character_book?.entries?.length || 0;
          const regexCount = project.bundle?.regexScripts?.length || data.extensions?.regex_scripts?.length || 0;
          const scriptCount = project.bundle?.tavernHelperScripts?.length || 0;
          return `
            <article class="work-card project-card">
              <div class="help">完整角色卡项目</div>
              <h3>${escapeHtml(project.title || data.name || '未命名角色卡')}</h3>
              <p>${escapeHtml(String(data.description_original || data.description || '').slice(0, 150))}</p>
              <div class="project-assets">
                <span>世界书 ${bookCount}</span><span>正则 ${regexCount}</span><span>脚本 ${scriptCount}</span>
              </div>
              <div class="help">${formatDate(project.updatedAt || project.createdAt)}</div>
              <div class="hero-actions" style="margin:0">
                <button class="btn small primary" data-open-project="${project.id}">继续创作</button>
                <button class="btn small" data-preview-project="${project.id}">查看 JSON</button>
                <button class="btn small" data-export-project="${project.id}">导出角色卡</button>
                <button class="btn small danger" data-delete-project="${project.id}">删除</button>
              </div>
            </article>`;
        }).join('') : '<div class="empty-state">还没有完整项目。可以从首页导入角色卡，或通过任一种创作方式生成。</div>';
      }

      const activeView = document.getElementById('projectActiveView');
      const completedView = document.getElementById('projectCompletedView');
      if (activeView) activeView.hidden = view !== 'active';
      if (completedView) completedView.hidden = view !== 'completed';
      document.querySelectorAll('[data-project-view]').forEach(button => button.classList.toggle('active', button.dataset.projectView === view));
      bindProjectButtons();
    }

    function getProjectById(id) {
      return (state.projects || []).find(project => project.id === id);
    }

    function bindProjectButtons() {
      document.querySelectorAll('[data-open-project]').forEach(button => button.onclick = () => {
        const project = getProjectById(button.dataset.openProject);
        if (!project) return toast('项目不存在。');
        const card = cloneJson(project.card || project.bundle?.characterCard, null);
        if (!card) return toast('项目角色卡数据损坏。');
        const bundle = normalizeBundle(project.bundle || card, project.source || 'project-open');
        state.generatedAssets.lastBundle = bundle;
        state.generatedAssets.lastCharacterCard = bundle.characterCard;
        state.generatedAssets.lastWorldbook = bundle.worldbookEntries;
        state.generatedAssets.lastMvu = bundle.mvu_status_system;
        state.generatedAssets.lastRegexScripts = bundle.regexScripts;
        state.generatedAssets.lastTavernHelperScripts = bundle.tavernHelperScripts;
        const source = project.source || 'import-file';
        if (source === 'wizard') {
          state.wizard.outputs.export = JSON.stringify(project.bundle || card, null, 2);
          state.wizard.stepIndex = WIZARD_STEPS.findIndex(step => step.id === 'export');
          routeTo('wizard');
        } else if (source === 'tags') {
          routeTo('tags');
        } else if (source === 'template') {
          state.template = cloneJson(card.data || {}, {});
          routeTo('template');
        } else {
          state.chat.uploadedJson = cloneJson(card, card);
          state.chat.lastGeneratedJson = cloneJson(card, card);
          state.chat.title = card.data?.name || project.title || '';
          state.chat.mode = source === 'chat' ? 'character' : 'rewrite';
          routeTo('chat');
        }
        saveState();
        toast('项目已按原创作模式载入。');
      });
      document.querySelectorAll('[data-preview-project]').forEach(button => button.onclick = () => {
        const project = getProjectById(button.dataset.previewProject);
        if (project) openPreview(project.title || '角色卡项目', project.card || project.bundle?.characterCard, `${safeFileName(project.title || 'character-card')}.json`);
      });
      document.querySelectorAll('[data-export-project]').forEach(button => button.onclick = () => {
        const project = getProjectById(button.dataset.exportProject);
        if (!project) return toast('项目不存在。');
        const card = normalizeBundle(project.card || project.bundle?.characterCard, 'project-export').characterCard;
        openCharacterExportModal(card, project.title || 'character-card', project.id);
      });
      document.querySelectorAll('[data-delete-project]').forEach(button => button.onclick = () => {
        if (!confirm('确定删除这个项目吗？')) return;
        state.projects = (state.projects || []).filter(project => project.id !== button.dataset.deleteProject);
        saveState();
        renderProjects('completed');
      });
    }

    function renderDrafts() {
      const grid = document.getElementById('draftGrid');
      if (!state.drafts.length && state.chat.messages.length <= 1) {
        grid.innerHTML = '<div class="empty-state">暂无草稿。边聊边做或向导生成时可以保存。</div>';
        return;
      }
      const auto = state.chat.messages.length > 1 ? [{
        id: 'auto_chat',
        title: state.chat.title || '边聊边做自动缓存',
        type: 'auto',
        content: state.chat.messages.map(m => `${m.role}: ${m.content}`).join('\n\n'),
        updatedAt: new Date().toISOString()
      }] : [];
      grid.innerHTML = [...auto, ...state.drafts].map(d => workCardHtml(d, true)).join('');
      bindWorkButtons(true);
    }

    function renderWorks(filter='all') {
      const grid = document.getElementById('workGrid');
      if (!grid) return;
      const items = filter === 'all' ? state.works : state.works.filter(w => w.type === filter);
      if (!items.length) {
        grid.innerHTML = '<div class="empty-state">暂无作品。生成后可以保存到这里。</div>';
        return;
      }
      grid.innerHTML = items.map(w => workCardHtml(w, false)).join('');
      bindWorkButtons(false);
    }

    function workCardHtml(item, isDraft) {
      return `
        <div class="work-card">
          <h3>${escapeHtml(item.title || '未命名')}</h3>
          <p>${escapeHtml((item.content || '').slice(0, 140))}${(item.content || '').length > 140 ? '…' : ''}</p>
          <div class="help">${formatDate(item.updatedAt || item.createdAt)} · ${escapeHtml(item.type || 'unknown')}</div>
          <div class="hero-actions" style="margin:0">
            <button class="btn small" data-view-${isDraft ? 'draft' : 'work'}="${item.id}">查看</button>
            <button class="btn small primary" data-load-${isDraft ? 'draft' : 'work'}="${item.id}">载入</button>
            <button class="btn small" data-download-${isDraft ? 'draft' : 'work'}="${item.id}">下载</button>
            ${item.id !== 'auto_chat' ? `<button class="btn small danger" data-delete-${isDraft ? 'draft' : 'work'}="${item.id}">删除</button>` : ''}
          </div>
        </div>
      `;
    }


    function getSavedItemById(id, isDraft) {
      if (id === 'auto_chat') {
        return {
          id: 'auto_chat',
          title: state.chat.title || '边聊边做自动缓存',
          type: 'chat',
          content: JSON.stringify(state.chat, null, 2)
        };
      }
      return (isDraft ? state.drafts : state.works).find(x => x.id === id);
    }

    function parseSavedContent(content) {
      if (content == null) return null;
      if (typeof content !== 'string') return content;
      const text = content.trim();
      if (!text) return '';
      try { return JSON.parse(text); } catch {}
      try { return tryParseAnyJson(text); } catch {}
      return text;
    }

    function loadSavedItem(item) {
      if (!item) return toast('没有找到这个项目。');

      const parsed = parseSavedContent(item.content);
      const type = item.type || '';

      try {
        if (type === 'chat' || parsed?.messages) {
          state.chat = {
            ...state.chat,
            ...(parsed && typeof parsed === 'object' ? parsed : {}),
            title: parsed?.title || item.title || state.chat.title || '',
            messages: Array.isArray(parsed?.messages) ? parsed.messages : state.chat.messages
          };
          saveState();
          renderChat();
          routeTo('chat');
          toast('已载入到边聊边做。');
          return;
        }

        if (type === 'wizard' || parsed?.outputs || parsed?.stepIndex != null) {
          state.wizard = {
            ...state.wizard,
            ...(parsed && typeof parsed === 'object' ? parsed : {})
          };
          saveState();
          renderWizard();
          routeTo('wizard');
          toast('已载入到向导生成。');
          return;
        }

        if (type === 'status' || parsed?.output != null || parsed?.input != null) {
          state.status = {
            ...state.status,
            ...(parsed && typeof parsed === 'object' ? parsed : { output: String(item.content || '') })
          };
          saveState();
          renderStatus();
          routeTo('status');
          toast('已载入到状态栏 / MVU 页面。');
          return;
        }

        if (type === 'worldbook' || parsed?.worldbook || parsed?.worldbook_full || parsed?.entries) {
          const world = parsed?.worldbook || parsed?.worldbook_full || parsed;
          tryImportWorldbookObject(world);
          routeTo('worldbook');
          toast('已载入到世界书编辑器。');
          return;
        }

        if (type === 'mvu' || parsed?.mvu || parsed?.mvu_status_system) {
          const mvu = parsed?.mvu || parsed?.mvu_status_system || parsed;
          tryImportMvuObject(mvu);
          routeTo('mvu');
          toast('已载入到 MVU 编辑器。');
          return;
        }

        if (type === 'package' && parsed?.input !== undefined && parsed?.outputs) {
          state.wizard = { ...state.wizard, ...parsed };
          saveState();
          renderWizard();
          routeTo('wizard');
          toast('已载入到向导生成。');
          return;
        }

        const text = typeof item.content === 'string' ? item.content : JSON.stringify(item.content, null, 2);
        const maybeBundle = storeGeneratedBundleFromText(text, 'load-saved-item', true);
        if (maybeBundle) {
          routeTo('validator');
          renderValidator();
          toast('已载入到导出校验器。');
          return;
        }

        if (parsed && typeof parsed === 'object') {
          if (parsed.spec === 'chara_card_v2' || parsed.characterCard || parsed.character_card || parsed.data) {
            const card = normalizeBundle(parsed, 'load-saved-card').characterCard;
            state.validator.input = JSON.stringify(card, null, 2);
            state.validator.normalized = card;
            state.validator.lastResult = validateCharacterCard(card);
            saveState();
            renderValidator();
            routeTo('validator');
            toast('已载入到导出校验器。');
            return;
          }
        }

        // Fallback: load text into validator for manual checking.
        state.validator.input = text;
        state.validator.normalized = null;
        state.validator.lastResult = null;
        saveState();
        renderValidator();
        routeTo('validator');
        toast('未识别具体类型，已载入到校验器输入框。');
      } catch (e) {
        console.warn(e);
        toast('载入失败，已打开内容预览。');
        openTextWindow(item.title || '内容预览', item.content || '');
      }
    }


    function bindWorkButtons(isDraft) {
      const arr = isDraft ? state.drafts : state.works;
      const kind = isDraft ? 'draft' : 'work';

      document.querySelectorAll(`[data-view-${kind}]`).forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset[`view${capitalize(kind)}`];
        const item = id === 'auto_chat'
          ? { title:'边聊边做自动缓存', content: state.chat.messages.map(m => `${m.role}: ${m.content}`).join('\n\n') }
          : arr.find(x => x.id === id);
        openTextWindow(item?.title || '内容预览', item?.content || '');
      }));

      document.querySelectorAll(`[data-load-${kind}]`).forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset[`load${capitalize(kind)}`];
        const item = getSavedItemById(id, isDraft);
        loadSavedItem(item);
      }));

      document.querySelectorAll(`[data-download-${kind}]`).forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset[`download${capitalize(kind)}`];
        const item = id === 'auto_chat'
          ? { title:'chat-autosave', content: state.chat.messages }
          : arr.find(x => x.id === id);
        downloadJson(item, safeFileName(item?.title || 'item') + '.json');
      }));

      document.querySelectorAll(`[data-delete-${kind}]`).forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset[`delete${capitalize(kind)}`];
        if (!confirm('确定删除吗？')) return;
        if (isDraft) state.drafts = state.drafts.filter(x => x.id !== id);
        else state.works = state.works.filter(x => x.id !== id);
        saveState();
        isDraft ? renderDrafts() : renderWorks();
      }));
    }

    function capitalize(s) {
      return s.charAt(0).toUpperCase() + s.slice(1);
    }

    function openTextWindow(title, content) {
      openPreview(title, content, safeFileName(title || 'preview') + '.json');
    }

    function saveCurrentChatDraft() {
      const content = JSON.stringify(state.chat, null, 2);
      state.drafts.unshift(createDraft(state.chat.title || '边聊边做草稿', 'chat', content));
      saveState();
      toast('聊天草稿已保存。');
    }

    function saveWizardDraft() {
      syncWizardOutput();
      state.drafts.unshift(createDraft('向导生成草稿', 'wizard', JSON.stringify(state.wizard, null, 2)));
      saveState();
      toast('向导草稿已保存。');
    }

    function saveWizardWork() {
      syncWizardOutput();
      state.works.unshift(createWork('向导生成作品', 'package', JSON.stringify(state.wizard, null, 2)));
      saveState();
      toast('已保存为作品。');
    }


    function renderStatus() {
      const input = document.getElementById('statusInput');
      const output = document.getElementById('statusOutput');
      if (input) input.value = state.status.input || '';
      if (output) output.value = state.status.output || '';
    }


    function saveStatusDraft() {
      state.status.input = document.getElementById('statusInput').value;
      state.status.output = document.getElementById('statusOutput').value;
      state.drafts.unshift(createDraft('状态栏/MVU 草稿', 'status', JSON.stringify(state.status, null, 2)));
      saveState();
      toast('状态栏草稿已保存。');
    }

    function downloadJson(data, filename) {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
      downloadBlob(blob, filename);
    }

    function downloadText(text, filename) {
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      downloadBlob(blob, filename);
    }

    function downloadBlob(blob, filename) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(a.href);
    }

    function safeFileName(name) {
      return String(name || 'file').replace(/[\\/:*?"<>|]+/g, '-').slice(0, 70);
    }

    function formatDate(date) {
      try { return new Date(date).toLocaleString('zh-CN'); }
      catch { return ''; }
    }

    function escapeHtml(str) {
      return String(str ?? '').replace(/[&<>"']/g, s => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;'
      }[s]));
    }

    function escapeAttr(str) {
      return escapeHtml(str).replace(/`/g, '&#096;');
    }

    async function readJsonFile(file) {
      const text = await file.text();
      return JSON.parse(text);
    }

    function readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    async function inflateZipEntry(bytes) {
      if (typeof DecompressionStream === 'undefined') throw new Error('当前浏览器不支持解压 docx，请改传 txt。');
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    }

    async function extractDocxText(file) {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const decoder = new TextDecoder('utf-8');
      let offset = 0;
      while (offset < bytes.length - 30) {
        const sig = bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24);
        if (sig !== 0x04034b50) { offset++; continue; }
        const method = bytes[offset + 8] | (bytes[offset + 9] << 8);
        const compressedSize = bytes[offset + 18] | (bytes[offset + 19] << 8) | (bytes[offset + 20] << 16) | (bytes[offset + 21] << 24);
        const nameLength = bytes[offset + 26] | (bytes[offset + 27] << 8);
        const extraLength = bytes[offset + 28] | (bytes[offset + 29] << 8);
        const nameStart = offset + 30;
        const name = decoder.decode(bytes.slice(nameStart, nameStart + nameLength));
        const dataStart = nameStart + nameLength + extraLength;
        const dataEnd = dataStart + compressedSize;
        if (name === 'word/document.xml') {
          const entryBytes = bytes.slice(dataStart, dataEnd);
          const xmlBytes = method === 8 ? await inflateZipEntry(entryBytes) : entryBytes;
          const xml = decoder.decode(xmlBytes);
          return xml
            .replace(/<w:tab\/>/g, '\t')
            .replace(/<\/w:p>/g, '\n')
            .replace(/<[^>]+>/g, '')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
        }
        offset = dataEnd || offset + 30;
      }
      throw new Error('没有在 docx 中找到正文。');
    }

    async function readNovelFile(file) {
      if (/\.docx$/i.test(file.name)) return extractDocxText(file);
      return file.text();
    }

    let imageStudioBlob = null;
    let imageStudioUrl = '';
    let characterExportCard = null;
    let characterExportFallback = 'character-card';
    let characterExportProjectId = '';
    let characterExportFormat = 'json';
    let characterExportImageFile = null;
    let previewExportCard = null;

    function openCharacterExportModal(card, fallback='character-card', projectId='') {
      if (!card?.data) return toast('当前没有可导出的完整角色卡。');
      characterExportCard = normalizeBundle(card, 'modal-export').characterCard;
      characterExportFallback = fallback || characterExportCard.data.name || 'character-card';
      characterExportProjectId = projectId || '';
      characterExportFormat = 'json';
      characterExportImageFile = null;
      document.getElementById('characterExportName').textContent = `当前角色：${characterExportCard.data.name || characterExportFallback}`;
      document.getElementById('characterExportImageName').textContent = '支持 PNG、JPEG、WebP';
      document.getElementById('characterExportImageInput').value = '';
      setCharacterExportFormat('json');
      document.getElementById('characterExportModal').classList.add('show');
    }

    function setCharacterExportFormat(format) {
      characterExportFormat = format;
      document.querySelectorAll('[data-export-format]').forEach(button => button.classList.toggle('active', button.dataset.exportFormat === format));
      document.getElementById('characterExportPngOptions').hidden = format !== 'png';
      document.getElementById('characterExportConfirmBtn').textContent = format === 'png' ? '导出 PNG' : '导出 JSON';
    }

    async function confirmCharacterExport() {
      if (!characterExportCard) return;
      if (characterExportFormat === 'json') {
        downloadCharacterCardFile(characterExportCard, characterExportFallback);
        document.getElementById('characterExportModal').classList.remove('show');
        return;
      }
      if (!characterExportImageFile) return toast('请先上传角色卡面。');
      const project = characterExportProjectId ? getProjectById(characterExportProjectId) : null;
      if (project?.cardImageAttached && !confirm('当前作品已经有卡面，是否替换成新的卡面？')) return;
      await exportCharacterPng(characterExportImageFile, characterExportCard, project);
      document.getElementById('characterExportModal').classList.remove('show');
    }

    function openImageMergeModal() {
      if (!imageStudioBlob) return toast('请先生成图片。');
      const select = document.getElementById('imageMergeProjectSelect');
      const completed = (state.projects || []).map(project => `<option value="project:${project.id}">已完成 · ${escapeHtml(project.title || '未命名角色')}</option>`);
      const active = (state.drafts || []).map(draft => `<option value="draft:${draft.id}">进行中 · ${escapeHtml(draft.title || '未命名草稿')}</option>`);
      select.innerHTML = [...completed, ...active].join('') || '<option value="">暂无可合并作品</option>';
      document.getElementById('imageMergeHint').textContent = active.length ? '已完成作品可直接合并；选择进行中作品时，导出前会再次提醒。' : '当前只有已完成作品可供合并。';
      document.getElementById('imageMergeModal').classList.add('show');
    }

    async function confirmImageMergeExport() {
      const value = document.getElementById('imageMergeProjectSelect').value;
      if (!value) return toast('没有可合并的作品。');
      const [kind, id] = value.split(':');
      if (kind === 'draft') {
        const draft = (state.drafts || []).find(item => item.id === id);
        if (!draft) return toast('进行中作品不存在。');
        if (!confirm('该作品仍在进行中，内容可能不完整。确定仍要合并导出 PNG 吗？')) return;
        const card = normalizeCharacterCard({ name:draft.title || '未完成角色', description:draft.content || '', creator_notes:'由未完成草稿临时导出。' });
        await exportCharacterPng(imageStudioBlob, card);
      } else {
        const project = getProjectById(id);
        if (!project) return toast('已完成作品不存在。');
        if (project.cardImageAttached && !confirm('当前作品已经有卡面，是否替换成新的卡面？')) return;
        const card = normalizeBundle(project.card || project.bundle?.characterCard, 'image-merge').characterCard;
        await exportCharacterPng(imageStudioBlob, card, project);
      }
      document.getElementById('imageMergeModal').classList.remove('show');
    }

    function renderImageStudio() {
      const config = state.imageGen || defaultState().imageGen;
      state.imageGen = config;
      const projects = state.projects || [];
      const projectSelect = document.getElementById('imageProjectSelect');
      projectSelect.innerHTML = projects.length
        ? projects.map(project => `<option value="${project.id}" ${config.projectId === project.id ? 'selected' : ''}>${escapeHtml(project.title || '未命名角色')}</option>`).join('')
        : '<option value="">暂无已完成作品</option>';
      if (!config.projectId && projects[0]) config.projectId = projects[0].id;
      projectSelect.value = config.projectId || '';

      document.getElementById('imageSourceMode').value = config.sourceMode || 'project';
      document.getElementById('imageProjectSelect').hidden = config.sourceMode === 'manual';
      document.getElementById('imageManualDescription').hidden = config.sourceMode !== 'manual';
      document.getElementById('imageManualDescription').value = config.manualDescription || '';
      document.getElementById('imagePositivePrompt').value = config.positivePrompt || '';
      document.getElementById('imageNegativePrompt').value = config.negativePrompt || '';
      document.getElementById('imageSize').value = config.size || '1024x1024';
      document.getElementById('imageQuality').value = config.quality || 'high';
      document.getElementById('imageOutputFormat').value = config.outputFormat || 'png';
      document.getElementById('imageBackground').value = config.background || 'auto';
      document.getElementById('imageOpenAiUrl').value = config.openai?.baseUrl || '';
      document.getElementById('imageOpenAiKey').value = config.openai?.key || '';
      document.getElementById('imageNaiUrl').value = config.nai?.baseUrl || 'https://image.novelai.net';
      document.getElementById('imageNaiKey').value = config.nai?.key || '';
      document.getElementById('imageNaiModel').value = config.nai?.model || 'nai-diffusion-4-5-full';
      document.getElementById('imageSteps').value = config.steps || 28;
      document.getElementById('imageScale').value = config.scale || 5;
      document.getElementById('imageSampler').value = config.sampler || 'k_euler_ancestral';
      renderImageModels();
      renderImageProvider();
    }

    function renderImageModels() {
      const config = state.imageGen;
      const select = document.getElementById('imageOpenAiModel');
      const models = config.openai?.models || [];
      const current = config.openai?.model || '';
      select.innerHTML = ['<option value="">选择图像模型</option>']
        .concat(models.map(model => `<option value="${escapeAttr(model)}" ${model === current ? 'selected' : ''}>${escapeHtml(model)}</option>`))
        .join('');
      if (current && !models.includes(current)) select.insertAdjacentHTML('beforeend', `<option value="${escapeAttr(current)}" selected>${escapeHtml(current)}</option>`);
    }

    function renderImageProvider() {
      const provider = state.imageGen.provider || 'openai';
      document.querySelectorAll('[data-image-provider]').forEach(button => button.classList.toggle('active', button.dataset.imageProvider === provider));
      document.getElementById('imageOpenAiSettings').hidden = provider !== 'openai';
      document.getElementById('imageNaiSettings').hidden = provider !== 'nai';
    }

    function syncImageStudioState() {
      const config = state.imageGen;
      config.sourceMode = document.getElementById('imageSourceMode').value;
      config.projectId = document.getElementById('imageProjectSelect').value;
      config.manualDescription = document.getElementById('imageManualDescription').value;
      config.positivePrompt = document.getElementById('imagePositivePrompt').value;
      config.negativePrompt = document.getElementById('imageNegativePrompt').value;
      config.size = document.getElementById('imageSize').value;
      config.quality = document.getElementById('imageQuality').value;
      config.outputFormat = document.getElementById('imageOutputFormat').value;
      config.background = document.getElementById('imageBackground').value;
      config.steps = Number(document.getElementById('imageSteps').value || 28);
      config.scale = Number(document.getElementById('imageScale').value || 5);
      config.sampler = document.getElementById('imageSampler').value;
      config.openai = config.openai || {};
      config.openai.baseUrl = document.getElementById('imageOpenAiUrl').value.trim().replace(/\/$/, '');
      config.openai.key = document.getElementById('imageOpenAiKey').value.trim();
      config.openai.model = document.getElementById('imageOpenAiModel').value;
      config.nai = config.nai || {};
      config.nai.baseUrl = document.getElementById('imageNaiUrl').value.trim().replace(/\/$/, '');
      config.nai.key = document.getElementById('imageNaiKey').value.trim();
      config.nai.model = document.getElementById('imageNaiModel').value;
      scheduleSave();
    }

    function selectedImageProject() {
      return (state.projects || []).find(project => project.id === state.imageGen.projectId) || null;
    }

    function extractImagePrompt() {
      syncImageStudioState();
      let source = state.imageGen.manualDescription || '';
      if (state.imageGen.sourceMode === 'project') {
        const project = selectedImageProject();
        if (!project) return toast('请先选择一个已完成作品。');
        const data = project.card?.data || project.bundle?.characterCard?.data || {};
        source = [data.name, data.description_original || data.description, data.personality, data.scenario, (data.tags || []).join(', ')].filter(Boolean).join('\n');
      }
      if (!source.trim()) return toast('没有可提取的人物描述。');
      state.imageGen.positivePrompt = source.slice(0, 12000);
      document.getElementById('imagePositivePrompt').value = state.imageGen.positivePrompt;
      saveState();
      toast('人物设定已提取到正面提示词，可继续修改。');
    }

    async function fetchImageModels() {
      syncImageStudioState();
      const { baseUrl, key } = state.imageGen.openai;
      if (!baseUrl || !key) return toast('请先填写 OpenAI 兼容 URL 和 Key。');
      setButtonLoading('imageFetchModelsBtn', true, '拉取中…');
      try {
        const response = await fetch(baseUrl + '/models', { headers: { Authorization: 'Bearer ' + key } });
        if (!response.ok) throw new Error(await response.text());
        const data = await response.json();
        const models = (data.data || []).map(item => item.id).filter(Boolean).sort();
        state.imageGen.openai.models = models;
        if (!state.imageGen.openai.model && models[0]) state.imageGen.openai.model = models[0];
        saveState();
        renderImageModels();
        toast(`已拉取 ${models.length} 个模型。`);
      } catch (error) {
        console.error(error);
        toast('模型拉取失败，请检查 URL、Key、CORS 或中转站权限。');
      } finally {
        setButtonLoading('imageFetchModelsBtn', false);
      }
    }

    function imagePromptText(includeNegative=true) {
      const positive = state.imageGen.positivePrompt.trim();
      const negative = state.imageGen.negativePrompt.trim();
      const prompt = `【生图正面提示词：最高优先级，仅用于本次图片生成】
${positive}

【生图执行要求】
- 严格遵守正面提示词中的角色外貌、服装、构图、画风、光线与氛围。
- 不要把角色卡创作提示词、世界书提示词或聊天助手规则混入画面。
- 如果人物设定与画面要求冲突，以本次生图提示词为准。`;
      if (!includeNegative || !negative) return prompt;
      return `${prompt}

【生图负面提示词：必须规避】
${negative}`;
    }

    async function generateImage() {
      syncImageStudioState();
      if (!state.imageGen.positivePrompt.trim()) {
        if (state.imageGen.sourceMode === 'project') {
          const project = selectedImageProject();
          const data = project?.card?.data || project?.bundle?.characterCard?.data || {};
          state.imageGen.positivePrompt = [data.name, data.description_original || data.description, data.personality, data.scenario, (data.tags || []).join(', ')].filter(Boolean).join('\n').slice(0, 12000);
        } else {
          state.imageGen.positivePrompt = state.imageGen.manualDescription.trim();
        }
        document.getElementById('imagePositivePrompt').value = state.imageGen.positivePrompt;
      }
      if (!state.imageGen.positivePrompt.trim()) return toast('请选择有内容的作品，或填写人物描述 / 正面提示词。');
      setButtonLoading('imageGenerateBtn', true, '正在生成…');
      try {
        const blob = state.imageGen.provider === 'nai' ? await generateNaiImage() : await generateOpenAiImage();
        setImageStudioResult(blob);
        toast('图片生成完成。');
      } catch (error) {
        console.error(error);
        toast(`生图失败：${String(error.message || error).slice(0, 120)}`);
      } finally {
        setButtonLoading('imageGenerateBtn', false);
      }
    }

    async function generateOpenAiImage() {
      const config = state.imageGen;
      const api = config.openai;
      if (!api.baseUrl || !api.key || !api.model) throw new Error('请填写 URL、Key 并选择模型。');
      const endpoint = /\/images\/generations\/?$/.test(api.baseUrl) ? api.baseUrl : api.baseUrl + '/images/generations';
      const openAiSizes = new Set(['1024x1024', '1024x1536', '1536x1024']);
      const body = {
        model: api.model,
        prompt: imagePromptText(true),
        n: 1,
        size: openAiSizes.has(config.size) ? config.size : '1024x1024',
        quality: config.quality,
        output_format: config.outputFormat,
        background: config.background,
        response_format: 'b64_json'
      };
      let response = await fetch(endpoint, { method:'POST', headers:{ 'Content-Type':'application/json', Authorization:'Bearer ' + api.key }, body:JSON.stringify(body) });
      if (!response.ok && response.status === 400) {
        delete body.output_format;
        delete body.background;
        response = await fetch(endpoint, { method:'POST', headers:{ 'Content-Type':'application/json', Authorization:'Bearer ' + api.key }, body:JSON.stringify(body) });
      }
      if (!response.ok) throw new Error(await response.text());
      const data = await response.json();
      const item = data.data?.[0] || data.output?.[0] || {};
      if (item.b64_json || item.b64) return base64ToBlob(item.b64_json || item.b64, `image/${config.outputFormat}`);
      if (item.url) {
        const imageResponse = await fetch(item.url);
        if (!imageResponse.ok) throw new Error('图片地址下载失败。');
        return imageResponse.blob();
      }
      throw new Error('接口没有返回图片数据。');
    }

    async function generateNaiImage() {
      const config = state.imageGen;
      const api = config.nai;
      if (!api.baseUrl || !api.key || !api.model) throw new Error('请填写 NAI URL、Key 并选择模型。');
      const endpoint = /\/ai\/generate-image\/?$/.test(api.baseUrl) ? api.baseUrl : api.baseUrl + '/ai/generate-image';
      const [width, height] = config.size.split('x').map(Number);
      const qualitySteps = { low:18, medium:24, high:32, auto:28 };
      const body = {
        input: imagePromptText(false),
        model: api.model,
        action: 'generate',
        parameters: {
          width, height,
          scale: config.scale,
          sampler: config.sampler,
          steps: config.steps || qualitySteps[config.quality] || 28,
          n_samples: 1,
          negative_prompt: config.negativePrompt,
          ucPreset: 0,
          qualityToggle: config.quality === 'high',
          noise_schedule: 'karras'
        }
      };
      const response = await fetch(endpoint, { method:'POST', headers:{ 'Content-Type':'application/json', Authorization:'Bearer ' + api.key }, body:JSON.stringify(body) });
      if (!response.ok) throw new Error(await response.text());
      const type = response.headers.get('content-type') || '';
      if (type.includes('json')) {
        const data = await response.json();
        const base64 = data.data?.[0]?.b64_json || data.image || data.output?.[0];
        if (!base64) throw new Error('NAI 接口没有返回图片。');
        return base64ToBlob(base64, 'image/png');
      }
      const blob = await response.blob();
      return type.includes('zip') || blob.type.includes('zip') ? extractFirstZipImage(blob) : blob;
    }

    function base64ToBlob(base64, type='image/png') {
      const clean = String(base64).replace(/^data:[^;]+;base64,/, '');
      const binary = atob(clean);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return new Blob([bytes], { type });
    }

    async function extractFirstZipImage(zipBlob) {
      const bytes = new Uint8Array(await zipBlob.arrayBuffer());
      const view = new DataView(bytes.buffer);
      if (view.getUint32(0, true) !== 0x04034b50) throw new Error('NAI 返回的压缩包格式无法读取。');
      const method = view.getUint16(8, true);
      const compressedSize = view.getUint32(18, true);
      const nameLength = view.getUint16(26, true);
      const extraLength = view.getUint16(28, true);
      const start = 30 + nameLength + extraLength;
      const payload = bytes.slice(start, start + compressedSize);
      if (method === 0) return new Blob([payload], { type:'image/png' });
      if (method !== 8 || typeof DecompressionStream === 'undefined') throw new Error('浏览器不支持解压 NAI 图片。');
      const stream = new Blob([payload]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Blob([await new Response(stream).arrayBuffer()], { type:'image/png' });
    }

    function setImageStudioResult(blob) {
      if (imageStudioUrl) URL.revokeObjectURL(imageStudioUrl);
      imageStudioBlob = blob;
      imageStudioUrl = URL.createObjectURL(blob);
      const preview = document.getElementById('imagePreview');
      preview.src = imageStudioUrl;
      preview.hidden = false;
      document.getElementById('imageEmptyText').hidden = true;
      document.getElementById('imageStage').classList.remove('empty');
      ['imageOpenBtn','imageDownloadBtn','imageUseAsCardBtn'].forEach(id => document.getElementById(id).disabled = false);
    }

    async function imageBlobToPng(blob) {
      if (blob.type === 'image/png') return blob;
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      canvas.getContext('2d').drawImage(bitmap, 0, 0);
      bitmap.close();
      return new Promise((resolve, reject) => canvas.toBlob(result => result ? resolve(result) : reject(new Error('图片转换失败。')), 'image/png'));
    }

    function crc32(bytes) {
      let crc = 0xffffffff;
      for (const byte of bytes) {
        crc ^= byte;
        for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
      }
      return (crc ^ 0xffffffff) >>> 0;
    }

    function pngChunk(type, data) {
      const typeBytes = new TextEncoder().encode(type);
      const chunk = new Uint8Array(12 + data.length);
      const view = new DataView(chunk.buffer);
      view.setUint32(0, data.length);
      chunk.set(typeBytes, 4);
      chunk.set(data, 8);
      const crcInput = new Uint8Array(typeBytes.length + data.length);
      crcInput.set(typeBytes);
      crcInput.set(data, typeBytes.length);
      view.setUint32(8 + data.length, crc32(crcInput));
      return chunk;
    }

    async function embedCharacterCardInPng(imageBlob, card) {
      const png = new Uint8Array(await (await imageBlobToPng(imageBlob)).arrayBuffer());
      const jsonBytes = new TextEncoder().encode(JSON.stringify(card));
      let binary = '';
      for (const byte of jsonBytes) binary += String.fromCharCode(byte);
      const payload = new TextEncoder().encode('chara\0' + btoa(binary));
      const textChunk = pngChunk('tEXt', payload);
      let offset = 8;
      while (offset + 12 <= png.length) {
        const length = new DataView(png.buffer, png.byteOffset + offset, 4).getUint32(0);
        const type = new TextDecoder().decode(png.slice(offset + 4, offset + 8));
        if (type === 'IEND') {
          const result = new Uint8Array(png.length + textChunk.length);
          result.set(png.slice(0, offset), 0);
          result.set(textChunk, offset);
          result.set(png.slice(offset), offset + textChunk.length);
          return new Blob([result], { type:'image/png' });
        }
        offset += 12 + length;
      }
      throw new Error('PNG 数据缺少 IEND 块。');
    }

    async function exportCharacterPng(imageBlob, cardOverride=null, project=null) {
      const card = cardOverride || state.generatedAssets?.lastCharacterCard || state.chat?.lastGeneratedJson;
      if (!card?.data) return toast('当前没有完整角色卡，请先生成或载入作品。');
      if (!imageBlob) return toast('请先生成或上传一张角色卡面。');
      try {
        const blob = await embedCharacterCardInPng(imageBlob, normalizeBundle(card, 'png-export').characterCard);
        downloadBlob(blob, safeFileName(card.data.name || 'character-card') + '.png');
        if (project) {
          project.cardImageAttached = true;
          project.cardImageUpdatedAt = new Date().toISOString();
          project.updatedAt = project.cardImageUpdatedAt;
          saveState();
        }
        toast('PNG 角色卡已导出，可直接导入 SillyTavern。');
      } catch (error) {
        console.error(error);
        toast('PNG 角色卡导出失败。');
      }
    }


    function renderGlobalAI() {
      const panel = document.getElementById('globalAiPanel');
      const messages = document.getElementById('globalAiMessages');
      const label = document.getElementById('globalAiContextLabel');
      if (!panel || !messages) return;

      panel.classList.toggle('show', !!state.globalAI.open);
      const current = NAV.find(n => n.id === state.route)?.label || state.route || '当前页面';
      label.textContent = `当前页面：${current}。我会读取本页上下文。`;

      messages.innerHTML = (state.globalAI.messages || []).map(m => `
        <div class="global-ai-message ${m.role === 'user' ? 'user' : 'assistant'}">${escapeHtml(m.content)}</div>
      `).join('');
      messages.scrollTop = messages.scrollHeight;
    }

    function compactText(value, limit=1800) {
      const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
      if (!text) return '';
      return text.length > limit ? text.slice(0, limit) + '\\n……已截断……' : text;
    }

    function currentPageContext() {
      const route = state.route || 'home';
      const name = NAV.find(n => n.id === route)?.label || route;

      const base = {
        current_page: name,
        route,
        api_configured: !!(state.api.baseUrl && state.api.key && state.api.model),
        theme: state.theme,
        project_mode: currentProjectModeLabel(),
        project_mode_note: state.project?.modeNote || '',
        current_character_name: state.generatedAssets?.lastCharacterCard?.data?.name || state.chat?.title || '',
        project_overview: {
          projects: state.projects?.length || 0,
          drafts: state.drafts?.length || 0,
          current_assets: {
            worldbook: state.generatedAssets?.lastWorldbook?.length || 0,
            regex: state.generatedAssets?.lastRegexScripts?.length || 0,
            scripts: state.generatedAssets?.lastTavernHelperScripts?.length || 0,
            mvu: !!state.generatedAssets?.lastMvu
          }
        },
        site_guide: SITE_GUIDE
      };

      const projectOverview = {
        projects_count: state.projects?.length || 0,
        drafts_count: state.drafts?.length || 0,
        generated_assets: {
          character_card: !!state.generatedAssets?.lastCharacterCard,
          worldbook_entries: state.generatedAssets?.lastWorldbook?.length || 0,
          regex_scripts: state.generatedAssets?.lastRegexScripts?.length || 0,
          helper_scripts: state.generatedAssets?.lastTavernHelperScripts?.length || 0,
          has_mvu: !!state.generatedAssets?.lastMvu
        }
      };

      if (route === 'chat') {
        return {
          ...base,
          ...projectOverview,
          chat_title: state.chat.title,
          chat_mode: state.chat.mode,
          chat_status_mode: state.chat.statusMode,
          live_summary: state.chat.summary,
          uploaded_json_exists: !!state.chat.uploadedJson,
          recent_messages: state.chat.messages.slice(-8)
        };
      }

      if (route === 'wizard') {
        return {
          ...base,
          ...projectOverview,
          wizard_input: state.wizard.input,
          current_step: WIZARD_STEPS[state.wizard.stepIndex]?.title,
          generated_steps: Object.keys(state.wizard.outputs || {}).filter(k => state.wizard.outputs[k]),
          current_output: state.wizard.outputs[WIZARD_STEPS[state.wizard.stepIndex]?.id] || ''
        };
      }

      if (route === 'template') {
        return {
          ...base,
          template_ai_instruction: state.templateAiInstruction,
          filled_template: state.template
        };
      }

      if (route === 'worldbook') {
        return {
          ...base,
          worldbook_name: state.worldbook.name,
          entry_count: state.worldbook.entries.length,
          selected_entry: state.worldbook.entries.find(e => e.id === state.worldbook.selectedEntryId) || null
        };
      }

      if (route === 'mvu') {
        return {
          ...base,
          variable_count: state.mvu.variables.length,
          selected_variable: state.mvu.variables.find(v => v.id === state.mvu.selectedVarId) || null,
          initial_state: state.mvu.initialState,
          visible_template: state.mvu.visibleTemplate,
          hidden_format: state.mvu.hiddenFormat
        };
      }

      if (route === 'validator') {
        return {
          ...base,
          validator_input: compactText(state.validator.input, 2500),
          last_result: state.validator.lastResult,
          normalized_preview: state.validator.normalized ? {
            name: state.validator.normalized.data?.name,
            has_description: !!state.validator.normalized.data?.description,
            has_personality: !!state.validator.normalized.data?.personality,
            has_first_mes: !!state.validator.normalized.data?.first_mes
          } : null
        };
      }

      if (route === 'package') {
        return {
          ...base,
          package_title: state.package.title,
          package_parts: getPackageParts ? {
            has_character_card: !!getPackageParts().characterCard,
            has_worldbook: !!getPackageParts().worldbook,
            has_mvu: !!getPackageParts().mvu
          } : {}
        };
      }

      if (route === 'tags') {
        return {
          ...base,
          categories: state.tags.categories.map(c => ({
            name: c.name,
            note: c.note,
            target: c.target,
            selectionMode: c.selectionMode,
            tag_count: c.tags.length,
            sample_tags: c.tags.slice(0, 20).map(t => t.name),
            selected_tags: (state.tags.selections?.[c.id] || []).map(id => c.tags.find(t => t.id === id)?.name).filter(Boolean)
          }))
        };
      }

      if (route === 'image') {
        return {
          ...base,
          provider: state.imageGen.provider,
          source_mode: state.imageGen.sourceMode,
          selected_project: selectedImageProject()?.title || '',
          size: state.imageGen.size,
          quality: state.imageGen.quality,
          positive_prompt: compactText(state.imageGen.positivePrompt, 1800),
          negative_prompt: compactText(state.imageGen.negativePrompt, 1200),
          image_ready: !!imageStudioBlob
        };
      }

      if (route === 'status') {
        return {
          ...base,
          status_input: state.status.input,
          status_output: compactText(state.status.output, 2500),
          uploaded_json_exists: !!state.status.uploadedJson
        };
      }

      if (route === 'settings') {
        return {
          ...base,
          internal_prompt: compactText(state.internalPrompt || DEFAULT_INTERNAL_PROMPT, 2200),
          priority_prompt_enabled: !!state.globalPriorityPrompt,
          priority_prompt: compactText(state.globalPriorityPrompt, 2200),
          preset_enabled: !!state.preset.enabled,
          preset_loaded: !!state.preset.text
        };
      }

      return {
        ...base,
        ...projectOverview,
        drafts_count: state.drafts.length,
        works_count: state.works.length,
        recent_works: state.works.slice(0, 5).map(w => ({ title: w.title, type: w.type }))
      };
    }

    async function sendGlobalAIMessage(textOverride='') {
      const input = document.getElementById('globalAiInput');
      const text = (textOverride || input.value || '').trim();
      if (!text) return;

      state.globalAI.messages.push({ role: 'user', content: text });
      if (input) input.value = '';
      renderGlobalAI();
      scheduleSave();

      const context = currentPageContext();
      const system = buildSystemPrompt(`你是这个网站的全局 AI 助手。
你能读取用户当前所在页面的上下文，帮助用户继续完成 SillyTavern 酒馆创作。
要求：
- 先根据当前页面判断用户最可能需要什么。
- 回答要具体、可执行，不要空泛。
- 不要假装已经替用户点击按钮或保存文件。
- 如果发现缺失项，直接列出最重要的 3-6 项。
- 如果当前页面是模板、MVU、世界书、校验器，要结合页面字段给建议。`);

      const reply = await callAI([
        { role: 'system', content: system },
        { role: 'user', content: `当前页面上下文：\n${JSON.stringify(context, null, 2)}\n\n用户请求：\n${text}` }
      ]);

      state.globalAI.messages.push({ role: 'assistant', content: reply });
      saveState();
      renderGlobalAI();
    }



    function currentWorldbookAsCharacterBook() {
      if (!state.worldbook || !Array.isArray(state.worldbook.entries) || !state.worldbook.entries.length) return null;
      const entries = state.worldbook.entries.map((e, index) => {
        const keys = splitList(e.keys || '');
        const secondary = splitList(e.secondary_keys || '');
        return {
          keys,
          secondary_keys: secondary,
          content: String(e.content || ''),
          enabled: e.enabled !== false,
          insertion_order: Number.isFinite(Number(e.insertion_order)) ? Number(e.insertion_order) : index,
          case_sensitive: false,
          name: e.title || e.comment || `entry_${index + 1}`,
          priority: Number.isFinite(Number(e.insertion_order)) ? Number(e.insertion_order) : 0,
          id: index + 1,
          comment: e.comment || e.title || '',
          selective: secondary.length > 0 || !!e.selective,
          constant: e.strategy === 'blue_constant' || !!e.constant,
          position: e.position === 'before_char' ? 'before_char' : 'after_char',
          extensions: { tavern_studio: { category: e.category || '', original_position: e.position || '', depth: e.depth || '', strategy: e.strategy || '' } }
        };
      });
      return {
        name: state.worldbook.name || 'Character Book',
        description: '由 Tavern Studio 嵌入角色卡的世界书。',
        scan_depth: 4,
        token_budget: 1200,
        recursive_scanning: true,
        entries
      };
    }

    function readableCharacterDescription(data, extra={}) {
      const sections = [];
      const push = (title, value) => {
        const text = stringifyField(value).trim();
        if (text) sections.push(`【${title}】\n${text}`);
      };
      push('角色介绍', data.description);
      push('性格设定', data.personality);
      push('场景设定', data.scenario);
      push('示例对话', data.mes_example);
      push('系统提示', data.system_prompt);
      push('后置指令', data.post_history_instructions);
      if (Array.isArray(data.alternate_greetings) && data.alternate_greetings.length) push('备用开场白', data.alternate_greetings.map((x,i)=>`#${i+1}\n${x}`).join('\n\n'));
      if (extra.worldbook && Array.isArray(extra.worldbook.entries) && extra.worldbook.entries.length) {
        push('内嵌世界书摘要', extra.worldbook.entries.map((e,i)=>`${e.name || e.comment || '条目'+(i+1)}\n${e.content || ''}`).join('\n\n'));
      }
      if (extra.mvuText) push('MVU / 状态栏说明', extra.mvuText);
      return sections.join('\n\n');
    }

    function buildUnifiedCharacterCard(baseInput=null) {
      let source = baseInput;
      if (!source) {
        if (state.validator?.normalized) source = state.validator.normalized;
        else if (state.chat?.lastGeneratedJson) source = state.chat.lastGeneratedJson;
        else if (state.validator?.input) { try { source = JSON.parse(stripJsonFence(state.validator.input)); } catch {} }
      }
      const card = normalizeCharacterCard(source || {});
      card.data = card.data || {};
      const book = currentWorldbookAsCharacterBook();
      if (book) card.data.character_book = book;
      let mvu = null;
      try { mvu = mvuExportObject(); } catch {}
      card.data.extensions = card.data.extensions && typeof card.data.extensions === 'object' ? card.data.extensions : {};
      card.data.extensions.tavern_studio = {
        generated_at: new Date().toISOString(),
        worldbook: book,
        mvu_status_system: mvu,
        note: '世界书已尽量嵌入 character_book；MVU/脚本/正则等非角色卡标准内容保存在 extensions.tavern_studio。'
      };
      const fullDesc = readableCharacterDescription(card.data, { worldbook: book, mvuText: mvu ? JSON.stringify(mvu, null, 2) : '' });
      if (fullDesc) card.data.description = fullDesc;
      card.data.creator_notes = [card.data.creator_notes || '', '【Tavern Studio 说明】本角色卡已尽量把角色设定、世界书、MVU/状态栏信息写入同一个 JSON。脚本、正则、Quick Reply 没有稳定统一的角色卡自动安装标准时，请在 extensions.tavern_studio 中查看并手动复制。'].filter(Boolean).join('\n\n');
      return card;
    }

    function bindEvents() {

      document.querySelectorAll('[data-image-provider]').forEach(button => button.addEventListener('click', () => {
        state.imageGen.provider = button.dataset.imageProvider;
        saveState();
        renderImageProvider();
      }));
      ['imageSize','imageQuality','imageOutputFormat','imageBackground','imageProjectSelect','imageOpenAiModel','imageNaiModel','imageSampler'].forEach(id => document.getElementById(id)?.addEventListener('change', syncImageStudioState));
      ['imageManualDescription','imagePositivePrompt','imageNegativePrompt','imageOpenAiUrl','imageOpenAiKey','imageNaiUrl','imageNaiKey','imageSteps','imageScale'].forEach(id => document.getElementById(id)?.addEventListener('input', syncImageStudioState));
      document.getElementById('imageSourceMode')?.addEventListener('change', () => { syncImageStudioState(); renderImageStudio(); });
      document.getElementById('imageFetchModelsBtn')?.addEventListener('click', fetchImageModels);
      document.getElementById('imageGenerateBtn')?.addEventListener('click', generateImage);
      document.getElementById('imageDownloadBtn')?.addEventListener('click', () => {
        if (imageStudioBlob) downloadBlob(imageStudioBlob, `tavern-image-${Date.now()}.${state.imageGen.outputFormat || 'png'}`);
      });
      const openImageLightbox = () => {
        if (!imageStudioUrl) return;
        document.getElementById('imageLightboxPreview').src = imageStudioUrl;
        document.getElementById('imageLightbox').classList.add('show');
      };
      document.getElementById('imageOpenBtn')?.addEventListener('click', openImageLightbox);
      document.getElementById('imageStage')?.addEventListener('click', openImageLightbox);
      document.getElementById('imageLightboxClose')?.addEventListener('click', () => document.getElementById('imageLightbox').classList.remove('show'));
      document.getElementById('imageUseAsCardBtn')?.addEventListener('click', openImageMergeModal);
      document.querySelectorAll('[data-export-format]').forEach(button => button.addEventListener('click', () => setCharacterExportFormat(button.dataset.exportFormat)));
      document.getElementById('characterExportImageInput')?.addEventListener('change', event => {
        characterExportImageFile = event.target.files?.[0] || null;
        document.getElementById('characterExportImageName').textContent = characterExportImageFile?.name || '支持 PNG、JPEG、WebP';
      });
      document.getElementById('characterExportCloseBtn')?.addEventListener('click', () => document.getElementById('characterExportModal').classList.remove('show'));
      document.getElementById('characterExportConfirmBtn')?.addEventListener('click', confirmCharacterExport);
      document.getElementById('imageMergeCloseBtn')?.addEventListener('click', () => document.getElementById('imageMergeModal').classList.remove('show'));
      document.getElementById('imageMergeConfirmBtn')?.addEventListener('click', confirmImageMergeExport);


      ['projectImportInput', 'projectLibraryImportInput'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', async event => {
          const file = event.target.files?.[0];
          if (!file) return;
          try { await importCharacterProjectFile(file); }
          catch (error) {
            console.warn(error);
            toast(error.message || '角色卡导入失败。');
          } finally {
            event.target.value = '';
          }
        });
      });
      document.querySelectorAll('[data-project-view]').forEach(button => button.addEventListener('click', () => {
        state.projectView = button.dataset.projectView;
        renderProjects(state.projectView);
        scheduleSave();
      }));


      document.getElementById('projectModeSelect')?.addEventListener('change', e => setProjectMode(e.target.value));
      document.getElementById('projectModeNote')?.addEventListener('input', e => {
        state.project = state.project || {};
        state.project.modeNote = e.target.value;
        scheduleSave();
      });
      document.getElementById('wizardModeSelect')?.addEventListener('change', e => setProjectMode(e.target.value));
      document.getElementById('chatProjectMode')?.addEventListener('change', e => setProjectMode(e.target.value));
      document.getElementById('tagProjectMode')?.addEventListener('change', e => setProjectMode(e.target.value));

      document.getElementById('globalAiToggle').addEventListener('click', () => {
        state.globalAI.open = !state.globalAI.open;
        saveState();
        renderGlobalAI();
      });
      document.getElementById('globalAiCloseBtn').addEventListener('click', () => {
        state.globalAI.open = false;
        saveState();
        renderGlobalAI();
      });
      document.getElementById('globalAiSendBtn').addEventListener('click', () => sendGlobalAIMessage());
      document.getElementById('globalAiInput').addEventListener('keydown', e => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) sendGlobalAIMessage();
      });
      document.getElementById('globalAiGuideBtn').addEventListener('click', () => sendGlobalAIMessage('请根据网站说明，告诉我当前页面怎么用，以及新手下一步应该做什么。'));
      document.getElementById('globalAiSuggestBtn').addEventListener('click', () => sendGlobalAIMessage('请分析当前页面内容，指出最需要补充或修改的地方。'));
      document.getElementById('globalAiNextBtn').addEventListener('click', () => sendGlobalAIMessage('请根据当前页面内容，建议我下一步应该做什么，按优先级列出。'));
      document.getElementById('globalAiSummarizeBtn').addEventListener('click', () => sendGlobalAIMessage('请整理当前页面缺失项，并告诉我哪些字段可以不填，哪些最好补上。'));
      document.getElementById('globalAiClearBtn').addEventListener('click', () => {
        if (!confirm('确定清空全局 AI 对话吗？')) return;
        state.globalAI.messages = [{ role: 'assistant', content: '全局 AI 对话已清空。你可以继续问我当前页面怎么做。' }];
        saveState();
        renderGlobalAI();
      });

      document.getElementById('chatSendBtn').addEventListener('click', () => sendChatMessage());
      document.getElementById('chatInput').addEventListener('keydown', e => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) sendChatMessage();
      });
      document.querySelectorAll('[data-chat-prompt]').forEach(btn => btn.addEventListener('click', () => sendChatMessage(btn.dataset.chatPrompt)));
      document.getElementById('chatProjectTitle').addEventListener('input', e => { state.chat.title = e.target.value; scheduleSave(); });
      document.getElementById('chatMode').addEventListener('change', e => {
        state.chat.mode = e.target.value;
        updateChatModeControls();
        saveState();
      });
      document.getElementById('chatStatusMode')?.addEventListener('change', e => {
        state.chat.statusMode = e.target.value;
        saveState();
      });
      document.getElementById('chatFocusBtn').addEventListener('click', () => {
        state.chat.fullscreen = !state.chat.fullscreen;
        saveState();
        renderChat();
      });
      document.getElementById('chatGenerateBtn').addEventListener('click', generateFromChat);
      document.getElementById('chatResultCloseBtn')?.addEventListener('click', () => document.getElementById('chatResultModal').classList.remove('show'));
      document.getElementById('chatResultExportBtn')?.addEventListener('click', exportPendingChatBundle);
      document.getElementById('chatResultPreviewBtn')?.addEventListener('click', () => {
        const bundle = state.chat.pendingExportBundle;
        if (bundle) openPreview('本次生成 JSON', bundle.characterCard || bundle, `${safeFileName(bundle.characterCard?.data?.name || state.chat.title || 'character-card')}.json`);
      });
      document.getElementById('chatSaveDraftBtn').addEventListener('click', saveCurrentChatDraft);
      document.getElementById('chatNewTopicBtn').addEventListener('click', () => {
        const save = confirm('开启新话题前，是否保存当前聊天记录为草稿？点击“确定”保存，点击“取消”直接清空。');
        if (save) saveCurrentChatDraft();
        state.chat.messages = [{ role:'assistant', content:'新话题已开启。你可以继续告诉我新的想法。' }];
        state.chat.uploadedJson = null;
        state.chat.appearanceImages = [];
        state.chat.lastGeneratedJson = null;
        state.chat.summary = { charName:'未定', identity:'未定', relationship:'未定', world:'未定', status:'未定' };
        state.chat.title = '';
        saveState();
        renderChat();
      });
      document.getElementById('chatJsonUpload').addEventListener('change', async e => {
        if (!e.target.files[0]) return;
        try {
          const input = await readJsonFile(e.target.files[0]);
          const project = importCharacterProjectObject(input, 'import-chat');
          renderChat();
          toast(`已完整载入角色卡及配套内容：${project.title}`);
        } catch (error) {
          console.warn(error);
          toast(error.message || 'JSON 解析失败。');
        }
      });
      document.getElementById('chatAppearanceUpload')?.addEventListener('change', async e => {
        const files = Array.from(e.target.files || []).slice(0, 4);
        if (!files.length) return;
        try {
          state.chat.appearanceImages = state.chat.appearanceImages || [];
          for (const file of files) {
            state.chat.appearanceImages.push({
              name: file.name,
              type: file.type || 'image/png',
              dataUrl: await readFileAsDataUrl(file)
            });
          }
          state.chat.appearanceImages = state.chat.appearanceImages.slice(-4);
          saveState();
          renderChat();
          toast('外貌参考图已加入边聊上下文。');
        } catch (error) {
          console.warn(error);
          toast('图片读取失败，请换一张较小的图片。');
        } finally {
          e.target.value = '';
        }
      });
      document.getElementById('novelUploadInput')?.addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await readNovelFile(file);
          state.novelProfile = {
            ...(state.novelProfile || {}),
            fileName: file.name,
            text: text.slice(0, 260000),
            output: ''
          };
          saveState();
          renderNovelProfile();
          toast('小说文件已读取。请输入主角名后提取。');
        } catch (error) {
          console.warn(error);
          toast(error.message || '小说文件读取失败。');
        } finally {
          e.target.value = '';
        }
      });
      document.getElementById('novelProtagonistInput')?.addEventListener('input', e => {
        state.novelProfile = state.novelProfile || {};
        state.novelProfile.protagonist = e.target.value;
        scheduleSave();
      });
      document.getElementById('novelRefineInput')?.addEventListener('input', e => {
        state.novelProfile = state.novelProfile || {};
        state.novelProfile.refineInput = e.target.value;
        scheduleSave();
      });
      document.getElementById('novelProfileOutput')?.addEventListener('input', e => {
        state.novelProfile = state.novelProfile || {};
        state.novelProfile.output = e.target.value;
        scheduleSave();
      });
      document.getElementById('novelExtractBtn')?.addEventListener('click', () => extractNovelProfile(false));
      document.getElementById('novelRefineBtn')?.addEventListener('click', () => extractNovelProfile(true));
      document.getElementById('novelSendTemplateBtn')?.addEventListener('click', () => {
        const text = document.getElementById('novelProfileOutput')?.value || state.novelProfile?.output || '';
        if (!text.trim()) return toast('还没有可送入模板的人设。');
        state.template = state.template || {};
        state.template.char_name = state.novelProfile?.protagonist || state.template.char_name || '';
        state.template.description = text;
        saveState();
        routeTo('template');
        toast('小说人设已送入模板。');
      });
      document.getElementById('novelSaveWorkBtn')?.addEventListener('click', () => {
        const text = document.getElementById('novelProfileOutput')?.value || state.novelProfile?.output || '';
        if (!text.trim()) return toast('还没有可保存的人设。');
        state.works.unshift(createWork(state.novelProfile?.protagonist || '小说提取人设', 'novel', text));
        saveState();
        toast('小说人设已保存到作品库。');
      });

      document.getElementById('wizardInput').addEventListener('input', e => { state.wizard.input = e.target.value; scheduleSave(); });
      document.getElementById('wizardOutput').addEventListener('input', syncWizardOutput);
      document.getElementById('wizardGenerateBtn').addEventListener('click', generateWizardStep);
      document.getElementById('wizardPrevBtn').addEventListener('click', () => {
        syncWizardOutput();
        state.wizard.stepIndex = Math.max(0, state.wizard.stepIndex - 1);
        saveState();
        renderWizard();
      });
      document.getElementById('wizardNextBtn').addEventListener('click', () => {
        syncWizardOutput();
        if (WIZARD_STEPS[state.wizard.stepIndex]?.id === 'export') {
          exportWizardPackage();
          return;
        }
        state.wizard.stepIndex = Math.min(WIZARD_STEPS.length - 1, state.wizard.stepIndex + 1);
        saveState();
        renderWizard();
      });
      document.getElementById('wizardSaveDraftBtn').addEventListener('click', saveWizardDraft);
      document.getElementById('wizardSaveWorkBtn').addEventListener('click', saveWizardWork);
      document.getElementById('wizardExportBtn').addEventListener('click', exportWizardPackage);


      document.getElementById('worldNameInput').addEventListener('input', e => {
        state.worldbook.name = e.target.value;
        scheduleSave();
      });
      document.getElementById('worldAddEntryBtn').addEventListener('click', () => {
        syncWorldEditor();
        const entry = normalizeWorldEntry({ title:'', category:'世界观', strategy:'green_keyword' });
        state.worldbook.entries.push(entry);
        state.worldbook.selectedEntryId = entry.id;
        saveState();
        renderWorldbook();
      });
      document.getElementById('worldExportBtn').addEventListener('click', () => {
        downloadJson(worldbookExportObject(), safeFileName(state.worldbook.name || 'worldbook') + '.json');
      });
      document.getElementById('worldPasteJsonBtn').addEventListener('click', () => {
        const text = prompt('粘贴世界书 JSON，支持向导生成的 worldbook/worldbook_full。');
        if (!text) return;
        try { tryImportWorldbookObject(JSON.parse(text)); }
        catch { toast('JSON 解析失败。'); }
      });
      document.getElementById('worldImportWizardBtn').addEventListener('click', () => {
        const raw = state.wizard.outputs.worldbook || state.wizard.outputs.export || '';
        if (!raw) return toast('向导里还没有世界书内容。');
        try {
          const parsed = JSON.parse(raw);
          tryImportWorldbookObject(parsed);
        } catch {
          toast('向导世界书不是有效 JSON，可以复制后用“粘贴 JSON 导入”整理。');
          openPreview('向导世界书原文', raw, 'wizard-worldbook.txt');
        }
      });

      document.getElementById('mvuAddVarBtn').addEventListener('click', () => {
        syncMvuEditor();
        const v = normalizeMvuVariable({ key:'', label:'', type:'text' });
        state.mvu.variables.push(v);
        state.mvu.selectedVarId = v.id;
        saveState();
        renderMvu();
      });
      document.getElementById('mvuAddStarterBtn').addEventListener('click', () => {
        syncMvuEditor();
        const starters = [
          { key:'time', label:'时间', type:'text', initial_value:'夜晚', visible:true, rule:'根据剧情推进自然更新，不要每轮都大幅跳跃。' },
          { key:'location', label:'地点', type:'text', initial_value:'未定', visible:true, rule:'当场景发生移动时更新；未明确移动时保持不变。' },
          { key:'mood', label:'情绪', type:'text', initial_value:'平静', visible:true, rule:'根据角色对白、动作和内心变化更新，避免与正文情绪矛盾。' },
          { key:'affection', label:'好感度', type:'number', initial_value:20, min:0, max:100, visible:true, rule:'亲密、信任、被理解时小幅上升；背叛、争吵、威胁时下降。禁止突然满值。' },
          { key:'tension', label:'关系张力', type:'number', initial_value:30, min:0, max:100, visible:true, rule:'暧昧、冲突、压抑情绪时上升；坦白、和解、放松时下降。' },
          { key:'clothing', label:'衣着', type:'text', initial_value:'初始服装未定', visible:true, rule:'只有换衣、受损、整理衣物等剧情发生时更新。' },
          { key:'current_event', label:'当前事件', type:'text', initial_value:'故事开始', visible:true, rule:'用一句话概括当前剧情节点。' },
          { key:'hidden_flags', label:'隐藏标记', type:'object', initial_value:'{}', visible:false, rule:'记录不适合展示给玩家但影响剧情的伏笔、承诺、秘密或触发条件。' }
        ];
        const existing = new Set(state.mvu.variables.map(v => v.key));
        starters.forEach(s => {
          if (!existing.has(s.key)) state.mvu.variables.push(normalizeMvuVariable(s));
        });
        state.mvu.selectedVarId = state.mvu.variables[0]?.id || null;
        if (!state.mvu.initialState) {
          state.mvu.initialState = JSON.stringify({
            time: '夜晚',
            location: '未定',
            mood: '平静',
            affection: 20,
            tension: 30,
            clothing: '初始服装未定',
            current_event: '故事开始',
            hidden_flags: {}
          }, null, 2);
        }
        if (!state.mvu.visibleTemplate) {
          state.mvu.visibleTemplate = '【状态】\n时间：{{time}}\n地点：{{location}}\n情绪：{{mood}}\n好感：{{affection}}/100\n张力：{{tension}}/100\n衣着：{{clothing}}\n事件：{{current_event}}';
        }
        if (!state.mvu.hiddenFormat) {
          state.mvu.hiddenFormat = '<status>{"time":"","location":"","mood":"","affection":0,"tension":0,"clothing":"","current_event":"","hidden_flags":{}}</status>';
        }
        saveState();
        renderMvu();
        toast('已加入新手常用变量。');
      });
      document.getElementById('mvuExportBtn').addEventListener('click', () => {
        downloadJson(mvuExportObject(), 'tavern-studio-mvu-package.json');
      });
      document.getElementById('mvuImportWizardBtn').addEventListener('click', () => {
        const raw = state.wizard.outputs.mvu || state.status.output || '';
        if (!raw) return toast('向导或状态栏页面还没有 MVU 内容。');
        try {
          const parsed = JSON.parse(raw);
          tryImportMvuObject(parsed);
        } catch {
          toast('MVU 内容不是有效 JSON，已打开原文预览。');
          openPreview('MVU 原文', raw, 'mvu-raw.txt');
        }
      });
      ['mvuInitialState','mvuVisibleTemplate','mvuHiddenFormat','mvuNotes'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
          syncMvuEditor();
          scheduleSave();
        });
      });

      document.getElementById('previewCloseBtn').addEventListener('click', closePreview);
      document.getElementById('previewModal').addEventListener('click', e => {
        if (e.target.id === 'previewModal') closePreview();
      });
      document.getElementById('previewCopyBtn').addEventListener('click', async () => {
        const text = document.getElementById('previewContent').textContent;
        try {
          await navigator.clipboard.writeText(text);
          toast('已复制到剪贴板。');
        } catch {
          toast('复制失败，可能是浏览器权限限制。');
        }
      });
      document.getElementById('previewDownloadBtn').addEventListener('click', () => {
        if (previewExportCard) {
          closePreview();
          openCharacterExportModal(previewExportCard, previewExportCard.data?.name || previewFileName.replace(/\.json$/i, ''));
        } else {
          downloadText(document.getElementById('previewContent').textContent, previewFileName || 'preview.txt');
        }
      });


      document.getElementById('validatorCheckBtn').addEventListener('click', () => runValidatorCheck(false));
      document.getElementById('validatorWrapBtn').addEventListener('click', () => runValidatorCheck(true));
      document.getElementById('validatorAiFixBtn').addEventListener('click', aiFixCharacterJson);
      document.getElementById('validatorDownloadBtn').addEventListener('click', downloadValidatorCard);
      document.getElementById('validatorImportWizardBtn').addEventListener('click', () => {
        const hasAnyWizardOutput = Object.values(state.wizard.outputs || {}).some(Boolean);
        if (!hasAnyWizardOutput) return toast('向导里还没有可导入的内容。');
        const card = wizardCardFromOutputs();
        state.validator.input = JSON.stringify(card, null, 2);
        state.validator.normalized = card;
        state.validator.lastResult = validateCharacterCard(card);
        document.getElementById('validatorInput').value = state.validator.input;
        saveState();
        renderValidatorResult(state.validator.lastResult, state.validator.normalized);
        toast('已从向导合并并填入校验器。');
      });
      document.getElementById('validatorUploadInput').addEventListener('change', async e => {
        if (!e.target.files[0]) return;
        try {
          const data = await readJsonFile(e.target.files[0]);
          state.validator.input = JSON.stringify(data, null, 2);
          document.getElementById('validatorInput').value = state.validator.input;
          saveState();
          toast('角色卡 JSON 已上传。');
        } catch {
          toast('JSON 解析失败。');
        }
      });


      document.getElementById('packageRefreshBtn').addEventListener('click', () => {
        renderPackagePreview();
        toast('导出包预览已刷新。');
      });
      document.getElementById('packageDownloadAllBtn').addEventListener('click', () => downloadPackagePart('all'));
      document.getElementById('packageDownloadCardBtn').addEventListener('click', () => downloadPackagePart('card'));
      document.getElementById('packageDownloadWorldBtn').addEventListener('click', () => downloadPackagePart('world'));
      document.getElementById('packageDownloadMvuBtn').addEventListener('click', () => downloadPackagePart('mvu'));
      document.getElementById('packageDownloadGuideBtn').addEventListener('click', () => downloadPackagePart('guide'));


      document.getElementById('loadExampleTagsBtn').addEventListener('click', loadExampleTagLibrary);
      document.getElementById('tagEditModeBtn')?.addEventListener('click', () => {
        state.tags.mode = 'edit';
        saveState();
        renderTags();
      });
      document.getElementById('tagSelectModeBtn')?.addEventListener('click', () => {
        state.tags.mode = 'select';
        saveState();
        renderTags();
      });
      document.getElementById('clearTagSelectionsBtn').addEventListener('click', () => {
        state.tags.selections = {};
        saveState();
        renderTagSelectionPanel();
      });
      document.getElementById('generateFromTagsCharBtn').addEventListener('click', () => generateFromSelectedTags('character'));
      document.getElementById('generateFromTagsWorldBtn').addEventListener('click', () => generateFromSelectedTags('worldbook'));
      document.getElementById('generateFromTagsMvuBtn').addEventListener('click', () => generateFromSelectedTags('mvu'));

      document.getElementById('addCategoryBtn').addEventListener('click', () => {
        const cat = {
          id: uid(),
          name: '',
          note: '在这里写这个分类应该填什么标签。你只需要自己填写分类名和标签名。',
          target: 'character',
          selectionMode: 'multiple',
          maxSelected: '',
          tags: []
        };
        state.tags.categories.push(cat);
        state.tags.selectedCategoryId = cat.id;
        saveState();
        renderTags();
      });
      document.getElementById('exportTagsBtn').addEventListener('click', () => downloadJson({
        exported_at: new Date().toISOString(),
        app: 'Tavern Studio',
        type: 'tag_library',
        version: 1,
        tags: state.tags
      }, 'tavern-studio-tag-library.json'));
      document.getElementById('importTagsInput').addEventListener('change', async e => {
        if (!e.target.files[0]) return;
        try {
          const data = await readJsonFile(e.target.files[0]);
          const importedTags = data.tags && data.type === 'tag_library' ? data.tags : data;
          if (!importedTags || !Array.isArray(importedTags.categories)) throw new Error('Invalid tag library');
          state.tags = importedTags;
          state.tags.selections = state.tags.selections || {};
          saveState();
          renderTags();
          toast('标签库已导入。');
        } catch { toast('导入失败。'); }
      });

      document.getElementById('templateCompactBtn').addEventListener('click', () => {
        state.templateCompact = !state.templateCompact;
        saveState();
        renderTemplate();
        toast(state.templateCompact ? '已切换为紧凑模式。' : '已切换为展开说明模式。');
      });
      document.getElementById('templateFillBtn').addEventListener('click', () => templateAI('fill'));
      document.getElementById('templatePolishBtn').addEventListener('click', () => templateAI('polish'));
      document.getElementById('templateJsonBtn').addEventListener('click', () => templateAI('json'));

      document.getElementById('statusInput').addEventListener('input', e => { state.status.input = e.target.value; scheduleSave(); });
      document.getElementById('statusOutput').addEventListener('input', e => { state.status.output = e.target.value; scheduleSave(); });
      document.getElementById('statusGenerateBtn').addEventListener('click', generateStatus);
      document.getElementById('statusSaveBtn').addEventListener('click', saveStatusDraft);
      document.getElementById('statusJsonUpload').addEventListener('change', async e => {
        if (!e.target.files[0]) return;
        try {
          state.status.uploadedJson = await readJsonFile(e.target.files[0]);
          saveState();
          document.getElementById('statusUploadInfo').textContent = '已上传角色卡 JSON。';
          toast('角色卡 JSON 已上传。');
        } catch {
          toast('JSON 解析失败。');
        }
      });

      document.getElementById('fetchModelsBtn').addEventListener('click', fetchModels);
      document.getElementById('saveApiBtn').addEventListener('click', saveApiSettings);
      document.getElementById('testApiBtn').addEventListener('click', testApi);
      document.getElementById('apiModel').addEventListener('change', e => {
        state.api.model = e.target.value;
        document.getElementById('manualModel').value = e.target.value;
        saveState();
      });
      document.getElementById('savePresetBtn').addEventListener('click', () => {
        state.preset.text = document.getElementById('globalPreset').value;
        state.preset.enabled = document.getElementById('presetEnabled').checked;
        saveState();
        toast('全局预设已保存。');
      });
      document.getElementById('saveInternalPromptBtn')?.addEventListener('click', () => {
        state.internalPrompt = document.getElementById('internalPromptInput').value.trim() || DEFAULT_INTERNAL_PROMPT;
        saveState();
        toast('内置提示词已保存，后续所有 AI 调用都会读取。');
      });
      document.getElementById('resetInternalPromptBtn')?.addEventListener('click', () => {
        state.internalPrompt = DEFAULT_INTERNAL_PROMPT;
        document.getElementById('internalPromptInput').value = DEFAULT_INTERNAL_PROMPT;
        saveState();
        toast('内置提示词已恢复默认。');
      });
      document.getElementById('presetImportInput').addEventListener('change', async e => {
        if (!e.target.files[0]) return;
        try {
          const data = await readJsonFile(e.target.files[0]);
          const text = typeof data === 'string' ? data : data.prompt || data.text || data.content || data.preset || JSON.stringify(data, null, 2);
          state.preset.text = String(text || '');
          state.preset.enabled = true;
          saveState();
          renderSettings();
          toast('全局预设 JSON 已导入。');
        } catch {
          toast('预设 JSON 导入失败。');
        }
      });
      document.getElementById('savePriorityPromptBtn').addEventListener('click', () => {
        state.globalPriorityPrompt = document.getElementById('globalPriorityPrompt').value.trim();
        saveState();
        toast('高优先级提示词已保存，将用于所有 AI 调用。');
      });

      document.getElementById('backupBtn').addEventListener('click', () => downloadJson(state, 'tavern-studio-backup.json'));
      document.getElementById('settingsExportTagsBtn').addEventListener('click', () => downloadJson({
        exported_at: new Date().toISOString(),
        app: 'Tavern Studio',
        type: 'tag_library',
        version: 1,
        tags: state.tags
      }, 'tavern-studio-tag-library.json'));
      document.getElementById('settingsImportTagsInput').addEventListener('change', async e => {
        if (!e.target.files[0]) return;
        try {
          const data = await readJsonFile(e.target.files[0]);
          const importedTags = data.tags && data.type === 'tag_library' ? data.tags : data;
          if (!importedTags || !Array.isArray(importedTags.categories)) throw new Error('Invalid tag library');
          state.tags = importedTags;
          state.tags.selections = state.tags.selections || {};
          saveState();
          renderTags();
          toast('标签库已导入。');
        } catch {
          toast('标签库导入失败。');
        }
      });
      document.getElementById('restoreInput').addEventListener('change', async e => {
        if (!e.target.files[0]) return;
        try {
          const data = await readJsonFile(e.target.files[0]);
          state = mergeState(defaultState(), data);
          saveState();
          init();
          toast('备份已恢复。');
        } catch {
          toast('备份导入失败。');
        }
      });
      document.getElementById('clearDataBtn').addEventListener('click', () => {
        if (!confirm('确定清空所有本地数据吗？这不可恢复，除非你已有备份。')) return;
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        init();
        toast('本地数据已清空。');
      });

      document.querySelectorAll('[data-work-filter]').forEach(btn => btn.addEventListener('click', () => {
        document.querySelectorAll('[data-work-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderWorks(btn.dataset.workFilter);
      }));
    }

    function init() {
      state = normalizeLoadedState(state);
      document.body.dataset.theme = state.theme || 'moonlight';
      state.themeBackgrounds = state.themeBackgrounds || {};
      state.internalPrompt = state.internalPrompt || DEFAULT_INTERNAL_PROMPT;
      applyThemeBackground();
      if (state.route === 'active' || state.route === 'works') state.route = 'projects';
      state.projects = Array.isArray(state.projects) ? state.projects : [];
      ensureDemoProject();
      renderNav();
      renderThemes();
      renderThemeBackgroundControls();
      renderStats();
      renderChat();
      renderWizard();
      renderWorldbook();
      renderMvu();
      renderValidator();
      renderPackage();
      renderTags();
      renderTemplate();
      renderSettings();
      renderProjects();
      document.getElementById('statusInput').value = state.status.input || '';
      document.getElementById('statusOutput').value = state.status.output || '';
      document.getElementById('statusUploadInfo').textContent = state.status.uploadedJson ? '已上传角色卡 JSON。' : '未上传文件。';
      let mobileScrollTimer;
      window.addEventListener('scroll', () => {
        if (window.innerWidth > 900 || !isMobileCreationRoute()) return;
        document.body.classList.toggle('mobile-creation-collapsed', window.scrollY > 42);
        clearTimeout(mobileScrollTimer);
        mobileScrollTimer = setTimeout(() => document.body.classList.toggle('mobile-creation-collapsed', window.scrollY > 42), 140);
      }, { passive: true });
      document.addEventListener('pointerdown', event => {
        if (window.innerWidth > 900 || document.body.classList.contains('mobile-creative-mode')) return;
        if (event.target.closest('.bottom-nav, .global-ai-panel, .mobile-creation-nav, input, textarea, select, button')) return;
        document.body.classList.add('mobile-dock-collapsed');
      });
      window.addEventListener('resize', () => {
        syncMobileCreationNav();
        syncMobileCreationFocus();
      }, { passive: true });
      routeTo(state.route || 'home');
      renderGlobalAI();
    }

    bindEvents();
    init();
