import React, { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/*
ULTIMATE AI STUDY PLATFORM (UPGRADED)
Goals:
• Easy topic discovery
• Clean navigation
• Accessible links
• Real examples
• Practice tests
• Career guidance
*/

/* ---------------- SUBJECT CATALOG ---------------- */

const subjectCatalog = {
  "Elementary Math": [
    "Addition",
    "Subtraction",
    "Multiplication",
    "Division",
    "Fractions",
    "Decimals"
  ],

  "High School Math": [
    "Algebra I",
    "Geometry",
    "Trigonometry",
    "Calculus",
    "Statistics"
  ],

  Science: [
    "Biology",
    "Chemistry",
    "Physics",
    "Genetics",
    "Thermodynamics",
    "Astrophysics"
  ],

  Technology: [
    "Programming",
    "Algorithms",
    "Data Structures",
    "Artificial Intelligence",
    "Cybersecurity"
  ],

  Business: [
    "Economics",
    "Finance",
    "Accounting",
    "Marketing",
    "Management"
  ],

  "Social Sciences": [
    "Psychology",
    "Sociology",
    "Political Science"
  ],

  Humanities: [
    "Philosophy",
    "World History",
    "Literature"
  ]
};

/* ---------------- FORMULA LIBRARY ---------------- */

const formulaLibrary = {
  Addition: [
    { name: "Addition Formula", formula: "a + b = c", use: "Combining two numbers." }
  ],

  Subtraction: [
    { name: "Subtraction Formula", formula: "a − b = c", use: "Finding the difference." }
  ],

  Multiplication: [
    { name: "Multiplication", formula: "a × b = c", use: "Repeated addition." }
  ],

  Division: [
    { name: "Division", formula: "a ÷ b = c", use: "Splitting into equal groups." }
  ],

  Fractions: [
    { name: "Add Fractions", formula: "a/b + c/b = (a+c)/b", use: "Add fractions with same denominator." },
    { name: "Multiply Fractions", formula: "a/b × c/d = ac/bd", use: "Multiply numerators and denominators." }
  ],

  Geometry: [
    { name: "Rectangle Area", formula: "A = lw", use: "Area of a rectangle." },
    { name: "Triangle Area", formula: "A = 1/2 bh", use: "Area of a triangle." },
    { name: "Pythagorean Theorem", formula: "a² + b² = c²", use: "Find a side in a right triangle." }
  ],

  Calculus: [
    { name: "Derivative", formula: "d/dx(x^n)=nx^(n−1)", use: "Derivative of polynomial." },
    { name: "Integral", formula: "∫x^n dx = x^(n+1)/(n+1) + C", use: "Antiderivative." }
  ]
};

/* ---------------- QUESTION BANK ---------------- */

const questionBank = {
  Addition: [
    { q: "1 + 1 = ?", a: "2" },
    { q: "8 + 7 = ?", a: "15" }
  ],

  Multiplication: [
    { q: "29 × 3 = ?", a: "87" },
    { q: "12 × 8 = ?", a: "96" }
  ],

  Fractions: [
    { q: "1/4 + 2/4 = ?", a: "3/4" },
    { q: "2/3 × 4/5 = ?", a: "8/15" }
  ],

  Calculus: [
    { q: "Derivative of x^3", a: "3x^2" }
  ],

  Physics: [
    { q: "Force if mass = 2kg and acceleration = 3m/s²", a: "6N" }
  ]
};

/* ---------------- EXTERNAL RESOURCE LINKS ---------------- */

function topicLinks(topic) {
  const encoded = encodeURIComponent(topic);

  return {
    wiki: `https://en.wikipedia.org/wiki/${encoded}`,
    khan: `https://www.khanacademy.org/search?page_search_query=${encoded}`,
    mit: `https://ocw.mit.edu/search/?q=${encoded}`,
    google: `https://www.google.com/search?q=${encoded}`
  };
}

/* ---------------- LESSON GENERATOR ---------------- */

function generateLesson(topic) {
  const links = topicLinks(topic);

  return {
    topic,

    basic: `${topic} is a foundational subject used in education and real‑world problem solving. Understanding the basic rules and concepts helps build strong analytical and reasoning skills.`,

    advanced: `Advanced study of ${topic} explores deeper theory, complex problem solving, and professional applications in fields such as science, engineering, economics, and technology.`,

    units: [
      {
        title: `${topic} Fundamentals`,
        description: `Core definitions and principles used in ${topic}.`,
        example: `Basic example demonstrating ${topic}.`,
        links
      },

      {
        title: `Intermediate ${topic}`,
        description: `Problem‑solving strategies and applied methods.`,
        example: `Intermediate level example problem.`,
        links
      },

      {
        title: `Advanced ${topic}`,
        description: `Real world and professional applications of ${topic}.`,
        example: `Real life application example.`,
        links
      }
    ],

    formulas: formulaLibrary[topic] || []
  };
}

/* ---------------- TEST GENERATOR ---------------- */

function generateTest(topic) {
  const bank = questionBank[topic];
  if (!bank) return [];

  const questions = [];

  for (let i = 0; i < 5; i++) {
    const item = bank[Math.floor(Math.random() * bank.length)];
    questions.push(item);
  }

  return questions;
}

/* ---------------- CAREERS ---------------- */

const careerCatalog = [
  {
    name: "Physician",
    salary: "$200k+",
    overview: "Diagnoses illnesses and treats patients.",
    topics: ["Biology", "Chemistry"]
  },

  {
    name: "Software Developer",
    salary: "$110k+",
    overview: "Designs and builds software systems.",
    topics: ["Programming", "Algorithms"]
  },

  {
    name: "Aerospace Engineer",
    salary: "$120k+",
    overview: "Designs aircraft and spacecraft.",
    topics: ["Physics", "Calculus"]
  },

  {
    name: "Data Scientist",
    salary: "$120k+",
    overview: "Analyzes large data sets to discover patterns.",
    topics: ["Statistics", "Programming"]
  }
];

/* ---------------- MAIN APP ---------------- */

export default function StudyPlatform() {
  const [search, setSearch] = useState("");
  const [lesson, setLesson] = useState(null);
  const [test, setTest] = useState([]);
  const [showAnswers, setShowAnswers] = useState(false);

  const [careerSearch, setCareerSearch] = useState("");
  const [selectedCareer, setSelectedCareer] = useState(null);

  const allTopics = Object.values(subjectCatalog).flat();

  const topics = useMemo(() => {
    return allTopics.filter((t) =>
      t.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const careers = useMemo(() => {
    return careerCatalog.filter((c) =>
      c.name.toLowerCase().includes(careerSearch.toLowerCase())
    );
  }, [careerSearch]);

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-7xl mx-auto grid gap-6">

        <h1 className="text-4xl font-bold">AI Study Platform</h1>

        <Input
          placeholder="Search any topic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

          {topics.map((t, i) => {
            const links = topicLinks(t);

            return (
              <Card
                key={i}
                className="cursor-pointer hover:shadow-lg"
                onClick={() => {
                  setLesson(generateLesson(t));
                  setTest([]);
                }}
              >
                <CardContent className="p-4">

                  <div className="font-semibold text-blue-700">{t}</div>

                  <div className="text-xs text-gray-500">
                    Click to open lesson
                  </div>

                </CardContent>
              </Card>
            );
          })}

        </div>

        {lesson && (
          <Card>
            <CardContent className="p-8 grid gap-6">

              <h2 className="text-3xl font-bold">{lesson.topic}</h2>

              <div>
                <h3 className="font-bold">Overview</h3>
                <p>{lesson.basic}</p>
              </div>

              <div>
                <h3 className="font-bold">Advanced Explanation</h3>
                <p>{lesson.advanced}</p>
              </div>

              <div>
                <h3 className="font-bold">Learning Units</h3>

                {lesson.units.map((u, i) => (
                  <div key={i} className="border p-4 rounded-xl bg-white">

                    <div className="font-bold">{u.title}</div>

                    <div className="text-sm">{u.description}</div>

                    <div className="text-sm italic">Example: {u.example}</div>

                    <div className="flex gap-4 flex-wrap mt-2">

                      <a href={u.links.khan} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                        Khan Academy
                      </a>

                      <a href={u.links.wiki} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                        Wikipedia
                      </a>

                      <a href={u.links.mit} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                        MIT OCW
                      </a>

                      <a href={u.links.google} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                        Search More
                      </a>

                    </div>

                  </div>
                ))}

              </div>

              <div>
                <h3 className="font-bold">Formulas</h3>

                {lesson.formulas.length === 0 && (
                  <div className="text-sm text-gray-500">No formulas for this topic.</div>
                )}

                {lesson.formulas.map((f, i) => (
                  <div key={i} className="border p-3 rounded mb-2">
                    <div className="font-semibold">{f.name}</div>
                    <div>{f.formula}</div>
                    <div className="text-sm text-gray-600">Use: {f.use}</div>
                  </div>
                ))}

              </div>

              <Button onClick={() => setTest(generateTest(lesson.topic))}>
                Generate Practice Test
              </Button>

              <Button onClick={() => setShowAnswers(!showAnswers)}>
                Toggle Answers
              </Button>

              {test.map((q, i) => (
                <div key={i} className="border p-3 rounded">
                  <div><b>Question:</b> {q.q}</div>

                  {showAnswers && (
                    <div className="text-green-700"><b>Answer:</b> {q.a}</div>
                  )}
                </div>
              ))}

            </CardContent>
          </Card>
        )}

      </div>

    </div>
  );
}
