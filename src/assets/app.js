(function () {
    const EMAIL = "foxterm@icloud.com";
    let currentLang = "en";

    const i18n = {
        en: {
            "brand.sub": "Advisory",
            "nav.trackRecord": "Track Record",
            "nav.capabilities": "Capabilities",
            "nav.engagement": "Engagement",
            "nav.cta": "Email Advisory",
            "hero.status":
                "AVAILABLE FOR ENGINEERING ADVISORY & CUSTOM ARCHITECTURE",
            "hero.title1": "Native Apple Security &",
            "hero.title2": " On-Device AI Engineering.",
            "hero.subtitle":
                "The team behind FoxTerm, FoxGit and UChat AI helps AI startups and engineering teams build zero-telemetry, App-Sandbox-compliant macOS & iOS applications with native Swift, Metal, and C/C++ engines.",
            "hero.ctaPrimary": "Send Scope via Email",
            "hero.ctaCopy": "Copy foxterm@icloud.com",
            "badge.platform": "PLATFORM",
            "badge.privacy": "PRIVACY",
            "badge.stack": "STACK",
            "badge.security": "SECURITY",
            "track.kicker": "01 // Track Record & Live Proof",
            "track.title":
                "Shipped Production Proof on the App Store",
            "track.subtitle":
                "Not theoretical slide decks. Our advisory methodology is proven in production across three pure-native Apple ecosystem products.",
            "track.badgeLive": "App Store Live",
            "track.uchat.meta":
                "macOS & iOS · Local-First AI Workspace & Sandboxed Agent Runtime",
            "track.uchat.desc":
                "Engineered for 100% App Sandbox isolation with a custom Hermes JS permission-sandboxed runtime, fine-grained NetworkEgressPolicy, integrated libgit2 & llama.cpp local inference, and Apple Vision / Speech / PDFKit on-device frameworks.",
            "track.uchat.b1":
                "100% macOS/iOS App Sandbox isolation with strict entitlement boundaries",
            "track.uchat.b2":
                "Custom Hermes JS sandboxed runtime & granular NetworkEgressPolicy",
            "track.uchat.b3":
                "Integrated libgit2 + llama.cpp local inference & Apple Vision / Speech / PDFKit",
            "track.fox.meta":
                "macOS & iOS · Native SSH / VNC Terminal & Hardware-Keyed Ops",
            "track.fox.desc":
                "100% pure native Swift + Metal hardware-accelerated VNC rendering, integrating OpenSSL, libssh, and libvncclient with Apple Keychain & Secure Enclave hardware-backed key isolation under a zero-telemetry architecture.",
            "track.fox.b1":
                "Pure native Swift + Metal GPU-accelerated VNC rendering pipeline",
            "track.fox.b2":
                "Direct C-library integration: OpenSSL, libssh, and libvncclient",
            "track.fox.b3":
                "Apple Keychain & Secure Enclave isolation with zero-telemetry architecture",
            "track.foxgit.meta":
                "macOS & iOS · Local-First Git Client & On-Device AI",
            "track.foxgit.desc":
                "A native Git client built on libgit2 and libssh2 with no shell or subprocesses. Line staging, history, branches, merges, rebases, conflict resolution, remotes, and pull requests, plus optional on-device AI for commit messages, audits, diff explanations, and release notes.",
            "track.foxgit.b1":
                "Git engine via libgit2 + libssh2 — no shell, no subprocesses",
            "track.foxgit.b2":
                "Complete workflow: line staging, history, branches, merges, rebases, conflicts, remotes, pull requests",
            "track.foxgit.b3":
                "Optional on-device AI with local GGUF models for commit messages, audits, diff explanations, and release notes",
            "cap.kicker": "02 // Core Capabilities",
            "cap.title": "Low-Level Systems Engineering Matrix",
            "cap.1.title": "Zero-Trust App Sandbox Architecture",
            "cap.1.desc":
                "Strict macOS/iOS sandbox entitlements, path-traversal prevention, security-scoped bookmarks, and enterprise compliance engineered for clean App Store approval.",
            "cap.2.title": "On-Device AI & Local Inference Engines",
            "cap.2.desc":
                "Production llama.cpp deployment, secure MCP protocol integration, and native Apple multimodal pipelines powered by Vision, Speech, and PDFKit.",
            "cap.3.title":
                "High-Performance Swift & C/C++ Bridging",
            "cap.3.desc":
                "Eliminate Electron bloat with pure native Swift, deep C/C++ library bridging (OpenSSL, libssh, libssh2, libgit2), and Metal GPU graphics acceleration.",
            "cap.4.title": "Security Audits & SAST Hardening",
            "cap.4.desc":
                "Key storage security (Keychain & Secure Enclave), network boundary auditing, and zero-telemetry verification for existing macOS & iOS clients.",
            "eng.kicker": "03 // Engagement Models",
            "eng.title": "Transparent Advisory Tiers",
            "eng.subtitle":
                "Every button opens your system mail client with a prefilled subject & structured scope template addressed to foxterm@icloud.com.",
            "eng.t1.tag": "Diagnostic",
            "eng.t1.title": "Architecture & Security Review",
            "eng.t1.unit": "/ hour",
            "eng.t1.desc":
                "1:1 deep architecture & sandbox audit, App Store review risk elimination, and a written remediation report.",
            "eng.t1.f1": "1:1 deep-dive architecture session",
            "eng.t1.f2": "App Sandbox & entitlement risk audit",
            "eng.t1.f3": "Written remediation report",
            "eng.t1.cta": "Inquire Tier 1 via Email",
            "eng.t2.badge": "Recommended",
            "eng.t2.tag": "Retainer",
            "eng.t2.title": "Fractional Principal Engineer",
            "eng.t2.unit": "/ month",
            "eng.t2.desc":
                "Monthly retainer for ongoing architecture design, core low-level module code reviews, and direct engineering team mentoring.",
            "eng.t2.f1":
                "Ongoing architecture & threat-model design",
            "eng.t2.f2": "Core Swift & C/C++ module code reviews",
            "eng.t2.f3": "Direct team mentoring & priority email",
            "eng.t2.cta": "Inquire Tier 2 via Email",
            "eng.t3.tag": "Fixed Scope",
            "eng.t3.title": "Turnkey Custom SDK / MVP",
            "eng.t3.prefix": "Starting at",
            "eng.t3.desc":
                "Fixed-scope delivery for native macOS/iOS secure AI client core modules, Git engines, or high-performance C/Swift bridging SDKs.",
            "eng.t3.f1": "Fixed-milestone native delivery",
            "eng.t3.f2": "Swift Package / XCFramework packaging",
            "eng.t3.f3": "SAST scan & App Sandbox verification",
            "eng.t3.cta": "Inquire Tier 3 via Email",
            "email.kicker": "04 // Direct Email Protocol",
            "email.title": "Zero-Telemetry Direct Communication",
            "email.subtitle":
                "No web forms. No tracking scripts. No third-party scheduling widgets. Send your technical scope directly to our principal engineer.",
            "email.openBtn": "Open in Mail App",
            "email.copyBtn": "Copy Template & Email",
            "email.ndaNote":
                "Strict NDA Supported · Zero-Telemetry Direct Communication",
            "footer.contact": "Contact:",
            "footer.commitment": "Zero-Telemetry Commitment",
            "toast.copiedEmail": "Copied foxterm@icloud.com!",
            "toast.copiedTemplate": "Template & email copied!",
            copiedShort: "Copied!",
            templates: {
                general: {
                    subject:
                        "[Advisory Inquiry] Native Apple Engineering & Security",
                    body: `Hi FoxTerm × FoxGit × UChat AI Advisory,\n\n- Project Overview:\n  [Briefly describe your product, architecture, or security goals]\n\n- Target Platform:\n  [macOS / iOS / Both]\n\n- Timeline:\n  [e.g., Immediate / Q1 / Flexible]\n\n- Budget Tier:\n  [Tier 1: $250/hr | Tier 2: $4,500/mo | Tier 3: $8,000+]\n\nBest regards,\n[Your Name & Company]`,
                },
                tier1: {
                    subject:
                        "[Tier 1 Inquiry] Architecture & Security Review ($250/hr)",
                    body: `Hi FoxTerm × FoxGit × UChat AI Advisory,\n\nI would like to schedule a Tier 1: Architecture & Security Review ($250/hr).\n\n- Project Overview:\n  [Briefly describe the architecture or App Sandbox issue]\n\n- Target Platform:\n  [macOS / iOS / Both]\n\n- Timeline:\n  [Preferred week / urgency]\n\n- Budget Tier:\n  Tier 1 ($250/hr)\n\nBest regards,\n[Your Name & Company]`,
                },
                tier2: {
                    subject:
                        "[Tier 2 Inquiry] Fractional Principal Engineer ($4,500/mo)",
                    body: `Hi FoxTerm × FoxGit × UChat AI Advisory,\n\nI am interested in the Tier 2: Fractional Principal Engineer retainer ($4,500/mo).\n\n- Project Overview:\n  [Team size, tech stack, and engineering priorities]\n\n- Target Platform:\n  [macOS / iOS / Both]\n\n- Timeline:\n  [Target start date]\n\n- Budget Tier:\n  Tier 2 ($4,500/mo)\n\nBest regards,\n[Your Name & Company]`,
                },
                tier3: {
                    subject:
                        "[Tier 3 Inquiry] Turnkey Custom SDK / MVP ($8,000+)",
                    body: `Hi FoxTerm × FoxGit × UChat AI Advisory,\n\nI would like to discuss a fixed-scope Tier 3: Turnkey Custom SDK / MVP engagement.\n\n- Project Overview:\n  [Describe the core module, C/Swift bridge, or AI client MVP]\n\n- Target Platform:\n  [macOS / iOS / Both]\n\n- Timeline:\n  [Target milestone date]\n\n- Budget Tier:\n  Tier 3 (Starting at $8,000)\n\nBest regards,\n[Your Name & Company]`,
                },
            },
        },
        zh: {
            "brand.sub": "技术咨询",
            "nav.trackRecord": "实证作品",
            "nav.capabilities": "核心能力",
            "nav.engagement": "合作套餐",
            "nav.cta": "邮件咨询",
            "hero.status": "开放技术咨询与定制架构合作",
            "hero.title1": "纯原生 Apple 安全架构与",
            "hero.title2": "端侧 AI 底层工程。",
            "hero.subtitle":
                "FoxTerm、FoxGit 与 UChat AI 背后的团队，协助 AI 初创公司与工程团队，使用纯原生 Swift、Metal 与 C/C++ 引擎打造零遥测、完全符合 App Sandbox 规范的 macOS & iOS 应用。",
            "hero.ctaPrimary": "通过邮件发送需求",
            "hero.ctaCopy": "复制 foxterm@icloud.com",
            "badge.platform": "平台规范",
            "badge.privacy": "隐私标准",
            "badge.stack": "技术栈",
            "badge.security": "安全审计",
            "track.kicker": "01 // 实证作品与背书",
            "track.title": "已上架 App Store 的生产级验证",
            "track.subtitle":
                "拒绝纸上谈兵。我们的咨询方法论已在三款纯原生 Apple 生态产品中经过严格的生产验证。",
            "track.badgeLive": "已上架 App Store",
            "track.uchat.meta":
                "macOS & iOS · 本地优先 AI 工作区与沙盒运行时",
            "track.uchat.desc":
                "严格遵循 100% App Sandbox 隔离，内置自研 Hermes JS 权限沙盒运行时、细粒度网络出口策略（NetworkEgressPolicy），集成 libgit2 与 llama.cpp 本地推理，融合 Apple Vision / Speech / PDFKit 端侧框架。",
            "track.uchat.b1":
                "100% macOS/iOS App Sandbox 隔离与严格权限边界",
            "track.uchat.b2":
                "自研 Hermes JS 权限沙盒运行时与细粒度 NetworkEgressPolicy",
            "track.uchat.b3":
                "集成 libgit2 / llama.cpp 本地推理与 Apple Vision / Speech / PDFKit",
            "track.fox.meta":
                "macOS & iOS · 原生 SSH / VNC 终端与硬件级密钥隔离",
            "track.fox.desc":
                "100% 纯原生 Swift + Metal 硬件加速 VNC 渲染，深度集成 OpenSSL / libssh / libvncclient，结合 Apple Keychain 与 Secure Enclave 硬件级密钥隔离，坚持零遥测架构。",
            "track.fox.b1":
                "100% 纯原生 Swift + Metal GPU 加速 VNC 渲染管线",
            "track.fox.b2":
                "底层 C 库深度桥接：OpenSSL、libssh 与 libvncclient",
            "track.fox.b3":
                "Apple Keychain & Secure Enclave 硬件隔离与零遥测架构",
            "track.foxgit.meta":
                "macOS & iOS · 本地优先 Git 客户端与端侧 AI",
            "track.foxgit.desc":
                "基于 libgit2 与 libssh2 的原生 Git 客户端，不使用 shell 或子进程。支持逐行暂存、历史、分支、合并、变基、冲突解决、远程仓库与 Pull Request，并可选启用端侧 AI 生成提交信息、审计、Diff 解释与发布说明。",
            "track.foxgit.b1":
                "通过 libgit2 + libssh2 执行 Git 操作，不使用 shell 或子进程",
            "track.foxgit.b2":
                "完整工作流：逐行暂存、历史、分支、合并、变基、冲突、远程仓库与 Pull Request",
            "track.foxgit.b3":
                "可选端侧 AI（本地 GGUF 模型）：提交信息、审计、Diff 解释与发布说明",
            "cap.kicker": "02 // 核心能力矩阵",
            "cap.title": "底层系统工程服务",
            "cap.1.title": "Zero-Trust App Sandbox Architecture",
            "cap.1.desc":
                "macOS/iOS 严格沙盒权限、防路径穿越、安全作用域书签与企业安全合规落地，确保顺利通过 App Store 审核。",
            "cap.2.title": "On-Device AI & Local Inference Engines",
            "cap.2.desc":
                "llama.cpp 端侧本地推理部署、MCP 协议安全接入，以及基于 Apple Vision / Speech / PDFKit 的原生多模态管线。",
            "cap.3.title":
                "High-Performance Swift & C/C++ Bridging",
            "cap.3.desc":
                "摆脱 Electron 内存膨胀与卡顿，深度桥接 C/C++ 底层库（OpenSSL、libssh、libssh2、libgit2）与 Metal 图形加速。",
            "cap.4.title": "Security Audits & SAST Hardening",
            "cap.4.desc":
                "针对现有 Apple 客户端的密钥存储安全（Keychain / Secure Enclave）、网络边界审计与零遥测架构加固。",
            "eng.kicker": "03 // 合作模式与报价",
            "eng.title": "透明、高确定性的顾问套餐",
            "eng.subtitle":
                "点击任意套餐按钮将自动唤起系统邮件客户端，收件人为 foxterm@icloud.com，并预填对应主题与结构化咨询模板。",
            "eng.t1.tag": "诊断审计",
            "eng.t1.title": "Architecture & Security Review",
            "eng.t1.unit": "/ 小时",
            "eng.t1.desc":
                "1v1 深度架构与沙盒安全审计、App Store 审核排雷，并附带书面整改报告。",
            "eng.t1.f1": "1v1 深度架构诊断会议",
            "eng.t1.f2": "App Sandbox 与权限边界排雷",
            "eng.t1.f3": "书面整改清单报告",
            "eng.t1.cta": "邮件咨询 Tier 1",
            "eng.t2.badge": "主推方案",
            "eng.t2.tag": "按月顾问",
            "eng.t2.title": "Fractional Principal Engineer",
            "eng.t2.unit": "/ 月",
            "eng.t2.desc":
                "按月顾问制，深度参与架构设计、核心底层模块 Code Review 与工程团队指导。",
            "eng.t2.f1": "持续架构设计与威胁建模",
            "eng.t2.f2": "核心 Swift / C++ 模块 Code Review",
            "eng.t2.f3": "团队技术指导与高优邮件响应",
            "eng.t2.cta": "邮件咨询 Tier 2",
            "eng.t3.tag": "固定周期",
            "eng.t3.title": "Turnkey Custom SDK / MVP",
            "eng.t3.prefix": "起价",
            "eng.t3.desc":
                "固定周期交付，定制开发原生 macOS/iOS 安全 AI 客户端核心模块、Git 引擎或高性能 C/Swift 桥接 SDK。",
            "eng.t3.f1": "按里程碑固定周期交付",
            "eng.t3.f2": "Swift Package / XCFramework 封装交付",
            "eng.t3.f3": "SAST 静态安全扫描与沙盒验证",
            "eng.t3.cta": "邮件咨询 Tier 3",
            "email.kicker": "04 // 极简邮件对接协议",
            "email.title": "零遥测直连沟通",
            "email.subtitle":
                "无第三方在线表单，无追踪脚本，无外部日历插件。直接通过邮件发送您的技术需求给首席工程师。",
            "email.openBtn": "唤起邮件客户端",
            "email.copyBtn": "复制模板与邮箱",
            "email.ndaNote":
                "支持签署严格保密协议（Strict NDA）· 零遥测直连沟通",
            "footer.contact": "联系邮箱：",
            "footer.commitment": "Zero-Telemetry 零遥测承诺",
            "toast.copiedEmail": "已复制 foxterm@icloud.com！",
            "toast.copiedTemplate": "已复制邮件模板与邮箱！",
            copiedShort: "已复制！",
            templates: {
                general: {
                    subject:
                        "[技术咨询] 原生 Apple 生态工程与安全架构",
                    body: `您好 FoxTerm × FoxGit × UChat AI 顾问团队，\n\n- 项目背景 (Project Overview)：\n  [简要描述您的产品、架构或安全目标]\n\n- 目标平台 (Target Platform)：\n  [macOS / iOS / 双端]\n\n- 预计周期 (Timeline)：\n  [例如：近期启动 / Q1 / 灵活]\n\n- 预算档位 (Budget Tier)：\n  [Tier 1: $250/小时 | Tier 2: $4,500/月 | Tier 3: $8,000 起]\n\n此致，\n[您的称呼与公司名称]`,
                },
                tier1: {
                    subject:
                        "[Tier 1 咨询] 架构与安全审计 ($250/小时)",
                    body: `您好 FoxTerm × FoxGit × UChat AI 顾问团队，\n\n我希望预约 Tier 1：Architecture & Security Review（$250/小时）。\n\n- 项目背景 (Project Overview)：\n  [简要描述架构瓶颈或 App Sandbox 审核问题]\n\n- 目标平台 (Target Platform)：\n  [macOS / iOS / 双端]\n\n- 预计周期 (Timeline)：\n  [期望沟通时间]\n\n- 预算档位 (Budget Tier)：\n  Tier 1 ($250/小时)\n\n此致，\n[您的称呼与公司名称]`,
                },
                tier2: {
                    subject:
                        "[Tier 2 咨询] Fractional Principal Engineer ($4,500/月)",
                    body: `您好 FoxTerm × FoxGit × UChat AI 顾问团队，\n\n我希望了解 Tier 2：Fractional Principal Engineer 按月顾问服务（$4,500/月）。\n\n- 项目背景 (Project Overview)：\n  [团队规模、当前技术栈与核心研发目标]\n\n- 目标平台 (Target Platform)：\n  [macOS / iOS / 双端]\n\n- 预计周期 (Timeline)：\n  [计划启动时间]\n\n- 预算档位 (Budget Tier)：\n  Tier 2 ($4,500/月)\n\n此致，\n[您的称呼与公司名称]`,
                },
                tier3: {
                    subject:
                        "[Tier 3 咨询] Turnkey Custom SDK / MVP 定制开发 ($8,000 起)",
                    body: `您好 FoxTerm × FoxGit × UChat AI 顾问团队，\n\n我希望沟通 Tier 3：Turnkey Custom SDK / MVP 固定周期定制开发。\n\n- 项目背景 (Project Overview)：\n  [描述核心模块、C/Swift 桥接需求或 AI 客户端 MVP 目标]\n\n- 目标平台 (Target Platform)：\n  [macOS / iOS / 双端]\n\n- 预计周期 (Timeline)：\n  [期望交付里程碑]\n\n- 预算档位 (Budget Tier)：\n  Tier 3 ($8,000 起)\n\n此致，\n[您的称呼与公司名称]`,
                },
            },
        },
    };

    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-message");
    let toastTimer = null;

    function showToast(msg) {
        toastMsg.textContent = msg;
        toast.classList.remove("translate-y-4", "opacity-0");
        toast.classList.add("translate-y-0", "opacity-100");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("translate-y-0", "opacity-100");
            toast.classList.add("translate-y-4", "opacity-0");
        }, 2500);
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard
                .writeText(text)
                .catch(() => fallbackCopy(text));
        }
        return Promise.resolve(fallbackCopy(text));
    }

    function fallbackCopy(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
    }

    function buildMailtoHref(key) {
        const tpl =
            i18n[currentLang].templates[key] ||
            i18n[currentLang].templates.general;
        return `mailto:${EMAIL}?subject=${encodeURIComponent(tpl.subject)}&body=${encodeURIComponent(tpl.body)}`;
    }

    function updateTemplatePreview() {
        const tpl = i18n[currentLang].templates.general;
        const preview = document.getElementById(
            "email-template-preview",
        );
        if (preview) {
            preview.textContent = `To: ${EMAIL}\nSubject: ${tpl.subject}\n\n${tpl.body}`;
        }
    }

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang =
            lang === "zh" ? "zh-CN" : "en";
        const dict = i18n[lang];

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document
            .querySelectorAll(".mailto-link")
            .forEach((link) => {
                const key =
                    link.getAttribute("data-mailto") || "general";
                link.setAttribute("href", buildMailtoHref(key));
            });

        // Update EN / 中文 toggle visual states
        document.querySelectorAll(".lang-en").forEach((el) => {
            el.classList.toggle("text-fox-300", lang === "en");
            el.classList.toggle("text-zinc-500", lang !== "en");
        });
        document.querySelectorAll(".lang-zh").forEach((el) => {
            el.classList.toggle("text-fox-300", lang === "zh");
            el.classList.toggle("text-zinc-500", lang !== "zh");
        });

        updateTemplatePreview();
    }

    // Bind bilingual toggles
    document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            applyLanguage(currentLang === "en" ? "zh" : "en");
        });
    });

    // Bind one-click copy email buttons
    document
        .querySelectorAll("[data-copy-email]")
        .forEach((btn) => {
            btn.addEventListener("click", () => {
                copyText(EMAIL).then(() => {
                    showToast(
                        i18n[currentLang]["toast.copiedEmail"],
                    );
                    const label =
                        btn.querySelector(".copy-btn-text");
                    if (label) {
                        const original =
                            i18n[currentLang]["hero.ctaCopy"];
                        label.textContent =
                            i18n[currentLang]["copiedShort"];
                        setTimeout(() => {
                            label.textContent =
                                i18n[currentLang]["hero.ctaCopy"] ||
                                original;
                        }, 1800);
                    }
                });
            });
        });

    // Bind copy template & email button
    const copyTemplateBtn =
        document.getElementById("copy-template-btn");
    const copyTemplateLabel = document.getElementById(
        "copy-template-label",
    );
    if (copyTemplateBtn) {
        copyTemplateBtn.addEventListener("click", () => {
            const tpl = i18n[currentLang].templates.general;
            const fullText = `To: ${EMAIL}\nSubject: ${tpl.subject}\n\n${tpl.body}`;
            copyText(fullText).then(() => {
                showToast(
                    i18n[currentLang]["toast.copiedTemplate"],
                );
                if (copyTemplateLabel) {
                    copyTemplateLabel.textContent =
                        i18n[currentLang]["copiedShort"];
                    setTimeout(() => {
                        copyTemplateLabel.textContent =
                            i18n[currentLang]["email.copyBtn"];
                    }, 1800);
                }
            });
        });
    }

    // Mobile menu toggle
    const mobileMenuBtn =
        document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const iconOpen = document.getElementById("icon-menu-open");
    const iconClose = document.getElementById("icon-menu-close");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            const isHidden =
                mobileMenu.classList.contains("hidden");
            mobileMenu.classList.toggle("hidden", !isHidden);
            iconOpen.classList.toggle("hidden", isHidden);
            iconClose.classList.toggle("hidden", !isHidden);
        });
        document
            .querySelectorAll(".mobile-nav-link")
            .forEach((link) => {
                link.addEventListener("click", () => {
                    mobileMenu.classList.add("hidden");
                    iconOpen.classList.remove("hidden");
                    iconClose.classList.add("hidden");
                });
            });
    }

    // Browser primary language: Chinese → zh, everything else → English
    const browserLang =
        navigator.language ||
        (Array.isArray(navigator.languages) && navigator.languages[0]) ||
        "en";
    applyLanguage(/^zh(?:[-_]|$)/i.test(browserLang) ? "zh" : "en");

    // Show ICP filing badge only on .cn domains
    if (/\.cn$/i.test(window.location.hostname)) {
        const icpWrap =
            document.getElementById("icp-filing-wrap");
        if (icpWrap) {
            icpWrap.classList.remove("hidden");
            icpWrap.classList.add("flex");
        }
    }
})();
