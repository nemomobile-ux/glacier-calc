# Runs the application with the steps of steps/glacier-calc.steps and saves the pictures in build/screenshots
add_test(NAME ui_steps COMMAND glacier-calc)
set_tests_properties(ui_steps PROPERTIES
	TIMEOUT 120
	ENVIRONMENT "QT_QPA_PLATFORM=offscreen;GLACIER_TEST_STEPS=${CMAKE_CURRENT_SOURCE_DIR}/steps/glacier-calc.steps;GLACIER_TEST_DIR=${CMAKE_BINARY_DIR}/screenshots")

# The same in the Czech locale, which writes the decimal comma
add_test(NAME ui_steps_cs COMMAND glacier-calc)
set_tests_properties(ui_steps_cs PROPERTIES
	TIMEOUT 120
	ENVIRONMENT "QT_QPA_PLATFORM=offscreen;LC_ALL=cs_CZ.UTF-8;LANG=cs_CZ.UTF-8;GLACIER_TEST_STEPS=${CMAKE_CURRENT_SOURCE_DIR}/steps/glacier-calc-cs.steps;GLACIER_TEST_DIR=${CMAKE_BINARY_DIR}/screenshots")
