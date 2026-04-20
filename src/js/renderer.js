(function initMenuVisualLayer() {
  const runBtn = document.getElementById('runBtn')
  const status = document.querySelector('.con-st')
  const clearBtn = document.getElementById('clearConsole')
  const consoleBody = document.getElementById('consoleBody')

  if (!runBtn || !status || !consoleBody) return

  const now = () => new Date().toTimeString().slice(0, 8)

  function appendLine(text, cls = 'info') {
    const line = document.createElement('div')
    line.className = `log ${cls}`
    line.innerHTML = `<span class="lt">${now()}</span><span class="la">></span><span class="lm">${text}</span>`
    consoleBody.appendChild(line)
    consoleBody.scrollTop = consoleBody.scrollHeight
  }

  runBtn.addEventListener('click', () => {
    status.textContent = 'processing'
    status.classList.add('is-running')

    appendLine('Initializing task...', 'info')
    setTimeout(() => appendLine('Scanning files and validating paths...', 'info'), 220)
    setTimeout(() => appendLine('Processing complete successfully.', 'success'), 780)
    setTimeout(() => {
      status.textContent = 'ready'
      status.classList.remove('is-running', 'is-error')
    }, 900)
  })

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      status.textContent = 'ready'
      status.classList.remove('is-running', 'is-error')
    })
  }
})()
