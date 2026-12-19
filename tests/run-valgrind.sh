#!/bin/bash
# Runs the application with the steps of steps/glacier-calc.steps under valgrind memcheck.
# Usage: tests/run-valgrind.sh BUILD_DIR
TESTS=$(dirname "$(realpath "$0")")
# valgrind reports false errors in the code that QRegularExpression generates
export QT_ENABLE_REGEXP_JIT=0
export QT_QPA_PLATFORM=offscreen
export GLACIER_TEST_STEPS="$TESTS/steps/glacier-calc.steps"
export GLACIER_TEST_DIR="$1/screenshots"
exec valgrind -q --error-exitcode=99 --leak-check=no --suppressions="$TESTS/valgrind.supp" "$1/src/glacier-calc"
