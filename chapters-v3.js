window.REA_CHAPTERS = [
  [
    "Day 001: From source code to a running robot program",
    [
      [
        "Before you begin",
        "Open Ubuntu in WSL, not PowerShell. Run uname -m to identify the processor architecture and gcc --version to identify the compiler. If gcc is absent, install build-essential and gdb using apt. Your editor writes plain text, the terminal accepts commands, the shell launches programs, and the compiler translates source. These are separate tools. A file ending in .c is not automatically a valid C program."
      ],
      [
        "Inside a computer",
        "The processor fetches and decodes instructions, performs arithmetic or memory operations, and updates its state. Registers hold immediate working values; RAM contains instructions and data for active processes. Storage holds files persistently. The operating system manages processes and virtual address spaces. On a Pi, Linux provides the same broad abstractions even though the CPU instruction set differs from a typical x86-64 laptop. A compiler targets an instruction set and an application binary interface (ABI), which defines conventions such as argument passing and binary layout."
      ],
      [
        "Anatomy of the first program",
        "The # at the beginning of #include introduces a preprocessing directive, not an ordinary C statement. Angle brackets request a header through the implementation's include search paths. stdio.h declares printf. The function definition int main(void) specifies an integer return value and no parameters. Opening and closing braces delimit a compound statement. The semicolon after printf ends the expression statement. Double quotes delimit a string literal. The backslash-n escape denotes a newline, not two visible characters. The terminating null character of the string is supplied by C and is not printed by printf. Returning zero from main reports successful termination; it does not print zero."
      ],
      [
        "Translation in slow motion",
        "Preprocessing expands headers and macros and handles conditional compilation. Compilation translates the resulting C translation unit into target code; GCC can expose assembly with -S. Assembly encodes instructions into a relocatable object file, which also contains symbols and relocations. Linking combines objects and libraries, resolves required references, and produces an executable. A header declaration is not the library implementation. When the program runs, the operating system loader and runtime startup code arrange for main to execute. Inspect the artifacts with file, nm and objdump. Do not try to run hello.o as though it were an ordinary executable."
      ],
      [
        "Why the compiler flags matter",
        "-std=c17 selects a specific language revision. -Wall and -Wextra enable useful warnings, not every possible warning. -Wpedantic diagnoses certain nonstandard constructs. -Werror makes emitted warnings fatal. -g supplies debug metadata. -O0 is useful for stepping through introductory examples. These flags improve feedback but do not prove the absence of bugs. A program can compile without warnings and still print an incorrect message or access invalid memory."
      ],
      [
        "Hands-on investigation",
        "Create hello.c in a day-specific directory. Compile and run the example below. Remove the final semicolon after printf in a separate copy and compile it; read the first diagnostic before attempting to fix later messages. Restore the semicolon, misspell printf, and observe the change. Next, run the four-stage laboratory on the lesson page. Use wc -l to compare hello.c and hello.i. Use nm on hello.o to inspect symbols. Run gdb -q build/hello, enter break main, run, list, next, continue, quit. Explain why a breakpoint stops before an ordinary source statement executes."
      ],
      [
        "Engineering contracts",
        "The robot startup display is a simulation, not proof that hardware is healthy. A required text interface is a contract: a blank line, trailing space, missing newline or wrong capitalization can cause an automated consumer to reject the result. Use stdout redirection and diff -u against a reference file. Capture the exit status immediately after the command. Document compiler version, commands and actual results. Do not commit generated binaries to your portfolio."
      ]
    ],
    "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Hello, Robotics Engineer!\\n\");\n    printf(\"Controller: SIMULATION\\n\");\n    return 0;\n}",
    "Hello, Robotics Engineer!\nController: SIMULATION",
    [
      "Explain why each line exists, including the braces and semicolons.",
      "Compile once with -E, -S and -c separately and explain the files.",
      "Predict what happens when a newline is removed. Compare using diff.",
      "Identify which parts of the example are declarations, expressions and statements."
    ]
  ],
  [
    "Day 002: Number systems and binary status registers",
    [
      [
        "Why binary exists",
        "A digital circuit represents information using distinguishable physical states. At the programming abstraction these states are bits, 0 or 1. A bit does not intrinsically mean true, a distance or a character: its interpretation depends on the agreed encoding. Eight bits form an octet. In C, the unit measured by sizeof is a byte containing CHAR_BIT bits; on ordinary Linux x86-64 and ARM64, CHAR_BIT is eight. A status register is a convenient representation for several Boolean signals in one integer."
      ],
      [
        "Positional notation",
        "In base ten, 253 = 2×100 + 5×10 + 3. In binary, each position is a power of two. For 00010101, the eight weights from the left are 128,64,32,16,8,4,2,1. Only 16,4,1 contribute, giving 21. To convert decimal 45, divide repeatedly by two: 45 gives remainder 1, 22 gives 0, 11 gives 1, 5 gives 1, 2 gives 0, 1 gives 1. Read in reverse: 101101, or 00101101 padded to eight digits. Leading zeros do not change value."
      ],
      [
        "Hexadecimal and notation",
        "Hexadecimal uses digits 0 through 9 and A through F, where A=10 and F=15. Four binary bits map exactly to one hex digit. For example 1101 0110 maps to D6; D×16+6=214. In C17, write 0xD6 or 0xd6. The 0x prefix is part of source notation; it does not consume a stored byte. Do not rely on 0b literals in strictly portable C17. A leading zero on an integer literal denotes octal, so 010 is eight rather than ten. The display format %02X prints uppercase hexadecimal, padded to at least two digits."
      ],
      [
        "Unsigned versus signed representation",
        "Eight independent bits have 2^8=256 combinations. An unsigned eight-bit integer represents 0 through 255. With two's complement, a signed eight-bit interpretation uses the top bit with weight -128: 11111111 is -1 and 10000000 is -128. The same bits interpreted as unsigned are 255 and 128. Do not assume a bit pattern determines its signedness. In C17, signed overflow is undefined, whereas unsigned arithmetic is modulo the type's range. Conversion to uint8_t of 256 gives zero; conversion of 259 gives three. uint8_t is defined in stdint.h only when an exact eight-bit unsigned type exists."
      ],
      [
        "Bitwise operators",
        "For each position, AND returns 1 only if both input bits are 1; OR returns 1 if either input bit is 1; XOR returns 1 if the inputs differ. Complement reverses bits in the promoted operand type. A left shift by k of 1u produces a mask with bit k set, provided the shift count is valid. The right shift of an unsigned value moves bits towards the low end and fills with zeros. Logical && and || instead evaluate truth values and may short-circuit. Do not confuse status & mask with status && mask."
      ],
      [
        "Worked mask operations",
        "Start with 0x15 (00010101). Test bit 4 using (status & 0x10u) != 0u: the result is true. Set bit 1 using OR with 0x02, giving 00010111 or 0x17. Clear bit 2 using AND with the complement of 0x04, giving 00010001 or 0x11. Toggle bit 4 using XOR with 0x10, giving 00000101 or 0x05. Each example starts from the original 0x15. Combining these operations in sequence produces a different result. Trace each step on paper before running code."
      ],
      [
        "Integer promotions and shifts",
        "On these Linux targets, uint8_t usually promotes to int before arithmetic and bitwise operations. Therefore ~status is not necessarily an eight-bit result. Use unsigned masks and explicitly narrow to uint8_t after the operation when storing a byte. Never shift by a negative number or by a count greater than or equal to the width of the promoted left operand. For our eight-bit register, validate k in 0 through 7 before creating a mask. Parenthesize (status & mask) == 0u: without parentheses, equality binds more tightly than bitwise AND."
      ],
      [
        "Robot protocol design",
        "Assign bit 0 to simulated power, bit 1 motor enable, bit 2 obstacle, bit 3 low battery, bit 4 communication, bit 5 emergency stop, bit 6 sensor fault, bit 7 reserved. The protocol must document bit numbering, polarity, version and treatment of reserved bits. A set emergency bit reports a simulated state, not an independently verified physical safety condition. Test every single-bit case, zero, all defined bits, and the reserved bit. Multi-byte messages also need an agreed byte order; one byte alone does not have an endianness problem."
      ],
      [
        "Reading the demonstration",
        "The example defines a byte, then uses a loop with a signed counter from 7 down to 0. The expression (status >> bit) & 1u selects the requested bit. The cast to unsigned matches the %u and %X conversions. The loop prints the bits most significant first and then prints a newline. The second output is a single masked test. This demonstrates reading flags, not the complete independent assignment. Compile as binary_lab.c, change the starting value to 0x00 and 0x80, and predict each output."
      ]
    ],
    "#include <stdint.h>\n#include <stdio.h>\n\nint main(void)\n{\n    uint8_t status = 0x15;\n\n    printf(\"Binary: \");\n    for (int bit = 7; bit >= 0; --bit) {\n        printf(\"%u\", ((unsigned)status >> bit) & 1u);\n    }\n    printf(\"\\n\");\n    printf(\"Decimal: %u\\n\", (unsigned)status);\n    printf(\"Hex: 0x%02X\\n\", (unsigned)status);\n    printf(\"Link: %u\\n\", (unsigned)((status & 0x10u) != 0u));\n    return 0;\n}",
    "Binary: 00010101\nDecimal: 21\nHex: 0x15\nLink: 1",
    [
      "Convert 173 to binary and hexadecimal without a calculator.",
      "Interpret 0xD6 as unsigned and as an eight-bit two's-complement value.",
      "Trace set bit 1, clear bit 2 and toggle bit 4 sequentially from 0x15.",
      "Explain why ~status may have more than eight significant bits.",
      "Design tests for every bit and describe the reserved-bit handling."
    ]
  ],
  [
    "Day 003: Types, variables, constants and units",
    [
      [
        "Objects and identifiers",
        "A variable is a named object that can store a value. A declaration tells the compiler its type and name; an initializer specifies an initial value. A local automatic variable without initialization may contain an indeterminate value and reading it can be undefined. Assignment changes an existing object's value. Identifier spelling is case sensitive. Use meaningful names and avoid shadowing variables in nested blocks."
      ],
      [
        "Integer types",
        "C guarantees minimum ranges, not identical storage on all systems. char, short, int, long and long long have implementation-dependent sizes. Signed and unsigned variants differ in range and arithmetic rules. Use limits.h for actual bounds and stdint.h for exact-width types when available. size_t represents object sizes and is unsigned. Do not choose a type solely because it is smaller: range, arithmetic promotions and protocol requirements matter."
      ],
      [
        "Floating-point values",
        "float and double represent approximations to real numbers. A decimal fraction such as 0.1 is typically not exactly representable in binary floating point. Use double for introductory calculations and compare with a tolerance where appropriate. Avoid treating a floating-point equality test as a general sensor threshold strategy. Printing with %.2f rounds the displayed representation; it does not change the stored value."
      ],
      [
        "Units and constants",
        "Write distance_mm, battery_percent and time_ms rather than x, b and t when meaning matters. Use const for read-only objects, but remember a C const object is not necessarily an integer constant expression. An enum or macro can provide a compile-time integral constant. Convert 257 mm using division by 10.0, not 10, because integer division discards the fractional part. A cast after integer division cannot restore lost information."
      ],
      [
        "Memory and conversions",
        "sizeof reports the number of C bytes occupied by an object or type. It does not tell you the number of meaningful bits in every representation. Integer promotions may change operand types before arithmetic. Converting an out-of-range value to an unsigned type reduces modulo its range. Validate before converting to narrower types, especially when interpreting protocol fields. Casting is not a substitute for validation."
      ],
      [
        "Formatted output",
        "printf uses the format string to interpret variadic arguments. %d expects int, %u unsigned int, %zu size_t and %f double. A float argument is promoted to double. A mismatch can cause undefined behavior. Use -Wformat=2 and -Wconversion to expose mistakes. For an eight-bit field printed as unsigned, explicitly convert to unsigned int."
      ],
      [
        "Laboratory reasoning",
        "The example uses a constant distance and computes centimetres. Change the distance to 0, 1 and 5000. Compare 257/10 with 257/10.0. Inspect sizeof for int, double and uint8_t; the first two sizes depend on implementation. For the assignment, reject battery 101 before conversion. Record why a fixed-width status byte is appropriate for transmission but a wider type is appropriate for parsing input."
      ]
    ],
    "#include <stdint.h>\n#include <stdio.h>\n\nint main(void)\n{\n    const int distance_mm = 257;\n    double distance_cm = distance_mm / 10.0;\n    uint8_t status = 0x15;\n\n    printf(\"Distance: %.2f cm\\n\", distance_cm);\n    printf(\"Status: %u\\n\", (unsigned)status);\n    printf(\"Status bytes: %zu\\n\", sizeof status);\n    return 0;\n}",
    "Distance: 25.70 cm\nStatus: 21\nStatus bytes: 1",
    [
      "Explain declaration versus initialization versus assignment.",
      "Choose types for distance, battery percentage and a packet length.",
      "Predict 257/10, (double)(257/10), and 257/10.0.",
      "Describe how you would reject 256 before storing a byte."
    ]
  ],
  [
    "Day 004: Operators, expressions and motion calculations",
    [
      [
        "Expressions and operands",
        "An expression combines values, objects, operators and function calls to compute a result or produce a side effect. Binary operators take two operands; unary operators take one. Assignment changes an object and itself has a value. Distinguish = from ==. Arithmetic operators include addition, subtraction, multiplication, division and remainder."
      ],
      [
        "Integer arithmetic",
        "Integer division truncates toward zero: 7/2 is 3 and -7/2 is -3. Remainder satisfies a=(a/b)*b+a%b when division is representable. Division by zero is undefined, and INT_MIN/-1 can overflow. Signed arithmetic overflow is undefined. Converting an operand before multiplication or addition can prevent intermediate overflow if the wider type has adequate range."
      ],
      [
        "Precedence, associativity and sequencing",
        "Multiplication and division bind more tightly than addition. Parentheses express grouping. Associativity determines grouping at equal precedence, not the order in which side effects occur. Function arguments need not be evaluated left to right. Do not write i++ + ++i: modifying the same object without sequencing is undefined. Write separate statements instead."
      ],
      [
        "Increment and compound assignment",
        "Prefix ++i increments and yields the new value; postfix i++ yields the previous value and also increments. For simple arithmetic, x += 3 expresses an update. In introductory code prefer one update per statement. The remainder operator is useful for periodic counters, but a negative dividend can give a negative remainder."
      ],
      [
        "Differential-drive mathematics",
        "For ideal left and right wheel velocities vL and vR and positive track width b, the chassis linear velocity is (vL+vR)/2 and angular velocity is (vR-vL)/b. Equal wheels yield straight motion; opposite wheels yield rotation in place. The angular sign depends on the chosen coordinate convention. With wheel speeds in mm/s and b in mm, the result is rad/s. A 4WD chassis may experience skid and slip, so this is an ideal model, not a calibrated hardware controller."
      ],
      [
        "Numerical design",
        "Check the input range and require track width >0 before dividing. Convert wheel operands to double before addition if a generalized integer range might overflow. Use parentheses to show the intended formula. Test straight, turning, reverse, stationary and invalid cases. Record tolerances if comparing numerical values rather than formatted strings."
      ],
      [
        "Worked demonstration",
        "The following example uses 80 and 120 mm/s with 200 mm spacing. The sum is 200, so linear velocity is 100. The difference is 40, so angular velocity is 0.2. Change both wheels to -80 and predict the signs. Do not connect the result to a motor driver. In your independent project use the specified input bounds and verify the requested output precision."
      ]
    ],
    "#include <stdio.h>\n\nint main(void)\n{\n    const double left_mm_s = 80.0;\n    const double right_mm_s = 120.0;\n    const double track_mm = 200.0;\n\n    double linear = (left_mm_s + right_mm_s) / 2.0;\n    double angular = (right_mm_s - left_mm_s) / track_mm;\n\n    printf(\"Linear: %.2f mm/s\\n\", linear);\n    printf(\"Angular: %.3f rad/s\\n\", angular);\n    return 0;\n}",
    "Linear: 100.00 mm/s\nAngular: 0.200 rad/s",
    [
      "Trace 2+3*4 and (2+3)*4.",
      "Calculate motion for wheel speeds -100 and 100.",
      "Explain why a cast after integer division is too late.",
      "Design a guard for zero track width and test invalid speeds."
    ]
  ],
  [
    "Day 005: Input, output and defensive parsing",
    [
      [
        "Streams and the shell",
        "The host provides stdin, stdout and stderr. By default they often connect to a terminal, but the shell can redirect them to files or pipes. Use printf for normal output and fprintf(stderr,...) for diagnostics. The shell can inspect the process exit status through $?. Separating output from errors helps automated tests compare results."
      ],
      [
        "Why input is hostile until validated",
        "A sensor or operator can supply an empty record, malformed text, unexpected whitespace, an enormous number or a disconnected stream. Never assume a parser succeeded just because a number appeared in the buffer. Decide on a protocol first: the assignment uses one newline-terminated decimal record of bounded length. A missing newline is rejected under that contract even if a general-purpose text parser might accept it."
      ],
      [
        "Bounded reading",
        "fgets(buffer, sizeof buffer, stdin) reads at most one less than the capacity, stores a terminator and returns the buffer on success. Check for NULL before inspecting contents. Use strchr to find the required newline. If it is absent, reject the record; a larger streaming protocol would also need to drain the remaining bytes or reset framing."
      ],
      [
        "strtol and validation",
        "Set errno to zero, then call strtol with base ten and an end pointer. If end equals the start, no digits were converted. ERANGE indicates an out-of-range long result. Skip allowed trailing whitespace with isspace((unsigned char)*end). Reject trailing nonwhitespace, then check the application bounds before narrowing to int. Leading whitespace and optional signs are accepted by strtol; reject them explicitly if your protocol forbids them. A text record containing embedded NUL is outside this exercise's text protocol; production binary-safe framing should validate explicit lengths."
      ],
      [
        "Worked example: a different sensor",
        "The demonstration parses a temperature from -40 to 125, not the assignment's distance. Notice the order: bounded read, newline requirement, numeric conversion, trailing text check, range validation, output. Every invalid path returns nonzero before printing normal output. The parser avoids interpreting 12abc as 12. In the independent task adapt the reasoning, not merely the displayed units."
      ],
      [
        "Debugging and testing",
        "Try the demonstration with 25, -40, 125, 126, 12abc, an empty line, and a huge integer. Try printf '25' without newline. Capture stdout and stderr independently with redirection. Record exit codes. A test script should fail when a supposedly invalid input prints normal data, even if the exit code happens to be correct."
      ]
    ],
    "#include <ctype.h>\n#include <errno.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void)\n{\n    char line[64];\n    if (!fgets(line, sizeof line, stdin) || !strchr(line, '\\n')) {\n        fprintf(stderr, \"Invalid record\\n\");\n        return 1;\n    }\n\n    char *end;\n    errno = 0;\n    long value = strtol(line, &end, 10);\n    if (end == line || errno == ERANGE) {\n        fprintf(stderr, \"Invalid number\\n\");\n        return 1;\n    }\n    while (isspace((unsigned char)*end)) {\n        ++end;\n    }\n    if (*end != '\\0' || value < -40 || value > 125) {\n        fprintf(stderr, \"Invalid temperature\\n\");\n        return 1;\n    }\n    printf(\"Temperature: %ld C\\n\", value);\n    return 0;\n}",
    "Input: 25 followed by newline\nOutput: Temperature: 25 C",
    [
      "Explain why checking only strtol's return value is insufficient.",
      "Compare EOF, an empty line and a valid zero.",
      "Construct an oversized input and check that it is rejected.",
      "Write down expected stdout, stderr and exit code for each boundary case."
    ]
  ],
  [
    "Day 006: Boolean logic and deterministic decisions",
    [
      [
        "Boolean algebra",
        "In C, zero is false and nonzero is true. stdbool.h makes bool, true and false convenient in C17. Logical AND is true only when both operands are true. OR is true when at least one is true. NOT inverts the truth value. Enumerate A,B as 00,01,10,11 to construct truth tables. Unlike bitwise operators, logical operators yield 0 or 1 as int."
      ],
      [
        "Short-circuit evaluation",
        "A && B evaluates B only if A is true; A || B evaluates B only if A is false. This can protect a later operation, such as denominator != 0 && numerator / denominator > limit. An integer division guard must also account for signed overflow if arbitrary values are allowed. Avoid relying on side effects in Boolean expressions; explicit control flow is easier to audit."
      ],
      [
        "Conditional syntax",
        "if (condition) executes its associated statement when nonzero. else if chains select the first matching branch, and else handles the remainder. Use braces for every branch. Independent if statements are not equivalent to an exclusive chain: multiple independent decisions may execute. A stray semicolon after if creates an empty statement. Chained mathematical comparisons do not work: 0 <= speed <= 250 compares a Boolean 0 or 1 with 250."
      ],
      [
        "De Morgan and test design",
        "!(A && B) equals !A || !B; !(A || B) equals !A && !B. Verify all four possible input pairs. A range is valid when both lower and upper bounds hold; it is invalid when either fails. Boundary-value tests should include one below, equal to, and one above each threshold."
      ],
      [
        "Priority in a robot decision engine",
        "A deterministic simulator reports exactly one decision from ordered rules. Emergency takes precedence over invalid data, which takes precedence over obstacle and low battery rules. Lost communication with an available cached route can request a simulated return; without it the simulator holds. A low battery return rule applies only after earlier guards. These are classroom requirements, not a validated safety architecture."
      ],
      [
        "Worked example",
        "The example below demonstrates exclusive priority using three simple inputs. If emergency and obstacle are both true, emergency wins. If both are false but data is invalid, invalid wins. In your full task add the required distance, battery and communication rules, and test conflicts explicitly. Do not wire these outputs to actuators."
      ],
      [
        "Common debugging targets",
        "Compile with warnings and inspect assignment-versus-comparison mistakes. Use GDB to step through a branch and print each input. Write a truth-table test for two flags and a separate decision-table test for all precedence boundaries. Complexity of a fixed decision chain is O(1); if generalized to n ordered rules it is O(n) in the worst case."
      ]
    ],
    "#include <stdbool.h>\n#include <stdio.h>\n\nint main(void)\n{\n    bool emergency = true;\n    bool data_valid = false;\n    bool obstacle = true;\n\n    if (emergency) {\n        puts(\"STOP_EMERGENCY\");\n    } else if (!data_valid) {\n        puts(\"STOP_INVALID_DATA\");\n    } else if (obstacle) {\n        puts(\"STOP_OBSTACLE\");\n    } else {\n        puts(\"CONTINUE_REQUEST\");\n    }\n    return 0;\n}",
    "STOP_EMERGENCY",
    [
      "Construct AND, OR and NOT truth tables.",
      "Explain which branches run if three independent if statements replace the chain.",
      "Correct the expression 0 <= speed <= 250.",
      "Write conflict cases where emergency, obstacle and low battery are all true."
    ]
  ],
  [
    "Day 007: Week one cumulative competency laboratory",
    [
      [
        "Assessment preparation",
        "This day is deliberately different from an ordinary lesson. It measures whether you can combine the first six days without following a completed solution. Revisit the translation stages, binary representation, type conversions, expression grouping, bounded parsing and Boolean priority. Spend a few minutes recalling each concept without notes before checking your reference material."
      ],
      [
        "Theory and reasoning",
        "Explain the difference between source code, assembly, object files and executables. Explain why a function declaration does not supply its implementation. Describe unsigned conversion versus signed overflow. Explain why a mask comparison needs parentheses and why a chained mathematical range expression fails in C. Describe the validation sequence for a bounded decimal line."
      ],
      [
        "Tracing laboratory",
        "Use a sheet with columns for variable name, initial value and each statement. Track prefix versus postfix increments independently. Interpret a status byte through masks instead of guessing from its decimal value. Evaluate arithmetic with the actual operand types. A trace of undefined behavior is not a prediction of a valid result; identify the undefined expression and stop that trace."
      ],
      [
        "Debugging laboratory",
        "Investigate the expressions 0 <= speed <= 250 and status & link_mask == 0u, plus a printf call using %d for a double. Compile with strict warnings and do not run code with an unresolved variadic type mismatch. Correct the program in a separate source file. Use GDB to inspect the original comparison grouping only where the code can be safely executed. Test -1,0,250,251."
      ],
      [
        "Integrated system contract",
        "Read five bounded newline-terminated decimal records: status, distance, battery, left wheel and right wheel. Validate every record before printing normal output. The status byte uses a different documented mapping from Day 002: bit 0 controller online, bit 1 sensor valid, bit 2 link available, bit 3 cached route, bit 4 emergency; bits 5–7 reserved. Apply the assignment priority in order. Only a CONTINUE_REQUEST includes ideal linear and angular velocities. Invalid input returns 1; valid simulated decisions return 0."
      ],
      [
        "Evidence and correctness",
        "Your invariant is that exactly one decision follows a fully validated input. Emergency dominates lower-priority rules. A non-continue decision cannot include velocity output. Write tests for all boundaries and conflicts, including malformed records. Fixed input sizes and a fixed rule chain have bounded processing work, but waiting for input can take unbounded wall-clock time. Do not claim real-time guarantees."
      ],
      [
        "Assessment integrity",
        "Complete theory, tracing, debugging, implementation and tests independently. The worked example below demonstrates tracing only; it is intentionally unrelated to a full mission-control solution. Use the formal assessment rubric rather than the short interactive quiz score as your mastery grade."
      ]
    ],
    "#include <stdint.h>\n#include <stdio.h>\n\nint main(void)\n{\n    int a = 9;\n    int b = 4;\n    int first = a++;\n    int second = ++b;\n    uint8_t counter = 253;\n    counter = (uint8_t)(counter + 6);\n\n    printf(\"%d %d\\n\", first, second);\n    printf(\"%u\\n\", (unsigned)counter);\n    printf(\"%.2f\\n\", (a + b) / 2.0);\n    return 0;\n}",
    "9 5\n3\n7.50",
    [
      "Explain all four translation stages without notes.",
      "Trace a different byte and two masks.",
      "Specify an invalid input test and a conflict-priority test.",
      "Write a correctness argument for the mission-control decision ordering."
    ]
  ],
  [
    "Day 008: Iteration and robot control cycles",
    [
      [
        "Why loops exist",
        "A loop repeats a computation while some condition holds. Rather than duplicating five print statements, represent repetition using a counter. Every loop needs a clear starting state, a continuation condition and a way to reach termination. A loop that intentionally runs indefinitely still needs a defined shutdown and fault policy in a real application."
      ],
      [
        "Three C loop forms",
        "while checks the condition before each iteration. do-while executes once before checking and requires a semicolon after the closing condition. for groups initialization, condition and update. A zero-based for loop with i<n visits indices 0 through n-1. Use for when the iteration structure is clear and while for condition-driven processing."
      ],
      [
        "Counters and accumulators",
        "A counter records how many events occurred; an accumulator combines values. Initialize both before the loop. Summing 220,240,260,280,300 produces 1300; dividing by five gives 260. If the number of samples can be zero, guard the division. Select an accumulator type whose range covers the maximum possible sum. A mean alone can hide a dangerous minimum distance."
      ],
      [
        "break and continue",
        "break exits the nearest enclosing loop; continue skips the remaining body and proceeds to the next iteration. In a for loop the update still runs; in while, an update placed later in the body is skipped. A common bug is while(cycle<=5) with a continue before cycle++; cycle never advances for that branch. Use a timeout while debugging an infinite loop."
      ],
      [
        "Invariants and termination",
        "An invariant is a statement that remains true at a chosen point in every iteration. For sum of 1 through i-1, before iteration i the sum is (i-1)*i/2. Adding i establishes the next invariant. The quantity 6-i decreases until the loop exits. This separates a correctness argument from mere observation of a few successful test runs."
      ],
      [
        "Control cycles and timing",
        "A simulated controller can acquire a sample, validate it, compute a decision and report the result in a loop. A period of 20 ms corresponds to 1000/20=50 Hz. Ordinary Linux scheduling, blocking I/O and processing latency mean a simple loop does not guarantee a real-time period. Later lessons introduce monotonic clocks, scheduling and watchdogs. Use bounded iteration here and no physical motor control."
      ],
      [
        "Nested loops and complexity",
        "A nested loop visiting n sensors and m checks per sensor performs n*m checks, so time is O(nm), not always O(n²). A streaming loop that processes n records once uses O(n) time and O(1) auxiliary storage if it retains only fixed counters. The following example demonstrates skipping even values; trace the accumulator and compare with actual output."
      ]
    ],
    "#include <stdio.h>\n\nint main(void)\n{\n    int sum = 0;\n    int count = 0;\n\n    for (int i = 1; i <= 5; ++i) {\n        if (i % 2 == 0) {\n            continue;\n        }\n        sum += i;\n        ++count;\n    }\n    printf(\"Sum: %d\\n\", sum);\n    printf(\"Count: %d\\n\", count);\n    return 0;\n}",
    "Sum: 9\nCount: 3",
    [
      "Rewrite the demonstration using while without an infinite loop.",
      "Explain the difference between break, continue and return.",
      "Prove the sum invariant for a loop that adds 1 through n.",
      "Design monitoring cases for stop, unavailable and invalid records."
    ]
  ],
  [
    "Day 009: Arrays and sensor collections",
    [
      [
        "Contiguous elements",
        "An array stores a fixed number of elements of the same type contiguously. For int samples[3], valid indices are 0,1,2. If the base address is A and sizeof(int) is S, element i begins at A+i*S. The C implementation does not generally check array bounds at runtime. Accessing outside the array is undefined behavior even if adjacent memory appears readable."
      ],
      [
        "Declaration and initialization",
        "int samples[3]={220,240,260} initializes each element. Omitted initializers are zero-filled in an initialized aggregate. An uninitialized local array may contain indeterminate values. sizeof samples / sizeof samples[0] computes the element count when samples is an actual array; in a function parameter declared int samples[], the parameter is adjusted to a pointer, so the same expression does not compute the original length."
      ],
      [
        "Traversal and aggregates",
        "Use size_t for ordinary nonnegative indices and counts. For n>0, initialize minimum and maximum from the first element, not an arbitrary zero. Validate each element. Maintain a sum with sufficient range, then divide using double if fractional results matter. For an empty logical count, return a defined no-data result rather than accessing samples[0] or dividing by zero."
      ],
      [
        "Linear search",
        "Visit elements in index order and stop at the first match. A successful early match may be found in constant time, but the worst case visits all n elements, so O(n). To report not found, use a separate Boolean or a sentinel such as n; do not store -1 in an unsigned index and then use it for access. Finding minimum, maximum and sum together can use one traversal."
      ],
      [
        "Robotics interpretation",
        "Multiple distance readings give a richer picture than one sensor. The mean describes an aggregate but cannot guarantee all directions are clear. A low minimum reading can be important even when the mean is high. The exercise uses simulated distance values with explicit units and bounds; real sensing also requires calibration, timestamps, validity flags and a model of uncertainty."
      ],
      [
        "Memory debugging",
        "Build with -fsanitize=address,undefined for development. Deliberately change i<n to i<=n in a separate experiment, run under the sanitizer and investigate the report; do not retain invalid code. Sanitizers detect many errors but are not a proof of safety. Explain the relationship between element count and byte size. The example computes an average only; your project also needs validation and first obstacle search."
      ]
    ],
    "#include <stddef.h>\n#include <stdio.h>\n\nint main(void)\n{\n    int samples[] = {220, 240, 260};\n    size_t n = sizeof samples / sizeof samples[0];\n    long sum = 0;\n\n    for (size_t i = 0; i < n; ++i) {\n        sum += samples[i];\n    }\n    if (n != 0) {\n        printf(\"Mean: %.2f mm\\n\", (double)sum / (double)n);\n    }\n    return 0;\n}",
    "Mean: 240.00 mm",
    [
      "Draw a three-element array and label addresses symbolically.",
      "Trace minimum and maximum for 450,200,100.",
      "Explain why sizeof on a pointer cannot recover array length.",
      "Design tests for empty, equal, invalid and boundary readings."
    ]
  ],
  [
    "Day 010: Matrices and occupancy grids",
    [
      [
        "Two-dimensional arrays",
        "int map[3][4] declares an array of three arrays of four integers. C stores rows contiguously in row-major order. For a grid with C columns, cell (r,c) has element offset r*C+c. If each integer takes S bytes, the byte offset is (r*C+c)*S. sizeof map is the total storage and sizeof map[0] is one row's storage."
      ],
      [
        "Nested traversal",
        "Use an outer row loop and inner column loop with the appropriate dimension for each. Swapping ROWS and COLS can cause invalid accesses on rectangular arrays. Row-first traversal generally has good spatial locality because successive accesses are close in memory. A full scan visits R*C cells, so its time is Theta(R*C). Fixed counters require O(1) auxiliary space."
      ],
      [
        "Matrix operations",
        "Addition combines matching entries of equal-shaped matrices. Transposition changes an R by C matrix into a C by R matrix by assigning result[c][r]=source[r][c]. Transposition does not generally compute an inverse. Use rectangular examples to expose indexing mistakes. Do not pass matrices to functions without documenting the required column dimension."
      ],
      [
        "From world coordinates to cells",
        "For resolution s>0 and world origin (ox,oy), column=floor((x-ox)/s), and a bottom-up row index is floor((y-oy)/s). If the displayed array starts at the top, row=R-1-bottom_row. For a 5 m by 4 m area at 0.5 m resolution, there are ten columns and eight rows. Validate finite values and bounds before indexing. Casting a negative fractional coordinate truncates toward zero, which is not the same as floor."
      ],
      [
        "Occupancy semantics",
        "The exercise represents free as 0, occupied as 1 and unknown as -1. An unknown cell is not evidence that it is traversable. A map may also have out-of-bounds coordinates, which are distinct from valid unknown cells. Real mapping uses sensor observations, uncertain estimates, coordinate frames and updates; this fixed array is only an introductory representation."
      ],
      [
        "Neighbour inspection",
        "Four-connected neighbours use offsets north (-1,0), east (0,1), south (1,0), west (0,-1). Compute candidate indices in a signed type and validate before indexing. At a corner, some candidates are outside the map. Eight-connected movement would additionally need diagonal collision and corner-cutting rules. Four neighbours take constant work; scanning the entire grid does not."
      ],
      [
        "Resolution and verification",
        "Halving the cell width in both axes doubles rows and columns and quadruples storage. A counting invariant states that free+occupied+unknown equals the number of valid cells visited so far. Validate the map before emitting normal output, then validate the query. Test unknown cells, corner cells, invalid map values and coordinates. The demonstration below prints a matrix layout; your independent project adds occupancy classification and neighbour reporting."
      ]
    ],
    "#include <stddef.h>\n#include <stdio.h>\n\nint main(void)\n{\n    int map[2][3] = {{0, 1, -1}, {0, 0, 1}};\n\n    for (size_t r = 0; r < 2; ++r) {\n        for (size_t c = 0; c < 3; ++c) {\n            printf(\"%3d\", map[r][c]);\n        }\n        putchar('\\n');\n    }\n    printf(\"Cells: %zu\\n\", sizeof map / sizeof map[0][0]);\n    return 0;\n}",
    "  0  1 -1\n  0  0  1\nCells: 6",
    [
      "Compute the offset of (2,1) for four columns.",
      "Convert a world point to a grid cell using a chosen resolution.",
      "Trace four neighbours at a corner and classify out-of-bounds separately.",
      "Explain why a rectangular array exposes swapped loop dimensions."
    ]
  ]
];
