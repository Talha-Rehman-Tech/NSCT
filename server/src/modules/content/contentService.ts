import { contentRepository, BlueprintDto, SafeQuestionDto } from "./contentRepository.js";
import { AppError } from "../../middleware/errorHandler.js";
import { cache } from "../../cache/redis.js";

// Canonical HEC Blueprint fallback matching official 10 competency areas
export const OFFICIAL_HEC_BLUEPRINT_FALLBACK: BlueprintDto = {
  id: "hec-nsct-2026-v1",
  label: "hec-nsct-2026-01",
  isActive: true,
  competencies: [
    {
      id: "comp-1",
      code: "PF",
      title: "Programming Fundamentals",
      weightage: 10,
      topics: [
        { id: "top-pf-1", code: "PF-Pointers", title: "Pointers & Memory Layout" },
        { id: "top-pf-2", code: "PF-Recursion", title: "Recursion & Call Stack" },
      ],
    },
    {
      id: "comp-2",
      code: "OOP",
      title: "Object-Oriented Programming",
      weightage: 10,
      topics: [
        { id: "top-oop-1", code: "OOP-Poly", title: "Polymorphism & Dynamic Dispatch" },
        { id: "top-oop-2", code: "OOP-Inherit", title: "Inheritance & Encapsulation" },
      ],
    },
    {
      id: "comp-3",
      code: "DSA",
      title: "Data Structures & Algorithms",
      weightage: 15,
      topics: [
        { id: "top-dsa-1", code: "DSA-BigO", title: "Asymptotic Analysis & Big-O" },
        { id: "top-dsa-2", code: "DSA-Trees", title: "Binary Search Trees & Heaps" },
      ],
    },
    {
      id: "comp-4",
      code: "DB",
      title: "Database Systems",
      weightage: 10,
      topics: [
        { id: "top-db-1", code: "DB-SQL", title: "SQL Complex Joins & Subqueries" },
        { id: "top-db-2", code: "DB-ACID", title: "Transaction Isolation & ACID" },
      ],
    },
    {
      id: "comp-5",
      code: "OS",
      title: "Operating Systems",
      weightage: 10,
      topics: [
        { id: "top-os-1", code: "OS-Deadlock", title: "Deadlock Detection & Avoidance" },
        { id: "top-os-2", code: "OS-Paging", title: "Virtual Memory & Page Replacement" },
      ],
    },
    {
      id: "comp-6",
      code: "CN",
      title: "Computer Networks",
      weightage: 10,
      topics: [
        { id: "top-cn-1", code: "CN-Subnet", title: "IPv4 Subnetting & CIDR" },
        { id: "top-cn-2", code: "CN-TCP", title: "TCP Flow Control & 3-Way Handshake" },
      ],
    },
    {
      id: "comp-7",
      code: "SE",
      title: "Software Engineering",
      weightage: 10,
      topics: [
        { id: "top-se-1", code: "SE-Agile", title: "Agile & Scrum Lifecycles" },
        { id: "top-se-2", code: "SE-Design", title: "Design Patterns (GoF)" },
      ],
    },
    {
      id: "comp-8",
      code: "AI",
      title: "Artificial Intelligence",
      weightage: 10,
      topics: [
        { id: "top-ai-1", code: "AI-Search", title: "A* Search & Heuristics" },
        { id: "top-ai-2", code: "AI-ML", title: "Classification & Overfitting" },
      ],
    },
    {
      id: "comp-9",
      code: "CS",
      title: "Cybersecurity & InfoSec",
      weightage: 8,
      topics: [
        { id: "top-cs-1", code: "CS-Crypto", title: "Asymmetric Cryptography & RSA" },
        { id: "top-cs-2", code: "CS-WebSec", title: "OWASP Top 10 & CSRF/XSS" },
      ],
    },
    {
      id: "comp-10",
      code: "COA",
      title: "Computer Organization & Architecture",
      weightage: 7,
      topics: [
        { id: "top-coa-1", code: "COA-Pipe", title: "MIPS Pipelining & Branch Hazards" },
        { id: "top-coa-2", code: "COA-Cache", title: "Cache Associativity & Mapping" },
      ],
    },
  ],
};

export class ContentService {
  async getActiveBlueprint(): Promise<BlueprintDto> {
    const cacheKey = "nsct:blueprint:active";
    return cache.getOrSet(cacheKey, 600, async () => {
      try {
        const bp = await contentRepository.getActiveBlueprint();
        if (bp && bp.competencies.length > 0) {
          return bp;
        }
      } catch {}
      return OFFICIAL_HEC_BLUEPRINT_FALLBACK;
    });
  }

  async getSafeQuestion(questionId: string): Promise<SafeQuestionDto> {
    try {
      const q = await contentRepository.getSafeQuestion(questionId);
      if (q) return q;
    } catch {}

    throw new AppError(`Question ${questionId} not found or not published.`, 404, "QUESTION_NOT_FOUND");
  }

  async getQuestions(filter: {
    subjectId?: string;
    difficulty?: string;
    count?: number;
  }): Promise<any[]> {
    return contentRepository.getQuestions(filter);
  }

  async evaluateAnswers(submissions: Array<{ questionId: string; selectedOptionIndex: number }>): Promise<any> {
    return contentRepository.evaluateAnswers(submissions);
  }
}

export const contentService = new ContentService();
