/**
 * 联系表单：字段级校验（手机/@username、邮箱、同意勾选）、错误提示动画、
 * 蜜罐防刷、提交到原站同一 endpoint。与原站 [form] 模块行为一致。
 */
export function installForm(): () => void {
  const form = document.getElementById('form') as HTMLFormElement | null
  if (!form) return () => {}

  const style = document.createElement('style')
  style.textContent = `
  #form .ff{display:flex;flex-direction:column;min-width:0}
  #form .ff input,#form .ff textarea{width:100%;box-sizing:border-box}
  #form .err{margin:0;padding:0 4px;font:400 13px/16px "Inter Variable",Inter,sans-serif;letter-spacing:-.1px;color:#C2455A;max-height:0;opacity:0;overflow:hidden;transform:translateY(-6px);transition:max-height .35s cubic-bezier(.34,1.56,.64,1),opacity .25s,transform .35s cubic-bezier(.34,1.56,.64,1),padding .35s cubic-bezier(.34,1.56,.64,1)}
  #form .ff.bad .err{max-height:40px;opacity:1;transform:none;padding:6px 4px 0}
  #form .ff.bad input,#form .ff.bad textarea{box-shadow:inset 0 0 0 1.5px #C2455A}
  #form .ck{grid-column:1/-1;margin-top:6px}
  #form .ck label{display:flex;align-items:flex-start;gap:12px;cursor:pointer;font:400 14px/18px "Inter Variable",Inter,sans-serif;letter-spacing:-.1px}
  #form .ck a{text-decoration:underline;text-underline-offset:2px}
  #form .ck input{appearance:none;-webkit-appearance:none;flex:none;width:20px;height:20px;padding:0;margin:0;border-radius:6px;position:relative;cursor:pointer;transition:background .2s,box-shadow .2s}
  #form .ck input:after{content:"";position:absolute;left:6px;top:2px;width:5px;height:10px;border:solid #2B221E;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);transition:transform .25s cubic-bezier(.34,1.56,.64,1)}
  #form .ck input:checked:after{transform:rotate(45deg) scale(1)}
  #form .ck.bad input{box-shadow:inset 0 0 0 1.5px #C2455A}
  #form .f-stamp{display:inline-block;align-self:center;margin:6px auto 0;padding:8px 18px;border:2px dashed #E59518;border-radius:var(--r-btn);color:#E59518;font:400 28px/1 var(--serif);letter-spacing:.02em;transform:rotate(-6deg);animation:stamp .45s cubic-bezier(.34,1.56,.64,1) both}
  @keyframes stamp{from{transform:rotate(-6deg) scale(1.6);opacity:0}to{transform:rotate(-6deg) scale(1);opacity:1}}
  @media(prefers-reduced-motion:reduce){#form .err,#form .ck input,#form .ck input:after{transition:none}}
  `
  document.head.appendChild(style)

  const rules: Record<string, (v: string) => string> = {
    phone(v) {
      const s = v.trim()
      if (!s) return 'leave your whatsapp number or telegram @username'
      if (/^@?[a-z][a-z0-9_]{3,}$/i.test(s)) return ''
      if ((s.match(/\d/g) || []).length < 6 || !/^[+\d\s().\-]+$/.test(s))
        return 'that doesn’t look like a phone number or @username'
      return ''
    },
    email(v) {
      const s = v.trim()
      if (!s) return ''
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? '' : 'check the email address'
    },
  }

  type Field = { inp: HTMLInputElement | HTMLTextAreaElement; wrap: HTMLElement; msg: HTMLElement; rule?: (v: string) => string }
  const fields: Field[] = []

  Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea')).forEach((inp) => {
    if (inp.name === 'website') return
    const wrap = document.createElement('div')
    wrap.className = 'ff'
    inp.parentNode!.insertBefore(wrap, inp)
    wrap.appendChild(inp)
    const msg = document.createElement('p')
    msg.className = 'err'
    msg.id = 'err-' + inp.name
    msg.setAttribute('role', 'alert')
    wrap.appendChild(msg)
    if (inp.hasAttribute('required')) inp.setAttribute('aria-required', 'true')
    const field: Field = { inp, wrap, msg, rule: rules[inp.name] }
    fields.push(field)
    inp.addEventListener('input', () => {
      wrap.classList.remove('bad')
      inp.removeAttribute('aria-invalid')
      inp.removeAttribute('aria-describedby')
    })
    if (field.rule) {
      inp.addEventListener('blur', () => {
        if (inp.value) validate(field)
      })
    }
  })

  const submit = form.querySelector<HTMLButtonElement>('button[type=submit]')!
  const consentWrap = document.createElement('div')
  consentWrap.className = 'ff ck'
  consentWrap.innerHTML =
    '<label><input type="checkbox" name="consent" value="yes" required aria-required="true"><span>i agree to the processing of my personal data in line with the <a href="/privacy/" target="_blank" rel="noopener">privacy policy</a></span></label><p class="err" id="err-consent" role="alert"></p>'
  form.insertBefore(consentWrap, submit)
  const consent = consentWrap.querySelector<HTMLInputElement>('input')!
  fields.push({
    inp: consent,
    wrap: consentWrap,
    msg: consentWrap.querySelector<HTMLElement>('.err')!,
    rule: () => (consent.checked ? '' : 'please confirm your consent to send the form'),
  })
  consent.addEventListener('change', () => {
    consentWrap.classList.remove('bad')
    consent.removeAttribute('aria-invalid')
    consent.removeAttribute('aria-describedby')
  })

  function validate(f: Field): boolean {
    const err = f.rule ? f.rule(f.inp.value) : ''
    if (err) {
      f.msg.textContent = err
      f.wrap.classList.add('bad')
      f.inp.setAttribute('aria-invalid', 'true')
      f.inp.setAttribute('aria-describedby', f.msg.id)
    } else {
      f.wrap.classList.remove('bad')
      f.inp.removeAttribute('aria-invalid')
      f.inp.removeAttribute('aria-describedby')
    }
    return !err
  }

  const note = document.getElementById('formNote')
  let resetTimer = 0

  form.addEventListener(
    'invalid',
    (e) => {
      e.preventDefault()
      let first: Field | null = null
      fields.forEach((f) => {
        if (!validate(f) && !first) first = f
      })
      if (first && document.activeElement !== (first as Field).inp) (first as Field).inp.focus()
    },
    true,
  )

  document.addEventListener('submit', (e) => {
    if (e.target !== form) return
    let first: Field | null = null
    fields.forEach((f) => {
      if (!validate(f) && !first) first = f
    })
    if (first) {
      e.preventDefault()
      e.stopPropagation()
      ;(first as Field).inp.focus()
      if (note) note.hidden = true
      return
    }
    const honey = form.querySelector<HTMLInputElement>('[name=website]')
    if (honey && honey.value) {
      e.preventDefault()
      e.stopPropagation()
      form.reset()
      if (note) {
        note.hidden = false
        note.textContent = 'thank you! we’ll get back to you within 24 hours'
      }
      return
    }
    window.DotMorph?.set(submit, 'loading')
    clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => window.DotMorph?.set(submit, 'idle'), 15000)
  }, true)

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (note) note.hidden = false
    fetch('https://luno-form.dsgn-ys.workers.dev', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    })
      .then((res) => {
        if (!res.ok) throw new Error('bad')
        if (note) note.textContent = 'thank you! we’ll get back to you within 24 hours'
        form.reset()
      })
      .catch(() => {
        if (note) note.textContent = 'something went wrong — please write to hey@designluno.com'
      })
  })

  if (note && window.MutationObserver) {
    new MutationObserver(() => {
      if (!window.DotMorph) return
      const ok = /^thank/i.test(note.textContent || '')
      window.DotMorph.set(submit, ok ? 'success' : 'idle')
      if (ok) {
        clearTimeout(resetTimer)
        resetTimer = window.setTimeout(() => window.DotMorph?.set(submit, 'idle'), 3000)
        if (!note.parentNode?.querySelector('.f-stamp')) {
          const stamp = document.createElement('span')
          stamp.className = 'f-stamp'
          stamp.setAttribute('aria-hidden', 'true')
          stamp.textContent = 'approved'
          note.parentNode?.insertBefore(stamp, note)
        }
      }
    }).observe(note, { childList: true, characterData: true, subtree: true })
  }

  /* 免费 15 分钟视频评审：点击后把模板写进 message */
  const offer = document.querySelector<HTMLElement>('.c-offer')
  if (offer) {
    offer.addEventListener('click', () => {
      const msg = form.querySelector<HTMLInputElement | HTMLTextAreaElement>('[name=message]')
      if (!msg) return
      msg.value = 'free 15-minute video review — my site / brand link: '
      msg.focus()
      const len = msg.value.length
      try {
        ;(msg as HTMLInputElement).setSelectionRange(len, len)
      } catch {
        /* textarea 不支持时忽略 */
      }
    })
  }
  document.querySelectorAll('.review-cta').forEach((el) => {
    el.addEventListener('click', () => {
      const msg = form.querySelector<HTMLInputElement | HTMLTextAreaElement>('[name=message]')
      if (msg) msg.value = 'free 15-minute video review — my site / brand link: '
    })
  })

  return () => style.remove()
}
