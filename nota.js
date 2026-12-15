(() => {
  const get = id => document.getElementById(id)
  const form = get('note'), draft = get('draft'), submit = get('submitNote')
  const problem = get('problem'), outcome = get('outcome')
  const endpoint = 'https://buzon-notitas.brisa-0adc330ba979.workers.dev/api/nota'
  let sending = false, attempt
  function update() {
    const size = Array.from(draft.value).length
    draft.setAttribute('aria-invalid',String(size>800))
    problem.textContent = size>800 ? 'Tu notita es un poquito larga. Acórtala para poder enviarla.' : ''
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
      if (response.status!==202) throw {status:response.status}
      return await response.json()
    } finally { clearTimeout(watchdog) }
  }
  function errorText(e) {
    if (e.status===429) return 'Espera un poquito y vuelve a intentarlo. Tu notita sigue aquí.'
    if (e.status===422 || e.status===413) return 'Revisa tu notita y prueba a enviarla otra vez.'
    return 'No sé si me llegó. Tu notita sigue aquí por si quieres volver a intentarlo.'
  }
  form.onsubmit=async event=>{
    event.preventDefault()
    if(sending || submit.disabled) return
    update()
    const text=draft.value
    if(!/[^\s\p{Cf}]/u.test(text) || problem.textContent){
      if(!problem.textContent) problem.textContent='Escríbeme algo primero 💌'
      draft.setAttribute('aria-invalid','true')
      draft.focus()
      return
    }
    sending=true
    draft.readOnly=true
    submit.firstChild.nodeValue='Enviando… '
    submit.setAttribute('aria-disabled','true')
    outcome.textContent='Enviando tu notita…'
    try {
      if(attempt?.text!==text) attempt={text,id:crypto.randomUUID()}
      const result=await post({text,website:form.elements.website.value},attempt.id)
      if (result.state!=='received') throw Error()
      attempt=null
      draft.value=''
      update()
      outcome.textContent='Ya me dejaste tu notita 💌'
    } catch(e) {
      outcome.textContent=''
      if(e.status===409) attempt=null
      problem.textContent=errorText(e)
    } finally {
      draft.readOnly=false
      submit.firstChild.nodeValue='Enviar notita '
      submit.removeAttribute('aria-disabled')
      sending=false
      if(!form.closest('[hidden]')) (outcome.textContent?outcome:problem).scrollIntoView({block:'nearest'})
    }
  }
  if (/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/api\/nota$/.test(endpoint) &&
      location.origin==='https://jesus-diaz-1.github.io') submit.disabled=false
  else problem.textContent='Ahora no puedo recibir tu notita. Prueba más tarde.'
})()
