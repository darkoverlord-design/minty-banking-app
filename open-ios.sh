#!/bin/bash
echo "Opening iOS Simulator..."
echo "i" | nc localhost 8081 2>/dev/null || echo "Sending 'i' command to Expo..."