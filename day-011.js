window.REA_DAY_011 = {
  "unit": {
    "objectives": [
      "Define and call typed C17 functions.",
      "Explain arguments, parameters, return values, scope and pass by value.",
      "Decompose simulated mission logic into testable functions.",
      "Specify contracts and test boundaries."
    ],
    "sections": [],
    "lab": "mkdir -p build\ngcc -std=c17 -Wall -Wextra -Wpedantic -Werror -Wshadow -g -O0 mission_module.c -o build/mission_module\n./build/mission_module",
    "trace": "Trace original=80; adjusted=add_trim(original); original=add_trim(original); identify both values after each statement. Then trace distance_valid(-1), distance_valid(0), distance_valid(5000) and distance_valid(5001). Explain why f(i++, i++) has no portable result.",
    "task": "Modular Robot Mission Control Library v1.0. Create mission_module.c, test_module.sh, README.md and assessment.md. Use separate functions bool distance_valid(int), bool battery_valid(int), double distance_cm(int), and const char *decision(bool emergency, bool link, int distance_mm, int battery_percent). The final function must validate distance and battery after emergency priority, then apply: obstacle <=200, battery <=15, missing link HOLD_LINK, battery <=30 RETURN_REQUEST, otherwise CONTINUE_REQUEST. Return exact tokens STOP_EMERGENCY, STOP_INVALID_DATA, STOP_OBSTACLE, STOP_LOW_BATTERY, HOLD_LINK, RETURN_REQUEST, CONTINUE_REQUEST. main uses default emergency=false, link=true, distance=450, battery=75 and prints Decision: TOKEN followed by newline. For valid distance only, also print Distance: %.2f cm on the next line. Use compile-time overrides DISTANCE, BATTERY, EMERGENCY and LINK via #ifndef defaults, with Boolean flags 0/1. No globals, physical control, or external dependencies. Write direct unit assertions for the helpers in a separate test build or a conditional test main, and a shell acceptance script comparing output and exit status. Document preconditions and priority. All simulated decisions exit zero; invalid data is represented by the decision token, not an input-parser error.",
    "starter": "#include <stdbool.h>\n#include <stdio.h>\n\n#ifndef DISTANCE\n#define DISTANCE 450\n#endif\n#ifndef BATTERY\n#define BATTERY 75\n#endif\n#ifndef EMERGENCY\n#define EMERGENCY 0\n#endif\n#ifndef LINK\n#define LINK 1\n#endif\n\nstatic bool distance_valid(int distance_mm)\n{\n    /* TODO: implement the range predicate. */\n    (void)distance_mm;\n    return false;\n}\n\n/* TODO: battery_valid, distance_cm and decision helpers. */\n\nint main(void)\n{\n    /* TODO: call the helpers, report the decision and valid distance. */\n    (void)distance_valid(DISTANCE);\n    return 0;\n}",
    "tests": [
      "Default -> Decision: CONTINUE_REQUEST and Distance: 45.00 cm; exit 0.",
      "EMERGENCY=1, DISTANCE=-1, BATTERY=0 -> STOP_EMERGENCY, no distance line.",
      "DISTANCE=-1 or 5001 -> STOP_INVALID_DATA, no distance line.",
      "BATTERY=-1 or 101 with valid distance -> STOP_INVALID_DATA and distance line.",
      "DISTANCE=0 or 200 -> STOP_OBSTACLE; 201 with other defaults -> CONTINUE_REQUEST.",
      "BATTERY=15 -> STOP_LOW_BATTERY; 16 and 30 -> RETURN_REQUEST; 31 -> CONTINUE_REQUEST.",
      "LINK=0 with clear distance and battery 75 -> HOLD_LINK.",
      "LINK=0, BATTERY=15 -> STOP_LOW_BATTERY, proving priority.",
      "DISTANCE=5000 -> valid distance 500.00 cm.",
      "Direct predicate tests include INT_MIN and INT_MAX; all strict builds warning-free."
    ],
    "expected": "Decision: CONTINUE_REQUEST\nDistance: 45.00 cm",
    "quiz": [
      "Explain a function definition, prototype and call using your own example.",
      "Explain pass by value and why a local assignment cannot modify a caller's scalar.",
      "Describe the difference between scope and storage duration.",
      "State a precondition and postcondition for distance_cm.",
      "Explain why invalid distance must be checked before obstacle classification.",
      "Write a test plan covering all decision conflicts and boundaries."
    ],
    "questions": [
      [
        "Which is a prototype for a function accepting no arguments in C17?",
        [
          "int f(void);",
          "int f();",
          "f;"
        ],
        0,
        "void explicitly specifies no parameters."
      ],
      [
        "What is an argument?",
        [
          "The value supplied in a call",
          "The local parameter declaration",
          "The return type"
        ],
        0,
        "An argument expression supplies a value to the parameter."
      ],
      [
        "How are scalar parameters passed in C?",
        [
          "By value",
          "By reference automatically",
          "By global variable"
        ],
        0,
        "The parameter receives a value, not an alias to the caller's scalar."
      ],
      [
        "What does void return type mean?",
        [
          "No returned value",
          "Always returns zero",
          "Returns NULL"
        ],
        0,
        "A void function may return control without a value."
      ],
      [
        "Which operation changes the caller's scalar?",
        [
          "adjust(speed); with local parameter assignment only",
          "speed = adjust(speed);",
          "Declaring another speed in the helper"
        ],
        1,
        "The assignment in the caller updates its object."
      ],
      [
        "Which comparison validates 0 through 5000?",
        [
          "0 <= d <= 5000",
          "d >= 0 && d <= 5000",
          "d >= 0 || d <= 5000"
        ],
        1,
        "Both bounds must hold."
      ],
      [
        "What is the time complexity of a fixed scalar range predicate?",
        [
          "O(n)",
          "O(1)",
          "O(log n)"
        ],
        1,
        "There is a fixed number of comparisons."
      ],
      [
        "Does a function call guarantee a physical stack frame?",
        [
          "Yes",
          "No"
        ],
        1,
        "Inlining and ABI details can change implementation."
      ],
      [
        "What is wrong with f(i++, i++) in C17?",
        [
          "Nothing",
          "Unsequenced modifications may cause undefined behavior",
          "It always increments once"
        ],
        1,
        "The argument evaluations are not sequenced relative to each other."
      ],
      [
        "Which function is easiest to unit test?",
        [
          "One depending only on arguments",
          "One silently reading mutable global state"
        ],
        0,
        "Explicit inputs improve repeatability."
      ],
      [
        "What happens when a non-void helper omits a return path and the caller uses its result?",
        [
          "Always returns zero",
          "Undefined behavior",
          "Always returns the last local value"
        ],
        1,
        "The missing result is not a valid contract."
      ],
      [
        "Why validate before classification?",
        [
          "Invalid data may otherwise appear to satisfy an ordinary threshold",
          "Validation changes the CPU architecture",
          "It guarantees hardware safety"
        ],
        0,
        "An invalid negative reading could be misclassified as a valid obstacle."
      ]
    ]
  },
  "chapter": [
    "Day 011: Functions and Modular Programming in C",
    [
      [
        "Prerequisites and active recall",
        "Before beginning, recall the difference between a declaration and an assignment, the role of main, the behaviour of an if statement, and how an array is traversed. Write down why passing a distance in millimetres to a calculation expecting centimetres is a defect even when both values are int. You will use these ideas to design interfaces. In the earlier lessons, most operations lived inside main. That is acceptable for small demonstrations, but the same approach becomes difficult to inspect when a robot must validate observations, estimate motion, assess a mission and report a decision. A function allows one operation to have a name, a defined input contract and a defined result. Modular programming takes that idea further by organising related operations around a clear responsibility. In this lesson we concentrate on ordinary C17 functions and small modules; later lessons will develop prototypes, storage duration, pointers and separate compilation in greater depth. All robot decisions in this laboratory are simulated requests, never actuator instructions."
      ],
      [
        "First principles: abstraction and decomposition",
        "A function is a named unit of executable behaviour. Its caller supplies arguments, execution transfers to the function body, and control returns when the function finishes. A function can produce a value, perform a side effect such as printing, or both. Imagine a mission controller that receives a distance observation. Instead of repeating five comparisons in several branches, the controller calls an operation called distance_valid. Its name conveys the responsibility and its result communicates whether the supplied value meets the contract. The caller does not need to duplicate the implementation. Abstraction does not mean hiding requirements: the interface must state the accepted units, ranges and meaning of the result. Decomposition is the process of identifying these smaller responsibilities. Good boundaries reduce duplication and make tests easier to isolate. Excessive decomposition can also hurt readability when tiny functions merely rename obvious expressions. Prefer functions that express a meaningful engineering operation, enforce a useful invariant, or separate concerns that change independently. A sensor validation rule should not also print the entire robot dashboard or modify unrelated mission state."
      ],
      [
        "Reading a function definition",
        "Consider the declaration int square_small(int x). The first int is the return type, square_small is the identifier, the parentheses contain the parameter list, and int x introduces a parameter with a type and name. A definition adds a body enclosed in braces, such as return x * x; inside the body. The return statement terminates the current function invocation and supplies a value to its caller. Its semicolon is required; a function definition itself is not followed by a semicolon. A call such as square_small(7) is an expression whose result can be assigned, passed to another function or printed. The literal 7 is an argument; x is the parameter. The function contract must restrict x to values for which the product is representable as int; signed overflow is undefined. For a classroom example, limiting x to -100 through 100 is sufficient even on a conforming implementation with a 16-bit int. A function declaration introduces its type without a body and ends in a semicolon. A prototype specifies parameter types. A function definition also serves as a declaration, so placing a small definition above main makes it visible to calls below. Calling a function without an appropriate declaration is not valid C17. Use int main(void) for the ordinary no-argument entry point. The void in parentheses means no parameters; int f() in a C17 declaration does not provide that same parameter information."
      ],
      [
        "Return types and meaningful contracts",
        "Choose a return type that reflects what the operation communicates. A predicate such as distance_valid can return bool from stdbool.h. A unit conversion may return double. A void function does not return a value; it may use return; to exit early. Do not attempt to use a void call as an arithmetic operand. For non-void functions, ensure every reachable normal path returns an appropriate value. Falling off the end of a value-returning function other than main is especially dangerous when the caller uses its result. Compile with strict warnings to catch missing return paths. A return value of zero is not universally an error: for main it commonly means success, for a distance it could mean zero millimetres, and for a Boolean predicate it means false. Document each contract rather than assuming a universal convention. A function with several possible error conditions may return a status code; more advanced interfaces can return structures or write results through validated output pointers. For now use simple return values and clearly specified ranges. Avoid sentinel values that overlap with valid measurements. A successful function should also define whether it has observable side effects, whether it modifies caller-owned state, and what happens for invalid arguments."
      ],
      [
        "Pass by value and the call model",
        "C passes arguments by value. If the caller has int speed = 80 and calls adjust(speed), the parameter initially receives a copy of 80. Assigning 100 to that parameter does not assign 100 to speed in the caller. If the caller wants the new value, it can assign the returned value, for example speed = adjust(speed). This is often a cleaner design than hidden global mutation. The argument expression is evaluated before control enters the function body; do not assume different argument expressions are evaluated left to right. Avoid calls such as f(i++, i++), whose unsequenced modifications can make behaviour undefined in C17. The conceptual call diagram below shows a caller and a callee with separate local objects. Actual implementations may pass values in registers or on a stack according to the ABI, and an optimising compiler can inline a call so no physical stack frame exists. The C language specifies behaviour rather than requiring a particular stack layout. Pointers are also passed by value, but a copied pointer can designate an object shared with the caller. That distinction matters when we later learn pointer parameters. Array expressions generally convert to pointers in calls; an array parameter does not create a full independent copy of the array. For this introductory lesson, prefer scalar arguments and explicit return values so ownership is easy to reason about."
      ],
      [
        "Scope, lifetime and hidden state",
        "A parameter and an ordinary local variable are visible within their applicable block scope. Two functions can each use a local variable called result without referring to the same object. Each invocation has its own automatic local objects; they cease to exist when execution leaves the associated block. Scope describes where an identifier is visible, while storage duration concerns how long the object exists. They are related but distinct concepts. A block-scope static variable persists between calls, and a file-scope object may be visible to multiple functions. Such persistent state can be useful, but it also changes the reasoning required to test a function. A predicate that depends only on its arguments is straightforward to test repeatedly; a predicate that silently depends on a mutable global battery reading may give different results for the same arguments. Do not introduce a global merely to avoid writing a parameter list. Shadowing is another concern: declaring a new speed inside a nested block can hide an outer speed. Enable -Wshadow in development to catch surprising cases. A function must not return the address of an ordinary local object that has expired. We will revisit object lifetimes and pointers in later lessons, but the key mental model now is that a local name is not automatically a shared communication channel."
      ],
      [
        "Designing a small robotics interface",
        "Suppose a simulated robot reads a distance in millimetres and a battery percentage. Define the legal distance range as 0 through 5000 and the legal battery range as 0 through 100. A function that checks the distance should return true precisely when both bounds hold. A separate function can determine whether an already validated distance is below a threshold. Keep validation distinct from classification so an invalid negative distance is not mistaken for an obstacle measurement. The calling controller must enforce the precondition of classification. You can choose a design that checks inside the classifier as well, but document how invalid input is represented rather than returning an ambiguous ordinary decision. Use descriptive names, for example distance_mm rather than x, and distinguish predicates with names such as is_valid or has_obstacle. Avoid arbitrary hidden thresholds; a named parameter or documented constant makes the decision easier to review. For a pure calculation such as ideal wheel velocity, return the result and let another function decide how to display it. Printing inside every mathematical helper couples the calculation to a terminal and makes unit testing awkward. This pattern applies to simulation, ROS2 callbacks and embedded software alike: acquire data at the boundary, validate it, compute a result and report or act through a separate controlled interface."
      ],
      [
        "Worked demonstration A: validation and conversion",
        "In the first runnable example, the header stdbool.h supplies bool and the Boolean constants. stdio.h declares printf. The definition distance_valid is above main, making its type available at each call. Its return expression combines two comparisons with logical AND; both bounds must hold. The second helper converts millimetres to centimetres using division by 10.0, which causes floating arithmetic. This converter is only called when the value satisfies the distance contract. Inside main a local distance is set to 257. The if condition calls the predicate; if true, printf receives the converted value and formats it with two decimal places. Otherwise the program emits an invalid-reading message. Trace the argument 257 into the parameter, trace the Boolean result back to main, then follow the conversion call. Predict the output before executing it. Change distance to -1, 0, 5000 and 5001 in separate runs. A valid boundary must be accepted; an invalid reading must not reach the conversion branch. This example illustrates two small helpers that can be tested independently. It is not the complete mission-control assignment."
      ],
      [
        "Worked demonstration B: value semantics",
        "The second program is a controlled experiment rather than a motor controller. The helper add_trim receives a speed argument and returns speed + 10. Its contract accepts values from -250 through 240, so the resulting value remains within -240 through 250 and the addition is representable as int. The caller initialises original to 80 and initialises adjusted from the function's result. Printing both variables shows that original remains 80 while adjusted becomes 90. If the caller instead writes original = add_trim(original), the caller explicitly replaces its value. Notice that a function returning an int can be called inside another expression, but storing an intermediate result often makes debugging and unit tests clearer. The demonstration deliberately does not perform arbitrary input parsing; its fixed input satisfies the contract. Try 240 and -250. Then explain why supplying INT_MAX would violate the documented contract and why signed overflow cannot be treated as a predictable wraparound. Do not run deliberately overflowing calculations as though they were valid experiments. In production, either validate at the public boundary or implement checked arithmetic inside the function when unrestricted values are permitted."
      ],
      [
        "Debugging laboratory",
        "Create a separate file called broken.c containing a function int classify(int d) with only an if (d > 200) return 1; statement and no return on the remaining branch. Compile with -Wall -Wextra -Wpedantic -Werror -Wreturn-type. Do not execute the defective program. Explain why the compiler cannot infer a valid result for the false branch. Correct the implementation in corrected.c by defining the complete legal contract and every return path. Next, introduce a function declaration with a different return type from the later definition and observe the diagnostic. Restore consistency. Finally debug the valid value-semantics example using GDB. Set a breakpoint at main, run, use next to reach the call, use step to enter add_trim, inspect its parameter with print speed, and use finish to return to the caller. Inspect original and adjusted after the assignment has executed. At -O0 -g the debugger is more likely to show straightforward source-level variables; optimisation can change what is observable. Record the actual messages from your environment, not an invented transcript. A debugger is an investigative instrument, not a substitute for tests or a proof of correctness."
      ],
      [
        "Correctness, complexity and testing",
        "A simple predicate can be specified by a precondition and postcondition. For distance_valid there is no restricted integer precondition: all int inputs are permitted. Its postcondition is that the returned Boolean equals the conjunction of the lower and upper bounds. Test values -1, 0, 1, 4999, 5000 and 5001, as well as INT_MIN and INT_MAX. For a conversion, state that the input is a validated distance and the output equals the distance divided by ten within floating-point representation limits. For a fixed number of scalar comparisons or arithmetic operations, computational time and auxiliary storage are O(1) under the ordinary machine-word model. A function call itself does not magically change an algorithm's asymptotic complexity. If a helper traverses n samples and a caller invokes it m times, total work may be O(nm). Repeated work hidden behind a friendly name still costs time. Test at the smallest useful interface: unit tests for predicates, integration tests for the controller, and acceptance tests for the final output contract. Distinguish passing a test suite from proving a safety property. No classroom simulation is a certified safety controller."
      ],
      [
        "Preparing for modular source files",
        "For this day you may keep definitions in one source file, above main, and group them by responsibility. You can also create a small header declaring public interfaces and a source file defining them, provided you understand the compilation command. A header is not a place to casually define non-static external functions: including such a definition in several translation units can create duplicate symbol errors. Use a header guard when you move interfaces into headers. Include the header in both the implementation and its caller so type mismatches are detected during compilation. Compile each .c file to an object file or pass both source files to gcc in the final link command. Later lessons will examine linkage and translation units more deeply. The important distinction now is between an interface, which states the contract, and an implementation, which performs it. Document function names, argument units, legal ranges, return semantics and side effects. A small well-defined interface is easier to replace with a mock sensor or test implementation. It is also easier to review than a large main that handles unrelated tasks."
      ],
      [
        "Progressive practice and next lesson",
        "Start by writing a predicate for battery percentages and test the two boundaries. Then write a conversion helper for milliseconds to seconds and explain why a floating divisor matters. Next, refactor a previous simulated decision program into validation, classification and reporting helpers without changing its output contract. Compare the original and refactored versions with the same tests. For a more advanced challenge, count how many calls are made to each helper during a simulated batch, without introducing hidden global state into pure calculations; keep instrumentation in the caller. Write a short explanation of why modular design helps isolate failures when communication is unavailable. Before advancing, be able to explain parameters versus arguments, declarations versus definitions, pass by value, scope versus lifetime, return types and the role of a documented contract. The next lesson examines function declarations and prototypes more formally, including mismatched types and how separate source files share a consistent interface. Do not confuse today's completion with passing the independent practical: the quiz measures conceptual recall, and your source, test results and explanation provide separate evidence of mastery."
      ]
    ],
    "#include <stdbool.h>\n#include <stdio.h>\n\nstatic bool distance_valid(int distance_mm)\n{\n    return distance_mm >= 0 && distance_mm <= 5000;\n}\n\nstatic double millimetres_to_cm(int distance_mm)\n{\n    return distance_mm / 10.0;\n}\n\nint main(void)\n{\n    int distance = 257;\n    if (distance_valid(distance)) {\n        printf(\"Distance: %.2f cm\\n\",\n               millimetres_to_cm(distance));\n    } else {\n        puts(\"Invalid reading\");\n    }\n    return 0;\n}",
    "Distance: 25.70 cm",
    [
      "Write a battery predicate and test its boundaries.",
      "Write a milliseconds-to-seconds helper.",
      "Refactor an earlier simulator without altering its output.",
      "Document every function contract and test conflict priority."
    ],
    [
      {
        "name": "value_demo.c",
        "code": "#include <stdio.h>\n\n/* Precondition: -250 <= speed && speed <= 240. */\nstatic int add_trim(int speed)\n{\n    speed += 10;\n    return speed;\n}\n\nint main(void)\n{\n    int original = 80;\n    int adjusted = add_trim(original);\n    printf(\"Original: %d\\nAdjusted: %d\\n\", original, adjusted);\n    return 0;\n}",
        "output": "Original: 80\nAdjusted: 90",
        "explanation": "The caller keeps original; the callee changes only its own parameter copy and returns the result."
      }
    ],
    [
      {
        "title": "Conceptual function invocation",
        "text": "CALLER: main                   CALLEE: add_trim\noriginal = 80                 speed = 80 (copy)\n       |                              |\n       +------ argument 80 ---------> |\n                                      speed += 10\n       <------ return 90 ------------+\nadjusted = 90\noriginal remains 80"
      },
      {
        "title": "Simulated mission decomposition",
        "text": "Input values\n    |\n    v\nEmergency priority --> STOP_EMERGENCY\n    |\n    v\nValidate distance and battery --> STOP_INVALID_DATA\n    |\n    v\nClassify obstacle / battery / link\n    |\n    v\nReturn one decision token\n    |\n    v\nReport in main (simulation only)"
      }
    ]
  ]
};
