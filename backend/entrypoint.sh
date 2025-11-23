#!/bin/bash
set -e

echo "Waiting for database to be ready..."
sleep 10

echo "Running database migrations..."
dotnet ef database update --project .

echo "Starting application..."
exec dotnet backend.dll --urls http://0.0.0.0:5000