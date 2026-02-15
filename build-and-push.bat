@echo off
set IMAGE_NAME=newthue-app
set DOCKER_USERNAME=your_username_here

echo Building Docker image...
docker build -t %IMAGE_NAME% .

echo Tagging image...
docker tag %IMAGE_NAME%:latest %DOCKER_USERNAME%/%IMAGE_NAME%:latest

echo Pushing to registry...
docker push %DOCKER_USERNAME%/%IMAGE_NAME%:latest

echo Done!
pause
