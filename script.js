(function () {
  "use strict";
  const root = document.getElementById("project-details");
  const dialog = document.getElementById("image-dialog");
  function node(tag, cls, text) { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; }
  function icon(name) { const el = node("i"); el.dataset.lucide = name; el.setAttribute("aria-hidden","true"); return el; }
  function img(src, title) { const el = node("img"); el.src = src; el.alt = title; el.loading = "lazy"; el.decoding = "async"; return el; }
  function placeholder(title, detail, name) { const el = node("div","media-placeholder"); const copy = node("div"); copy.append(node("strong","",title),node("p","",detail)); el.append(icon(name),copy); return el; }
  function player(item, title) {
    const video = node("video"), source = node("source");
    video.controls = true; video.preload = "metadata"; video.playsInline = true;
    video.poster = item.poster; video.setAttribute("aria-label",title);
    if (item.webm) { const webm = node("source"); webm.src = item.webm; webm.type = "video/webm"; video.append(webm); }
    source.src = item.src; source.type = "video/mp4";
    video.append(source,document.createTextNode("当前浏览器不支持视频播放。"));
    return video;
  }
  function demos(project) {
    const wrap = node("div","project-demos");
    project.demos.forEach(item => {
      const module = node("section","demo-module"), heading = node("div","demo-heading"), title = node("h3","",item.title);
      module.id = project.id + "-" + item.id; title.id = module.id + "-title";
      module.setAttribute("aria-labelledby",title.id);
      heading.append(title,node("span","demo-status",item.status)); module.append(heading);
      if (item.video) {
        const video = player(item.video,project.name + " " + item.title);
        module.append(video);
        const chapters = node("div","video-chapters"), buttons = [];
        let pendingChapter = null;
        function seekChapter(time) { video.currentTime = time; video.play().catch(() => {}); }
        video.addEventListener("loadedmetadata",() => {
          if (pendingChapter !== null) { seekChapter(pendingChapter); pendingChapter = null; }
        });
        chapters.setAttribute("role","group"); chapters.setAttribute("aria-label",item.title + "章节");
        item.chapters.forEach((chapter,index) => {
          const button = node("button","chapter-button"), stamp = Math.floor(chapter.time / 60).toString().padStart(2,"0") + ":" + Math.floor(chapter.time % 60).toString().padStart(2,"0");
          button.type = "button"; button.title = "跳转至 " + stamp + " " + chapter.title;
          button.append(node("span","chapter-time",stamp),node("span","",chapter.title));
          button.addEventListener("click",() => {
            if (video.readyState > 0) seekChapter(chapter.time);
            else { const loading = pendingChapter !== null; pendingChapter = chapter.time; if (!loading) video.load(); }
          });
          chapters.append(button); buttons.push(button);
        });
        function updateChapter() {
          let active = 0;
          item.chapters.forEach((chapter,index) => { if (chapter.time <= video.currentTime + 0.05) active = index; });
          buttons.forEach((button,index) => { if (index === active) button.setAttribute("aria-current","true"); else button.removeAttribute("aria-current"); });
        }
        video.addEventListener("timeupdate",updateChapter); updateChapter(); module.append(chapters);
        const downloads = node("div","video-downloads");
        [[item.video.src,"下载视频","download"],[item.subtitles,"中文字幕","captions"]].forEach(([href,label,name]) => {
          const link = node("a","video-download"); link.href = href; link.download = "";
          link.append(icon(name),document.createTextNode(label)); downloads.append(link);
        });
        module.append(downloads);
      } else {
        module.append(placeholder("联网视频待补充",item.missingVideo,"network"));
      }
      wrap.append(module);
    });
    return wrap;
  }
  function gallery(items, name) {
    const wrap = node("div","gallery");
    if (!items.length) { wrap.append(placeholder("效果预览暂未提供",name + " · 实际运行截图","image")); return wrap; }
    let selected = items[0];
    const stage = node("div","gallery-main"), main = img(selected.src,selected.title), zoom = node("button","zoom-button"), text = node("p","gallery-caption",selected.caption), thumbs = node("div","gallery-thumbs");
    main.loading = "eager"; zoom.type = "button"; zoom.title = "放大效果图"; zoom.setAttribute("aria-label","放大 " + name + " 效果图"); zoom.append(icon("expand"));
    zoom.addEventListener("click",() => { const image = document.getElementById("dialog-image"); image.src = selected.src; image.alt = selected.title; document.getElementById("image-caption").textContent = selected.title + " · " + selected.caption; dialog.showModal(); });
    stage.append(main,zoom); thumbs.setAttribute("aria-label",name + " 效果图");
    items.forEach((item,index) => {
      const button = node("button"); button.type = "button"; button.title = item.title; button.setAttribute("aria-label",item.title); button.setAttribute("aria-pressed",String(index === 0)); button.append(img(item.src,""));
      button.addEventListener("click",() => { selected = item; main.src = item.src; main.alt = item.title; text.textContent = item.caption; thumbs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed",String(b === button))); }); thumbs.append(button);
    });
    wrap.append(stage,text); if (items.length > 1) wrap.append(thumbs); return wrap;
  }
  function renderLab(project) {
    const lab = node("div","render-lab"), toolbar = node("div","render-toolbar"), label = node("label","","对照项"), select = node("select"), grid = node("div","comparison-grid");
    label.htmlFor = "render-comparison"; select.id = "render-comparison";
    [["shading","着色模式"],["normal","法线贴图"],["debug","调试视图"]].forEach(item => { const option = node("option","",item[1]); option.value = item[0]; select.append(option); });
    function update() { grid.replaceChildren(); project.comparisons[select.value].forEach(item => { const figure = node("figure"); figure.append(img(item.src,item.label),node("figcaption","",item.label)); grid.append(figure); }); }
    select.addEventListener("change",update); toolbar.append(node("h3","","渲染效果对照"),label,select); lab.append(toolbar,grid); update(); return lab;
  }
  window.PORTFOLIO.projects.forEach(project => {
    const section = node("section","project-section"), inner = node("div","section-inner"), header = node("div","project-header"), heading = node("div"), title = node("h2","",project.name), tags = node("div","tags");
    section.id = project.id; title.id = project.id + "-title"; section.setAttribute("aria-labelledby",title.id); project.stack.forEach(tag => tags.append(node("span","tag",tag)));
    heading.append(node("p","eyebrow","Project " + project.number),title,node("p","project-subtitle",project.subtitle),tags); header.append(heading,node("p","project-date",project.date));
    const layout = node("div","project-layout"), content = node("div","project-content"), media = node("div","project-media"), status = node("div","repo-row"), features = node("ul","features");
    content.append(node("p","project-overview",project.overview)); status.append(icon(project.repositoryStatus === "公开仓库" ? "github" : "lock-keyhole"),node("span","",project.repositoryStatus)); content.append(status);
    if (project.repository) { const link = node("a","repo-link",project.repository); link.href = project.repository; link.target = "_blank"; link.rel = "noopener noreferrer"; content.append(link); }
    else if (project.showRepositoryPlaceholder !== false) content.append(node("p","repo-pending","仓库链接尚未确认"));
    if (project.viewer) {
      const link = node("a","repo-link",project.viewer.label);
      link.href = project.viewer.href; link.target = "_blank"; link.rel = "noopener noreferrer";
      const preview = node("div","viewer-preview");
      preview.append(link,node("p","",project.viewer.validation)); content.append(preview);
    }
    project.features.forEach(feature => { const li = node("li"); li.append(node("strong","",feature[0]),node("span","",feature[1])); features.append(li); }); content.append(features);
    media.append(gallery(project.gallery,project.name));
    if (!project.demos) {
      media.append(node("h3","media-heading","演示视频"));
      if (project.video) media.append(player(project.video,project.name + " 演示视频"));
      else media.append(placeholder("演示视频暂未提供",project.missingVideo,"clapperboard"));
    }
    layout.append(content,media); inner.append(header,layout); if (project.demos) inner.append(demos(project)); if (project.comparisons) inner.append(renderLab(project));
    const notes = node("details","project-notes"); notes.append(node("summary","","实现边界与素材来源"),node("p","",project.notes)); inner.append(notes); section.append(inner); root.append(section);
  });
  document.querySelector(".dialog-close").addEventListener("click",() => dialog.close());
  dialog.addEventListener("click",event => { if (event.target !== dialog) return; const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); });
  if (window.lucide) window.lucide.createIcons();
  document.querySelectorAll("video").forEach(video => video.addEventListener("play",() => {
    document.querySelectorAll("video").forEach(other => { if (other !== video) other.pause(); });
  }));
  const links = Array.from(document.querySelectorAll("nav a"));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; const id = entry.target.id; links.forEach(link => link.classList.toggle("active",link.hash === "#" + id || (["rpg","collision","tiny"].includes(id) && link.hash === "#projects"))); }),{rootMargin:"-15% 0px -70% 0px",threshold:0});
  document.querySelectorAll("section[id]:not(.demo-module)").forEach(section => observer.observe(section));
})();
