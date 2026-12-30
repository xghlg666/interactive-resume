/* =========================================================
   React 组件 · ⌘K 快捷指令面板（CommandPalette，基于 cmdk）
   ---------------------------------------------------------
   按 Ctrl+K / ⌘K（或点左栏底部「⌘K 快捷指令」按钮）打开：
   - 跳转：返回封面 / 关于我 / 技能 / 经历 / 实践与荣誉 / 联系
   - 主题：GAZE / PAPER / BLOOM
   - 操作：复制邮箱、切换语言（简体 / 繁體 / English）
   全部复用页面已有函数与数据（app.js 导出的 tr / setTheme / showToast，window.RESUME.nav）
   ========================================================= */
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Command } from "cmdk";
import { tr, setTheme, showToast } from "../app.js";
import "./palette.css";

const EMAIL = "aabbcc66677@qq.com";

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

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState(null);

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
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // 左栏底部（.panel-foot）放一个触发按钮
  useEffect(() => {
    const foot = document.querySelector(".panel-foot");
    if (!foot) return;
    const s = document.createElement("div");
    s.className = "rxp-slot";
    foot.insertBefore(s, foot.firstChild);
    setSlot(s);
    return () => s.remove();
  }, []);

  const close = () => setOpen(false);
  const go = (hash) => {
    close();
    location.hash = hash;
  };

  return (
    <>
      {slot &&
        createPortal(
          <button type="button" className="rxp-trigger" onClick={() => setOpen((o) => !o)}>
            <kbd>⌘K</kbd>
            <span>{tr("快捷指令")}</span>
          </button>,
          slot
        )}

      {open && (
        <div className="rxp-overlay" role="dialog" aria-modal="true" aria-label={tr("快捷指令")}>
          <div className="rxp-backdrop" onClick={close} />
          <div className="rxp-box">
            <Command label={tr("快捷指令")} loop>
              <div className="rxp-search">
                <svg className="rxp-mag" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" strokeLinecap="round" />
                </svg>
                <Command.Input autoFocus placeholder={tr("搜索：跳转章节、切换主题、复制邮箱…")} />
                <kbd>ESC</kbd>
              </div>
              <Command.List className="rxp-list">
                <Command.Empty>{tr("没有找到匹配的指令")}</Command.Empty>

                <Command.Group heading={tr("跳转")}>
                  <Command.Item value="返回封面 cover back home" onSelect={() => go("")}>
                    <span className="rxp-ico">↺</span><span>{tr("返回封面")}</span><span className="rxp-hint">{tr("回到开场")}</span>
                  </Command.Item>
                  {navItems.map((n) => (
                    <Command.Item
                      key={n.id}
                      value={`${n.label} ${tr(n.label)} ${NAV_KEYWORDS[n.id] || ""}`}
                      onSelect={() => go("/" + n.id)}
                    >
                      <span className="rxp-ico">{NAV_ICON[n.id] || n.n}</span>
                      <span>{n.label}</span>
                      <span className="rxp-hint">{tr(NAV_HINT[n.id] || "")}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading={tr("主题")}>
                  {THEMES.map((t) => (
                    <Command.Item
                      key={t.key}
                      value={`主题 theme ${t.label} ${t.hint} ${tr(t.hint)}`}
                      onSelect={() => { setTheme(t.key); close(); }}
                    >
                      <span className="rxp-ico">◐</span>
                      <span>{tr("切换到")} {t.label}</span>
                      <span className="rxp-hint">{tr(t.hint)}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading={tr("操作")}>
                  <Command.Item
                    value={`复制邮箱 copy email ${EMAIL}`}
                    onSelect={() => {
                      close();
                      copyText(EMAIL).then(
                        () => showToast(tr("已复制") + " " + EMAIL),
                        () => showToast(tr("复制失败，请手动复制"))
                      );
                    }}
                  >
                    <span className="rxp-ico">✉</span><span>{tr("复制邮箱")}</span><span className="rxp-hint">{EMAIL}</span>
                  </Command.Item>
                  {LANGS.map((l) => (
                    <Command.Item
                      key={l.value}
                      value={`语言 language ${l.label} ${l.value}`}
                      onSelect={() => { close(); applyLang(l.value); }}
                    >
                      <span className="rxp-ico">文</span>
                      <span>{tr("语言")}：{l.label}</span>
                      <span className="rxp-hint">{tr("切换界面语言")}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
              <div className="rxp-foot">
                <span>{tr("↑↓ 选择")}</span><span>{tr("↵ 执行")}</span><span>{tr("esc 关闭")}</span>
                <span style={{ marginLeft: "auto" }}>{tr("Ctrl / ⌘ + K 打开")}</span>
              </div>
            </Command>
          </div>
        </div>
      )}
    </>
  );
}
