#!/usr/bin/env bash
# ==============================================================================
# Kiwi Engine — GitHub Push Automation Script
# Repository: https://github.com/ankittomarwork1608-coder/kiwi-engin.git
# ==============================================================================

set -e

REPO_URL="github.com/ankittomarwork1608-coder/kiwi-engin.git"
TOKEN_FILE="$(dirname "$0")/GITHUB_TOKEN.txt"

echo "═══════════════════════════════════════════════════════════════"
echo "  🥝 KIWI ENGINE v2.4 — PUSH TO GITHUB"
echo "  Target: https://${REPO_URL}"
echo "═══════════════════════════════════════════════════════════════"

TOKEN=""

# 1. Check if GITHUB_TOKEN.txt exists and has a token
if [ -f "$TOKEN_FILE" ]; then
  FILE_CONTENT=$(grep -v '^#' "$TOKEN_FILE" | tr -d '[:space:]')
  if [ -n "$FILE_CONTENT" ]; then
    TOKEN="$FILE_CONTENT"
    echo "✓ Detected token from GITHUB_TOKEN.txt"
  fi
fi

# 2. If token not in file, prompt the user
if [ -z "$TOKEN" ]; then
  echo ""
  echo "Enter your GitHub Personal Access Token (starts with ghp_):"
  read -r -s TOKEN
  echo ""
fi

if [ -z "$TOKEN" ]; then
  echo "❌ Error: No token provided. Push aborted."
  exit 1
fi

echo "🚀 Pushing branch 'main' to GitHub..."

# Push with authentication token
git push "https://${TOKEN}@${REPO_URL}" main --force

echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "  ✅ SUCCESS: All code successfully pushed to GitHub!"
echo "  View your repo: https://${REPO_URL}"
echo "═══════════════════════════════════════════════════════════════"

# Optional: Clean up token file for security
if [ -f "$TOKEN_FILE" ]; then
  echo "# Paste your GitHub Personal Access Token (starts with ghp_) on the line below and save this file:" > "$TOKEN_FILE"
  echo "🔒 Cleaned up token from GITHUB_TOKEN.txt for security."
fi
