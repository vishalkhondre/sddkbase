---
title: "SOP: Writing a Project Constitution"
summary: "Step-by-step procedure for creating and maintaining a project constitution file."
tags: ["constitution", "sop", "best-practices"]
roles: ["architect", "engineering-manager", "developer"]
tools: ["speckit"]
contentType: "sop"
status: "published"
lastUpdated: "2026-03-18"
author: "Vishal"
featured: false
journeyStage: "standards"
---

## Purpose

This SOP defines the process for creating, reviewing, and amending a project constitution using GitHub SpecKit.

## Procedure

### Step 1: Identify Core Principles

Gather input from the team on non-negotiable development principles:
- Code quality standards
- Testing requirements
- Performance expectations
- Deployment constraints

### Step 2: Draft the Constitution

Use the `/speckit.constitution` command to generate a constitution from your principles.

### Step 3: Review and Ratify

- Share the draft with the team
- Allow a 3-business-day review period
- Incorporate feedback
- Ratify with project lead approval

### Step 4: Maintain

- Version using semantic versioning
- Amend through the documented amendment procedure
- Re-check compliance at each sprint boundary
