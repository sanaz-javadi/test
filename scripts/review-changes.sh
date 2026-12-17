#!/bin/bash

# Script to review staged changes before commit
# Shows a summary and asks for confirmation

echo "================================"
echo "📋 STAGED CHANGES SUMMARY"
echo "================================"
echo ""

# Show files changed
echo "📝 Files to be committed:"
git diff --cached --name-status
echo ""

# Show statistics
echo "📊 Change statistics:"
git diff --cached --stat
echo ""

# Show detailed changes
echo "🔍 Detailed changes (first 50 lines):"
git diff --cached | head -50
echo ""

# Ask for confirmation
read -p "✅ Proceed with commit? (y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
  echo "❌ Commit cancelled"
  exit 1
fi

echo "✅ Ready to commit!"
exit 0
