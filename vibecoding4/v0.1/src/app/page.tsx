"use client";

import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { domains } from "../data/domains";
import { growthTracks } from "../data/growth";
import { socials } from "../data/socials";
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
          <a className="btn primary" href="#domains">{profile.ctaPrimary}</a>
          <a className="btn ghost" href="#growth-posts">{profile.ctaSecondary}</a>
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
        <h2>项目成果 - 产品思维</h2>
        <div className="grid-3">
          {domains.map((item, index) => (
            <a
              className={`card domain-card domain-${index + 1}`}
              href={item.href}
              key={item.title}
              rel="noreferrer"
              target="_blank"
            >
              <h3 className="card-title">{item.title}</h3>
            </a>
          ))}
        </div>
      </section>

      <section className="section section-block growth-block" id="growth">
        <h2>项目成果 - 落地实践</h2>
        <div className="grid-3">
          {growthTracks.map((item) => (
            <a
              className="card"
              href={item.href}
              key={item.title}
              rel="noreferrer"
              target="_blank"
            >
              <h3 className="card-title">{item.title}</h3>
            </a>
          ))}
        </div>
      </section>

      <a
        className="section section-block posts-block section-link"
        href="https://my.feishu.cn/docx/OqyVdOHD7oN7YhxZyLXcgEx0nxe"
        id="growth-posts"
        rel="noreferrer"
        target="_blank"
      >
        <h2>学习复盘</h2>
        <ul className="simple-list">
          {posts.map((post) => (
            <li key={post.title}>{post.title}</li>
          ))}
        </ul>
      </a>

      <section className="section section-block social-block" id="social">
        <h2>我的AI分身（敬请期待）</h2>
        <div className="socials">
          {socials.map((item) => (
            <a key={item.name} href={item.url}>{item.name}</a>
          ))}
        </div>
      </section>
    </main>
  );
}
