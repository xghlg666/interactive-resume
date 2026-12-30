/* =========================================================
   React UI 组件 · ⌘K 快捷指令面板（cmdk）
   ---------------------------------------------------------
   按 Ctrl+K / ⌘K（或点左栏底部「⌘K 快捷指令」按钮）打开：
   - 跳转：返回封面 / 关于我 / 技能 / 经历 / 实践与荣誉 / 联系
   - 主题：GAZE / PAPER / BLOOM（复用页面自己的 setTheme）
   - 操作：复制邮箱、切换语言（简体 / 繁體 / English）
   全部复用页面已有函数与数据（window.RESUME / setTheme / showToast / 语言下拉框），不改动原页面逻辑
   ========================================================= */
import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Command } from "cmdk";

const EMAIL = "aabbcc66677@qq.com";
const STYLE_ID = "rxp-palette-style";
const TOGGLE_EVENT = "rxp:toggle";

const CSS = `
.rxp-trigger{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:5px 12px;border-radius:999px;
  border:1px solid var(--panel-hair,rgba(0,0,0,.12));background:rgba(255,255,255,.55);color:var(--panel-ink,var(--ink,#233));
  font:500 10.5px var(--sans,system-ui);letter-spacing:.08em;cursor:pointer;transition:background .2s}
.rxp-trigger:hover{background:rgba(255,255,255,.9)}
.rxp-trigger kbd{font:600 10px var(--sans,system-ui);padding:1px 5px;border-radius:5px;border:1px solid currentColor;opacity:.6}
.rxp-overlay{position:fixed;inset:0;z-index:99990;display:flex;align-items:flex-start;justify-content:center;padding:11vh 16px 16px}
.rxp-backdrop{position:absolute;inset:0;background:rgba(8,18,14,.42);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:rxp-fade .18s ease}
.rxp-box{position:relative;width:min(560px,100%);border-radius:18px;overflow:hidden;background:var(--panel-grad,#fff);
  color:var(--ink,#223);border:1px solid var(--glass-border,rgba(255,255,255,.7));
  box-shadow:0 30px 80px -20px rgba(10,30,20,.5),0 0 0 1px rgba(0,0,0,.04);font-family:var(--sans,system-ui);
  animation:rxp-pop .2s cubic-bezier(.2,.8,.2,1)}
@keyframes rxp-fade{from{opacity:0}to{opacity:1}}
@keyframes rxp-pop{from{opacity:0;transform:translateY(-8px) scale(.98)}to{opacity:1;transform:none}}
.rxp-box [cmdk-root]{display:flex;flex-direction:column;font-family:inherit}
.rxp-search{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--hair,rgba(0,0,0,.08))}
.rxp-search .rxp-mag{width:17px;height:17px;flex:none;color:var(--muted,#667)}
.rxp-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:400 15px var(--sans,system-ui);color:var(--ink,#223)}
.rxp-search input::placeholder{color:var(--muted,#889);opacity:.8}
.rxp-search kbd{font:500 10px var(--sans,system-ui);letter-spacing:.08em;padding:3px 6px;border-radius:6px;border:1px solid var(--hair,rgba(0,0,0,.12));color:var(--muted,#667)}
.rxp-list{max-height:min(56vh,420px);overflow:auto;padding:6px 8px 8px;overscroll-behavior:contain}
.rxp-box [cmdk-group-heading]{padding:10px 10px 6px;font:600 10px var(--sans,system-ui);letter-spacing:.16em;color:var(--muted,#667);text-transform:uppercase}
.rxp-box [cmdk-item]{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;cursor:pointer;
  font:500 13.5px var(--sans,system-ui);color:var(--ink,#223);user-select:none}
.rxp-box [cmdk-item][data-selected=true]{background:var(--glow1,rgba(120,200,160,.22))}
.rxp-ico{width:24px;height:24px;flex:none;display:grid;place-items:center;border-radius:8px;background:rgba(255,255,255,.7);
  border:1px solid var(--glass-border,rgba(255,255,255,.8));font:600 10px var(--sans,system-ui);color:var(--purple,#6f67d8)}
.rxp-hint{margin-left:auto;font:400 11px var(--sans,system-ui);color:var(--muted,#778);opacity:.85;white-space:nowrap}
.rxp-box [cmdk-empty]{padding:26px 16px;text-align:center;font:400 13px var(--sans,system-ui);color:var(--muted,#778)}
.rxp-foot{display:flex;gap:16px;padding:9px 14px;border-top:1px solid var(--hair,rgba(0,0,0,.08));font:400 10.5px var(--sans,system-ui);letter-spacing:.06em;color:var(--muted,#667)}
@media (prefers-reduced-motion:reduce){.rxp-box,.rxp-backdrop{animation:none}}
`;

const NAV_HINT = {
  about: "个人介绍 · 数据卡",
  experience: "工作与教育经历",
  skills: "专业技能卡片",
  projects: "实践与荣誉",
  contact: "邮箱 · 所在地 · 状态",
};
const NAV_KEYWORDS = {
  about: "about profile 关于我",
  experience: "experience 经历 工作",
  skills: "skills 技能",
  projects: "projects 实践 荣誉 项目",
  contact: "contact 联系 邮箱 email",
};
const NAV_ICON = { about: "01", experience: "02", skills: "03", projects: "04", contact: "05" };

const THEMES = [
  { key: "gaze", label: "GAZE", hint: "薄荷绿" },
  { key: "paper", label: "PAPER", hint: "粉色花瓣" },
  { key: "bloom", label: "BLOOM", hint: "暖黄云朵" },
];
const LANGS = [
  { value: "zh-CN", label: "简体中文" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "en", label: "English" },
];

