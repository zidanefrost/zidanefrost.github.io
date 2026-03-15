# Recommended GitHub Project Lineup

This file explains the exact four projects featured on the portfolio page and what each repo should contain.

## 1. ScopeSentry

- Category: Information security
- Repo folder: `projects/scopesentry-recon-pipeline`
- Actual implementation: a Python CLI that reads an authorized URL scope, analyzes fixture data or live HTTP metadata, scores security-header gaps and exposed routes, and writes HTML/JSON reports
- What is already included:
  - `scopesentry.py`
  - `scope.txt`
  - synthetic fixture data
  - generated demo report output
  - a GitHub Pages-friendly project microsite

## 2. PE-Lab

- Category: Information security
- Repo folder: `projects/pe-lab-linux-privesc-playground`
- Actual implementation: a Linux privilege-escalation scenario explorer plus a Python audit-report generator
- What is already included:
  - structured scenario data for SUID, PATH hijack, cron, and capabilities
  - `lab_auditor.py`
  - generated Markdown report output
  - a GitHub Pages-friendly scenario explorer

## 3. ClinicLM Sandbox

- Category: Software engineering
- Repo folder: `projects/cliniclm-sandbox`
- Actual implementation: a static browser demo using synthetic clinical cases, local reasoning rules, retrieval-style matching, and a Python evaluation script
- What is already included:
  - synthetic case library
  - synthetic evaluation set
  - browser-based interactive demo
  - `evaluate_cases.py`

## 4. GradeFlow RBAC

- Category: Software engineering
- Repo folder: `projects/gradeflow-rbac`
- Actual implementation: a static role-based grading workflow simulator with local persistence and audit logging
- What is already included:
  - student, lecturer, and admin views
  - explicit authorization checks for grade edits
  - audit-log export
  - a GitHub Pages-friendly interactive demo

## Recommended Publishing Order

1. Publish the root portfolio site first so the application has a live homepage URL.
2. Keep all four project folders in the same repo initially so the demos work immediately on GitHub Pages.
3. If you want cleaner public repos later, split each project folder into its own GitHub repository and update the root portfolio links.
