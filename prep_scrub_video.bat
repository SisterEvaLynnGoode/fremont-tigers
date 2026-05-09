@echo off
REM ============================================================
REM  prep_scrub_video.bat
REM  Converts the Higgsfield-generated MP4 into the three files
REM  the scroll-scrub hero needs, then drops them into public/hero/
REM
REM  USAGE:
REM    prep_scrub_video.bat <path-to-source.mp4>
REM
REM  REQUIRES: ffmpeg in PATH
REM    Download: https://ffmpeg.org/download.html  (add bin/ to PATH)
REM ============================================================

setlocal enabledelayedexpansion

IF "%~1"=="" (
  echo Usage: prep_scrub_video.bat ^<path-to-source.mp4^>
  echo Example: prep_scrub_video.bat %USERPROFILE%\Downloads\fremont_hero.mp4
  exit /b 1
)

SET "INPUT=%~1"
SET "OUTDIR=%~dp0public\hero"

IF NOT EXIST "%INPUT%" (
  echo ERROR: File not found: %INPUT%
  exit /b 1
)

IF NOT EXIST "%OUTDIR%" mkdir "%OUTDIR%"

echo.
echo [1/3] Remuxing to H.264 MP4 (scrub-optimised keyframes every 1s)...
ffmpeg -y -i "%INPUT%" ^
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" ^
  -c:v libx264 -preset slow -crf 18 -g 24 -keyint_min 24 ^
  -an ^
  "%OUTDIR%\fremont_scrub.mp4"
IF ERRORLEVEL 1 ( echo MP4 conversion FAILED & exit /b 1 )

echo.
echo [2/3] Encoding to VP9 WebM (smaller, faster seek)...
ffmpeg -y -i "%INPUT%" ^
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" ^
  -c:v libvpx-vp9 -crf 28 -b:v 0 -deadline best -cpu-used 2 ^
  -g 24 ^
  -an ^
  "%OUTDIR%\fremont_scrub.webm"
IF ERRORLEVEL 1 ( echo WebM conversion FAILED & exit /b 1 )

echo.
echo [3/3] Extracting first frame as poster JPG...
ffmpeg -y -i "%INPUT%" -vframes 1 -q:v 2 "%OUTDIR%\fremont_poster.jpg"
IF ERRORLEVEL 1 ( echo Poster extraction FAILED & exit /b 1 )

echo.
echo ============================================================
echo  Done! Files written to: %OUTDIR%
dir "%OUTDIR%"
echo.
echo  NEXT STEP: In content/copy.ts, set HERO_VIDEO_AVAILABLE = true
echo ============================================================
