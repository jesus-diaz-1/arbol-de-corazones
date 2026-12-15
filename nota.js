(() => {
  const get = id => document.getElementById(id)
  const form = get('note'), draft = get('draft'), submit = get('submitNote')
  const problem = get('problem'), outcome = get('outcome')
  const endpoint = 'https://buzon-notitas.brisa-0adc330ba979.workers.dev/api/nota'
  let sending = false, attempt
  function update() {
    const size = Array.from(draft.value).length
    get('amount').textContent = size+' / 800'
    draft.setAttribute('aria-invalid',String(size>800))
    problem.textContent = size>800 ? 'La nota supera los 800 caracteres. Acórtala para continuar.' : ''
    outcome.textContent = ''
  }
  draft.addEventListener('input',update)
  async function post(data,id) {
    const headers = {'Content-Type':'application/json'}
    if (id) headers['Idempotency-Key'] = id
    const controller = new AbortController()
    const watchdog = setTimeout(()=>controller.abort(),28000)
    try {
      const response = await fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',redirect:'error',
        headers,body:JSON.stringify(data),signal:controller.signal})
      if (response.status!==202) throw {status:response.status, wait:Number(response.headers.get('Retry-After'))}
      return await response.json()
    } finally { clearTimeout(watchdog) }
  }
  function errorText(e) {
    if (e.status===429) return 'Demasiados intentos. Vuelve a probar en '+(e.wait||60)+' segundos.'
    if (e.status===403) return 'El envío no está disponible en esta página.'
    if (e.status===503) return 'No se pudo confirmar que tu nota se guardara. Sigue aquí para que puedas volver a intentarlo.'
    if (e.status===409) return 'Revisa la nota y vuelve a intentarlo.'
    if (e.status===422 || e.status===413) return 'Revisa el texto. Evita caracteres de control y respeta el límite de 800.'
    return 'No hubo confirmación. Tu nota sigue aquí. Comprueba la conexión y vuelve a intentarlo.'
  }
  form.onsubmit=async event=>{
    event.preventDefault()
    if(sending || submit.disabled) return
    update()
    const text=draft.value
    if(!/[^\s\p{Cf}]/u.test(text) || problem.textContent){
      if(!problem.textContent) problem.textContent='Escribe una nota antes de enviar.'
      draft.setAttribute('aria-invalid','true')
      draft.focus()
      return
    }
    sending=true
    draft.readOnly=true
    submit.textContent='Enviando…'
    submit.setAttribute('aria-disabled','true')
    outcome.textContent='Enviando la nota…'
    try {
      if(attempt?.text!==text) attempt={text,id:crypto.randomUUID()}
      const result=await post({text,website:form.elements.website.value},attempt.id)
      if (result.state!=='received') throw Error()
      attempt=null
      draft.value=''
      update()
      outcome.textContent='Notita recibida 💌 Gracias por escribir.'
    } catch(e) {
      outcome.textContent=''
      if(e.status===409) attempt=null
      problem.textContent=errorText(e)
    } finally {
      draft.readOnly=false
      submit.textContent='Enviar →'
      submit.removeAttribute('aria-disabled')
      sending=false
      if(!form.closest('[hidden]')) (outcome.textContent?outcome:problem).scrollIntoView({block:'nearest'})
    }
  }
  if (/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/api\/nota$/.test(endpoint) &&
      location.origin==='https://jesus-diaz-1.github.io') submit.disabled=false
  else problem.textContent='El buzón aún no está disponible.'
})()