/* 复用页面全局的 tr()：简体原样返回，繁體 / English 查 index.html 里的 translations 词典 */
function T(s) {
  try {
    return typeof tr === "function" ? tr(s) : s;
  } catch (e) {
    return s;
  }
}

function applyTheme(key) {
  if (typeof window.setTheme === "function") window.setTheme(key);
  else {
    const chip = document.querySelector(`.theme-chip[data-theme-value="${key}"]`);
    if (chip) chip.click();
  }
}

function toast(msg) {
  if (typeof window.showToast === "function") window.showToast(msg);
}

function legacyCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "-9999px";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (err) {
    ok = false;
  }
  ta.remove();
  return ok;
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {
      if (!legacyCopy(text)) throw new Error("copy failed");
    });
  }
  return new Promise((resolve, reject) => {
    if (legacyCopy(text)) resolve();
    else reject(new Error("copy failed"));
  });
}

function applyLang(value) {
  const sel = document.querySelector("select.language:not(.sound-select)");
  if (!sel) return;
  sel.value = value;
  sel.dispatchEvent(new Event("change", { bubbles: true }));
}

function Palette() {
  const [open, setOpen] = useState(false);

  const navItems = useMemo(() => {
    const list = (window.RESUME && window.RESUME.nav) || [];
    const order = ["about", "experience", "skills", "projects", "contact"];
    return order.map((id) => list.find((n) => n.id === id)).filter(Boolean);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key || "").toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    const onToggle = () => setOpen((o) => !o);
    document.addEventListener("keydown", onKey);
    document.addEventListener(TOGGLE_EVENT, onToggle);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener(TOGGLE_EVENT, onToggle);
    };
  }, [open]);

  if (!open) return null;

  const close = () => setOpen(false);
  const go = (hash) => {
    close();
    location.hash = hash;
  };

  return (
    <div className="rxp-overlay" role="dialog" aria-modal="true" aria-label={T("快捷指令")}>
      <div className="rxp-backdrop" onClick={close} />
      <div className="rxp-box">
        <Command label={T("快捷指令")} loop>
          <div className="rxp-search">
            <svg className="rxp-mag" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" strokeLinecap="round" />
            </svg>
            <Command.Input autoFocus placeholder={T("搜索：跳转章节、切换主题、复制邮箱…")} />
            <kbd>ESC</kbd>
          </div>
          <Command.List className="rxp-list">
            <Command.Empty>{T("没有找到匹配的指令")}</Command.Empty>

            <Command.Group heading={T("跳转")}>
              <Command.Item value="返回封面 cover back home" onSelect={() => go("")}>
                <span className="rxp-ico">↺</span><span>{T("返回封面")}</span><span className="rxp-hint">{T("回到开场")}</span>
              </Command.Item>
              {navItems.map((n) => (
                <Command.Item
                  key={n.id}
                  value={`${n.label} ${T(n.label)} ${NAV_KEYWORDS[n.id] || ""}`}
                  onSelect={() => go("/" + n.id)}
                >
                  <span className="rxp-ico">{NAV_ICON[n.id] || n.n}</span>
                  <span>{n.label}</span>
                  <span className="rxp-hint">{T(NAV_HINT[n.id] || "")}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading={T("主题")}>
              {THEMES.map((t) => (
                <Command.Item
                  key={t.key}
                  value={`主题 theme ${t.label} ${t.hint} ${T(t.hint)}`}
                  onSelect={() => { applyTheme(t.key); close(); }}
                >
                  <span className="rxp-ico">◐</span>
                  <span>{T("切换到")} {t.label}</span>
                  <span className="rxp-hint">{T(t.hint)}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading={T("操作")}>
              <Command.Item
                value={`复制邮箱 copy email ${EMAIL}`}
                onSelect={() => {
                  close();
                  copyText(EMAIL).then(
                    () => toast(T("已复制") + " " + EMAIL),
                    () => toast(T("复制失败，请手动复制"))
                  );
                }}
              >
                <span className="rxp-ico">✉</span><span>{T("复制邮箱")}</span><span className="rxp-hint">{EMAIL}</span>
              </Command.Item>
              {LANGS.map((l) => (
                <Command.Item
                  key={l.value}
                  value={`语言 language ${l.label} ${l.value}`}
                  onSelect={() => { close(); applyLang(l.value); }}
                >
                  <span className="rxp-ico">文</span>
                  <span>{T("语言")}：{l.label}</span>
                  <span className="rxp-hint">{T("切换界面语言")}</span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
          <div className="rxp-foot">
            <span>{T("↑↓ 选择")}</span><span>{T("↵ 执行")}</span><span>{T("esc 关闭")}</span>
            <span style={{ marginLeft: "auto" }}>{T("Ctrl / ⌘ + K 打开")}</span>
          </div>
        </Command>
      </div>
    </div>
  );
}

function TriggerButton() {
  return (
    <button
      type="button"
      className="rxp-trigger"
      onClick={() => document.dispatchEvent(new CustomEvent(TOGGLE_EVENT))}
    >
      <kbd>⌘K</kbd><span>{T("快捷指令")}</span>
    </button>
  );
}

function mount() {
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  // 全局面板（只在打开时渲染）
  if (!document.getElementById("rxp-root")) {
    const host = document.createElement("div");
    host.id = "rxp-root";
    document.body.appendChild(host);
    createRoot(host).render(<Palette />);
  }
  // 左栏底部触发按钮
  const foot = document.querySelector(".panel-foot");
  if (foot && !foot.querySelector(".rxp-trigger")) {
    const slot = document.createElement("div");
    slot.className = "rxp-slot";
    foot.insertBefore(slot, foot.firstChild);
    createRoot(slot).render(<TriggerButton />);
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
else mount();
