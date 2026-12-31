set(SRC main.cpp)

qt_add_resources(RESOURCES qml/glacier-calc.qrc)

add_executable(glacier-calc ${SRC} ${RESOURCES})
target_link_libraries(glacier-calc
	Qt6::Core
	Qt6::Gui
	Glacier::App)

# Make the application boostable: booster-nemo dlopen()s the binary and
# jumps to the exported main(). The flags come from the qt6-boostable
# pkg-config shipped with mapplauncherd-qt6.
find_package(PkgConfig REQUIRED)
pkg_check_modules(QT6_BOOSTABLE qt6-boostable)
if(QT6_BOOSTABLE_FOUND)
	target_compile_options(glacier-calc PRIVATE ${QT6_BOOSTABLE_CFLAGS})
	target_link_options(glacier-calc PRIVATE ${QT6_BOOSTABLE_LDFLAGS_OTHER})

	# glibc >= 2.29 refuses to dlopen() executables (DF_1_PIE flag), so
	# the flag must be cleared after linking. The binary remains a fully
	# valid position independent executable for direct launching.
	# (SailfishOS instead carries a glibc patch reverting the refusal.)
	find_program(CLEARPIE_EXE NAMES clearpie)
	if(CLEARPIE_EXE)
		add_custom_command(TARGET glacier-calc POST_BUILD
			COMMAND ${CLEARPIE_EXE} $<TARGET_FILE:glacier-calc>
			COMMENT "clearpie: making the binary dlopen()-able for boosters")
	else()
		message(WARNING "clearpie not found: the booster will fall back to exec")
	endif()
endif()

install(TARGETS glacier-calc RUNTIME
	DESTINATION ${CMAKE_INSTALL_BINDIR})
