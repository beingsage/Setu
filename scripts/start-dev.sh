#!/usr/bin/env bash
# Start frontend and backend in tmux session 'dev'
SESSION=sg-dev
if tmux has-session -t $SESSION 2>/dev/null; then
  echo "Session $SESSION already exists. Attaching..."
  tmux attach -t $SESSION
  exit 0
fi

# create session and windows
tmux new-session -d -s $SESSION -n front "npm run dev"
sleep 0.5
tmux new-window -t $SESSION -n backend "cd server && npm run dev"

echo "Started tmux session '$SESSION' with 'front' and 'backend' windows. Attach with: tmux attach -t $SESSION"
