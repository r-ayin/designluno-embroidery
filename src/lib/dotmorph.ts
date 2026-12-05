/**
 * 点阵变形：按钮前的圆点、案例卡/博客卡右上角的点，hover 时展开成 3×3 针脚格。
 * 与原站 DotMorph 逐条对齐：--i / --c / --r 驱动 9 个 span，
 * 静止态只显示中心点（第 5 个），hover 展开，loading 脉动，success 变对勾。
 */
export function installDotMorph(): () => void {
  const doc = document
  const style = doc.createElement('style')
  style.textContent = `
  .dg-card i.dg-dot.dm{position:absolute!important;right:20px;top:20px;width:8px;height:8px;color:var(--thread-gold);background:none;border-radius:0}
  .dg-card i.dm span{background:var(--thread-gold)}
  .cs-card i.cs-dot.dm{position:absolute!important;right:28px;top:28px;width:8px;height:8px;color:var(--thread-gold)}
  @media(max-width:809px){.cs-card i.cs-dot.dm{right:20px;top:20px}}
  .cs-card i.dm span{background:var(--thread-gold)!important}
  :is(.btn,.cs-card,.dg-card,.bc) i.dm{position:relative;background:none!important;box-shadow:none!important;overflow:visible}
  :is(.btn,.cs-card,.dg-card,.bc) i.dm b{position:absolute;left:0;top:0;width:36px;height:36px;transform:scale(.25);transform-origin:0 0}
  :is(.btn,.cs-card,.dg-card,.bc) i.dm span{position:absolute;left:0;top:0;width:36px;height:36px;border-radius:50%;background:currentColor;transition:left .35s cubic-bezier(.34,1.56,.64,1),top .35s cubic-bezier(.34,1.56,.64,1),width .3s,height .3s,opacity .2s,transform .3s;transition-delay:calc(var(--i)*14ms)}
  .btn-dark i.dm span{background:var(--thread-gold)}
  :is(.btn,.cs-card,.dg-card,.bc) i.dm span:not(:nth-child(5)){opacity:0}
  @media(hover:hover){
    .btn:not(.is-loading):not(.is-success):hover i.dm span,
    .cs-card:hover i.dm span,.dg-card:hover i.dm span,.bc:hover i.dm span{
      left:calc(var(--c)*16px - 4px);top:calc(var(--r)*16px - 4px);width:12px;height:12px;opacity:1}
  }
  .btn.is-loading i.dm span{left:calc(var(--c)*16px - 4px);top:calc(var(--r)*16px - 4px);width:12px;height:12px;opacity:1;transition:none}
  .btn.is-loading i.dm{animation:dmp 1.1s ease-in-out infinite}
  @keyframes dmp{0%,100%{opacity:.35}50%{opacity:1}}
  .btn.is-success i.dm span{opacity:0;transform:scale(0);transition:none}
  :is(.btn,.cs-card,.dg-card,.bc) i.dm:after{content:"";position:absolute;left:2.5px;top:-.5px;width:4px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);opacity:0;transition:transform .3s cubic-bezier(.34,1.56,.64,1),opacity .2s}
  .btn-dark i.dm:after{border-color:var(--thread-gold)}
  .btn.is-success i.dm:after{transform:rotate(45deg) scale(1);opacity:1}
  @media(prefers-reduced-motion:reduce){
    :is(.btn,.cs-card,.dg-card,.bc) i.dm span,:is(.btn,.cs-card,.dg-card,.bc) i.dm:after{transition:none!important}
    .btn.is-loading i.dm{animation:none}
  }
  .bc i.bl-dot.dm{position:absolute!important;right:20px;top:28px;width:8px;height:8px;border-radius:0}
  .bc i.dm span{background:var(--thread-gold)}
  @media(max-width:809px){.bc i.bl-dot.dm{right:12px;top:24px}}
  `
  doc.head.appendChild(style)

  doc
    .querySelectorAll<HTMLElement>('.btn i, .cs-card .cs-dot, .dg-card .dg-dot, .bc .bl-dot')
    .forEach((el) => {
      if ((el as any).__dm) return
      ;(el as any).__dm = 1
      let html = '<b>'
      for (let n = 0; n < 9; n++) {
        html += `<span style="--i:${n};--c:${n % 3};--r:${Math.floor(n / 3)}"></span>`
      }
      el.classList.add('dm')
      el.innerHTML = html + '</b>'
      el.setAttribute('aria-hidden', 'true')
    })

  ;(window as any).DotMorph = {
    set(el: Element, state: string) {
      el.classList.toggle('is-loading', state === 'loading')
      el.classList.toggle('is-success', state === 'success')
    },
  }

  return () => style.remove()
}
