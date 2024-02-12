---
created: 2023.11.11 11:01
updated: 2024.01.31 08:29
---

#note #hint #git #vim

# Fugitive

- **:Gstatus**
    - **Press '-'** on a filename to stage/unstage it
    - **Press CR** to open file in a split
    - **Press C** to commit

- **:Gdiff** - show diff with a staged version
    - **:Gwrite** in a working copy - stage it
    - **:Gwrite** in a staged copy revert to it.
    - **:Gread** - opposite to Gwrite
    - **:Gremove**
    - **:Gmove** WHERE - move current buffer to WHERE
    - **:Gblame**
    - **:Glog -NUMBER** % - load NUMBER versions of a file into a quickfix window
    - **:Glog -NUMBER** -- % - load NUMBER commit objects into a quickfix window
    - **Ggrep**
- **:Gvdiffsplit!** - open 3 way diff mode


> [!INFO] See
> [[Hints]]
