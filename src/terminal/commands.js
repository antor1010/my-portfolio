import { T, slugify } from '../lib/lines'
import { buildFs, projectEntries, accountLines, skillLines } from '../lib/docs'

// ---------- filesystem helpers ----------
function resolve(fs, cwd, target = '') {
  const absolute = target.startsWith('~') || target.startsWith('/')
  const parts = absolute ? [] : [...cwd]
  for (const seg of target.replace(/^~/, '').split('/').filter(Boolean)) {
    if (seg === '.') continue
    if (seg === '..') parts.pop()
    else parts.push(seg)
  }
  let node = fs
  for (const p of parts) {
    if (node.type !== 'dir' || !node.children[p]) return null
    node = node.children[p]
  }
  return { node, parts }
}
export const promptPath = (cwd) => (cwd.length ? '~/' + cwd.join('/') : '~')

// ---------- `open <name>` ja ja window khole ----------
const albumKey = (a) => slugify(a.title).split('-')[0]
function appTargets(content) {
  const t = {
    terminal: ['terminal', {}], home: ['terminal', {}],
    about: ['editor', { doc: 'about' }], biography: ['editor', { doc: 'about' }],
    certificates: ['editor', { doc: 'certificates' }], projects: ['editor', { doc: 'projects' }],
    accounts: ['editor', { doc: 'accounts' }], skills: ['editor', { doc: 'skills' }],
    experience: ['editor', { doc: 'experience' }],
    images: ['images', {}], videos: ['videos', {}], cv: ['cv', {}], resume: ['cv', {}],
  }
  content.media.albums.forEach((a) => { const k = albumKey(a); if (k && !t[k]) t[k] = ['images', { album: k }] })
  return t
}
const accountMap = (content) => Object.fromEntries(content.accounts.filter((a) => a.name).map((a) => [a.name.toLowerCase(), a.url]))
const openNames = (content) => [...Object.keys(appTargets(content)), ...Object.keys(accountMap(content))]

export const BASE_COMMANDS = [
  'help', 'ls', 'cd', 'cat', 'pwd', 'tree', 'whoami', 'hostname', 'uname', 'date', 'echo', 'clear',
  'history', 'neofetch', 'open', 'projects', 'skills', 'certificates', 'contact', 'sudo', 'exit', 'poweroff', 'reboot',
]

export function banner(content) {
  return [
    [T('    _    _   _ _____ ___  ____  ', 'c-green')],
    [T('   / \\  | \\ | |_   _/ _ \\|  _ \\ ', 'c-green')],
    [T('  / _ \\ |  \\| | | || | | | |_) |', 'c-blue')],
    [T(' / ___ \\| |\\  | | || |_| |  _ < ', 'c-blue')],
    [T('/_/   \\_\\_| \\_| |_| \\___/|_| \\_\\', 'c-green')],
    '',
    [T(content.profile.name, 'c-white bold'), T('  |  ', 'c-dim'), T(content.profile.title, 'c-blue')],
    '',
    [T('Welcome to my portfolio terminal. ', ''), T('Type ', 'c-dim'), T('help', 'c-yellow'), T(' to see commands, or try ', 'c-dim'), T('open projects', 'c-yellow'), T('.', 'c-dim')],
    [T('Tip: Tab = autocomplete, Up/Down = history, Ctrl+L = clear.', 'c-dim')],
    '',
  ]
}

const HELP = [
  ['help', 'show this help'],
  ['ls [-a] [-l]', 'list files'],
  ['cd <dir>', 'change directory (try: cd projects)'],
  ['cat <file>', 'read a file (try: cat about.txt)'],
  ['tree', 'show folder structure'],
  ['pwd, whoami', 'where / who am i'],
  ['neofetch', 'system info (portfolio edition)'],
  ['projects', 'list my projects'],
  ['skills', 'show my skills'],
  ['certificates', 'list certificates'],
  ['contact', 'social + contact links'],
  ['open <name>', 'open a window: about, projects, images, videos ...'],
  ['open <account>', 'open github, linkedin, tryhackme ...'],
  ['history', 'command history'],
  ['clear', 'clear the screen'],
  ['exit', 'close this terminal'],
  ['poweroff', 'shut down the system'],
  ['reboot', 'restart the system'],
]

function neofetch(content, startedAt) {
  const logo = [
    '      .;ccc;.      ',
    '   .:oxkkkkxo:.    ',
    '  ;kK0xl;;lx0Kk;   ',
    ' .0Xo.      .oX0.  ',
    ' :Xk   .;;.   kX:  ',
    ' .0Xo.      .oX0.  ',
    '  ;kK0xl;;lx0Kk;   ',
    '   .:oxkkkkxo:.    ',
    '      .;ccc;.      ',
  ]
  const secs = Math.floor((Date.now() - startedAt) / 1000)
  const uptime = secs < 60 ? `${secs} secs` : `${Math.floor(secs / 60)} mins, ${secs % 60} secs`
  const kv = (k, v) => [T(k + ': ', 'c-blue bold'), v]
  const info = [
    [T(`${content.profile.handle}@${content.profile.host}`, 'c-green bold')],
    [T('-----------', 'c-dim')],
    kv('OS', 'Kali GNU/Linux Rolling x86_64'),
    kv('Host', 'Portfolio v3.0 (React + Vite)'),
    kv('Role', 'Cyber Security & Software Engineer'),
    kv('Education', 'B.Tech CSE (Cyber Security), IEM Kolkata'),
    kv('Languages', 'Python, C, Java, JavaScript'),
    kv('Shell', 'zsh 5.9'),
    kv('Uptime', uptime),
  ]
  return logo.map((l, i) => [T(l, 'c-blue'), ...(info[i] || [])])
}

