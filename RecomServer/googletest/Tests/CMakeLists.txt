cmake_minimum_required(VERSION 3.14)

project(Netflix_P2)

set(CMAKE_CXX_STANDARD 17)

include(FetchContent)
FetchContent_Declare(
  googletest
  URL https://github.com/google/googletest/archive/03597a01ee50ed33e9dfd640b249b4be3799d395.zip
)

# Make the googletest available in your project
FetchContent_MakeAvailable(googletest)

# Include GTest header files
include_directories(${GTEST_INCLUDE_DIRS})

# Define source files for the test
set(SOURCES
  test.cpp
  ../../src/Managers/application.cpp      # Include application.cpp
  ../../src/Managers/data_manager.cpp     # Include data_manager.cpp
  ../../src/Data_Persistance/File_IO.cpp  # Include File_IO.cpp
  ../../src/Basic_Classes/user.cpp        # Include user.cpp
  ../../src/Basic_Classes/movie.cpp       # Include movie.cpp
  ../../src/Commands/Add.cpp
  ../../src/Commands/Recommend.cpp
  ../../src/Commands/Delete.cpp
  ../../src/Commands/Help.cpp
  ../../src/Commands/Post.cpp
  ../../src/Commands/Patch.cpp
  ../../src/IO/console.cpp
  # ../../src/IO/server.cpp
  ../../src/Utilities/utilities.cpp  
  ../../src/Exceptions/BadRequestException.cpp
  ../../src/Exceptions/NotFoundException.cpp
  ../../src/Exceptions/ConnectionClosedException.cpp
  ../../src/Exceptions/InvalidInputException.cpp
  ../../src/Exceptions/FileSystemException.cpp
)


# Define the test executable
add_executable(runTests ${SOURCES})

# If source files are in a different directory, include them like this:
# add_executable(runTests test.cpp relative/path/to/Movie.cpp relative/path/to/User.cpp)

# can ignore if test.cpp is compiling and got relative pathes to headers
# Include the header file directory if not in the same directory
# include_directories(${CMAKE_CURRENT_SOURCE_DIR}/relative/path/to/headers)

# Include directories for gtest and gmock
# target_include_directories(runTests PRIVATE ${gtest_SOURCE_DIR}/include)

# Link the test executable with GTest and pthread
target_link_libraries(runTests gtest_main pthread)
