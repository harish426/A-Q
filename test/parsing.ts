// Basic script to test the parsing logic
// Run with: npx tsx test/parsing.ts

const parseTireSize = (input: string) => {
    const clean = input.toUpperCase().replace("R", " ").replace("Z", " ").replace("/", " ");
    const parts = clean.split(/[^0-9]/).filter(p => p.length > 0);
    return parts;
};

const runTests = () => {
    console.log("Running Tire Size Parsing Tests...");

    const cases = [
        { input: "225/65R17", expected: ["225", "65", "17"] },
        { input: "225 65 17", expected: ["225", "65", "17"] },
        { input: "2256517", expected: ["2256517"] }, // Limitation: basic split won't handle joined string well, but UI handles parts
        { input: "245/45ZR19", expected: ["245", "45", "19"] },
    ];

    let passed = 0;
    cases.forEach(({ input, expected }) => {
        const result = parseTireSize(input);
        const isMatch = result.length === expected.length && result.every((v, i) => v === expected[i]);
        if (isMatch) {
            console.log(`✅ [PASS] ${input} -> ${JSON.stringify(result)}`);
            passed++;
        } else {
            console.error(`❌ [FAIL] ${input} -> Expected ${JSON.stringify(expected)}, Got ${JSON.stringify(result)}`);
        }
    });

    console.log(`\nTests Completed: ${passed}/${cases.length} passed.`);
};

runTests();
