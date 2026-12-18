# Runs the application with the taps of screenshots.steps and saves the pictures in build/screenshots
add_test(NAME screenshots COMMAND glacier-calc)
set_tests_properties(screenshots PROPERTIES
	TIMEOUT 120
	ENVIRONMENT "QT_QPA_PLATFORM=offscreen;GLACIER_TEST_STEPS=${CMAKE_CURRENT_SOURCE_DIR}/screenshots.steps;GLACIER_TEST_DIR=${CMAKE_BINARY_DIR}/screenshots")
