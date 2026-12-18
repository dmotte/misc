#!/bin/bash

set -e

echo 'Checking Raspberry Pi Imager (rpi-imager) version'

text=$(rpi-imager --version 2>&1)
v_local=$(echo "$text" | sed -En 's/^Raspberry Pi Imager v(.+)$/\1/p')

# The Raspberry Pi Imager team uses GitHub releases just as an "early
# rollout stage" (see https://github.com/raspberrypi/rpi-imager/issues/1813),
# so we cannot use the GitHub API to fetch the latest version
text=$(curl -fsS https://downloads.raspberrypi.com/os_list_imagingutility_v4.json)
v_latest=$(echo "$text" | sed -En 's/^    "latest_version": "([^"]+)",$/\1/p')

if [ "$v_local" = "$v_latest" ]
    then echo "OK ($v_local)"
    else echo "ERROR: local is $v_local but latest is $v_latest" >&2; exit 1
fi
