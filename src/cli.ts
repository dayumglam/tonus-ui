#!/usr/bin/env node
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline/promises'
import { fileURLToPath } from 'node:url'

type Scope = 'global' | 'project'
type Command = 'install' | 'list' | 'uninstall'
type AgentId = 'antigravity' | 'codex' | 'claude' | 'cursor' | 'gemini' | 'opencode'

interface AgentDef {
  id: AgentId
  label: string
  projectDir: string
  globalDir: string
  configRoot: string
}

interface PackageManifest {
  version: string
}

interface CliOptions {
  command: Command
  scope: Scope | null
  agents: string[] | null
  yes: boolean
  json: boolean
  help: boolean
  version: boolean
}

interface ResolvedTarget {
  root: string
  dest: string
  agents: AgentDef[]
}

interface TargetStatus {
  scope: Scope
  agents: string[]
  path: string
  installed: boolean
  version: string | null
}

interface StatusReport {
  skill: string
  packageVersion: string
  global: TargetStatus[]
  project: TargetStatus[]
  antigravityPlugin: {
    path: string
    installed: boolean
  }
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const SKILL_NAME = 'ux-copywriting'
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8')) as PackageManifest
const VERSION = PKG.version

const AGENTS: readonly AgentDef[] = [
  { id: 'antigravity', label: 'Antigravity', projectDir: '.agents/skills', globalDir: '.gemini/config/skills', configRoot: '.gemini' },
  { id: 'codex', label: 'Codex', projectDir: '.codex/skills', globalDir: '.agents/skills', configRoot: '.codex' },
  { id: 'claude', label: 'Claude Code', projectDir: '.claude/skills', globalDir: '.claude/skills', configRoot: '.claude' },
  { id: 'cursor', label: 'Cursor', projectDir: '.cursor/skills', globalDir: '.cursor/skills', configRoot: '.cursor' },
  { id: 'gemini', label: 'Gemini CLI', projectDir: '.gemini/skills', globalDir: '.gemini/skills', configRoot: '.gemini' },
  { id: 'opencode', label: 'OpenCode', projectDir: '.opencode/skills', globalDir: '.config/opencode/skills', configRoot: '.config/opencode' },
]

function skillSourceDir(): string {
  const dir = path.join(ROOT_DIR, 'skills', SKILL_NAME)
  if (!fs.existsSync(path.join(dir, 'SKILL.md'))) {
    throw new Error(`Bundled skill not found at ${dir}`)
  }
  return dir
}

function resolveBase(scope: Scope): string {
  return scope === 'global' ? os.homedir() : process.cwd()
}

function agentSkillRoot(agent: AgentDef, scope: Scope): string {
  const rel = scope === 'global' ? agent.globalDir : agent.projectDir
  return path.join(resolveBase(scope), rel)
}

function installedSkillVersion(skillRoot: string): string | null {
  const skillDir = path.join(skillRoot, SKILL_NAME)
  if (!fs.existsSync(path.join(skillDir, 'SKILL.md'))) return null
  const versionFile = path.join(skillDir, 'VERSION')
  return fs.existsSync(versionFile) ? fs.readFileSync(versionFile, 'utf8').trim() : 'unversioned'
}

function detectGlobalAgents(): AgentId[] {
  const home = os.homedir()
  const detected = AGENTS.filter((agent) => {
    const globalRoot = agentSkillRoot(agent, 'global')
    return fs.existsSync(globalRoot) || fs.existsSync(path.join(home, agent.configRoot))
  }).map((a) => a.id)

  if (!detected.includes('antigravity')) detected.unshift('antigravity')
  if (!detected.includes('codex')) detected.push('codex')
  return [...new Set(detected)]
}

function splitAgentList(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
}

function parseArgs(argv: string[]): CliOptions {
  const opts: CliOptions = {
    command: 'install',
    scope: null,
    agents: null,
    yes: false,
    json: false,
    help: false,
    version: false,
  }

  const positional: string[] = []
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === undefined) continue
    if (arg === '-h' || arg === '--help') opts.help = true
    else if (arg === '-v' || arg === '--version') opts.version = true
    else if (arg === '-y' || arg === '--yes') opts.yes = true
    else if (arg === '-g' || arg === '--global') opts.scope = 'global'
    else if (arg === '-p' || arg === '--project') opts.scope = 'project'
    else if (arg === '--json') opts.json = true
    else if (arg === '--agent' || arg === '--agents') {
      const value = argv[++i]
      if (!value) throw new Error(`Missing value after ${arg}`)
      opts.agents = splitAgentList(value)
    } else if (arg.startsWith('--agent=')) {
      opts.agents = splitAgentList(arg.slice('--agent='.length))
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`)
    } else {
      positional.push(arg.toLowerCase())
    }
  }

  const first = positional[0]
  if (first !== undefined) {
    if (first === 'ls' || first === 'status' || first === 'list') opts.command = 'list'
    else if (first === 'install' || first === 'add' || first === 'update') opts.command = 'install'
    else if (first === 'uninstall' || first === 'remove' || first === 'rm') opts.command = 'uninstall'
    else if (first === 'help') opts.help = true
    else throw new Error(`Unknown command: ${first}`)
  }

  return opts
}

function isAgentId(value: string): value is AgentId {
  return AGENTS.some((a) => a.id === value)
}

function resolveAgents(requestedIds: string[] | null): AgentId[] {
  if (!requestedIds || requestedIds.length === 0) return detectGlobalAgents()
  if (requestedIds.includes('all')) return AGENTS.map((a) => a.id)

  const invalid = requestedIds.filter((id) => !isAgentId(id))
  if (invalid.length > 0) {
    const valid = AGENTS.map((a) => a.id).join(', ')
    throw new Error(`Unknown agent(s): ${invalid.join(', ')}. Valid: ${valid}, all`)
  }
  return [...new Set(requestedIds.filter(isAgentId))]
}

function dedupeTargets(agentIds: readonly AgentId[], scope: Scope): ResolvedTarget[] {
  const byPath = new Map<string, ResolvedTarget>()
  for (const agent of AGENTS.filter((a) => agentIds.includes(a.id))) {
    const root = path.resolve(agentSkillRoot(agent, scope))
    const existing = byPath.get(root)
    if (existing) existing.agents.push(agent)
    else byPath.set(root, { root, dest: path.join(root, SKILL_NAME), agents: [agent] })
  }
  return [...byPath.values()]
}

function buildStatusReport(): StatusReport {
  const allIds = AGENTS.map((a) => a.id)
  const mapScope = (scope: Scope): TargetStatus[] =>
    dedupeTargets(allIds, scope).map((target) => {
      const version = installedSkillVersion(target.root)
      return {
        scope,
        agents: target.agents.map((a) => a.label),
        path: target.dest,
        installed: version !== null,
        version,
      }
    })

  const pluginDir = path.join(os.homedir(), '.gemini', 'config', 'plugins', SKILL_NAME)
  const pluginInstalled = fs.existsSync(path.join(pluginDir, 'plugin.json'))

  return {
    skill: SKILL_NAME,
    packageVersion: VERSION,
    global: mapScope('global'),
    project: mapScope('project'),
    antigravityPlugin: {
      path: pluginDir,
      installed: pluginInstalled,
    },
  }
}

function printStatusTable(report: StatusReport): void {
  console.log(`${SKILL_NAME} v${report.packageVersion}\n`)

  const printRows = (title: string, rows: TargetStatus[]): void => {
    console.log(title)
    for (const r of rows) {
      const state = r.installed
        ? (r.version === 'unversioned' ? '[installed]' : `[installed v${r.version}]`)
        : '[not installed]'
      console.log(`  ${state.padEnd(20)} ${r.agents.join(', ').padEnd(28)} ${r.path}`)
    }
    console.log('')
  }

  printRows('Global targets:', report.global)
  printRows(`Project targets (${process.cwd()}):`, report.project)

  const pluginState = report.antigravityPlugin.installed ? '[installed]' : '[not installed]'
  console.log('Antigravity plugin (agy plugin list):')
  console.log(`  ${pluginState.padEnd(20)} ${report.antigravityPlugin.path}`)
}

async function promptInteractive(opts: CliOptions): Promise<{ scope: Scope; agentIds: AgentId[] }> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  try {
    let scope: Scope | null = opts.scope
    if (!scope) {
      const answer = (await rl.question('Install scope? [1] Global (recommended)  [2] Current project (1): ')).trim()
      scope = answer === '2' ? 'project' : 'global'
    }

    let agentIds = opts.agents ? resolveAgents(opts.agents) : null
    if (!agentIds) {
      const defaults = detectGlobalAgents()
      console.log('\nAvailable agents:')
      AGENTS.forEach((a, idx) => {
        const mark = defaults.includes(a.id) ? '*' : ' '
        const target = scope === 'global' ? `~/${a.globalDir}` : a.projectDir
        console.log(`  [${idx + 1}] ${mark} ${a.label.padEnd(18)} (${target})`)
      })
      const answer = (
        await rl.question(`Select agents by number/comma, "all", or Enter for detected (* = ${defaults.join(',')}): `)
      )
        .trim()
        .toLowerCase()

      if (!answer) {
        agentIds = defaults
      } else if (answer === 'all') {
        agentIds = AGENTS.map((a) => a.id)
      } else {
        const picked: string[] = []
        for (const token of splitAgentList(answer)) {
          const idx = Number.parseInt(token, 10)
          const matched = Number.isInteger(idx) && idx >= 1 && idx <= AGENTS.length ? AGENTS[idx - 1] : undefined
          picked.push(matched ? matched.id : token)
        }
        agentIds = resolveAgents(picked)
      }
    }

    return { scope, agentIds }
  } finally {
    rl.close()
  }
}

async function runInstall(opts: CliOptions): Promise<void> {
  const interactive = Boolean(process.stdin.isTTY) && !opts.yes && (!opts.scope || !opts.agents)
  const { scope, agentIds } = interactive
    ? await promptInteractive(opts)
    : { scope: opts.scope ?? 'global', agentIds: resolveAgents(opts.agents) }

  const source = skillSourceDir()
  const targets = dedupeTargets(agentIds, scope)

  console.log(`\nInstalling ${SKILL_NAME} v${VERSION} (${scope})...\n`)
  for (const target of targets) {
    const prev = installedSkillVersion(target.root)
    fs.mkdirSync(target.root, { recursive: true })
    fs.cpSync(source, target.dest, { recursive: true, force: true })
    const status = prev ? `updated (${prev} -> ${VERSION})` : `installed (v${VERSION})`
    console.log(`  + ${target.agents.map((a) => a.label).join(', ')}`)
    console.log(`    ${status} -> ${target.dest}`)
  }
  console.log('\nDone. Run "ux-copywriting list" anytime to inspect installed locations.')
}

function runUninstall(opts: CliOptions): void {
  const scope = opts.scope ?? 'global'
  const agentIds = opts.agents ? resolveAgents(opts.agents) : AGENTS.map((a) => a.id)
  const targets = dedupeTargets(agentIds, scope)
  let removed = 0

  for (const target of targets) {
    if (fs.existsSync(target.dest)) {
      fs.rmSync(target.dest, { recursive: true, force: true })
      removed++
      console.log(`  - Removed ${target.dest}`)
    }
  }

  if (removed === 0) {
    console.log(`No ${SKILL_NAME} installation found in ${scope} targets.`)
  }
}

function printHelp(): void {
  console.log(`${SKILL_NAME} v${VERSION} - UX Copywriting & Tone of Voice Skill CLI

Usage:
  ux-copywriting [command] [options]

Commands:
  install     Install or update the ux-copywriting skill (default)
  list        Show installation status across agents and Antigravity plugins (aliases: ls, status)
  uninstall   Remove the ux-copywriting skill from target directories (aliases: remove, rm)

Options:
  -g, --global          Target user home directories (default for non-interactive mode)
  -p, --project         Target current project directory (${process.cwd()})
  --agent <ids>         Comma-separated: antigravity,codex,claude,cursor,gemini,opencode,all
  -y, --yes             Skip interactive prompts and use defaults
  --json                Output JSON (for "list")
  -v, --version         Print version
  -h, --help            Show help

Examples:
  npx github:dayumglam/UX-Copy-Skill-
  npx ux-copywriting install --global --agent antigravity,codex -y
  npx ux-copywriting list
  agy plugin install https://github.com/dayumglam/UX-Copy-Skill-`)
}

async function main(): Promise<void> {
  const opts = parseArgs(process.argv.slice(2))
  if (opts.help) {
    printHelp()
    return
  }
  if (opts.version) {
    console.log(`${SKILL_NAME} v${VERSION}`)
    return
  }
  if (opts.command === 'list') {
    const report = buildStatusReport()
    if (opts.json) console.log(JSON.stringify(report, null, 2))
    else printStatusTable(report)
    return
  }
  if (opts.command === 'uninstall') {
    runUninstall(opts)
    return
  }
  await runInstall(opts)
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err)
  console.error(`Error: ${message}`)
  process.exit(1)
})
