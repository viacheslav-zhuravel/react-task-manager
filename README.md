# React Task Manager

Pet project for learning React stack.  
A simple task manager built with **React + TypeScript + pnpm**.  
This app allows users to manage their daily tasks: create, edit, delete.

## Git Branching Strategy
- **master** → stable code  
- **develop** → active development  
- **feature/*** → new features (from `develop`)  

New features are developed in separate `feature/*` branches created from `develop`. Once a feature is ready, a Pull Request is created to merge it into `develop`. After a few features are completed and tested, `develop` is merged into `master`.

## Setup
```bash
pnpm install
pnpm dev
