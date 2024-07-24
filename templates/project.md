<%*
  let title = tp.file.title
  let modTitle = title.split(' ').join('-').toLowerCase()
  let aliases = tp.user.permute(tp.file.title.split(' '))
  tp.frontmatter.aliases = [title].map(a => `"${a}"`).join(', ')
  
  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - note
  - project
---
#note #project

# <% tp.file.title %>

## Introduction

### Background
> To solve ‘X’ issue for users or to introduce ‘Y’ feature to the product

### Problem Statement
> The goal of this Epic is to solve ‘X’ issue or introduce ‘Y’ feature that will provide ‘Z’ benefit to our users. We believe that, by solving ‘X’ issue or introducing ‘Y’ feature, we will solve the following issues:

### Desired Outcome
> All users will achieve benefit ‘Z’ by a (unit of measure — %, ratio etc.) when using the new functionality that was introduce by ‘Y’ feature or fixed by solving ‘X’ issue.

### Value to Customer, Business or Other

## Product Requirements
> Users should be able to...

## Design Requirements

## Engineering Requirements

## Feature Impact Table
> Which existing features it is going to impact

## Key Questions & Decisions

> [!INFO] See
> [Projects](projects.md)