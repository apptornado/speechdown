default:
    just --list

push:
    #!/bin/bash
    set -euxo pipefail
    git worktree add /tmp/gh-pages
    rm -rf /tmp/gh-pages/*
    for dir in claude cursor gemini; do
        cd $dir
        pnpm build
        cp -a build/. /tmp/gh-pages/$dir/
        cd ..
    done
    cp -a website_root/. /tmp/gh-pages/
    # prevent processing that drops sveltekit's _app folder:
    touch /tmp/gh-pages/.nojekyll
    cd /tmp/gh-pages
    git add .
    git commit --amend -m "Site update"
    git push origin gh-pages --force-with-lease
    cd -
    git worktree remove /tmp/gh-pages
