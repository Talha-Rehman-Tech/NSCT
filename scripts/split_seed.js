import fs from "fs";
import path from "path";

const seedPath = path.join(process.cwd(), "supabase", "seed_question_bank.sql");
const outDir = path.join(process.cwd(), "supabase", "cloud_parts");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log("Reading seed_question_bank.sql...");
const content = fs.readFileSync(seedPath, "utf-8");
const lines = content.split("\n");

console.log(`Total lines: ${lines.length}`);

// We want 4 parts:
// Part 1: Topics + lines up to ~6500
// Part 2: 6500 to ~13000
// Part 3: 13000 to ~19500
// Part 4: 19500 to end + GRANT permissions

const partSize = Math.ceil(lines.length / 4);

// Find safe transaction boundary around split points (look for COMMIT / BEGIN or empty line)
function findSafeSplitIndex(targetIdx) {
  for (let i = targetIdx; i < Math.min(targetIdx + 500, lines.length); i++) {
    // Check if line ends a question/option block (e.g. empty line after INSERT or comment)
    if (lines[i].trim().startsWith("-- Question #") || lines[i].trim().startsWith("-- Category:") || lines[i].trim() === "") {
      return i;
    }
  }
  return targetIdx;
}

const split1 = findSafeSplitIndex(6500);
const split2 = findSafeSplitIndex(13000);
const split3 = findSafeSplitIndex(19500);

const p1Lines = lines.slice(0, split1);
const p2Lines = lines.slice(split1, split2);
const p3Lines = lines.slice(split2, split3);
const p4Lines = lines.slice(split3);

// Write Part 1
let p1Content = p1Lines.join("\n").trim();
if (!p1Content.endsWith("COMMIT;")) p1Content += "\nCOMMIT;";
fs.writeFileSync(path.join(outDir, "01_seed_part1.sql"), p1Content);

// Write Part 2
let p2Content = "BEGIN;\n" + p2Lines.join("\n").trim();
if (!p2Content.endsWith("COMMIT;")) p2Content += "\nCOMMIT;";
fs.writeFileSync(path.join(outDir, "02_seed_part2.sql"), p2Content);

// Write Part 3
let p3Content = "BEGIN;\n" + p3Lines.join("\n").trim();
if (!p3Content.endsWith("COMMIT;")) p3Content += "\nCOMMIT;";
fs.writeFileSync(path.join(outDir, "03_seed_part3.sql"), p3Content);

// Write Part 4
let p4Content = "BEGIN;\n" + p4Lines.join("\n").trim();
if (!p4Content.endsWith("COMMIT;")) p4Content += "\nCOMMIT;";

// Append Grant statements to Part 4
p4Content += `

-- ========================================================
-- Grant Permissions to anon, authenticated and service_role
-- ========================================================
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO postgres, anon, authenticated, service_role;
NOTIFY pgrst, 'reload schema';
`;

fs.writeFileSync(path.join(outDir, "04_seed_part4.sql"), p4Content);

console.log("Successfully created 4 split parts in supabase/cloud_parts/!");
