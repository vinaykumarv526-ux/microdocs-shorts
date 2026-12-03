@echo off
title MicroDocs YT 6-Upload Daily Scheduler
echo ========================================================
echo Running MicroDocs YT 6-Video Daily Upload Batch
echo Time: %date% %time%
echo ========================================================
cd /d "%~dp0"
git pull --rebase origin main
set MAX_UPLOADS_PER_RUN=6
python tools/run_scheduled_job.py
git add queue.json
git commit -m "chore: sync locally scheduled queue [skip ci]" || echo No changes to commit
git push origin main
echo ========================================================
echo Done!
