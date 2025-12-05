#!/bin/bash

# OpenRouter Smart Ask - Example Commands
# Run these to see the intelligent routing system in action

echo "=================================================="
echo "OpenRouter Smart Ask - Example Demonstrations"
echo "=================================================="
echo ""

# Example 1: Simple Math
echo "Example 1: Simple Math Question"
echo "Command: openrouter smart-ask \"What is 2+2?\""
echo "Expected: Fast models (Gemini Flash, Sonnet)"
echo ""
read -p "Press Enter to run..."
openrouter smart-ask "What is 2+2?"
echo ""
echo "=================================================="
echo ""

# Example 2: Coding with Verbose
echo "Example 2: Coding Question (Verbose Mode)"
echo "Command: openrouter smart-ask \"Write a Python function to reverse a string\" --verbose"
echo "Expected: DeepSeek Speciale + Claude/GPT"
echo ""
read -p "Press Enter to run..."
openrouter smart-ask "Write a Python function to reverse a string" --verbose
echo ""
echo "=================================================="
echo ""

# Example 3: Reasoning Task
echo "Example 3: Complex Reasoning"
echo "Command: openrouter smart-ask \"Explain the trolley problem and its ethical implications\" -v"
echo "Expected: Claude Opus + GPT-5.1"
echo ""
read -p "Press Enter to run..."
openrouter smart-ask "Explain the trolley problem and its ethical implications" -v
echo ""
echo "=================================================="
echo ""

# Example 4: Show All Responses
echo "Example 4: Multiple Perspectives (Show All)"
echo "Command: openrouter smart-ask \"What are the pros and cons of microservices?\" --show-all"
echo "Expected: Balanced models, all responses shown"
echo ""
read -p "Press Enter to run..."
openrouter smart-ask "What are the pros and cons of microservices?" --show-all
echo ""
echo "=================================================="
echo ""

# Example 5: Quick Fact
echo "Example 5: Quick Fact Check"
echo "Command: openrouter smart-ask \"Who wrote Romeo and Juliet?\""
echo "Expected: Fast models for simple query"
echo ""
read -p "Press Enter to run..."
openrouter smart-ask "Who wrote Romeo and Juliet?"
echo ""
echo "=================================================="
echo ""

# Example 6: Technical Documentation
echo "Example 6: Technical Question with Full Details"
echo "Command: openrouter smart-ask \"Explain how JWT authentication works\" -v --show-all"
echo "Expected: Technical models, full comparison"
echo ""
read -p "Press Enter to run..."
openrouter smart-ask "Explain how JWT authentication works" -v --show-all
echo ""
echo "=================================================="
echo ""

echo "Examples completed!"
echo ""
echo "Try your own:"
echo "  openrouter smart-ask \"your question here\""
echo "  openrouter smart-ask \"your question\" --verbose"
echo "  openrouter smart-ask \"your question\" --show-all"
echo ""
echo "For help: openrouter smart-ask --help"
echo "=================================================="
