#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { spawnSync } from 'child_process';

const SCRATCH_DIR = path.join(os.homedir(), '.scratch');
const DEFAULT_FILE = path.join(SCRATCH_DIR, 'scratch.md');

if (!fs.existsSync(SCRATCH_DIR)) {
  fs.mkdirSync(SCRATCH_DIR, { recursive: true });
}

program
  .name('scratch')
  .description('Quick scratch notes from the command line')
  .version('1.0.0');

// Default: add note or show
program
  .argument('[note...]', 'Note to add')
  .option('-l, --list', 'List all notes')
  .option('-c, --clear', 'Clear all notes')
  .option('-e, --edit', 'Open in editor')
  .option('-f, --file <name>', 'Use named scratch file')
  .action((note, options) => {
    const file = options.file ? path.join(SCRATCH_DIR, `${options.file}.md`) : DEFAULT_FILE;
    
    if (options.clear) {
      clearNotes(file);
    } else if (options.list) {
      listNotes();
    } else if (options.edit) {
      editNotes(file);
    } else if (note && note.length > 0) {
      addNote(file, note.join(' '));
    } else {
      showNotes(file);
    }
  });

function addNote(file, text) {
  const timestamp = new Date().toLocaleString();
  const entry = `\n## ${timestamp}\n${text}\n`;
  
  fs.appendFileSync(file, entry);
  console.log(chalk.green('✓ Note added'));
}

function showNotes(file) {
  if (!fs.existsSync(file)) {
    console.log(chalk.dim('No notes yet. Use: scratch "your note"'));
    return;
  }
  
  const content = fs.readFileSync(file, 'utf-8');
  
  if (!content.trim()) {
    console.log(chalk.dim('Scratch pad is empty.'));
    return;
  }
  
  console.log(chalk.bold('\n📝 Scratch Notes\n'));
  
  // Parse and display notes
  const sections = content.split(/^## /m).filter(Boolean);
  
  for (const section of sections.slice(-10)) { // Show last 10
    const [header, ...lines] = section.split('\n');
    console.log(chalk.cyan(`[${header}]`));
    console.log(lines.join('\n').trim());
    console.log();
  }
  
  if (sections.length > 10) {
    console.log(chalk.dim(`... and ${sections.length - 10} more notes`));
  }
}

function clearNotes(file) {
  if (fs.existsSync(file)) {
    fs.writeFileSync(file, '');
    console.log(chalk.green('✓ Cleared'));
  }
}

function listNotes() {
  const files = fs.readdirSync(SCRATCH_DIR).filter(f => f.endsWith('.md'));
  
  if (files.length === 0) {
    console.log(chalk.dim('No scratch files.'));
    return;
  }
  
  console.log(chalk.bold('\n📂 Scratch Files\n'));
  
  for (const file of files) {
    const filePath = path.join(SCRATCH_DIR, file);
    const stat = fs.statSync(filePath);
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n').filter(l => l.startsWith('## ')).length;
    
    const name = file.replace('.md', '');
    const isDefault = file === 'scratch.md';
    
    console.log(`  ${isDefault ? chalk.cyan('●') : '○'} ${name} ${chalk.dim(`(${lines} note${lines !== 1 ? 's' : ''})`)}`);
  }
  console.log();
}

function editNotes(file) {
  const editor = process.env.EDITOR || 'nano';
  
  // Ensure file exists
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, '# Scratch Notes\n\n');
  }
  
spawnSync(editor, [file], { stdio: 'inherit' });
}

program.parse();