function lsLines(node, flags, handle) {
  const all = flags.includes('a')
  const long = flags.includes('l')
  const names = Object.keys(node.children).filter((n) => all || !n.startsWith('.')).sort()
  if (all) names.unshift('.', '..')
  const seg = (n) => {
    const child = node.children[n]
    const isDir = !child || child.type === 'dir'
    return T(isDir ? n + '/' : n, isDir ? 'c-blue bold' : n.startsWith('.') ? 'c-dim' : '')
  }
  if (long) {
    return names.map((n) => {
      const child = node.children[n]
      const isDir = !child || child.type === 'dir'
      const size = isDir ? 4096 : child.lines.length * 64
      return [T(`${isDir ? 'drwxr-xr-x' : '-rw-r--r--'} ${handle} ${handle} ${String(size).padStart(5)} Dec 12 `, 'c-dim'), seg(n)]
    })
  }
  const row = []
  names.forEach((n) => { row.push(seg(n), '   ') })
  return [row]
}

function treeLines(node, prefix = '') {
  const names = Object.keys(node.children).filter((n) => !n.startsWith('.')).sort()
  return names.flatMap((n, i) => {
    const last = i === names.length - 1
    const child = node.children[n]
    const line = [T(prefix + (last ? '└── ' : '├── '), 'c-dim'), T(n, child.type === 'dir' ? 'c-blue bold' : '')]
    return [line, ...(child.type === 'dir' ? treeLines(child, prefix + (last ? '    ' : '│   ')) : [])]
  })
}

