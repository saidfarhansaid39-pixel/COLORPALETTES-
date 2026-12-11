@echo off
set NODE_OPTIONS=--max-old-space-size=8192
cd /d "C:\Users\store one\Documents\colorpallete"
node node_modules\next\dist\bin\next dev -p 3000
