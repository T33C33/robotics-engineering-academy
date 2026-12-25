window.REA_UNITS = [
  {
    "objectives": [
      "Explain the CPU, memory, source and executable relationship.",
      "Compile and inspect each translation stage.",
      "Diagnose syntax errors and compare exact program output."
    ],
    "sections": [
      [
        "Mental model",
        "A source file is a description of a computation, not instructions the CPU can directly execute. The compiler driver orchestrates preprocessing, translation to assembly, assembly into an object file, and linking. An operating system loader maps executable segments into memory and transfers control to startup code, which calls main. Registers hold small, fast working values; RAM holds code and data; storage retains files after power-off."
      ],
      [
        "C syntax",
        "The directive #include <stdio.h> makes declarations visible. int main(void) declares a function returning int with no parameters. Braces delimit its body. printf accepts a format string. A semicolon terminates an expression or return statement. The escape sequence \\\\n represents a newline. Return 0 indicates successful termination to the host environment."
      ],
      [
        "Translation laboratory",
        "Run the commands below in WSL. The .i file contains preprocessed source, .s contains assembly text, .o contains encoded instructions plus relocation and symbol information, and the executable links required startup code and libraries. An x86-64 Linux executable normally cannot run directly on an ARM64 Pi; architecture and ABI matter."
      ],
      [
        "Debugging",
        "Create broken.c with a missing semicolon after printf, an incorrect function name print, and a missing semicolon after return. Compile it, record diagnostics, fix one issue at a time in corrected.c, and compare. Use gdb: break main, run, list, next, continue, quit. Do not confuse a compiler warning with a runtime failure."
      ]
    ],
    "lab": "mkdir -p build\ngcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g hello.c -o build/hello\n./build/hello\necho $?\ngcc -E hello.c -o build/hello.i\ngcc -S build/hello.i -o build/hello.s\ngcc -c build/hello.s -o build/hello.o\ngcc build/hello.o -o build/hello\nfile build/hello.o build/hello\nnm build/hello.o",
    "trace": "Predict the exact output of printf(\"Robot \"); printf(\"online\\n\"); printf(\"Mode:\\tSimulation\\n\"); before running it. Explain the difference between a tab and a newline.",
    "task": "First C Program and Compilation Laboratory. Create hello.c, robot_status.c, broken.c, corrected.c, test_robot.sh, README.md and assessment.md. The startup simulator must emit the five specified lines exactly and return zero, with no hardware interaction. Use the demonstrated hello program as a reference, not as the finished project. Record each translation stage and explain the three compiler defects. The deliberately broken file is excluded from normal builds.",
    "starter": "#include <stdio.h>\nint main(void) {\n    /* TODO: emit each required startup line */\n    return 0;\n}",
    "tests": [
      "Strict compilation of hello.c.",
      "Strict compilation of robot_status.c.",
      "Hello output exactly Hello, Robotics Engineer! followed by newline.",
      "Robot exit status 0.",
      "Robot stdout exactly matches the five lines including final newline.",
      "Robot stderr is empty."
    ],
    "questions": [
      [
        "Which stage resolves external symbols?",
        [
          "Preprocessing",
          "Linking",
          "Assembly"
        ],
        1,
        "Linking combines objects and resolves external references."
      ],
      [
        "What does -Werror do?",
        [
          "Treats warnings as errors",
          "Disables warnings",
          "Runs a debugger"
        ],
        0,
        "Warnings become compilation errors."
      ],
      [
        "What does return 0 from main mean?",
        [
          "Successful termination",
          "Print zero",
          "Allocate memory"
        ],
        0,
        "It reports success to the host."
      ],
      [
        "What is a .o file?",
        [
          "Relocatable object",
          "C header",
          "Ordinary executable"
        ],
        0,
        "An object contains code and metadata for linking."
      ],
      [
        "Can an x86-64 executable normally run directly on ARM64?",
        [
          "Yes",
          "No"
        ],
        1,
        "The instruction set and ABI must match or be emulated."
      ]
    ]
  },
  {
    "objectives": [
      "Convert numbers among decimal, binary and hexadecimal.",
      "Explain integer representation and bit masks.",
      "Build and test a simulated status register."
    ],
    "sections": [
      [
        "Place value",
        "Binary uses powers of two. For an eight-bit unsigned word, weights from left to right are 128, 64, 32, 16, 8, 4, 2, 1. To convert 00010101, add the weights of set bits: 16+4+1=21. To convert decimal 21 to binary, repeatedly divide by two and read remainders in reverse. Hexadecimal groups bits into four-bit nibbles: 0001 0101 becomes 0x15. Hex digits A–F mean 10–15."
      ],
      [
        "Storage and range",
        "An octet is eight bits; in C a byte is CHAR_BIT bits, typically eight on WSL and Pi. uint8_t is an optional exact-width unsigned type from stdint.h; when present its range is 0–255. Two's complement eight-bit interpretation of 11111111 is -1, while unsigned interpretation is 255. Representation and type determine meaning. Unsigned conversion to uint8_t reduces modulo 256; signed overflow is undefined, not a reliable wrapping operation."
      ],
      [
        "Masks and operators",
        "A mask selects bits. 1u << k creates a mask for bit k if k is within the width. AND (&) tests or retains bits, OR (|) sets, XOR (^) toggles, and AND with complement (~) clears. Example: 0x15 & 0x10 gives 0x10; compare with zero to get a Boolean. Use parentheses because comparison precedence can surprise you. Logical && differs from bitwise &. Validate shift counts; shifts outside the promoted operand width are undefined."
      ],
      [
        "Embedded representation",
        "A compact status byte can carry simulated power, motor, obstacle, battery, communication and fault flags. A receiver must agree on bit positions, byte order and reserved bits. Integer promotions mean uint8_t often becomes int before arithmetic; explicitly convert the result back where necessary. A software flag is not a physical safety interlock."
      ],
      [
        "Worked practice",
        "Take 0x15 as a starting value. Setting bit 1 produces 0x17; clearing bit 2 produces 0x11; toggling bit 4 produces 0x05. Each operation starts from the original byte. Convert 0xA6 and 173 independently, then use the quiz to check your understanding."
      ]
    ],
    "lab": "mkdir -p build\ngcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g binary_lab.c -o build/binary_lab\n./build/binary_lab",
    "trace": "Start with uint8_t s = 0x15; trace s |= 0x02u; s &= (uint8_t)~0x04u; s ^= 0x10u; predict each intermediate hexadecimal value.",
    "task": "Robot Binary Status Register. Use bits 0 power, 1 motor, 2 obstacle, 3 low battery, 4 communication, 5 emergency stop, 6 sensor fault, 7 reserved. Implement display of all eight binary digits, decimal and hexadecimal, plus set, clear, toggle and test operations. Use separate test cases for independent operations. Reject or report reserved-bit states. Keep everything simulated. Document the chosen interface and compile without warnings.",
    "starter": "#include <stdint.h>\n#include <stdio.h>\nint main(void) {\n    uint8_t status = 0x15;\n    /* TODO: display and manipulate flags */\n    (void)status;\n    return 0;\n}",
    "tests": [
      "0x00 displays 00000000 and all flags clear.",
      "0x15 displays 00010101, decimal 21, and hex 15.",
      "Independent set bit 1: 0x17.",
      "Independent clear bit 2: 0x11.",
      "Independent toggle bit 4: 0x05.",
      "0x7F has all defined flags set.",
      "0x80 is reported as reserved-bit state."
    ],
    "questions": [
      [
        "What is 0x15 in decimal?",
        [
          "15",
          "21",
          "25"
        ],
        1,
        "One hex sixteen plus five equals 21."
      ],
      [
        "Which mask tests bit 5?",
        [
          "0x05",
          "0x20",
          "0x10"
        ],
        1,
        "2 to the power of 5 is 32, or 0x20."
      ],
      [
        "What is (uint8_t)256?",
        [
          "255",
          "0",
          "Undefined"
        ],
        1,
        "Conversion to uint8_t is modulo 256."
      ],
      [
        "Which operator toggles a selected bit?",
        [
          "&",
          "|",
          "^"
        ],
        2,
        "XOR with a set mask toggles the bit."
      ],
      [
        "What is 0xD6 in binary?",
        [
          "11010110",
          "10110110",
          "11011001"
        ],
        0,
        "D is 1101 and 6 is 0110."
      ],
      [
        "Does a software emergency flag guarantee physical safety?",
        [
          "Yes",
          "No"
        ],
        1,
        "Hardware interlocks and system-level validation are needed."
      ]
    ]
  },
  {
    "objectives": [
      "Choose types and units for sensor values.",
      "Understand initialization and storage size.",
      "Avoid incorrect format specifiers and narrowing."
    ],
    "sections": [
      [
        "Types and storage",
        "C distinguishes integer, floating, character and Boolean types. A type specifies permitted operations and representation. int has at least 16 bits; do not assume its exact size. Use limits.h, stdint.h and sizeof. A declaration introduces an identifier; initialization gives an initial value. An uninitialized automatic object must not be read."
      ],
      [
        "Constants and units",
        "Use const for objects not intended to change. Include units in names, such as distance_mm and battery_percent. A variable holding 257 mm is not 257 cm. Convert using floating arithmetic: distance_mm / 10.0. A value of type double is an approximation, not generally an exact decimal."
      ],
      [
        "Conversions",
        "Assignments may convert values. Integer promotions occur before arithmetic. Use explicit range checks before narrowing. A cast is not validation. Format specifiers must match promoted argument types: %d for int, %u for unsigned, %zu for size_t and %f for double in printf."
      ],
      [
        "Debugging",
        "Compile with -Wconversion and -Wformat=2 in addition to strict flags. Compare sizeof results on x86-64 and ARM64 rather than assuming all types have identical sizes."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Wconversion -Wformat=2 -Werror -g sensor_types.c -o build/sensor_types\n./build/sensor_types",
    "trace": "Predict the difference between int a = 257 / 10; and double b = 257 / 10.0; and the value of (uint8_t)300.",
    "task": "Robot Sensor Data Representation. Represent distance in millimetres, battery percentage and a status byte. Display centimetres to two decimal places and report sizeof for each chosen type. Validate the declared ranges before converting values. Use meaningful names and constants.",
    "starter": "#include <stdint.h>\n#include <stdio.h>\nint main(void) {\n    /* TODO: declare, validate and display sensor data */\n    return 0;\n}",
    "tests": [
      "257 mm prints 25.70 cm.",
      "0 mm prints 0.00 cm.",
      "Battery 0 and 100 accepted; 101 rejected.",
      "Status 255 representable; 256 rejected before conversion.",
      "No format warnings."
    ],
    "questions": [
      [
        "Which specifier prints size_t?",
        [
          "%d",
          "%zu",
          "%f"
        ],
        1,
        "sizeof returns size_t."
      ],
      [
        "What is 257 / 10 with integer operands?",
        [
          "25",
          "25.7",
          "26"
        ],
        0,
        "Integer division truncates toward zero."
      ],
      [
        "Does casting automatically validate range?",
        [
          "Yes",
          "No"
        ],
        1,
        "A cast can discard information."
      ],
      [
        "What does sizeof return?",
        [
          "Bits",
          "Bytes in C's sense",
          "Characters printed"
        ],
        1,
        "sizeof measures storage in C bytes."
      ]
    ]
  },
  {
    "objectives": [
      "Apply arithmetic, comparison and logical expressions.",
      "Distinguish grouping from evaluation order.",
      "Calculate ideal differential-drive velocities."
    ],
    "sections": [
      [
        "Arithmetic",
        "C provides +, -, *, / and %. Integer division truncates toward zero and remainder follows the dividend sign. Division by zero is undefined; INT_MIN divided by -1 can also overflow. Floating division uses floating arithmetic when an operand is floating."
      ],
      [
        "Precedence and sequencing",
        "Multiplication binds more tightly than addition. Parentheses express intended grouping. Associativity resolves grouping of equal-precedence operators, not necessarily evaluation order. Avoid expressions such as i++ + ++i, which modify the same object without sequencing."
      ],
      [
        "Robot kinematics",
        "For ideal differential drive with wheel velocities vL and vR and positive track width b, linear velocity is (vL+vR)/2 and angular velocity is (vR-vL)/b. Units must be consistent; angular velocity is rad/s. A four-wheel chassis may violate ideal no-slip assumptions. This is a mathematical simulator."
      ],
      [
        "Numerical checks",
        "Convert before arithmetic when values might exceed integer range. Validate track width and wheel ranges. Test equal wheels, opposite wheels, reverse motion and zero velocity."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g motion.c -o build/motion\n./build/motion",
    "trace": "Evaluate 7/2, 7%2, 7/2.0, and (100+150)/2.0. Explain why i++ + ++i is not a valid tracing question.",
    "task": "Robot Motion Calculator. With wheel speeds between -250 and 250 mm/s and track width 200 mm, calculate simulated linear and angular velocity. Reject invalid speeds and nonpositive track width. Print linear to two decimals and angular to three.",
    "starter": "#include <stdio.h>\nint main(void) {\n    int left = 100, right = 150;\n    double track_mm = 200.0;\n    /* TODO: validate and calculate */\n    (void)left; (void)right; (void)track_mm;\n    return 0;\n}",
    "tests": [
      "100,150 -> 125.00 mm/s, 0.250 rad/s.",
      "100,100 -> 100.00, 0.000.",
      "-100,100 -> 0.00, 1.000.",
      "-100,-100 -> -100.00, 0.000.",
      "Reject 251 or zero track width."
    ],
    "questions": [
      [
        "What is -7/2 in C?",
        [
          "-4",
          "-3",
          "-3.5"
        ],
        1,
        "Integer division truncates toward zero."
      ],
      [
        "What is 7%2?",
        [
          "1",
          "3",
          "0"
        ],
        0,
        "The remainder is 1."
      ],
      [
        "Does precedence define evaluation order?",
        [
          "Always",
          "Not generally"
        ],
        1,
        "Grouping is distinct from sequencing."
      ],
      [
        "Equal wheel speeds yield what angular velocity?",
        [
          "Zero",
          "Their sum",
          "Their average"
        ],
        0,
        "The difference of equal speeds is zero."
      ]
    ]
  },
  {
    "objectives": [
      "Use standard input and output streams.",
      "Validate bounded text input before numeric conversion.",
      "Detect invalid data and report errors."
    ],
    "sections": [
      [
        "Streams",
        "stdin, stdout and stderr are standard streams. printf writes formatted output to stdout; fprintf(stderr,...) reports errors separately. A process exit status signals success or failure. Shell redirection lets tests compare stdout and stderr independently."
      ],
      [
        "Bounded input",
        "fgets reads at most size-1 characters and terminates with a null byte on success. Check its return value. If a required newline is missing, the record may be oversized or incomplete; reject it under this assignment's line protocol. Do not use gets or unchecked scanf."
      ],
      [
        "Conversion protocol",
        "Set errno=0 before strtol. Pass base 10, inspect end pointer to detect missing digits, reject ERANGE, skip permitted trailing whitespace, reject remaining characters and check the allowed numeric range before narrowing. Use isspace with unsigned char conversion. EOF is distinct from a valid zero."
      ],
      [
        "Testing",
        "Exercise malformed text, empty lines, huge numbers, incomplete records and boundaries. A parser must not treat 12abc as a valid reading of 12. The output path must run only after validation succeeds."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g sensor_input.c -o build/sensor_input\nprintf '200\\n' | ./build/sensor_input\nprintf '12abc\\n' | ./build/sensor_input",
    "trace": "For inputs 200, -1, 5001, 12abc, an empty line and EOF, decide whether a distance in 0..5000 should be accepted.",
    "task": "Robot Sensor Input Validator. Read one newline-terminated decimal distance record using a 64-byte buffer. Accept 0–5000 inclusive; permit surrounding whitespace but no trailing nonwhitespace. On success print Distance: N mm and exit 0; on failure write ERROR: Invalid input to stderr and exit 1 without stdout.",
    "starter": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <ctype.h>\n#include <string.h>\nint main(void) {\n    char line[64];\n    /* TODO: read, validate, convert and print */\n    (void)line;\n    return 0;\n}",
    "tests": [
      "0 and 5000 accepted.",
      "200 with surrounding spaces accepted.",
      "-1, 5001 and 12abc rejected.",
      "Empty input and missing newline rejected.",
      "Oversized record and numeric overflow rejected.",
      "Failure exit 1 and empty stdout."
    ],
    "questions": [
      [
        "What does fgets return on failure?",
        [
          "NULL",
          "0 as a character",
          "A valid string always"
        ],
        0,
        "Check the pointer before reading the buffer."
      ],
      [
        "Why inspect strtol end pointer?",
        [
          "To detect trailing invalid text",
          "To allocate memory",
          "To set the base"
        ],
        0,
        "Conversion can stop before the input ends."
      ],
      [
        "Where should errors go?",
        [
          "stdout only",
          "stderr",
          "A source comment"
        ],
        1,
        "Separating errors helps automation."
      ],
      [
        "When should narrowing happen?",
        [
          "Before validation",
          "After range validation"
        ],
        1,
        "Check representability first."
      ]
    ]
  },
  {
    "objectives": [
      "Use Boolean expressions and ordered branches.",
      "Apply short-circuiting and De Morgan's laws.",
      "Design deterministic simulated robot decisions."
    ],
    "sections": [
      [
        "Truth values",
        "C treats zero as false and nonzero as true. stdbool.h supplies bool, true and false in C17. Logical && and || evaluate left first and may skip the right operand. ! negates a truth value. Bitwise operators manipulate representations instead."
      ],
      [
        "Conditions",
        "if/else if/else selects at most one branch. Independent if statements may all run. Use braces to avoid dangling else and accidental semicolons. C does not support mathematical chained comparisons: write 0 <= x && x <= 250. Assignment = is not equality ==."
      ],
      [
        "Logic and guards",
        "De Morgan: !(A && B) equals !A || !B; !(A || B) equals !A && !B. Enumerate four truth combinations to verify. Short circuit can protect a division or pointer access, but side effects hidden inside conditions make maintenance harder."
      ],
      [
        "Decision priority",
        "For the simulator, check emergency first, invalid data second, obstacle at <=200 mm third, low battery <=15 fourth, then lost link (cached return request or hold), battery <=30 return request, otherwise continue. Earlier branches dominate conflicts. Requests are not actual actuator commands."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g robot_decision.c -o build/robot_decision\n./build/robot_decision",
    "trace": "Predict the selected branch for emergency=true and obstacle=true, then for link=false, cached=false, battery=25 and clear distance.",
    "task": "Robot Decision Engine. Use compile-time simulated inputs emergency, sensor validity, link, cached route, distance and battery. Validate distance 0..5000 and battery 0..100. Emit one decision: STOP_EMERGENCY, STOP_INVALID_DATA, STOP_OBSTACLE, STOP_LOW_BATTERY, RETURN_CACHED_REQUEST, HOLD_LINK, RETURN_REQUEST or CONTINUE_REQUEST in the priority specified above. Record boundary and conflict tests.",
    "starter": "#include <stdbool.h>\n#include <stdio.h>\nint main(void) {\n    bool emergency = false, sensor_valid = true, link = true, cached = false;\n    int distance_mm = 450, battery = 75;\n    /* TODO: ordered decision logic */\n    (void)emergency; (void)sensor_valid; (void)link; (void)cached;\n    (void)distance_mm; (void)battery;\n    return 0;\n}",
    "tests": [
      "Emergency dominates all conflicting conditions.",
      "Invalid sensor or out-of-range data stops.",
      "Distance 200 stops; 201 with otherwise clear inputs continues.",
      "Battery 15 stops; 16 and 30 request return with link; 31 continues.",
      "Lost link with cached route requests return; without cache holds.",
      "Exactly one decision per case."
    ],
    "questions": [
      [
        "What is the correct range expression?",
        [
          "0 <= x <= 250",
          "0 <= x && x <= 250"
        ],
        1,
        "The two comparisons must be joined explicitly."
      ],
      [
        "If false && f() is evaluated, is f called?",
        [
          "Yes",
          "No"
        ],
        1,
        "AND short-circuits when left is false."
      ],
      [
        "Which rule wins when emergency and obstacle are true?",
        [
          "Emergency",
          "Obstacle"
        ],
        0,
        "The specification places emergency first."
      ],
      [
        "What is !(A || B)?",
        [
          "!A || !B",
          "!A && !B"
        ],
        1,
        "De Morgan's law."
      ]
    ]
  },
  {
    "objectives": [
      "Consolidate Days 1–6 without new syntax.",
      "Demonstrate parsing, decisions and numerical reasoning.",
      "Submit independently reproducible evidence."
    ],
    "sections": [
      [
        "Assessment format",
        "Use 90 minutes. Allocate 20 minutes to theory, 10 to tracing, 15 to debugging, 35 to implementation and 10 to tests and documentation. Review translation stages, integer representations, expressions, input validation and priority rules before attempting. Do not view quiz feedback until you have committed your answers."
      ],
      [
        "Debugging exercise",
        "Diagnose 0 <= speed <= 250, status & link_mask == 0u, and printf(\"Distance: %d cm\\\\n\", distance_cm) when distance_cm is double. Explain why diagnostics matter and fix each in a separate file. Test speeds -1,0,250,251."
      ],
      [
        "Integrated mission",
        "Read five newline-terminated integers: status byte, distance, battery, left and right wheels. Status bits: 0 controller online, 1 sensor valid, 2 link, 3 cached route, 4 emergency; 5–7 reserved. Validate all records first. Use Day 6 priority, treating reserved or offline flags as invalid data. Only CONTINUE_REQUEST prints velocities using 200 mm track."
      ],
      [
        "Evidence and grading",
        "Theory 25, tracing 15, debugging 15, implementation 35, testing/documentation 10. Mastery target 90. A working binary without tests is incomplete evidence. Keep safety assumptions explicit."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g mission_control.c -o build/mission_control\nprintf '15\\n450\\n75\\n100\\n150\\n' | ./build/mission_control",
    "trace": "Given a=9,b=4, first=a++, second=++b, uint8_t counter=253, then counter=(uint8_t)(counter+6), status=0x0B: trace first, second, counter, and (a+b)/2.0. Explain each.",
    "task": "Week 1 Robot Mission Control assessment. Implement mission_control.c, test_mission.sh and README. Inputs status 0..255, distance 0..5000, battery 0..100, wheel speeds -250..250. Invalid record -> stderr ERROR: Invalid input, exit 1, empty stdout. Valid -> Status: 0xNN, Decision: TOKEN, velocities only if continuing, Mode: SIMULATION. No physical motion.",
    "starter": "#include <stdint.h>\n#include <stdbool.h>\n#include <stdio.h>\n#include <stdlib.h>\n/* TODO: implement bounded integer parser */\nint main(void) {\n    /* TODO: read five records and apply priority */\n    return 0;\n}",
    "tests": [
      "15,450,75,100,150 -> CONTINUE_REQUEST, 125.00 mm/s, 0.250 rad/s.",
      "Emergency bit dominates valid conflicting conditions.",
      "Reserved bits or controller offline -> STOP_INVALID_DATA.",
      "200 vs 201 obstacle boundary.",
      "15,16,30,31 battery boundaries.",
      "Lost link with and without cached route.",
      "Malformed, oversized, missing or out-of-range record -> exit 1, no stdout.",
      "Non-continue decisions never print velocities."
    ],
    "questions": [
      [
        "What happens when unsigned 8-bit conversion receives 259?",
        [
          "3",
          "255",
          "Undefined"
        ],
        0,
        "259 modulo 256 is 3."
      ],
      [
        "Why validate all records before output?",
        [
          "Avoid partial invalid results",
          "Make code longer",
          "Avoid compilation"
        ],
        0,
        "The protocol requires atomic validation before reporting."
      ],
      [
        "What is the correct mask test?",
        [
          "status & mask == 0u",
          "(status & mask) == 0u"
        ],
        1,
        "Parentheses force intended grouping."
      ],
      [
        "What is the ideal angular velocity for wheels 100 and 150, track 200?",
        [
          "0.25",
          "125",
          "50"
        ],
        0,
        "(150-100)/200 = 0.25 rad/s."
      ]
    ]
  },
  {
    "objectives": [
      "Use while, do-while and for correctly.",
      "Maintain counters, invariants and termination conditions.",
      "Build a bounded monitoring loop."
    ],
    "sections": [
      [
        "Loop models",
        "while tests before executing, so zero iterations are possible. do-while tests afterwards and always runs at least once. for groups initialization, condition and update. A zero-based for loop i=0; i<n; ++i visits n indices. Do not put a stray semicolon after the loop header."
      ],
      [
        "Control flow",
        "break exits the innermost loop, continue skips to its next iteration (including the update in for), and return leaves the function. In while, continue can bypass a necessary increment and create an infinite loop. Use signed or otherwise carefully bounded countdown variables."
      ],
      [
        "Invariants",
        "For summing 1..5, before iteration i the sum equals (i-1)*i/2; after adding i it satisfies the next iteration. The decreasing quantity 6-i proves termination. A streaming loop can process n records in O(n) time with O(1) additional space."
      ],
      [
        "Control cycles",
        "A loop can acquire, validate, decide and publish simulated requests. A requested period of 20 ms implies 50 Hz, but a plain loop does not guarantee timing. Operating-system scheduling and I/O introduce jitter. Use bounded tests and timeout when debugging."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g robot_monitor.c -o build/robot_monitor\nprintf '450\\n200\\n-1\\n201\\n0\\n' | timeout 2s ./build/robot_monitor",
    "trace": "Trace sum=0; for(int i=1;i<=7;++i){if(i%2==0)continue; if(i==7)break; sum+=i;} and explain which values contribute.",
    "task": "Robot Monitoring Simulator. Read at most five newline-terminated records. -2 emits STOP_REQUEST and breaks, -1 emits HOLD_INVALID and continues, 0..200 emits STOP_OBSTACLE, 201..5000 emits CLEAR_REQUEST. Other records or premature EOF are invalid; stderr ERROR: Invalid sample, exit 1, no summary. Valid runs print cycle decisions and counts Records, Clear, Obstacle, Unavailable, Stopped. No hardware control.",
    "starter": "#include <stdio.h>\n#include <stdlib.h>\n/* TODO: bounded read_sample helper */\nint main(void) {\n    int records=0, clear=0, obstacle=0, unavailable=0, stopped=0;\n    /* TODO: for loop with break and continue */\n    (void)records; (void)clear; (void)obstacle; (void)unavailable; (void)stopped;\n    return 0;\n}",
    "tests": [
      "450,200,-1,201,0 -> records 5, clear 2, obstacle 2, unavailable 1, stopped 0.",
      "450,-2 -> records 2, clear 1, stopped 1.",
      "-2 alone -> records 1, stopped 1.",
      "Five -1 records -> unavailable 5.",
      "Reject -3, 5001, malformed or incomplete records.",
      "Boundary 0,199,200,201,5000.",
      "Invariant records = clear + obstacle + unavailable + stopped."
    ],
    "questions": [
      [
        "Which loop always runs at least once?",
        [
          "while",
          "do-while",
          "for"
        ],
        1,
        "The condition follows the body."
      ],
      [
        "What does continue do in a for loop?",
        [
          "Exits the function",
          "Executes update then checks condition",
          "Skips update"
        ],
        1,
        "Control proceeds to the iteration expression."
      ],
      [
        "What frequency corresponds to 20 ms?",
        [
          "20 Hz",
          "50 Hz",
          "100 Hz"
        ],
        1,
        "1000/20 = 50."
      ],
      [
        "What is streaming traversal complexity?",
        [
          "O(n) time, O(1) extra space",
          "O(n squared) always"
        ],
        0,
        "Each record is handled once."
      ]
    ]
  },
  {
    "objectives": [
      "Declare, initialize and traverse arrays.",
      "Calculate aggregates and perform linear search.",
      "Detect out-of-bounds access."
    ],
    "sections": [
      [
        "Contiguous storage",
        "An array of N elements stores them consecutively. The first index is zero and the last N-1. sizeof array / sizeof array[0] gives element count only where the actual array type is available, not after decay to a pointer. Out-of-bounds access is undefined, even if a program appears to work."
      ],
      [
        "Traversal",
        "Use size_t for sizes and indices. Initialize min and max from the first validated element when n>0. A sum accumulator must have adequate range. Convert before division to compute a floating mean. Return a sentinel or separate found flag for an absent search result."
      ],
      [
        "Robotics",
        "A group of distance sensors can be evaluated by minimum distance and first obstacle index. An average alone can hide a dangerous close reading. Validate each sample and distinguish unavailable readings from valid zero."
      ],
      [
        "Debugging and complexity",
        "Compile with AddressSanitizer and UndefinedBehaviorSanitizer for local debug runs. Compare loop bounds i<n versus i<=n. A one-pass traversal is Theta(n), and a fixed set of counters requires O(1) additional space."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g -fsanitize=address,undefined sensor_array.c -o build/sensor_array\n./build/sensor_array",
    "trace": "For int a[]={220,240,260}, trace sum, min, max and mean after each iteration. Explain why a[3] is invalid.",
    "task": "Robot Multi-Sensor Data Analysis. Analyze a fixed integer distance array. Validate 0..5000 for each element; report min, max, mean and first index whose distance is <=200, or NONE. Handle an empty logical sample count without division. Use one pass where practical, no hardware.",
    "starter": "#include <stddef.h>\n#include <stdio.h>\nint main(void) {\n    int samples[] = {220,240,260};\n    size_t n = sizeof samples / sizeof samples[0];\n    /* TODO: validate, aggregate and search */\n    (void)n;\n    return 0;\n}",
    "tests": [
      "220,240,260 -> min 220, max 260, mean 240.00, NONE.",
      "450,200,100 -> first obstacle index 1.",
      "Single zero -> min=max=mean=0, obstacle index 0.",
      "All equal readings.",
      "Reject negative or >5000 values.",
      "Empty logical count must not divide by zero."
    ],
    "questions": [
      [
        "Last valid index of a three-element array?",
        [
          "3",
          "2",
          "1"
        ],
        1,
        "Indices start at zero."
      ],
      [
        "Complexity of linear search?",
        [
          "O(log n)",
          "O(n)",
          "O(n squared)"
        ],
        1,
        "Worst case checks every element."
      ],
      [
        "Is a[3] on int a[3] valid?",
        [
          "Yes",
          "No"
        ],
        1,
        "It is one past the last element."
      ],
      [
        "Why is mean distance insufficient for obstacle safety?",
        [
          "It can hide a near obstacle",
          "It is always zero"
        ],
        0,
        "A high average can coexist with a dangerous minimum."
      ]
    ]
  },
  {
    "objectives": [
      "Explain row-major layout and matrix indexing.",
      "Map physical coordinates into a validated grid.",
      "Count occupancy states and inspect neighbours."
    ],
    "sections": [
      [
        "Matrix representation",
        "int matrix[2][3] stores two contiguous rows of three ints. The offset of cell (r,c) is (r*columns+c)*sizeof element. sizeof matrix[0] is the row size. Use %zu for sizes and %p with void* for addresses. Row-first traversal generally improves spatial locality."
      ],
      [
        "Matrix operations",
        "Addition requires matching shapes and adds corresponding elements. Transpose swaps row and column indices and changes an R by C matrix to C by R. Transpose is not the same as inverse."
      ],
      [
        "Grid coordinates",
        "A grid with resolution s maps world coordinates to indices by floor((x-origin_x)/s), floor((y-origin_y)/s). If display rows increase downward but world y increases upward, reverse the row index. Validate bounds before conversion or indexing. Negative values truncate differently under a cast than floor. Halving resolution quadruples the cell count for a fixed two-dimensional area."
      ],
      [
        "Occupancy and neighbours",
        "Use 0 free, 1 occupied, -1 unknown. Unknown must not be treated as free. Four-neighbour offsets N(-1,0), E(0,1), S(1,0), W(0,-1) use signed arithmetic and bounds checks. Report out-of-bounds separately. Counting all cells costs Theta(R*C); four neighbours cost Theta(1)."
      ]
    ],
    "lab": "gcc -std=c17 -Wall -Wextra -Wpedantic -Werror -g -fsanitize=address,undefined grid_analyzer.c -o build/grid_analyzer\n./build/grid_analyzer",
    "trace": "For int a[2][3]={{2,4,6},{8,10,12}}, update a[0][1]+=a[1][0]; a[1][2]=a[0][0]+a[0][2]; trace the matrix and sum values >=8. Assume sizeof(int)=4 for size questions.",
    "task": "Robot Occupancy Grid Analyzer. Validate every map cell before validating query coordinates. Map default {{0,1,-1,0},{0,0,1,0},{-1,0,0,1}}; query (1,1). Print counts, cell state, N/E/S/W states and free-neighbour count. Invalid map -> ERROR: Invalid map; invalid query -> ERROR: Invalid position; exit 1, no stdout. Unknown and out-of-bounds are not free. Simulation only.",
    "starter": "#include <stdio.h>\n#define ROWS 3\n#define COLS 4\nint main(void) {\n    int grid[ROWS][COLS]={{0,1,-1,0},{0,0,1,0},{-1,0,0,1}};\n    int row=1,col=1;\n    const int offsets[4][2]={{-1,0},{0,1},{1,0},{0,-1}};\n    /* TODO: validate, count and inspect neighbours */\n    (void)grid; (void)row; (void)col; (void)offsets;\n    return 0;\n}",
    "tests": [
      "Default counts free 7, occupied 3, unknown 2.",
      "At (1,1): FREE, N/E occupied, S/W free, free neighbours 2.",
      "At (0,0): N/W out-of-bounds, E occupied, S free.",
      "At (0,2): UNKNOWN.",
      "Reject row -1 or 3 and column 4.",
      "Reject map values 2 and -2 before producing stdout.",
      "All occupied map -> free count 0."
    ],
    "questions": [
      [
        "Offset in elements for (1,2) in a 3-column matrix?",
        [
          "3",
          "5",
          "6"
        ],
        1,
        "1*3+2=5."
      ],
      [
        "Halving grid resolution changes cell count by?",
        [
          "2x",
          "4x",
          "No change"
        ],
        1,
        "Both dimensions double."
      ],
      [
        "Should unknown cells be treated as free?",
        [
          "Yes",
          "No"
        ],
        1,
        "Unknown is not evidence of traversability."
      ],
      [
        "Full grid scan complexity?",
        [
          "Theta(R*C)",
          "Theta(1)"
        ],
        0,
        "Every cell is inspected."
      ]
    ]
  }
];