// ---------- main executor ----------
// Return: { out, cwd?, clear?, app?, url?, exit?, auth? }
export function execute(raw, { cwd, history, startedAt, content, isRoot }) {
  const input = raw.trim()
  if (!input) return { out: [] }
  const fs = buildFs(content)
  const handle = isRoot ? 'root' : content.profile.handle
  const [cmd, ...args] = input.split(/\s+/)
  const flags = args.filter((a) => a.startsWith('-')).join('').replace(/-/g, '')
  const rest = args.filter((a) => !a.startsWith('-'))
  const readFile = (arg) => {
    const r = resolve(fs, cwd, arg)
    if (!r) return [`cat: ${arg}: No such file or directory`]
    if (r.node.type === 'dir') return [`cat: ${arg}: Is a directory`]
    return [...r.node.lines, '']
  }

  // root login: `sudo su`, `sudo -i`, `su`, `su -` ...
  const wantsRoot = (cmd === 'su') || (cmd === 'sudo' && ['su', '-i', '-s'].includes(args[0]))
  if (wantsRoot) return isRoot ? { out: [] } : { out: [], auth: true }

  // poweroff / shutdown / halt / reboot (sudo diye-o)
  const sys = cmd === 'sudo' ? args[0] : cmd
  if (['poweroff', 'shutdown', 'halt'].includes(sys)) return { out: [[T('Shutting down...', 'c-yellow')]], power: true }
  if (sys === 'reboot') return { out: [[T('Rebooting...', 'c-yellow')]], reboot: true }

  switch (cmd) {
    case 'help':
      return {
        out: [
          [T('Available commands:', 'c-white bold')],
          ...HELP.map(([c, d]) => [T('  ' + c.padEnd(18), 'c-green'), T(d, 'c-dim')]),
          ...(isRoot ? [[T('  ' + 'admin-panel'.padEnd(18), 'c-red'), T('open the admin panel (root only)', 'c-dim')]] : []),
          '',
        ],
      }
    case 'clear':
      return { out: [], clear: true }
    case 'exit':
    case 'logout':
      return { out: [], exit: true }
    case 'admin-panel':
    case 'admin':
      if (!isRoot) break // non-root: "command not found"
      return { out: [], app: { type: 'admin', props: {} } }
    case 'pwd':
      return { out: [isRoot ? '/root' + (cwd.length ? '/' + cwd.join('/') : '') : `/home/${handle}${cwd.length ? '/' + cwd.join('/') : ''}`] }
    case 'whoami':
      return { out: [handle] }
    case 'hostname':
      return { out: [content.profile.host] }
    case 'uname':
      return { out: [flags.includes('a') ? 'Linux kali 6.12.13-amd64 #1 SMP PREEMPT_DYNAMIC Kali 6.12.13-1kali1 x86_64 GNU/Linux' : 'Linux'] }
    case 'date':
      return { out: [new Date().toString()] }
    case 'echo':
      return { out: [args.join(' ').replace(/\$USER/g, handle).replace(/\$HOME/g, isRoot ? '/root' : `/home/${handle}`)] }
    case 'history':
      return { out: history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`) }
    case 'neofetch':
      return { out: [...neofetch(content, startedAt), ''] }
    case 'ls': {
      const r = resolve(fs, cwd, rest[0] || '')
      if (!r) return { out: [`ls: cannot access '${rest[0]}': No such file or directory`] }
      if (r.node.type === 'file') return { out: [rest[0]] }
      return { out: lsLines(r.node, flags, handle) }
    }
    case 'cd': {
      if (!rest[0]) return { out: [], cwd: [] }
      const r = resolve(fs, cwd, rest[0])
      if (!r) return { out: [`cd: no such file or directory: ${rest[0]}`] }
      if (r.node.type !== 'dir') return { out: [`cd: not a directory: ${rest[0]}`] }
      return { out: [], cwd: r.parts }
    }
    case 'cat':
      if (!rest.length) return { out: ['cat: missing file operand (try: cat about.txt)'] }
      return { out: rest.flatMap(readFile) }
    case 'tree': {
      const r = resolve(fs, cwd, rest[0] || '')
      if (!r || r.node.type !== 'dir') return { out: [`tree: ${rest[0] || ''}: not a directory`] }
      return { out: [[T('.', 'c-blue bold')], ...treeLines(r.node), ''] }
    }
    case 'projects': {
      const slugs = projectEntries(content)
      return { out: [...slugs.map((p) => [T('  ' + p.slug.padEnd(28), 'c-green'), T(p.title, 'c-dim')]), '', [T('Tip: open projects  |  cd projects && cat <name>.txt', 'c-dim')], ''] }
    }
    case 'skills':
      return { out: skillLines(content) }
    case 'certificates':
    case 'certs':
      return { out: content.certificates.flatMap((c) => [[T(c.issuer, 'c-green bold')], ...c.items.map((it) => '  - ' + it.name), '']) }
    case 'contact':
    case 'socials':
      return { out: [...accountLines(content), ''] }
    case 'open': {
      const target = (rest[0] || '').toLowerCase()
      const apps = appTargets(content)
      const accts = accountMap(content)
      if (!target) return { out: ['usage: open <name>', [T('windows : ', 'c-dim'), Object.keys(apps).join(', ')], [T('accounts: ', 'c-dim'), Object.keys(accts).join(', ')]] }
      if (apps[target]) return { out: [[T(`Opening ${target}...`, 'c-dim')]], app: { type: apps[target][0], props: apps[target][1] } }
      if (accts[target]) return { out: [[T(`Opening ${target} in a new tab...`, 'c-dim')]], url: accts[target] }
      return { out: [`open: '${rest[0]}' not found. Try: ${openNames(content).slice(0, 8).join(', ')} ...`] }
    }
    case 'sudo':
      return { out: [`${handle} is not in the sudoers file. This incident will be reported.`] }
    default:
  }
  return { out: [`zsh: command not found: ${cmd}`] }
}

// ---------- Tab autocomplete ----------
const commonPrefix = (arr) => arr.reduce((p, s) => { let i = 0; while (i < p.length && p[i] === s[i]) i++; return p.slice(0, i) })

export function complete(input, cwd, content, isRoot) {
  const fs = buildFs(content)
  const endsWithSpace = /\s$/.test(input)
  const tokens = input.split(/\s+/).filter(Boolean)
  const isFirst = tokens.length === 0 || (tokens.length === 1 && !endsWithSpace)
  const word = endsWithSpace ? '' : tokens[tokens.length - 1] || ''
  const head = input.slice(0, input.length - word.length)

  let candidates
  if (isFirst) {
    candidates = [...BASE_COMMANDS, ...(isRoot ? ['admin-panel'] : [])].filter((c) => c.startsWith(word))
  } else if (tokens[0] === 'open') {
    candidates = openNames(content).filter((c) => c.startsWith(word))
  } else {
    const slash = word.lastIndexOf('/')
    const dirPart = slash >= 0 ? word.slice(0, slash + 1) : ''
    const base = word.slice(slash + 1)
    const r = resolve(fs, cwd, dirPart || '.')
    if (!r || r.node.type !== 'dir') return { value: input, options: [] }
    candidates = Object.keys(r.node.children)
      .filter((n) => n.startsWith(base) && (base.startsWith('.') || !n.startsWith('.')))
      .map((n) => dirPart + n + (r.node.children[n].type === 'dir' ? '/' : ''))
  }
  if (!candidates.length) return { value: input, options: [] }
  if (candidates.length === 1) return { value: head + candidates[0] + (candidates[0].endsWith('/') ? '' : ' '), options: [] }
  const prefix = commonPrefix(candidates)
  return { value: head + prefix, options: prefix.length > word.length ? [] : candidates }
}
