---
aliases: 
created: 2023.11.11 11:01
updated: 2024.07.23 11:20
tags: [note, hint, tools, tmux]
---

# Tmux hints

bind-key C-a last-window

bind-key q kill-pane

bind-key qq kill-session

split-window [-bdhvP] [-c start-directory] [-l size | -p percentage] [-t target-pane] [shell-command] [-F format]

# resize only clients connected to the window. Not session

setw -g aggressive-resize on

# ##############################################################

## Global settings

 #

### Switch the prefix to Ctrl-a since Ctrl-b interferes with Vim

set -g prefix C-a

unbind C-b

### Change the default input delay in order to improve Vim performance

set -sg escape-time 1

### Number windows and panes starting at 1 so that we can jump to them easier

set -g base-index 1

set -g pane-base-index 1

### vi mode

set -g mode-keys vi

set -g status-keys vi

### 256-color mode

set -g default-terminal "screen-256color"

## Key bindings

### Reload .tmux.conf with "r"

bind r source-file ~/.tmux.conf \; display "Reloaded!"

bind-key C-a last-window

bind-key Q kill-pane

bind-key QQ kill-session

### Split windows with a more visual set of characters

bind | split-window -h

bind - split-window -v

### Select panes with vi-style movement commands

bind h select-pane -L

bind j select-pane -D

bind k select-pane -U

bind l select-pane -R

### Resize panes with vi-style movement commands

bind -r H resize-pane -L 5

bind -r J resize-pane -D 5

bind -r K resize-pane -U 5

bind -r L resize-pane -R 5

> [!INFO] See
> [hints](hints.md)
> [tools](tools.md)
