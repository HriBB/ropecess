// Sends an Inquiry form without leaving the page. The form works without this
// script too: it then posts to /api/inquiry itself and gets a page back.
//
// The function accepts an Inquiry only with a token it issued a few seconds
// earlier, which keeps out programs that post the form the moment they find
// it. The token is asked for when the visitor first touches the form.
for (const form of document.querySelectorAll('form[data-inquiry]')) {
  const box = form.closest('.inquiry')
  const button = form.querySelector('[type="submit"]')
  const label = button.querySelector('[data-label]')
  const idle = label.textContent
  let token

  const askToken = () => {
    token ??= fetch(form.action, { headers: { Accept: 'application/json' } })
      .then((response) => response.json())
      .then((data) => {
        form.elements.token.value = data.token
      })
      .catch(() => {
        token = undefined
      })
    return token
  }
  form.addEventListener('focusin', askToken, { once: true })

  // Show the one note with this name, or none.
  const show = (name) => {
    for (const note of box.querySelectorAll('[data-note]')) note.toggleAttribute('data-show', note.dataset.note === name)
  }

  const send = async (tries = 3) => {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams(new FormData(form)),
    })
    const answer = await response.json()
    // Sent too soon after the token was issued: wait as long as asked, then send again.
    if (answer.error === 'wait' && tries > 1) {
      form.elements.token.value = answer.token
      await new Promise((done) => setTimeout(done, answer.wait))
      return send(tries - 1)
    }
    return answer
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (button.getAttribute('aria-disabled') === 'true') return
    button.setAttribute('aria-disabled', 'true')
    label.textContent = button.dataset.sending
    show()
    for (const field of form.querySelectorAll('[aria-invalid]')) field.removeAttribute('aria-invalid')

    let answer
    try {
      await askToken()
      answer = await send()
    } catch {
      answer = { error: 'failed' }
    }
    button.removeAttribute('aria-disabled')
    label.textContent = idle

    if (answer.ok) {
      form.reset()
      form.hidden = true
      show('sent')
      box.querySelector('[data-note="sent"]').focus()
    } else if (answer.error === 'invalid') {
      for (const name of answer.fields) form.elements[name]?.setAttribute('aria-invalid', 'true')
      show('invalid')
      form.querySelector('[aria-invalid]')?.focus()
    } else {
      show('failed')
    }
  })
}
