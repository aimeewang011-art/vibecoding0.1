"use client";

import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { domains } from "../data/domains";
import { aiProjects } from "../data/ai-projects";
import { aiUpdates } from "../data/ai-updates";
import { growthTracks } from "../data/growth";
import { socials } from "../data/socials";
import tools from "../data/tools.json";
import posts from "../data/posts.json";

export default function Home() {
  const [liked, setLiked] = useState(false);
  const likeLabel = liked ? "已点赞，感谢你的支持" : "👍 点赞支持";
  const sloganText = profile.slogan;
  const [typedSlogan, setTypedSlogan] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setTypedSlogan(sloganText.slice(0, index));
      if (index >= sloganText.length) {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [sloganText]);

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand">
          <strong>{profile.name}</strong>
          <span className="about">{profile.about}</span>
        </div>
        <nav className="nav">
          <a href="#domains">专业领域</a>
          <a href="#ai">AI相关</a>
          <a href="#growth">终身成长</a>
          <a href="#social">社媒</a>
        </nav>
      </header>

      <section className="hero" id="hero">
        <p className="tag">数字身份名片</p>
        <h1>{profile.roles.join(" · ")}</h1>
        <p className="slogan">
          <span className="breath-dot" aria-hidden="true" />
          <span className="typewriter" aria-label={sloganText}>
            {typedSlogan}
          </span>
        </p>
        <div className="cta">
          <a className="btn primary" href="#subscribe">{profile.ctaPrimary}</a>
          <a className="btn ghost" href="#ai">{profile.ctaSecondary}</a>
          <button
            className={`btn like ${liked ? "active" : ""}`}
            onClick={() => setLiked(!liked)}
            type="button"
          >
            {likeLabel}
          </button>
        </div>
      </section>

      <section className="section section-block domain-block" id="domains">
        <h2>专业领域</h2>
        <div className="grid-3">
          {domains.map((item, index) => (
            <article className={`card domain-card domain-${index + 1}`} key={item.title}>
              <h3 className="card-title">{item.title}</h3>
              <p className="muted">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-block ai-block" id="ai">
        <h2>AI 相关</h2>
        <div className="grid-3">
          <article className="card">
            <h3 className="card-title">AI 项目分享</h3>
            <ul className="list">
              {aiProjects.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span className="muted">{item.desc}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="card">
            <h3 className="card-title">AI 工具推荐</h3>
            <ul className="list">
              {tools.map((item) => (
                <li key={item.tool}>
                  <strong>{item.tool}</strong>
                  <span className="muted">{item.useCase}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="card">
            <h3 className="card-title">AI 动态</h3>
            <ul className="list">
              {aiUpdates.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span className="muted">{item.desc}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section section-block growth-block" id="growth">
        <h2>终身成长</h2>
        <div className="grid-3">
          {growthTracks.map((item) => (
            <article className="card" key={item.title}>
              <h3 className="card-title">{item.title}</h3>
              <p className="muted">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-block posts-block" id="growth-posts">
        <h2>成长专栏精选</h2>
        <div className="grid-3">
          {posts.map((post) => (
            <article className="card" key={post.title}>
              <h3 className="card-title">{post.title}</h3>
              <p className="meta">{post.date}</p>
              <p className="muted">{post.excerpt}</p>
              <a className="link" href={post.link}>阅读</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-block social-block" id="social">
        <h2>社交媒体入口</h2>
        <div className="socials">
          {socials.map((item) => (
            <a key={item.name} href={item.url}>{item.name}</a>
          ))}
        </div>
      </section>

      <section className="section section-block subscribe-block" id="subscribe">
        <h2>订阅入口</h2>
        <p className="muted">把你的订阅入口放在这里（公众号/邮件工具/社群加入链接）。</p>
        <a className="btn primary" href={profile.subscribeUrl}>立即订阅</a>
      </section>
    </main>
  );
}
