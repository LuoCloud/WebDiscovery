#!/bin/bash

if [ "$#" -eq 0 ]; then
  echo "No argument supplied."
fi

if [ "$#" -gt 3 ]; then
  echo "$1"
  echo "$2"
  echo "$3"  
  exit 1
fi

for arg in "$@"; do
     echo "$arg"
done

