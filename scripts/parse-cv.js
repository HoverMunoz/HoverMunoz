/*
  Script: scripts/parse-cv.js
  - Leer public/cv.pdf
  - Extraer texto con pdf-parse
  - Hacer extracción heurística para secciones y volcar a src/data/cv.json

  Usage: node scripts/parse-cv.js
*/
const fs = require('fs')
const path = require('path')
const pdf = require('pdf-parse')

// support both common locations: `public/cv.pdf` and `src/public/cv.pdf`
let pdfPath = path.resolve(process.cwd(), 'public', 'cv.pdf')
const altPath = path.resolve(process.cwd(), 'src', 'public', 'cv.pdf')
if (!fs.existsSync(pdfPath) && fs.existsSync(altPath)) pdfPath = altPath
const outPath = path.resolve(process.cwd(), 'src', 'data', 'cv.json')

if (!fs.existsSync(pdfPath)){
  console.error('No se encontró cv.pdf en public/ ni en src/public/. Copia tu CV en una de esas rutas y vuelve a ejecutar.')
  process.exit(1)
}

const dataBuffer = fs.readFileSync(pdfPath)

pdf(dataBuffer).then(function(data){
  const text = data.text || ''
  // Heurística simple: buscar secciones comunes
  let sections = splitSections(text)
  // if splitSections failed, try a headings-based split
  if (Object.keys(sections).length === 0) sections = splitByHeadings(text)

  const rawSummary = sections['perfil'] || sections['sobre'] || sections['summary'] || text
  const experienceText = sections['experiencia'] || sections['experience'] || ''
  const projectsText = sections['proyectos'] || sections['projects'] || ''
  const skillsText = sections['habilidades'] || sections['skills'] || ''
  const educationText = sections['educacion'] || sections['education'] || ''

  const cv = {
    name: extractName(text) || '',
    title: '',
    summary: rawSummary,
    contact: extractContact(text),
    experience: parseExperience(experienceText || rawSummary),
    projects: parseList(projectsText),
    skills: parseSkills(skillsText || rawSummary),
    education: parseEducation(educationText || rawSummary)
  }

  fs.writeFileSync(outPath, JSON.stringify(cv, null, 2))
  console.log('CV parseada y volcada a', outPath)
})

function splitSections(text){
  const lines = text.split('\n').map(l=>l.trim()).filter(Boolean)
  const joined = lines.join('\n')
  const keys = ['perfil','sobre','summary','experiencia','experience','proyectos','projects','habilidades','skills','educacion','education','contacto','contact']
  const map = {}
  // naive: split by headings in lowercase
  const lower = joined.toLowerCase()
  keys.forEach(k=>{
    const idx = lower.indexOf('\n' + k + '\n')
    if (idx >= 0){
      // find next heading
      const rest = lower.slice(idx + k.length + 2)
      const nextIdx = keys.map(h=>rest.indexOf('\n'+h+'\n')).filter(i=>i>=0).sort((a,b)=>a-b)[0]
      if (nextIdx === undefined) map[k]=rest.trim()
      else map[k]=rest.slice(0,nextIdx).trim()
    }
  })
  return map
}

function splitByHeadings(text){
  const headings = [
    {key:'experiencia', re: /experiencia profesional|experiencia/i},
    {key:'habilidades', re: /habilidades t[ií]cnicas|habilidades blandas|habilidades/i},
    {key:'educacion', re: /educaci[oó]n|educacion/i},
    {key:'proyectos', re: /proyectos/i},
    {key:'cursos', re: /cursos/i},
    {key:'idiomas', re: /idiomas/i},
    {key:'referencias', re: /referencias/i},
    {key:'contacto', re: /contacto|datos de contacto/i},
    {key:'perfil', re: /perfil|sobre m[ií]/i}
  ]
  const map = {}
  // find positions
  const lower = text.toLowerCase()
  const positions = []
  headings.forEach(h=>{
    const m = lower.match(h.re)
    if (m) positions.push({key:h.key, idx: m.index})
  })
  if (positions.length === 0) return map
  positions.sort((a,b)=>a.idx-b.idx)
  for (let i=0;i<positions.length;i++){
    const start = positions[i].idx
    const end = i+1<positions.length ? positions[i+1].idx : text.length
    const slice = text.slice(start,end).trim()
    map[positions[i].key] = slice.replace(/(^\w+[:\s-]*)/,'').trim()
  }
  return map
}

function parseExperience(block){
  if (!block) return []
  const lines = block.split('\n').map(l=>l.trim()).filter(Boolean)
  const items = []
  for (let i=0;i<lines.length;i++){
    const line = lines[i]
    // detect company line with date separators
    if (/\|/.test(line) && /\d{4}|ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic/i.test(line)){
      const prev = i>0? lines[i-1] : ''
      const parts = line.split(/\||–|—|-/).map(p=>p.trim()).filter(Boolean)
      items.push({
        title: prev || parts[0] || '',
        company: parts[0] || '',
        period: parts[1] || parts.slice(1).join(' | ') || '',
        summary: lines[i+1] && !/\|/.test(lines[i+1]) ? lines[i+1] : ''
      })
    }
  }
  // fallback: try to parse blocks separated by blank lines
  if (items.length===0){
    const raw = block.split('\n\n').map(s=>s.trim()).filter(Boolean)
    return raw.map(r=>({title:r.split('\n')[0], company:'', period:'', summary:r}))
  }
  return items
}

function parseEducation(block){
  if (!block) return []
  const lines = block.split('\n').map(l=>l.trim()).filter(Boolean)
  const items = []
  lines.forEach(l=>{
    if (/\d{4}/.test(l) || /ingenier|t[ée]cnico|sena|universidad|unad/i.test(l)){
      items.push({degree: l, institution: '', period: ''})
    }
  })
  return items
}

function extractName(text){
  // try first non-empty line
  const l = text.split('\n').map(s=>s.trim()).filter(Boolean)
  return l.length>0? l[0] : ''
}

function extractContact(text){
  const contact = {email:'', phone:'', location:''}
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
  if (emailMatch) contact.email = emailMatch[0]
  const phoneMatch = text.match(/(\+?\d[\d \-()]{6,}\d)/)
  if (phoneMatch) contact.phone = phoneMatch[0]
  // location: try lines containing 'Ciudad' or 'Location'
  const loc = text.split('\n').find(l=>/ciudad|location|direccion|direcci/i.test(l))
  if (loc) contact.location = loc.trim()
  return contact
}

function parseList(block){
  if (!block) return []
  return block.split('\n').map(l=>l.trim()).filter(Boolean).slice(0,20).map(line=>{
    // try to split by - or | or —
    const parts = line.split(/[-|—|–]/).map(p=>p.trim())
    return {
      title: parts[0]||line,
      company: parts[1]||'',
      period: parts[2]||'',
      summary: ''
    }
  })
}

function parseSkills(block){
  if (!block) return []
  const known = ['java','php','python','c#','angular','react native','react','html','css','javascript','sass','sql','pl/sql','mysql','sqlserver','git','office']
  const found = []
  const lower = block.toLowerCase()
  known.forEach(k=>{ if (lower.includes(k)) found.push(k) })
  // also parse comma/·/\/ separated tokens
  const tokens = block.split(/[·•,\/\n]/).map(s=>s.trim()).filter(Boolean)
  tokens.forEach(t=>{
    const clean = t.replace(/[^\w#+.#\s-]/g,'').toLowerCase()
    if (clean && !found.includes(clean) && clean.length<30) found.push(clean)
  })
  return found
}
