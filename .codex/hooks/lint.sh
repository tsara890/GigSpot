#!/usr/bin/env bash

cd "$(git rev-parse --show-toplevel)" || exit 1

git ls-files -m -o --exclude-standard -z |
while IFS= read -r -d '' file; do
    case "$file" in
        frontend/src/*.ts|frontend/src/*.tsx)
            (cd frontend && npx --no-install oxlint "${file#frontend/}") >&2 || exit 2
            ;;
        backend/src/*.ts|backend/src/*.tsx)
            (cd backend && npx --no-install oxlint "${file#backend/}") >&2 || exit 2
            ;;
    esac
done