import { Question } from "@/types/nsct";

// 200 Authentic HEC NSCT Questions across all 10 Syllabus Competency Areas
export const SAMPLE_NSCT_QUESTIONS: Question[] = [
  {
    "id": "00b0fca2-64cf-56c2-b65a-e506e8626c9c",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "f51f1883-d23e-557e-a14f-72779db5e588",
    "topicName": "Deep Learning Fundamentals",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why do deep networks benefit from non-linear activation functions?",
    "options": [
      "Without non-linearity, stacked layers collapse to a linear transformation",
      "They encrypt data",
      "They remove gradients",
      "They disable learning"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Non-linearity enables complex functions.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Gradients remain.",
        "3": "Learning continues."
      }
    }
  },
  {
    "id": "00d6d617-e08c-5b38-9aff-a8039070927f",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "d2bb41fd-db2d-55f0-a9be-5623f60dbba1",
    "topicName": "AI Ethics, Security & Privacy",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Data anonymization aims to:",
    "options": [
      "Remove or mask personally identifying information",
      "Increase dataset size",
      "Speed up model training",
      "Add labels to records"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Anonymization protects individuals' identities.",
      "whyIncorrect": {
        "1": "It does not add data.",
        "2": "Speed is unaffected.",
        "3": "Labeling is a separate task."
      }
    }
  },
  {
    "id": "011eb89c-d77e-508e-ac0e-5d7741400a04",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "54702eca-c9d8-5022-9bf3-edb2b6d59d41",
    "topicName": "Ensemble Learning",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why does bagging mainly reduce variance rather than bias?",
    "options": [
      "It trains each model with a different loss function",
      "It increases tree depth automatically",
      "It removes features",
      "Averaging models trained on resampled data smooths fluctuations, but each model keeps similar systematic error"
    ],
    "correctOptionIndex": 3,
    "explanation": {
      "whyCorrect": "Averaging cancels random variation, not shared systematic bias.",
      "whyIncorrect": {
        "0": "The loss is typically the same.",
        "1": "Depth is a separate hyperparameter.",
        "2": "Bagging resamples rows, not features (unless random subspace)."
      }
    }
  },
  {
    "id": "014059bd-d26a-5ce6-b45c-432eec6760bd",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "77fbb0fc-2346-5df3-8bc5-ad3344ebe09e",
    "topicName": "Introduction to AI, ML & Data Analytics",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Unsupervised learning works with:",
    "options": [
      "Unlabeled data",
      "Only labeled data",
      "Only images",
      "Only text"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Unsupervised learning finds structure in unlabeled data.",
      "whyIncorrect": {
        "1": "Labels are absent.",
        "2": "Images are one data type.",
        "3": "Text is one data type."
      }
    }
  },
  {
    "id": "0159483c-9d40-5446-b135-3e0492fa1eb9",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "8c79d11d-8d56-5ea8-816a-505eff2082d8",
    "topicName": "Advanced Deep Learning",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A language model predicts:",
    "options": [
      "The next token in a sequence",
      "Encryption keys",
      "Network routes",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Language models predict tokens.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Routes are networking.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "0245a055-df2a-5821-90c8-e4f5ad7a012b",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "54702eca-c9d8-5022-9bf3-edb2b6d59d41",
    "topicName": "Ensemble Learning",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A voting classifier combines:",
    "options": [
      "Predictions from multiple models",
      "Encryption keys",
      "Network routes",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Voting combines predictions.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Routes are networking.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "028ae234-0269-57dc-8aa5-9b35209a23ea",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "f51f1883-d23e-557e-a14f-72779db5e588",
    "topicName": "Deep Learning Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A neural network is composed of:",
    "options": [
      "Layers of interconnected neurons",
      "Only database tables",
      "Only CSS rules",
      "Only network cables"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Neural nets have neuron layers.",
      "whyIncorrect": {
        "1": "Tables store data.",
        "2": "CSS styles.",
        "3": "Cables are physical."
      }
    }
  },
  {
    "id": "031629fa-a08b-5516-b630-d190e5793f54",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "50a52a36-c707-5e2a-8873-198f27a45714",
    "topicName": "Computer Vision",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Data augmentation in vision helps by:",
    "options": [
      "Creating varied training examples from existing images",
      "Encrypting images",
      "Deleting images",
      "Routing images"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Augmentation improves generalization.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Images are retained.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "047eb903-dd97-5ddd-b914-21200c55cfbb",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "0781d6e3-bfca-5ea9-94ca-3432e53c7fed",
    "topicName": "Data Collection & Pre-processing",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Data normalization typically:",
    "options": [
      "Scales values to a common range",
      "Deletes all values",
      "Encrypts values",
      "Adds random noise only"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Normalization scales values.",
      "whyIncorrect": {
        "1": "Values remain.",
        "2": "Encryption is separate.",
        "3": "Noise is separate."
      }
    }
  },
  {
    "id": "05571556-f34f-59b9-b75a-27530e5724d2",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "2d80ad12-9162-5adb-8f83-ff372064b4bd",
    "topicName": "Supervised Learning",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A training example consists of:",
    "options": [
      "Features and a label",
      "Encryption keys",
      "Network routes",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Examples pair features and labels.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Routes are networking.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "06f5cd6e-0ada-533f-b014-6ee71fea38e1",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "fa00fbf3-b646-59a5-990b-d4a9ddae543b",
    "topicName": "Feature Engineering & Selection",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Standardization scales features to:",
    "options": [
      "Zero mean and unit variance",
      "Only positive values",
      "Only negative values",
      "Random values"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Standardization centers and scales.",
      "whyIncorrect": {
        "1": "Values can be negative.",
        "2": "Values can be positive.",
        "3": "Scaling is deterministic."
      }
    }
  },
  {
    "id": "08a43004-a272-512b-bcce-c7fd5a3708cd",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "e8136355-2e00-52cc-9f1e-642958532222",
    "topicName": "Model Evaluation & Validation",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A validation set is used to:",
    "options": [
      "Tune hyperparameters without touching the test set",
      "Encrypt data",
      "Delete data",
      "Style data"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Validation supports tuning.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Data remains.",
        "3": "Styling is presentation."
      }
    }
  },
  {
    "id": "08b8b246-1968-552a-a320-cb72fed84eb4",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "f51f1883-d23e-557e-a14f-72779db5e588",
    "topicName": "Deep Learning Fundamentals",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why can vanishing gradients slow deep network training?",
    "options": [
      "Gradients become too small to update early layers effectively",
      "They encrypt gradients",
      "They remove gradients",
      "They disable training"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Small gradients hinder learning.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Gradients exist.",
        "3": "Training continues."
      }
    }
  },
  {
    "id": "09ce8de3-cb86-58df-976a-66c8c03bd707",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "88a10d22-66f0-5276-8713-fa58892ca03f",
    "topicName": "Model Deployment & MLOps Basics",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "MLOps applies DevOps practices to:",
    "options": [
      "Machine learning lifecycle management",
      "Web styling",
      "CPU design",
      "Network routing"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "MLOps manages ML lifecycles.",
      "whyIncorrect": {
        "1": "Web styling is CSS.",
        "2": "CPU design is hardware.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "09faf901-bf6f-5e2b-a8f4-6003cb1cb813",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "e36a3b38-9bec-557d-9bb8-02c2686182b7",
    "topicName": "Natural Language Processing (NLP)",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Machine translation is the task of:",
    "options": [
      "Converting text from one language into another",
      "Assigning grammatical tags to words",
      "Detecting people and places in text",
      "Measuring the emotional tone of text"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "It maps source-language text to target-language text.",
      "whyIncorrect": {
        "1": "That is POS tagging.",
        "2": "That is named entity recognition.",
        "3": "That is sentiment analysis."
      }
    }
  },
  {
    "id": "0a547cdf-ca7a-53a5-a07f-b1f920eb2ff2",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "66323421-82ff-5ed4-ac65-690828e5a6a2",
    "topicName": "Big Data Analytics (Introductory)",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is fault tolerance important in distributed big data systems?",
    "options": [
      "Node failures are common at scale",
      "Nodes never fail",
      "Data is encrypted",
      "Processing is disabled"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Fault tolerance maintains processing.",
      "whyIncorrect": {
        "1": "Failures occur.",
        "2": "Encryption is separate.",
        "3": "Processing continues."
      }
    }
  },
  {
    "id": "0affef4a-75dd-5c7c-bb25-873ce380b7e5",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "1d485740-5919-5711-a967-56e9ca52aa57",
    "topicName": "Unsupervised Learning",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "DBSCAN is a clustering algorithm based on:",
    "options": [
      "Density",
      "Encryption",
      "Network routes",
      "CPU cycles"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "DBSCAN uses density.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Routes are networking.",
        "3": "CPU cycles are hardware."
      }
    }
  },
  {
    "id": "0c33697b-5f10-5380-8390-43b0f8b7379e",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "1928b82b-cad6-571f-9542-565e8c720423",
    "topicName": "Python for AI & Data Analytics",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Pandas is commonly used for:",
    "options": [
      "Tabular data manipulation",
      "Encrypting traffic",
      "Styling pages",
      "Routing packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Pandas handles tabular data.",
      "whyIncorrect": {
        "1": "Encryption is TLS.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "0ec49bdb-c00d-54e6-ae1f-a52ab8a7d9b7",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "49d1c14d-0051-5b26-ac42-e8d656b5cb36",
    "topicName": "Mathematical Foundations",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is convexity desirable in optimization?",
    "options": [
      "Convex problems have a single global minimum, simplifying optimization",
      "It encrypts gradients",
      "It removes data",
      "It disables learning"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Convexity avoids local minima issues.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Data remains.",
        "3": "Learning continues."
      }
    }
  },
  {
    "id": "0f969f83-bfbe-5ada-90cf-bdf216690cee",
    "subjectId": "ai-ml",
    "subjectName": "AI & Machine Learning",
    "topicId": "88a10d22-66f0-5276-8713-fa58892ca03f",
    "topicName": "Model Deployment & MLOps Basics",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is data drift a concern after deployment?",
    "options": [
      "Input distributions can change, reducing model accuracy",
      "It encrypts data",
      "It removes models",
      "It disables serving"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Drift harms real-world accuracy.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Models remain.",
        "3": "Serving continues."
      }
    }
  },
  {
    "id": "00771bb6-c871-55d7-be4f-2a92e5d3f618",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "7299d2d7-feca-53fa-870b-350344cb0519",
    "topicName": "Indexing & File Organization",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "An index is used to:",
    "options": [
      "Speed up data retrieval",
      "Encrypt data",
      "Style pages",
      "Route packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Indexes speed retrieval.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "00cb416f-9a41-5afb-8852-256c2fd80a02",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "d5561a4d-783a-548c-aa11-44a872dc9d5e",
    "topicName": "Database Security",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is encryption at rest important for databases?",
    "options": [
      "It protects data if storage is exposed",
      "It encrypts CSS",
      "It removes authentication",
      "It disables TLS"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Encryption at rest protects stored data.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Authentication remains.",
        "3": "TLS remains."
      }
    }
  },
  {
    "id": "047a8bab-bef8-5ed9-b4e1-f124317fb04f",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "627e9ce0-94fa-5def-bcb1-ba74c3328875",
    "topicName": "Introduction to Database Systems",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Mapping cardinalities in ER modeling describe:",
    "options": [
      "How entities relate in number",
      "Encryption strength",
      "CSS rules",
      "Network routes"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Cardinality defines relationship counts.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "CSS rules style.",
        "3": "Routes are networking."
      }
    }
  },
  {
    "id": "047bf6a8-40c5-5ef5-afe9-83bd79f11e0f",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "8f42782b-624c-5945-88af-d72fe19f1879",
    "topicName": "Relational Database Concepts",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A foreign key references:",
    "options": [
      "A primary key in another table",
      "A CSS rule",
      "A network route",
      "A CPU register"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Foreign keys reference primary keys.",
      "whyIncorrect": {
        "1": "CSS rules style.",
        "2": "Routes are networking.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "047c190e-a7d2-58b6-96f3-725c82e2dea6",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "7299d2d7-feca-53fa-870b-350344cb0519",
    "topicName": "Indexing & File Organization",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A covering index helps because it:",
    "options": [
      "Contains all columns needed by a query",
      "Encrypts data",
      "Styles pages",
      "Routes packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Covering indexes avoid table lookups.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "048e59d8-5e28-5a84-ae84-29ab0d256f82",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "7e34e4ab-4587-574b-8a3d-f6ff8ce75189",
    "topicName": "Data Warehousing & Data Mining (Introductory)",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is incremental ETL preferred for large warehouses?",
    "options": [
      "It reduces processing time",
      "It encrypts data",
      "It removes tables",
      "It disables queries"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Incremental ETL saves time.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Tables remain.",
        "3": "Queries remain."
      }
    }
  },
  {
    "id": "04e4cf76-2249-5bb2-90a6-8a15db740694",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "31c2b15d-5734-5d44-8e50-94a1c9906688",
    "topicName": "Advanced SQL",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A SQL view is:",
    "options": [
      "A stored query presented as a virtual table",
      "A network route",
      "A CSS rule",
      "A CPU register"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Views expose query results.",
      "whyIncorrect": {
        "1": "Routes are networking.",
        "2": "CSS rules style.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "04f14241-b863-53ed-aded-4b689c9235c2",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "77f2ed28-3acf-5c57-88d4-930af9852814",
    "topicName": "Query Processing & Optimization",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A hash join is efficient for:",
    "options": [
      "Equality joins",
      "Range joins only",
      "Encryption",
      "Styling"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Hash joins suit equality.",
      "whyIncorrect": {
        "1": "Range joins favor other methods.",
        "2": "Encryption is security.",
        "3": "Styling is CSS."
      }
    }
  },
  {
    "id": "052fa3ef-e11d-55f1-bcfd-fb34eb59e00a",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "d1efc7fa-8911-5eeb-a272-e26ee5694ff5",
    "topicName": "Recovery Management",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Redo in recovery is used to:",
    "options": [
      "Reapply committed changes",
      "Encrypt data",
      "Style pages",
      "Route packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Redo reapplies committed work.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "05bc5864-da31-5ada-9b24-8f12348a61f8",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "9195cfe4-c51e-558c-8f02-9e0fa83332d2",
    "topicName": "Database System Architecture",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A read replica is used to:",
    "options": [
      "Offload read traffic",
      "Encrypt data",
      "Style pages",
      "Route packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Replicas handle reads.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "05c5ae1a-6982-56ec-8a0b-4835f6216c06",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "9195cfe4-c51e-558c-8f02-9e0fa83332d2",
    "topicName": "Database System Architecture",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A middleware layer in database architecture:",
    "options": [
      "Coordinates clients and servers",
      "Encrypts data",
      "Styles pages",
      "Routes packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Middleware coordinates access.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "07c344d0-3717-5787-8c4e-035016fddbfa",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "8f42782b-624c-5945-88af-d72fe19f1879",
    "topicName": "Relational Database Concepts",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A composite key consists of:",
    "options": [
      "Multiple attributes",
      "One attribute only",
      "No attributes",
      "Only foreign keys"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Composite keys use multiple attributes.",
      "whyIncorrect": {
        "1": "Single attributes are simple keys.",
        "2": "Keys have attributes.",
        "3": "Foreign keys are separate."
      }
    }
  },
  {
    "id": "07ecfe84-019a-543d-9051-550cd9a0f196",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "5a0443ee-6f39-56bf-9796-dbeef5be167f",
    "topicName": "Data Models",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The entity-relationship model is used for:",
    "options": [
      "Conceptual database design",
      "Encryption",
      "Styling",
      "Routing"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "ER models support conceptual design.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "08abfd1e-979c-56d0-b108-a638575c3675",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "09d5aa0d-0eee-59d8-8c28-c2cd03aa93ce",
    "topicName": "NoSQL & Modern Databases",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A graph database is well suited for:",
    "options": [
      "Highly connected data",
      "Only numeric data",
      "Only images",
      "Only encryption"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Graph DBs handle connected data.",
      "whyIncorrect": {
        "1": "Numeric data is general.",
        "2": "Images are media.",
        "3": "Encryption is security."
      }
    }
  },
  {
    "id": "09836233-c6ac-501a-9055-cce58349f500",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "8f42782b-624c-5945-88af-d72fe19f1879",
    "topicName": "Relational Database Concepts",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A relation in a database is a:",
    "options": [
      "Table",
      "Network route",
      "CSS rule",
      "CPU register"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Relations are tables.",
      "whyIncorrect": {
        "1": "Routes are networking.",
        "2": "CSS rules style.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "09f024d5-f0a1-5d88-a166-42aa0a0cf502",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "77f2ed28-3acf-5c57-88d4-930af9852814",
    "topicName": "Query Processing & Optimization",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Pushing selections down the query tree:",
    "options": [
      "Reduces intermediate result sizes",
      "Encrypts data",
      "Styles pages",
      "Routes packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Early selections reduce intermediates.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "0a39486e-b2f3-54a8-b3a7-dbe2d32c7c99",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "d1efc7fa-8911-5eeb-a272-e26ee5694ff5",
    "topicName": "Recovery Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A full backup copies:",
    "options": [
      "All data",
      "Only changes",
      "Only logs",
      "Only indexes"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Full backups copy all data.",
      "whyIncorrect": {
        "1": "Incremental copies changes.",
        "2": "Logs are separate.",
        "3": "Indexes are separate."
      }
    }
  },
  {
    "id": "0aff10df-cc6d-5abd-b828-c24be7c47c14",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "b443dc27-b3b5-505b-8616-92e737bef08c",
    "topicName": "Distributed Databases",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A distributed query accesses:",
    "options": [
      "Data across multiple nodes",
      "Only local data",
      "Encryption keys",
      "CSS rules"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Distributed queries span nodes.",
      "whyIncorrect": {
        "1": "Multiple nodes are used.",
        "2": "Encryption is security.",
        "3": "CSS rules style."
      }
    }
  },
  {
    "id": "0bbb4a7e-bbd4-57bb-8acf-e5ab75347160",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "fb89b39a-7f25-5229-a20b-7668521f4a8b",
    "topicName": "Relational Algebra & Calculus",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Union in relational algebra combines:",
    "options": [
      "Rows from two relations",
      "Encryption keys",
      "CSS rules",
      "Network routes"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Union combines rows.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "CSS rules style.",
        "3": "Routes are networking."
      }
    }
  },
  {
    "id": "0c550b33-77b9-5635-9510-3cb76048e52a",
    "subjectId": "databases",
    "subjectName": "Databases",
    "topicId": "d5561a4d-783a-548c-aa11-44a872dc9d5e",
    "topicName": "Database Security",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is column-level encryption used?",
    "options": [
      "To protect sensitive fields selectively",
      "It encrypts CSS",
      "It removes tables",
      "It disables queries"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Column encryption protects fields.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Tables remain.",
        "3": "Queries remain."
      }
    }
  },
  {
    "id": "017f8b38-e444-5f68-8c82-9addc4709284",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "cff53529-04c0-5863-946a-ee6056ab5746",
    "topicName": "Linear Data Structures",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A stack follows which ordering?",
    "options": [
      "FIFO",
      "LIFO",
      "Priority",
      "Random"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Stacks are Last-In, First-Out.",
      "whyIncorrect": {
        "0": "Queues are FIFO.",
        "2": "Priority queues use priority.",
        "3": "Not random."
      }
    }
  },
  {
    "id": "043bdbca-f5b8-5ed5-b218-d6b8a1e1e487",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "23bc49cc-8bef-5b16-b582-faefa6a3fc79",
    "topicName": "Sorting Algorithms",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Which sort is in-place?",
    "options": [
      "Merge sort",
      "Quick sort",
      "Counting sort",
      "Radix sort"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Quicksort sorts in place with O(log n) stack.",
      "whyIncorrect": {
        "0": "Merge needs O(n) buffer.",
        "2": "Counting needs extra array.",
        "3": "Radix needs buckets."
      }
    }
  },
  {
    "id": "044041a0-e631-548d-9eba-35052ca3d1ee",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "1210c6fb-c38e-509e-ad2c-67d394979634",
    "topicName": "Algorithm Design Techniques",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Dynamic programming is best when a problem has:",
    "options": [
      "No structure",
      "Overlapping subproblems and optimal substructure",
      "Only one solution",
      "Random outcomes"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "DP caches overlapping subproblem results.",
      "whyIncorrect": {
        "0": "Requires structure.",
        "2": "Multiple candidates exist.",
        "3": "Deterministic."
      }
    }
  },
  {
    "id": "04578749-e046-5244-8879-b49149bffc9d",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "8a5ddbe2-f5b0-5b87-b4d9-fbd865064d51",
    "topicName": "String Algorithms",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Suffix automaton of a string of length n has at most:",
    "options": [
      "n states",
      "2n - 1 states",
      "n\u00b2 states",
      "2\u207f states"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Suffix automata have at most 2n-1 states.",
      "whyIncorrect": {
        "0": "Underestimate.",
        "2": "Quadratic is infeasible.",
        "3": "Exponential is infeasible."
      }
    }
  },
  {
    "id": "0457c4cb-571d-5f50-ac5a-f2e332e5eade",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "b8494a44-be1c-5ec3-83f6-b7057729c5b6",
    "topicName": "Hashing",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Robin Hood hashing improves on linear probing by:",
    "options": [
      "Using linked lists",
      "Limiting probe length variance across keys",
      "Hashing twice",
      "Removing tombstones"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Robin Hood equalises probe distances.",
      "whyIncorrect": {
        "0": "No chaining.",
        "2": "Single hash.",
        "3": "Tombstones still needed."
      }
    }
  },
  {
    "id": "04cc3695-04f3-5d21-8d43-6fca9bd73335",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "23bc49cc-8bef-5b16-b582-faefa6a3fc79",
    "topicName": "Sorting Algorithms",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Timsort (hybrid) achieves best behaviour by combining:",
    "options": [
      "Counting and radix",
      "Merge sort and insertion sort",
      "Quicksort and heap sort",
      "Only bubble sort"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Timsort uses natural runs (insertion) then merges.",
      "whyIncorrect": {
        "0": "Not counting/radix.",
        "2": "Not quick/heap.",
        "3": "Not bubble."
      }
    }
  },
  {
    "id": "058124cf-6972-5dc3-b2ed-3194e3bbc4cc",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "5a6e5339-0c9b-556f-9d80-8a81585c7b48",
    "topicName": "Foundations of Data Structure and Algorithms",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Two sequential loops each O(n) gives:",
    "options": [
      "O(n)",
      "O(2n\u00b2)",
      "O(n\u00b2)",
      "O(log n)"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Two linear passes sum to O(n).",
      "whyIncorrect": {
        "1": "No nesting.",
        "2": "Quadratic requires nesting.",
        "3": "No halving."
      }
    }
  },
  {
    "id": "0616fcd3-b00e-501a-88d9-bbd022b2ae53",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "6a6752b7-8a9b-5723-bad0-19cb5017afa6",
    "topicName": "Searching Algorithms",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Which search can find the insertion point of a missing key in O(log n)?",
    "options": [
      "Linear search",
      "Binary search",
      "Hash set lookup",
      "BFS"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Binary search returns the insertion index.",
      "whyIncorrect": {
        "0": "Linear is O(n).",
        "2": "Hashing loses order information.",
        "3": "BFS is graph traversal."
      }
    }
  },
  {
    "id": "082b53b4-74e4-5637-a793-fdb1ebf4fe87",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "8a5ddbe2-f5b0-5b87-b4d9-fbd865064d51",
    "topicName": "String Algorithms",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Boyer-Moore string search is typically fast because it:",
    "options": [
      "Compares every character",
      "Skips characters using bad-character and good-suffix heuristics",
      "Requires sorting",
      "Is O(n\u00b2)"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Heuristics allow large skips.",
      "whyIncorrect": {
        "0": "Skips are the advantage.",
        "2": "Sorting is separate.",
        "3": "Fast in practice, not quadratic."
      }
    }
  },
  {
    "id": "089922c0-f19f-5585-8d04-737c3c10d2e2",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "b6bc93be-254b-50ec-a14d-b04cb1216e48",
    "topicName": "Graph Algorithms",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A cycle is a path that:",
    "options": [
      "Never repeats",
      "Starts and ends at the same vertex",
      "Has no edges",
      "Is sorted"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Cycles return to start.",
      "whyIncorrect": {
        "0": "Non-repeating is a simple path.",
        "2": "Cycles have edges.",
        "3": "Sorting is separate."
      }
    }
  },
  {
    "id": "08c6b47e-96de-5000-9bd6-4cd36bf67f60",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "b6bc93be-254b-50ec-a14d-b04cb1216e48",
    "topicName": "Graph Algorithms",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "BFS visits vertices:",
    "options": [
      "Depth first",
      "Level by level",
      "Random order",
      "Reverse order"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "BFS explores by level.",
      "whyIncorrect": {
        "0": "DFS is depth-first.",
        "2": "Order is deterministic.",
        "3": "Not reverse."
      }
    }
  },
  {
    "id": "0961ba0c-9bad-5445-8d44-5d783ec45e37",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "8a5ddbe2-f5b0-5b87-b4d9-fbd865064d51",
    "topicName": "String Algorithms",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Longest common subsequence (LCS) differs from longest common substring in that LCS:",
    "options": [
      "Requires contiguous characters",
      "Does not require contiguous characters",
      "Is always shorter",
      "Ignores order"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Subsequences need not be contiguous.",
      "whyIncorrect": {
        "0": "Contiguous is substring.",
        "2": "Can be equal or longer.",
        "3": "Order is preserved."
      }
    }
  },
  {
    "id": "09f5080d-2bd2-5ba0-9da7-f5ab515149ff",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "be4e9a07-fb06-53c2-a59c-a1c06260d592",
    "topicName": "Complexity & Optimization",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A repeated operation that is O(n) occasionally but O(1) typically can have amortised cost of:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n\u00b2)"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Rare expensive ops spread over many cheap ones \u00e2\u2020\u2019 O(1).",
      "whyIncorrect": {
        "1": "Log is not the amortised bound.",
        "2": "Per-op is amortised, not worst.",
        "3": "Quadratic is not amortised."
      }
    }
  },
  {
    "id": "0b609ca1-dde7-5705-a734-b81d84bfabd7",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "be4e9a07-fb06-53c2-a59c-a1c06260d592",
    "topicName": "Complexity & Optimization",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Amortised complexity describes:",
    "options": [
      "Best-case",
      "Average cost per operation over many operations",
      "Worst-case",
      "Memory cost"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Amortised spreads occasional high costs.",
      "whyIncorrect": {
        "0": "Best case is separate.",
        "2": "Worst case is separate.",
        "3": "Primarily time."
      }
    }
  },
  {
    "id": "0b99fc49-7c42-5a88-bd29-f03f30fd42a7",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "be4e9a07-fb06-53c2-a59c-a1c06260d592",
    "topicName": "Complexity & Optimization",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "For T(n) = 4T(n/2) + n, the master theorem case is:",
    "options": [
      "Case 1",
      "Case 2",
      "Case 3",
      "Undefined"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "n^log\u00e2\u201a\u201a4 = n\u00c2\u00b2 dominates f(n)=n; case 1 \u00e2\u2020\u2019 \u00ce\u02dc(n\u00c2\u00b2).",
      "whyIncorrect": {
        "1": "Case 2 requires equal order.",
        "2": "f(n) is smaller, not larger.",
        "3": "Case applies."
      }
    }
  },
  {
    "id": "0bb061e0-c638-5e61-a663-8ca1278bd2d2",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "5a6e5339-0c9b-556f-9d80-8a81585c7b48",
    "topicName": "Foundations of Data Structure and Algorithms",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "O(1) means the runtime is:",
    "options": [
      "Proportional to input",
      "Constant regardless of input size",
      "Logarithmic",
      "Quadratic"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "O(1) = constant time.",
      "whyIncorrect": {
        "0": "That is O(n).",
        "2": "That is O(log n).",
        "3": "That is O(n\u00c2\u00b2)."
      }
    }
  },
  {
    "id": "0d2bcd22-7b80-59cd-8dd2-fc2698149dd4",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "5a6e5339-0c9b-556f-9d80-8a81585c7b48",
    "topicName": "Foundations of Data Structure and Algorithms",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Amortised analysis is used to:",
    "options": [
      "Analyse best case only",
      "Average cost per operation over a sequence",
      "Ignore costs",
      "Analyse memory"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Amortised spreads occasional expensive ops across many cheap ones.",
      "whyIncorrect": {
        "0": "Not best case.",
        "2": "Costs are averaged, not ignored.",
        "3": "Primarily time."
      }
    }
  },
  {
    "id": "0d36222e-46d6-5acb-9b99-0e022530ffa1",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "43c60631-b4e8-5ff0-8504-69cc7551aa3d",
    "topicName": "Tree Algorithms",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Level order traversal uses:",
    "options": [
      "A stack",
      "A queue",
      "Recursion only",
      "Random order"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "BFS uses a queue for level ordering.",
      "whyIncorrect": {
        "0": "DFS uses a stack.",
        "2": "Recursion is DFS.",
        "3": "Order is deterministic."
      }
    }
  },
  {
    "id": "0eb98af3-abf2-5ece-846a-6b6e77b85877",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "5a6e5339-0c9b-556f-9d80-8a81585c7b48",
    "topicName": "Foundations of Data Structure and Algorithms",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "An algorithm's space complexity measures:",
    "options": [
      "Time to run",
      "Extra memory used relative to input size",
      "Disk usage",
      "Network traffic"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Space complexity tracks auxiliary memory growth.",
      "whyIncorrect": {
        "0": "That is time.",
        "2": "Disk is storage.",
        "3": "Network is separate."
      }
    }
  },
  {
    "id": "0f175659-e1e8-5077-81ef-1554c531de29",
    "subjectId": "dsa",
    "subjectName": "Data Structures and Algorithms",
    "topicId": "655afd05-afe8-5122-ae02-bd8fd71df188",
    "topicName": "Advanced Data Structures",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A suffix array stores:",
    "options": [
      "All substrings",
      "Start indices of sorted suffixes",
      "Only hashes",
      "Only pointers"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Suffix arrays list sorted suffixes by start index.",
      "whyIncorrect": {
        "0": "Substrings are not all stored.",
        "2": "Hashes are separate.",
        "3": "Pointers are not stored by themselves."
      }
    }
  },
  {
    "id": "006aefb4-2171-5ce8-b097-864bfa3212f8",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "6418eea3-a839-5fa2-8be1-0b1ed1184b8e",
    "topicName": "Transport Layer",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Triple duplicate ACKs trigger:",
    "options": [
      "Timeout",
      "Fast retransmit of the missing segment",
      "SYN flood",
      "Connection reset"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Triple dup ACKs indicate loss; sender fast-retransmits before RTO.",
      "whyIncorrect": {
        "0": "Timeout is slower.",
        "2": "SYN flood is an attack.",
        "3": "RST is separate."
      }
    }
  },
  {
    "id": "015ea059-4f11-5139-9e72-15e2912a07b8",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "77e6543d-4189-5c9b-9358-4a5bd2994174",
    "topicName": "Network Security (Networks Perspective)",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "IP spoofing means:",
    "options": [
      "Encrypting an IP header",
      "Forging the source address of a packet",
      "Assigning two IPs to a host",
      "Blocking an IP"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Spoofing falsifies the source IP to hide origin or bypass filters.",
      "whyIncorrect": {
        "0": "IPsec encrypts; spoofing does not.",
        "2": "Dual-homing is separate.",
        "3": "Blocking is a control."
      }
    }
  },
  {
    "id": "024c2a8b-35cb-59de-a65b-29dc315558f0",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "b7cab811-4539-5a76-9078-17e222fb1a7d",
    "topicName": "Cloud Computing",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A monolith is broken into microservices. Which operational challenge most typically increases?",
    "options": [
      "Distributed tracing and inter-service communication",
      "Single-node deploy speed",
      "Language monoculture",
      "Monolithic testing ease"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "More services \u00e2\u2020\u2019 more network calls and tracing complexity.",
      "whyIncorrect": {
        "1": "Deploys can become smaller.",
        "2": "Monoculture may persist.",
        "3": "Testing becomes harder, not easier."
      }
    }
  },
  {
    "id": "03440713-3c61-51a1-b220-260ae2ccbdd8",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "54cdc119-d9d4-512b-bfa2-b7e1df756a26",
    "topicName": "Network Layer",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A packet with TTL=3 starts at host A and must cross 3 routers. Where is it dropped?",
    "options": [
      "First router",
      "Second router",
      "Third router",
      "Reaches B"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "Routers decrement: 3\u00e2\u2020\u20192 (R1), 2\u00e2\u2020\u20191 (R2), 1\u00e2\u2020\u20190 (R3, dropped).",
      "whyIncorrect": {
        "0": "2 remains after R1.",
        "1": "1 remains after R2.",
        "3": "TTL 0 prevents forwarding."
      }
    }
  },
  {
    "id": "048e9316-94fa-5660-8fe2-e8256c812a83",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "13e05fd7-638c-5ce0-a76f-d9e5b0688cf3",
    "topicName": "Application Layer",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Which statement about peer-to-peer file distribution is true?",
    "options": [
      "It always downloads slower as peers increase",
      "It needs a single powerful server",
      "Its total upload capacity grows as more peers join",
      "It cannot be used for large files"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "Each new peer both consumes and contributes bandwidth.",
      "whyIncorrect": {
        "0": "Distribution time stays low as the swarm grows.",
        "1": "That is client-server.",
        "3": "P2P is widely used for large files."
      }
    }
  },
  {
    "id": "055ecb95-3e55-5e57-acf7-58c69e16b904",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "13e05fd7-638c-5ce0-a76f-d9e5b0688cf3",
    "topicName": "Application Layer",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "In a recursive DNS query, who is responsible for finding the final answer?",
    "options": [
      "The queried resolver on the client's behalf",
      "The root server, which always returns the IP",
      "The client, which contacts every server",
      "The authoritative server, which contacts the client"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "The resolver follows referrals recursively.",
      "whyIncorrect": {
        "1": "Roots only refer to TLDs.",
        "2": "That is iterative.",
        "3": "Authoritative servers only answer."
      }
    }
  },
  {
    "id": "06f1c6e9-d9ab-534a-88c7-ef1403f939ee",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "b7cab811-4539-5a76-9078-17e222fb1a7d",
    "topicName": "Cloud Computing",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Data residency requirements mean an organisation must:",
    "options": [
      "Store all data on-premises",
      "Keep certain data within specified legal jurisdictions",
      "Encrypt everything",
      "Avoid cloud entirely"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Data residency restricts where data may be stored by jurisdiction.",
      "whyIncorrect": {
        "0": "On-prem is not required.",
        "2": "Encryption is separate.",
        "3": "Cloud can be used with the right region."
      }
    }
  },
  {
    "id": "081c7eab-f73a-542e-9068-50116ba4b515",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "d1d00295-0136-5597-9a27-71e2dc9f5064",
    "topicName": "Data Link Layer",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Ethernet is specified by which IEEE standard?",
    "options": [
      "802.3",
      "802.11",
      "802.15",
      "802.16"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Ethernet = 802.3.",
      "whyIncorrect": {
        "1": "Wi-Fi.",
        "2": "PAN.",
        "3": "WiMAX."
      }
    }
  },
  {
    "id": "086bde21-c7c0-5cf0-9d26-2b2665004c27",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "5aa72314-fbfa-56f9-94e5-ce9d97286853",
    "topicName": "Computer Networks",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "In a bus topology, what happens if the main backbone cable is cut?",
    "options": [
      "Nothing; each device has its own cable",
      "Only the nearest device loses connectivity",
      "Traffic is rerouted automatically",
      "The whole segment on that side fails"
    ],
    "correctOptionIndex": 3,
    "explanation": {
      "whyCorrect": "The backbone is a single point of failure.",
      "whyIncorrect": {
        "0": "That is a star.",
        "1": "All devices on the segment are affected.",
        "2": "A bus has no alternate path."
      }
    }
  },
  {
    "id": "09983658-9e18-5dcc-9a2b-6fbdb9da1ae9",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "429de76f-fd53-51ac-b244-f122827975f3",
    "topicName": "Wireless Networks",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A 20 MHz 802.11 channel achieves 0.7 bits/Hz spectral efficiency. What is the approximate maximum data rate?",
    "options": [
      "7 Mbps",
      "14 Mbps",
      "70 Mbps",
      "140 Mbps"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "20e6 \u00c3\u2014 0.7 = 14 Mbps.",
      "whyIncorrect": {
        "0": "Off by 2.",
        "2": "Off by 5.",
        "3": "Off by 10."
      }
    }
  },
  {
    "id": "09c7180b-78f7-55c4-b100-42f4d0b699ee",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "f0d08a32-8b96-5448-89c7-d4693458d702",
    "topicName": "Data Communication",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A 1 MHz channel has an SNR of 0 dB. According to Shannon, what is its capacity?",
    "options": [
      "0 bps",
      "0.5 Mbps",
      "1 Mbps",
      "2 Mbps"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "0 dB \u00e2\u2020\u2019 SNR = 1. C = 1e6 \u00c3\u2014 log2(2) = 1 Mbps.",
      "whyIncorrect": {
        "0": "SNR=1, not 0.",
        "1": "Would need SNR \u00e2\u2030\u02c6 \u00e2\u02c6\u20193.9 dB.",
        "3": "Would need SNR = 3."
      }
    }
  },
  {
    "id": "0b4f4257-8e58-5786-b09f-f6be4e94c192",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "d1d00295-0136-5597-9a27-71e2dc9f5064",
    "topicName": "Data Link Layer",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "PPP is commonly used for:",
    "options": [
      "Local Wi-Fi",
      "Point-to-point links such as serial or DSL",
      "Data centre switching",
      "Cellular core"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "PPP is a point-to-point L2 protocol.",
      "whyIncorrect": {
        "0": "Wi-Fi uses 802.11.",
        "2": "Data centres use Ethernet.",
        "3": "Cellular core is separate."
      }
    }
  },
  {
    "id": "0b626cf0-3c22-5ebc-a635-a497d170a874",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "13e05fd7-638c-5ce0-a76f-d9e5b0688cf3",
    "topicName": "Application Layer",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "HTTP is described as stateless. What does this mean?",
    "options": [
      "Connections close after each request",
      "No user data is sent",
      "The client cannot send two requests",
      "The server retains no memory of earlier requests from the same client"
    ],
    "correctOptionIndex": 3,
    "explanation": {
      "whyCorrect": "Each request is treated independently.",
      "whyIncorrect": {
        "0": "Persistent connections contradict this.",
        "1": "Stateless is about memory, not data.",
        "2": "Many requests allowed."
      }
    }
  },
  {
    "id": "0ba003e5-9b0d-52c9-ac24-4f15c7cbc350",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "13e05fd7-638c-5ce0-a76f-d9e5b0688cf3",
    "topicName": "Application Layer",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Which protocol is used to send email from a client to a mail server?",
    "options": [
      "FTP",
      "SMTP",
      "IMAP",
      "POP3"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "SMTP is the push protocol for submitting and relaying mail.",
      "whyIncorrect": {
        "0": "FTP is file transfer.",
        "2": "IMAP reads mail.",
        "3": "POP3 retrieves mail."
      }
    }
  },
  {
    "id": "0bae64ea-0061-5859-9cfa-0a9194dd4c85",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "f0d08a32-8b96-5448-89c7-d4693458d702",
    "topicName": "Data Communication",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "For an analog channel, bandwidth refers to:",
    "options": [
      "The physical length of the medium",
      "The range of frequencies the channel passes",
      "The number of connected devices",
      "The error rate"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Analog bandwidth is the frequency range the channel can carry.",
      "whyIncorrect": {
        "0": "Length affects attenuation, not bandwidth.",
        "2": "Device count is unrelated.",
        "3": "Error rate is separate."
      }
    }
  },
  {
    "id": "0dc4afc3-fb02-583a-90b0-8e5c9d7045dd",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "77e6543d-4189-5c9b-9358-4a5bd2994174",
    "topicName": "Network Security (Networks Perspective)",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "IPsec transport mode versus tunnel mode: transport mode protects:",
    "options": [
      "The entire packet inside a new IP header",
      "The payload while keeping the original IP header",
      "Only the header",
      "Nothing"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Transport mode keeps the original IP header and protects the payload.",
      "whyIncorrect": {
        "0": "That is tunnel mode.",
        "2": "Headers are partly covered.",
        "3": "Payload is protected."
      }
    }
  },
  {
    "id": "0df2fa82-d822-5ce0-9849-5f9e109f8a9f",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "13e05fd7-638c-5ce0-a76f-d9e5b0688cf3",
    "topicName": "Application Layer",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "What is the main job of the Domain Name System (DNS)?",
    "options": [
      "Assign IP addresses to hosts",
      "Translate domain names into IP addresses",
      "Deliver email",
      "Encrypt browser traffic"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "DNS maps names to addresses.",
      "whyIncorrect": {
        "0": "DHCP assigns IPs.",
        "2": "SMTP delivers mail.",
        "3": "TLS encrypts."
      }
    }
  },
  {
    "id": "0e6e8991-79a4-5572-8cb5-1bcc91dfaddd",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "429de76f-fd53-51ac-b244-f122827975f3",
    "topicName": "Wireless Networks",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The 802.11 MAC uses which access method?",
    "options": [
      "CSMA/CD",
      "CSMA/CA",
      "Token ring",
      "Polling"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Wi-Fi uses collision avoidance.",
      "whyIncorrect": {
        "0": "CSMA/CD is wired Ethernet.",
        "2": "Token ring is a different LAN.",
        "3": "Polling is not the 802.11 method."
      }
    }
  },
  {
    "id": "0f1144be-61b2-52bc-aa51-0d9976ca5d2b",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "b7cab811-4539-5a76-9078-17e222fb1a7d",
    "topicName": "Cloud Computing",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Amazon Web Services (AWS) is:",
    "options": [
      "A cloud provider",
      "A programming language",
      "A database standard",
      "A network cable"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "AWS is a leading public cloud provider.",
      "whyIncorrect": {
        "1": "Programming languages are separate.",
        "2": "SQL is a DB standard.",
        "3": "Cables are physical."
      }
    }
  },
  {
    "id": "10768dbf-dfe1-561d-90ac-25d79d797d3b",
    "subjectId": "networks-cloud",
    "subjectName": "Computer Networks & Cloud",
    "topicId": "5aa72314-fbfa-56f9-94e5-ce9d97286853",
    "topicName": "Computer Networks",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Which device forwards packets between different networks using IP addresses?",
    "options": [
      "Router",
      "Hub",
      "Repeater",
      "Modem"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Routers make forwarding decisions from IP addresses.",
      "whyIncorrect": {
        "1": "Hubs repeat at Layer 1.",
        "2": "Repeaters extend distance.",
        "3": "Modems convert signals."
      }
    }
  },
  {
    "id": "01c39070-cae2-5ea2-a0b2-799d7e001d74",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "f3bebe1d-1663-57f1-93a9-9b553dc558b4",
    "topicName": "Input / Output Systems",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Port-mapped I/O uses:",
    "options": [
      "A separate I/O address space",
      "Only memory addresses",
      "Only DMA",
      "Only interrupts"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Port-mapped I/O uses dedicated I/O ports.",
      "whyIncorrect": {
        "1": "That is memory-mapped I/O.",
        "2": "DMA is separate.",
        "3": "Interrupts may still be used."
      }
    }
  },
  {
    "id": "0233edb8-e098-56d5-b232-69e5606a6018",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "acf7863e-1c7d-5f4b-a0d0-2ea581b16157",
    "topicName": "CPU Scheduling",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A smaller RR quantum improves responsiveness but increases:",
    "options": [
      "Throughput",
      "Context-switch overhead",
      "Memory use",
      "Burst times"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Frequent switches add overhead.",
      "whyIncorrect": {
        "0": "Throughput often drops.",
        "2": "Memory is unaffected.",
        "3": "Burst times are intrinsic."
      }
    }
  },
  {
    "id": "02364789-602b-5d19-999b-778b385f32a7",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "acf7863e-1c7d-5f4b-a0d0-2ea581b16157",
    "topicName": "CPU Scheduling",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A time quantum is used by:",
    "options": [
      "FCFS",
      "Round Robin",
      "SJF",
      "Priority only"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "RR gives each process a fixed quantum.",
      "whyIncorrect": {
        "0": "FCFS runs to completion.",
        "2": "SJF uses burst length.",
        "3": "Priority need not use quanta."
      }
    }
  },
  {
    "id": "03bacef8-04ee-5db2-956a-7a3f0426cef5",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "51ed027e-45f7-53e6-9b36-b889db4adf1a",
    "topicName": "Memory Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A Translation Lookaside Buffer (TLB) caches:",
    "options": [
      "Disk blocks",
      "Page table entries",
      "File names",
      "CPU registers"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "The TLB holds recent virtual-to-physical mappings.",
      "whyIncorrect": {
        "0": "Disk blocks are cached elsewhere.",
        "2": "Names are file-system data.",
        "3": "Registers are CPU state."
      }
    }
  },
  {
    "id": "03bed883-f0c6-52cf-892e-0a4c11a588ba",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "00fa987a-606c-55ac-90ae-f6e937ed1722",
    "topicName": "File System Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "An inode typically stores:",
    "options": [
      "The file's contents",
      "Metadata such as size, permissions and block pointers",
      "The directory name",
      "The disk model"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Inodes hold metadata and block pointers.",
      "whyIncorrect": {
        "0": "Contents are in data blocks.",
        "2": "Names are in directories.",
        "3": "Model is hardware."
      }
    }
  },
  {
    "id": "03c2953c-e062-5db3-81fb-4c5d0738282b",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "2a846441-59d4-55d5-bf83-6a9a0b01566a",
    "topicName": "Introduction to Operating Systems",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "The main advantage of a multiprocessor system over a single-processor system is:",
    "options": [
      "Eliminating all synchronization problems",
      "Increased throughput and parallel execution",
      "Guaranteed lower power use",
      "No need for an OS"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Multiple CPUs can execute work in parallel.",
      "whyIncorrect": {
        "0": "Synchronization becomes harder.",
        "2": "Power use may increase.",
        "3": "An OS is still required."
      }
    }
  },
  {
    "id": "03fee135-6853-50f1-8037-2c5c82a6aa32",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "51ed027e-45f7-53e6-9b36-b889db4adf1a",
    "topicName": "Memory Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Thrashing occurs when:",
    "options": [
      "The system spends most time paging instead of executing",
      "The CPU is idle",
      "Disk is full",
      "Memory is empty"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Excessive page faults starve useful work.",
      "whyIncorrect": {
        "1": "Idle CPU alone is not thrashing.",
        "2": "Disk fullness is separate.",
        "3": "Empty memory is not thrashing."
      }
    }
  },
  {
    "id": "04d9c6a9-ec83-513f-bba7-af697001111c",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "99ebde10-ab05-53e4-a1b7-5a61996c6b9f",
    "topicName": "Operating System Structures",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why does message passing in a microkernel often reduce performance compared with direct kernel calls?",
    "options": [
      "It avoids protection",
      "It adds IPC and scheduling overhead",
      "It disables memory",
      "It removes system calls"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Services must communicate through messages and context switches.",
      "whyIncorrect": {
        "0": "Protection is maintained.",
        "2": "Memory remains enabled.",
        "3": "System calls still exist."
      }
    }
  },
  {
    "id": "07a9afc4-7e40-53ea-a0a4-4cea646d2114",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "51ed027e-45f7-53e6-9b36-b889db4adf1a",
    "topicName": "Memory Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Demand paging loads a page:",
    "options": [
      "Before it is ever referenced",
      "Only when it is referenced and not present",
      "At boot for all pages",
      "Never"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Demand paging brings pages in on page faults.",
      "whyIncorrect": {
        "0": "That would be prefetching.",
        "2": "Loading all pages is not demand paging.",
        "3": "Pages are loaded when needed."
      }
    }
  },
  {
    "id": "07c51769-9aae-5e72-92b7-ac4ca71ebebc",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "2dc4a505-3e61-57be-b6b8-365fd8e19cb7",
    "topicName": "Process Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A named pipe differs from an anonymous pipe because a named pipe:",
    "options": [
      "Has a file-system name and can be used by unrelated processes",
      "Cannot transfer data",
      "Only works with threads",
      "Requires no kernel"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Named pipes have a path and can connect unrelated processes.",
      "whyIncorrect": {
        "1": "Data is transferred.",
        "2": "Processes use them.",
        "3": "Kernel support is needed."
      }
    }
  },
  {
    "id": "09e27c22-ae2f-5c4b-9fcf-66114a66021b",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "eb055e5a-e6a2-504b-a5cc-77d5fd3567da",
    "topicName": "Thread Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "POSIX threads are commonly created with:",
    "options": [
      "pthread_create",
      "fork",
      "exec",
      "open"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "pthread_create creates a POSIX thread.",
      "whyIncorrect": {
        "1": "fork creates a process.",
        "2": "exec replaces an image.",
        "3": "open opens a file."
      }
    }
  },
  {
    "id": "0a27fe47-3b52-5538-87cc-975190ace517",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "f3bebe1d-1663-57f1-93a9-9b553dc558b4",
    "topicName": "Input / Output Systems",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Double buffering improves throughput by:",
    "options": [
      "Removing all memory",
      "Overlapping I/O of one buffer with processing of the other",
      "Disabling interrupts",
      "Reducing memory"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Double buffering overlaps computation and I/O.",
      "whyIncorrect": {
        "0": "Memory is used.",
        "2": "Interrupts remain.",
        "3": "More memory is used."
      }
    }
  },
  {
    "id": "0a743403-8240-52d4-b1bf-b5531b7352d2",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "2a846441-59d4-55d5-bf83-6a9a0b01566a",
    "topicName": "Introduction to Operating Systems",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A microkernel-based design moves as much functionality as possible into user space. The main trade-off is:",
    "options": [
      "Lower portability but faster execution",
      "Greater isolation and reliability at the cost of more inter-process communication overhead",
      "Reduced security",
      "No scheduling capability"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Isolation improves reliability but message passing adds overhead.",
      "whyIncorrect": {
        "0": "Portability usually improves.",
        "2": "Security often improves.",
        "3": "Scheduling remains in the microkernel."
      }
    }
  },
  {
    "id": "0a8e3655-d642-5d7f-9d0f-d34d8fbfa4f9",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "2dc4a505-3e61-57be-b6b8-365fd8e19cb7",
    "topicName": "Process Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A pipe is:",
    "options": [
      "A hardware component",
      "A unidirectional IPC channel between processes",
      "A type of thread",
      "A scheduling policy"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Pipes are byte streams between processes.",
      "whyIncorrect": {
        "0": "Pipes are software.",
        "2": "Threads are separate.",
        "3": "Scheduling is separate."
      }
    }
  },
  {
    "id": "0ab0db1b-6caf-57c0-8ef8-20a9c03ce5ed",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "2dc4a505-3e61-57be-b6b8-365fd8e19cb7",
    "topicName": "Process Management",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Which is an advantage of message passing over shared memory?",
    "options": [
      "Faster for large transfers",
      "Explicit synchronisation through send/receive",
      "No kernel involvement",
      "No buffers"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Send/receive provide synchronisation and isolation.",
      "whyIncorrect": {
        "0": "Message passing copies data.",
        "2": "Kernel mediates often.",
        "3": "Buffers are typically used."
      }
    }
  },
  {
    "id": "0b6b7a87-dea7-5257-bdec-e4de5aa273b4",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "eb055e5a-e6a2-504b-a5cc-77d5fd3567da",
    "topicName": "Thread Management",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Thread-local storage is useful because:",
    "options": [
      "It lets each thread keep independent state without locks",
      "It shares all variables",
      "It removes the need for stacks",
      "It disables context switches"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "TLS avoids races on per-thread variables.",
      "whyIncorrect": {
        "1": "It is not shared.",
        "2": "Stacks remain.",
        "3": "Context switches remain."
      }
    }
  },
  {
    "id": "0baa9dcd-5f70-558b-ba75-889040850aee",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "48a7bba6-0d8e-580a-83f5-950991b7385d",
    "topicName": "Deadlocks",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Deadlock detection determines:",
    "options": [
      "Whether a deadlock exists by examining resource allocation",
      "The optimum schedule",
      "How to compile the kernel",
      "The CPU load"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Detection analyses the allocation graph or matrix.",
      "whyIncorrect": {
        "1": "Scheduling is separate.",
        "2": "Compilation is separate.",
        "3": "Load is separate."
      }
    }
  },
  {
    "id": "0d922e67-3052-5dc9-9a09-9f786e2a9b40",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "2dc4a505-3e61-57be-b6b8-365fd8e19cb7",
    "topicName": "Process Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A process in the blocked (waiting) state is:",
    "options": [
      "Ready to run",
      "Waiting for an event such as I/O completion",
      "Executing",
      "Terminated"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Blocked processes wait on external events.",
      "whyIncorrect": {
        "0": "Ready means CPU-waiting.",
        "2": "Running is execution.",
        "3": "Terminated is final."
      }
    }
  },
  {
    "id": "0e4f66ec-2836-50b0-a7d1-c64f23285ae6",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "eb055e5a-e6a2-504b-a5cc-77d5fd3567da",
    "topicName": "Thread Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A thread is:",
    "options": [
      "A separate process with its own address space",
      "A unit of execution sharing the process's address space",
      "A file",
      "A CPU"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Threads share their process's memory.",
      "whyIncorrect": {
        "0": "Processes have separate memory.",
        "2": "Files are storage.",
        "3": "CPUs are hardware."
      }
    }
  },
  {
    "id": "0f5b5f91-54f8-5849-8679-2e50f0a6de4f",
    "subjectId": "operating-systems",
    "subjectName": "Operating Systems",
    "topicId": "48a7bba6-0d8e-580a-83f5-950991b7385d",
    "topicName": "Deadlocks",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A wait-for graph with a single instance per resource has a deadlock if it contains:",
    "options": [
      "Any edge",
      "A cycle",
      "A root node",
      "No nodes"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "For single-instance resources, a wait-for cycle means deadlock.",
      "whyIncorrect": {
        "0": "Edges occur normally.",
        "2": "Roots do not define deadlock.",
        "3": "Empty graph is not deadlocked."
      }
    }
  },
  {
    "id": "00a9eba6-a8a3-560a-8a43-813473c37e92",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "c1233ddf-e884-5802-8c1b-b37068d69e66",
    "topicName": "Concurrency & Parallelism (Introductory)",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A semaphore is:",
    "options": [
      "A type of printer",
      "A counter controlling access to a limited resource",
      "A database",
      "A network cable"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Semaphores limit concurrent access to a resource.",
      "whyIncorrect": {
        "0": "Printers are hardware.",
        "2": "Databases are separate.",
        "3": "Cables are physical."
      }
    }
  },
  {
    "id": "0126caf3-b186-55ea-8bdb-20079c87ff00",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "282f1fbd-bdd1-5e23-a4de-5afb3a46fde0",
    "topicName": "Object-Oriented Programming (OOP)",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "In Python, name mangling applies to attributes named with:",
    "options": [
      "A leading underscore",
      "Two leading underscores and at most one trailing underscore",
      "An uppercase letter",
      "A trailing underscore"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Python mangles __x to _ClassName__x for non-public access.",
      "whyIncorrect": {
        "0": "A single underscore is a convention, not mangling.",
        "2": "Case has no mangling effect.",
        "3": "A trailing underscore is a different convention."
      }
    }
  },
  {
    "id": "03c8ea09-d249-5c4f-99f2-e8acc4f38bda",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "c38a75f2-b9f8-5b03-a2ca-ca6818908c54",
    "topicName": "Control Structures",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "for (int i=10; i>0; i-=2) prints values:",
    "options": [
      "10,8,6,4,2",
      "10,8,6,4,2,0",
      "9,7,5,3,1",
      "0,2,4,6,8,10"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "i goes 10,8,6,4,2 and stops when i>0 fails at 0.",
      "whyIncorrect": {
        "1": "0 does not satisfy i>0.",
        "2": "Decrement is 2 from 10.",
        "3": "Direction reversed."
      }
    }
  },
  {
    "id": "0502bf3d-5d1a-5e3b-ac97-14cc47298d31",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "ae541d38-3fd5-5d35-b82a-3ccb2a9a3d47",
    "topicName": "Programming Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "An interpreter differs from a compiler because an interpreter:",
    "options": [
      "Requires a linking step",
      "Executes source code statement by statement",
      "Produces machine code files",
      "Only works on compiled languages"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Interpreters evaluate code as they read it.",
      "whyIncorrect": {
        "0": "Linking is part of compiled pipelines.",
        "2": "No binary is produced.",
        "3": "Interpreted languages do not need compiling."
      }
    }
  },
  {
    "id": "05191222-f547-553b-adfd-7561269e8655",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "282f1fbd-bdd1-5e23-a4de-5afb3a46fde0",
    "topicName": "Object-Oriented Programming (OOP)",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Given: class A { public: virtual void f() { cout << \"A\"; } }; class B : public A { public: void f() override { cout << \"B\"; } }; A* p = new B; p->f(); What prints?",
    "options": [
      "A",
      "B",
      "AB",
      "Compilation error"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Virtual dispatch calls B::f at runtime.",
      "whyIncorrect": {
        "0": "Static dispatch would print A.",
        "2": "Only one method is called.",
        "3": "The code compiles."
      }
    }
  },
  {
    "id": "0530623b-3118-52b5-86f9-afb2d803e549",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "07664543-3727-5f58-bf5f-222ff2ea8f73",
    "topicName": "Exception & Error Handling",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A best practice for exception handling is to:",
    "options": [
      "Catch every exception with a generic handler and ignore it",
      "Catch only exceptions you can meaningfully handle",
      "Always convert exceptions to null",
      "Suppress all errors"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Catching only what you can handle preserves meaningful propagation.",
      "whyIncorrect": {
        "0": "Silent catches hide bugs.",
        "2": "Null conversions lose information.",
        "3": "Suppression is harmful."
      }
    }
  },
  {
    "id": "053e7624-516d-5aaa-a2bb-5f9cc96b5c2f",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "5235e836-26e4-52f1-ab65-234ac76837ea",
    "topicName": "Advanced Programming Concepts",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A generator in Python produces values:",
    "options": [
      "All at once",
      "Lazily, one at a time via yield",
      "Never",
      "Only through print"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Generators yield values lazily on demand.",
      "whyIncorrect": {
        "0": "List comprehensions are eager.",
        "2": "Generators produce values.",
        "3": "yield is the mechanism."
      }
    }
  },
  {
    "id": "054f0168-00c9-5bb6-bfc5-d5481001f263",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "d74e93a8-5fed-5f34-83c4-586efa5f8371",
    "topicName": "Arrays & Collections",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "What is the sum of [1, 2, 3, 4, 5]?",
    "options": [
      "10",
      "12",
      "15",
      "20"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "1+2+3+4+5 = 15.",
      "whyIncorrect": {
        "0": "Missing 5.",
        "1": "Wrong sum.",
        "3": "Overcounted."
      }
    }
  },
  {
    "id": "0626049f-32fd-5dc4-a306-81b43e3514bc",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "ae541d38-3fd5-5d35-b82a-3ccb2a9a3d47",
    "topicName": "Programming Fundamentals",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Which of these is a legal identifier in most languages?",
    "options": [
      "2ndValue",
      "_count",
      "if",
      "a-b"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Identifiers may start with an underscore or letter.",
      "whyIncorrect": {
        "0": "Cannot start with a digit.",
        "2": "Keywords are reserved.",
        "3": "Hyphen is an operator."
      }
    }
  },
  {
    "id": "067435da-93da-5e53-a971-5af687c15a43",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "b4bfb78d-abd0-557e-8169-b609f7f57c30",
    "topicName": "Data Types & Variables",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "In Java, an int is how many bits?",
    "options": [
      "16",
      "32",
      "64",
      "Depends on platform"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Java int is fixed at 32 bits.",
      "whyIncorrect": {
        "0": "That is short.",
        "2": "That is long.",
        "3": "Java types are fixed, unlike C."
      }
    }
  },
  {
    "id": "07bfa33c-7bf2-5dc5-9c3c-16da64ef3f08",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "07664543-3727-5f58-bf5f-222ff2ea8f73",
    "topicName": "Exception & Error Handling",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "In Python, the `else` clause of try/except runs:",
    "options": [
      "Always",
      "When no exception occurred in try",
      "When an exception occurred",
      "Never"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "`else` runs only if try finishes without exception.",
      "whyIncorrect": {
        "0": "Runs only on success.",
        "2": "except handles failures.",
        "3": "It runs conditionally."
      }
    }
  },
  {
    "id": "08066457-e460-5541-b836-d24850e1ce01",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "ceedf8da-9edd-510d-89f7-3db16dfb4822",
    "topicName": "Functions / Methods",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A higher-order function:",
    "options": [
      "Takes or returns another function",
      "Takes only primitives",
      "Cannot be called",
      "Requires macros"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Higher-order functions accept or return functions.",
      "whyIncorrect": {
        "1": "Higher-order functions can take functions.",
        "2": "They are callable.",
        "3": "Macros are separate."
      }
    }
  },
  {
    "id": "0856b27e-5fcb-57a6-8c1e-baa4379fd519",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "07664543-3727-5f58-bf5f-222ff2ea8f73",
    "topicName": "Exception & Error Handling",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "An exception is:",
    "options": [
      "A normal return value",
      "An abnormal event that disrupts normal control flow",
      "A comment",
      "A syntax rule"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Exceptions signal abnormal conditions.",
      "whyIncorrect": {
        "0": "Returns are normal flow.",
        "2": "Comments are non-executable.",
        "3": "Syntax is compile-time."
      }
    }
  },
  {
    "id": "08c40e6a-eae6-508f-9e6c-2197b9f47e20",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "b4bfb78d-abd0-557e-8169-b609f7f57c30",
    "topicName": "Data Types & Variables",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "int x = 7 / 2; in C/C++/Java evaluates to:",
    "options": [
      "3.5",
      "3",
      "4",
      "2"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Integer division truncates toward zero.",
      "whyIncorrect": {
        "0": "That would need float operands.",
        "2": "Truncation is down, not rounding up.",
        "3": "Wrong quotient."
      }
    }
  },
  {
    "id": "0a85fbad-91f5-5d89-a10e-1a1c4cc3b1c6",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "c651b45a-3e80-5f8f-8da7-9fcaac47bca9",
    "topicName": "Debugging, Testing & Optimization",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Boundary-value analysis for a function accepting 1..100 tests values like:",
    "options": [
      "Only 50",
      "0, 1, 100, 101",
      "-1000",
      "Random large numbers"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Boundary tests target just outside and on each edge.",
      "whyIncorrect": {
        "0": "Middle value is one case.",
        "2": "Far outside is less informative.",
        "3": "Random testing may miss edges."
      }
    }
  },
  {
    "id": "0ce0c9ad-2362-5d93-ba0c-67881806823b",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "ceedf8da-9edd-510d-89f7-3db16dfb4822",
    "topicName": "Functions / Methods",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A closure captures:",
    "options": [
      "The CPU state",
      "Variables from its enclosing lexical scope",
      "The global heap",
      "Only primitive types"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Closures bind free variables from their lexical scope.",
      "whyIncorrect": {
        "0": "CPU state is not captured.",
        "2": "Heap is not captured wholesale.",
        "3": "Closures can capture objects."
      }
    }
  },
  {
    "id": "0cf6fefe-6345-5afe-a3fa-a2ca8b91340d",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "d74e93a8-5fed-5f34-83c4-586efa5f8371",
    "topicName": "Arrays & Collections",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A HashSet provides:",
    "options": [
      "Ordered iteration",
      "Unordered uniqueness with expected constant-time membership",
      "Only a stack interface",
      "Priority ordering"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "HashSet trades ordering for fast membership.",
      "whyIncorrect": {
        "0": "Ordering is not guaranteed.",
        "2": "It is a set, not a stack.",
        "3": "Priority ordering uses a heap."
      }
    }
  },
  {
    "id": "0e1e1204-1813-50d2-9f08-203e7a66fa52",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "ae541d38-3fd5-5d35-b82a-3ccb2a9a3d47",
    "topicName": "Programming Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Pseudocode is used because it:",
    "options": [
      "Runs faster than real code",
      "Expresses logic independent of a specific language",
      "Is compiled into machine code",
      "Replaces testing"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Pseudocode communicates algorithms without syntax.",
      "whyIncorrect": {
        "0": "It does not execute.",
        "2": "No compiler reads pseudocode.",
        "3": "Testing is still needed."
      }
    }
  },
  {
    "id": "0f1f8f59-1d15-5ec3-8a79-2239450f0ef6",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "8e5719b8-fc48-5699-bd3f-fc2c31887acd",
    "topicName": "Strings & Text Processing",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Counting occurrences of a character in a string is typically O(n). This is because:",
    "options": [
      "Each character is inspected once",
      "Counting uses hashing",
      "Counting is constant time",
      "Counting uses recursion"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "A single pass inspects every character once.",
      "whyIncorrect": {
        "1": "Hashing is separate.",
        "2": "Naive counting is linear.",
        "3": "Recursion does not change the bound."
      }
    }
  },
  {
    "id": "0fc6e77d-b88f-58b9-93b1-8b2dbc18919f",
    "subjectId": "programming-fundamentals",
    "subjectName": "Programming Fundamentals",
    "topicId": "5db68719-4057-552d-a1d0-9a077054a115",
    "topicName": "Memory Management Concepts",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Garbage collection in languages like Java:",
    "options": [
      "Requires the programmer to free every object",
      "Automatically reclaims unreachable memory",
      "Compresses strings",
      "Encrypts memory"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "GC frees objects with no reachable references.",
      "whyIncorrect": {
        "0": "Manual free is C/C++.",
        "2": "Compression is separate.",
        "3": "Encryption is separate."
      }
    }
  },
  {
    "id": "0002c08d-2459-5c4c-8b38-c5e412be9185",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "71603590-6a29-5bc1-a16c-cab3ef94cbe7",
    "topicName": "Algorithms & Flow Control",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A for loop is usually written as:",
    "options": [
      "for initialisation; condition; update",
      "for condition; initialisation; update",
      "for update; condition; initialisation",
      "for body; condition"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Standard for-loop order is init, condition, update.",
      "whyIncorrect": {
        "1": "Order is wrong.",
        "2": "Order is wrong.",
        "3": "Body is not a clause."
      }
    }
  },
  {
    "id": "00e3cc7c-114f-5ece-b8c9-e408803dedc6",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "247726cc-8b3e-54db-a2f0-ace883cdcd31",
    "topicName": "Problem Understanding & Analysis",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The '5 Whys' technique is used to:",
    "options": [
      "Estimate effort",
      "Identify root causes",
      "Rank stakeholders",
      "Document assumptions"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Repeatedly asking 'why' peels away symptoms to reveal root causes.",
      "whyIncorrect": {
        "0": "Effort estimation is separate.",
        "2": "Stakeholder ranking is a different method.",
        "3": "Assumption logging is separate."
      }
    }
  },
  {
    "id": "0106c171-48a7-56ff-b4c8-4402e451a079",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "c7434f50-33c4-5008-ad78-3d97a48b9645",
    "topicName": "Problem Solving Using Programming",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "What does the condition \"i < n\" inside a loop typically express?",
    "options": [
      "The loop continues while i is less than n",
      "The loop runs exactly n times regardless",
      "The loop stops immediately",
      "The loop doubles i"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "It is the continuation condition tested before each iteration.",
      "whyIncorrect": {
        "1": "The count depends on the starting value and increment.",
        "2": "It does not stop immediately unless false.",
        "3": "Doubling requires an explicit statement."
      }
    }
  },
  {
    "id": "013b21d6-ea26-5c50-a7d3-3acde10c0187",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "9425a237-2dba-5972-bc55-e65645c93fce",
    "topicName": "Critical Thinking & Decision Making",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A team suppresses dissent in order to maintain harmony and ends up making a poor decision. This is:",
    "options": [
      "Bandwagon",
      "Sunk cost",
      "Groupthink",
      "Hindsight bias"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "Groupthink is a deterioration of judgment caused by pressure for unanimity within a cohesive group.",
      "whyIncorrect": {
        "0": "Bandwagon is an appeal to popularity.",
        "1": "Sunk cost concerns past investment.",
        "3": "Hindsight bias concerns retrospective predictability."
      }
    }
  },
  {
    "id": "0176bb34-371d-5ff8-8656-0f78d7f195b0",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "cdba9c06-4252-55ac-bbd1-c8930e52a9c0",
    "topicName": "Algorithmic Thinking",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "In flowcharts, a rectangle represents:",
    "options": [
      "Process",
      "Decision",
      "Terminal",
      "I/O"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Rectangles encode actions.",
      "whyIncorrect": {
        "1": "Diamonds are decisions.",
        "2": "Ovals are terminals.",
        "3": "Parallelograms are I/O."
      }
    }
  },
  {
    "id": "01c91e0d-78f4-501a-b97d-5780a249c334",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "71603590-6a29-5bc1-a16c-cab3ef94cbe7",
    "topicName": "Algorithms & Flow Control",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A switch statement is used to:",
    "options": [
      "Repeat a block",
      "Select among many cases",
      "Declare constants",
      "Handle exceptions"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "switch selects among many branches.",
      "whyIncorrect": {
        "0": "Loops repeat.",
        "2": "Declaration is separate.",
        "3": "Exceptions use try/catch."
      }
    }
  },
  {
    "id": "01fa1979-aef6-5a23-85f7-6410fe9207f7",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "247726cc-8b3e-54db-a2f0-ace883cdcd31",
    "topicName": "Problem Understanding & Analysis",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Ambiguity in a problem statement is a problem because:",
    "options": [
      "It reduces requirement changes",
      "It eliminates edge cases",
      "It speeds up delivery",
      "It allows multiple interpretations and unclear success"
    ],
    "correctOptionIndex": 3,
    "explanation": {
      "whyCorrect": "Ambiguity makes different people solve different problems and agree on nothing.",
      "whyIncorrect": {
        "0": "Ambiguity usually increases changes.",
        "1": "Edge cases are not removed.",
        "2": "Delivery slows, not speeds up."
      }
    }
  },
  {
    "id": "0296d6a6-f105-519c-9a4b-a99ce750307e",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "35902515-f280-5da0-8165-c1f636a2e97a",
    "topicName": "Debugging & Error Analysis",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Which type of error prevents a program from compiling at all?",
    "options": [
      "Logic error",
      "Runtime error",
      "Syntax error",
      "Performance error"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "Syntax errors violate grammar and block compilation.",
      "whyIncorrect": {
        "0": "Logic errors only appear at runtime.",
        "1": "Runtime errors occur during execution.",
        "3": "Performance issues do not block compilation."
      }
    }
  },
  {
    "id": "02e68add-140b-5aad-9111-d6befa3f91c2",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "253a0901-278c-5e8f-af7a-b097e7defc21",
    "topicName": "Introduction to Problem Solving",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The 'state space' of a problem consists of:",
    "options": [
      "All states reachable from the initial state using allowed actions",
      "The final answer only",
      "The hardware used",
      "The set of users"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "The state space is the graph of reachable states and transitions.",
      "whyIncorrect": {
        "1": "The goal is one state among many.",
        "2": "Hardware is unrelated.",
        "3": "Users are unrelated."
      }
    }
  },
  {
    "id": "03c93fc2-948b-580c-8add-0704987f7d50",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "35902515-f280-5da0-8165-c1f636a2e97a",
    "topicName": "Debugging & Error Analysis",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A software bug is best defined as:",
    "options": [
      "A planned feature",
      "A defect that causes incorrect or unexpected behaviour",
      "A test case",
      "A design pattern"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "A bug is a defect producing incorrect behaviour.",
      "whyIncorrect": {
        "0": "Features are intended.",
        "2": "Test cases find bugs but are not bugs.",
        "3": "Patterns are design structures."
      }
    }
  },
  {
    "id": "043c50b8-9dd7-5762-aa2b-08bcd6a4c6e1",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "e70cc841-6ecf-5f39-ba9e-dbb67aeb4b91",
    "topicName": "Creative & Innovative Thinking",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A nurse notices that airport check-in kiosks handle queues well. Applying the analogy to hospital check-in is:",
    "options": [
      "Direct copy",
      "Analogical transfer",
      "Random guess",
      "Irrelevant"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Structure is transferred, not copied verbatim.",
      "whyIncorrect": {
        "0": "Adaptation, not literal copy.",
        "2": "Not a guess.",
        "3": "Structural similarity exists."
      }
    }
  },
  {
    "id": "0474a03b-aa12-5c5a-8504-c8708edd09d3",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "9425a237-2dba-5972-bc55-e65645c93fce",
    "topicName": "Critical Thinking & Decision Making",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "\"Either you support this policy or you are against progress.\" This is:",
    "options": [
      "False dilemma",
      "Ad hominem",
      "Hasty generalization",
      "Tu quoque"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "False dilemma presents only two options when many others (e.g. a modified policy) exist.",
      "whyIncorrect": {
        "1": "Ad hominem attacks the person, not the choice set.",
        "2": "Hasty generalization over-generalizes from too few cases.",
        "3": "Tu quoque deflects by pointing to the opponent's inconsistency."
      }
    }
  },
  {
    "id": "04cfc655-b46c-5a11-8a3a-e26559917d0e",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "cdba9c06-4252-55ac-bbd1-c8930e52a9c0",
    "topicName": "Algorithmic Thinking",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "An algorithm is best defined as:",
    "options": [
      "Any program",
      "A finite sequence of unambiguous steps",
      "A guess",
      "A hardware device"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Algorithm = finite, unambiguous, effective procedure.",
      "whyIncorrect": {
        "0": "Programs may not be finite or unambiguous.",
        "2": "Guesses are not algorithms.",
        "3": "Hardware is not an algorithm."
      }
    }
  },
  {
    "id": "05018c5f-277b-5c69-9269-43c43259914f",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "44811505-3ac8-5a70-93f9-2ee61e5fa52a",
    "topicName": "Logical Reasoning Fundamentals",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "By De Morgan's laws, \"not (P and Q)\" is equivalent to:",
    "options": [
      "not P and not Q",
      "P or Q",
      "not P or not Q",
      "P and not Q"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "Negating a conjunction turns it into a disjunction of the negations.",
      "whyIncorrect": {
        "0": "That negates only the conjunction of the parts.",
        "1": "This drops the negation.",
        "3": "This is not an equivalent form."
      }
    }
  },
  {
    "id": "053bea3f-a857-516f-ac8b-965e1af89dc4",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "c6f95d1a-3239-5446-8809-22a8a4a5c5c5",
    "topicName": "Pattern Recognition & Generalization",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Series: 5, 10, 15, 20, ?",
    "options": [
      "24",
      "25",
      "30",
      "35"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "The pattern adds 5 each time.",
      "whyIncorrect": {
        "0": "This adds 4.",
        "2": "This adds 10.",
        "3": "This adds 15."
      }
    }
  },
  {
    "id": "05cb555e-3f43-52dd-b329-86544113dc39",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "44811505-3ac8-5a70-93f9-2ee61e5fa52a",
    "topicName": "Logical Reasoning Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Reasoning from several specific observations to a general rule is:",
    "options": [
      "Deduction",
      "Induction",
      "Abduction",
      "Equivocation"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Induction generalises from observed cases, so its conclusions are probable, not certain.",
      "whyIncorrect": {
        "0": "Deduction moves from general to specific.",
        "2": "Abduction infers the best explanation.",
        "3": "Equivocation is using one word in two senses."
      }
    }
  },
  {
    "id": "05cf52f5-3d9d-576c-8b4c-022864789b1a",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "253a0901-278c-5e8f-af7a-b097e7defc21",
    "topicName": "Introduction to Problem Solving",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A team defines the goal, constraints and allowed actions but discovers that no path exists from start to goal. What conclusion follows?",
    "options": [
      "The problem is unsolvable within the current definition",
      "The team made an arithmetic error",
      "The goal should be ignored",
      "The actions should be removed"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "If the state space is exhausted without reaching the goal, the problem is unsolvable as defined.",
      "whyIncorrect": {
        "1": "No arithmetic is involved.",
        "2": "The goal defines the problem.",
        "3": "Removing actions cannot create a path."
      }
    }
  },
  {
    "id": "05d91c17-63c8-5fee-9df0-c972628d4711",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "d8246709-6650-520e-a3d2-bb5a27d82b92",
    "topicName": "Communication & Documentation of Solutions",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A version history records:",
    "options": [
      "Only the current version",
      "What changed between versions and when",
      "Only the developer names",
      "Only the bugs"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Version history tracks changes over releases.",
      "whyIncorrect": {
        "0": "It covers many versions.",
        "2": "Authors are incidental.",
        "3": "Bugs are a subset."
      }
    }
  },
  {
    "id": "05db01a5-501b-5b1f-b8a3-ccab5abc79bb",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "741e0cc0-77f4-548f-a225-012e3015c580",
    "topicName": "Real-World Problem Solving",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A feedback loop exists so that:",
    "options": [
      "Decisions are made only once",
      "Results inform and adjust later decisions",
      "Nobody reviews progress",
      "Costs are ignored"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Feedback lets the plan adapt based on actual results.",
      "whyIncorrect": {
        "0": "Iteration is the point.",
        "2": "Review is required.",
        "3": "Costs still matter."
      }
    }
  },
  {
    "id": "064aa273-978c-5be1-a649-8d041d5fd251",
    "subjectId": "problem-solving",
    "subjectName": "Problem Solving",
    "topicId": "cdba9c06-4252-55ac-bbd1-c8930e52a9c0",
    "topicName": "Algorithmic Thinking",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Sum 1 + 2 + \u2026 + 10 = ?",
    "options": [
      "45",
      "50",
      "55",
      "100"
    ],
    "correctOptionIndex": 2,
    "explanation": {
      "whyCorrect": "10\u00c3\u201411/2 = 55.",
      "whyIncorrect": {
        "0": "Sum of 1..9.",
        "1": "Wrong formula.",
        "3": "10\u00c2\u00b2."
      }
    }
  },
  {
    "id": "0348295f-7596-55ad-8e2a-a2727dbf341b",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "c7be337d-a3a4-56cb-b0cb-ddb5bc209ceb",
    "topicName": "Introduction to Software Engineering",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Which is the best example of a software engineering deliverable?",
    "options": [
      "A verbal promise",
      "A requirements specification document",
      "A CPU fan",
      "A keyboard"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Specifications are tangible engineering artifacts.",
      "whyIncorrect": {
        "0": "Verbal promises are not controlled artifacts.",
        "2": "CPU fans are hardware.",
        "3": "Keyboards are peripherals."
      }
    }
  },
  {
    "id": "07811ded-3589-547c-ae40-1a35bbb04c34",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "9ddfee52-dcf8-597c-9d27-646ce36b58a4",
    "topicName": "Software Project Management",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "The critical path in a project network is:",
    "options": [
      "The longest path determining minimum project duration",
      "The shortest task",
      "A random path",
      "The path with most documents"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Critical path tasks cannot slip without delaying the project.",
      "whyIncorrect": {
        "1": "It is not the shortest.",
        "2": "It is determined, not random.",
        "3": "Documents are unrelated."
      }
    }
  },
  {
    "id": "07e91bd5-0d38-514d-97a7-5c518eeb5218",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "55751207-c029-5dba-8282-c16b05755e9a",
    "topicName": "Software Process Models",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A weakness of prototyping when used as a final product is:",
    "options": [
      "Prototypes may lack robustness and documentation",
      "They are always too slow",
      "They cannot be shown to users",
      "They eliminate feedback"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Prototypes focus on exploration, not production quality.",
      "whyIncorrect": {
        "1": "Speed varies.",
        "2": "They are shown to users.",
        "3": "They encourage feedback."
      }
    }
  },
  {
    "id": "08ffafb4-a297-53c8-b7ca-47572fe8e415",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "a99764d9-0c86-5ff7-9755-9b6fb103042b",
    "topicName": "Agile Software Development",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "The Product Owner is responsible for:",
    "options": [
      "Maximizing product value and managing the backlog",
      "Writing tests only",
      "Deploying servers",
      "Fixing hardware"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Product Owners prioritize value and backlog items.",
      "whyIncorrect": {
        "1": "Testing is a team activity.",
        "2": "Deployment is DevOps.",
        "3": "Hardware is separate."
      }
    }
  },
  {
    "id": "090eeff7-7052-556c-bf81-a617f6fe9544",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "5c8cb2ec-ec82-5def-a99d-0fab78db5e77",
    "topicName": "User Interface Design",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is user feedback critical in UI design?",
    "options": [
      "It confirms actions and reduces errors and uncertainty",
      "It increases code size",
      "It replaces testing",
      "It slows systems"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Feedback informs users about system state.",
      "whyIncorrect": {
        "1": "Code size is unrelated.",
        "2": "Testing remains.",
        "3": "Feedback improves usability."
      }
    }
  },
  {
    "id": "0b0b1191-aa60-5543-b352-0cff69458444",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "a99764d9-0c86-5ff7-9755-9b6fb103042b",
    "topicName": "Agile Software Development",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Velocity in Agile measures:",
    "options": [
      "Amount of work completed per iteration",
      "Number of developers",
      "Lines of code per day",
      "Server uptime"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Velocity estimates work completed per sprint.",
      "whyIncorrect": {
        "1": "Team size is separate.",
        "2": "LOC is not velocity.",
        "3": "Uptime is operational."
      }
    }
  },
  {
    "id": "0c28fa82-7f69-5f6e-8d6d-1037801d06c3",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "f141f836-aa0f-5af9-86cb-3f2e3ddb2a33",
    "topicName": "Software Design",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is low coupling desirable?",
    "options": [
      "It reduces the ripple effect of changes across modules",
      "It increases dependencies",
      "It removes interfaces",
      "It eliminates testing"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Fewer dependencies limit change impact.",
      "whyIncorrect": {
        "1": "Low coupling reduces dependencies.",
        "2": "Interfaces remain useful.",
        "3": "Testing remains."
      }
    }
  },
  {
    "id": "0c53e0bf-ab0e-515a-83dc-ea173ad04170",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "a1902657-572d-57a2-9b0d-87919f1acb13",
    "topicName": "Software Implementation & Coding",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Defensive programming means:",
    "options": [
      "Writing code that anticipates and handles invalid inputs and error conditions",
      "Ignoring errors",
      "Assuming all inputs are valid",
      "Removing all checks"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Defensive code handles unexpected conditions safely.",
      "whyIncorrect": {
        "1": "Errors must be handled.",
        "2": "Inputs may be invalid.",
        "3": "Checks are essential."
      }
    }
  },
  {
    "id": "0d660c3d-f0fb-551e-b391-4bd593650990",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "55751207-c029-5dba-8282-c16b05755e9a",
    "topicName": "Software Process Models",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The Waterfall model is:",
    "options": [
      "Iterative with frequent releases",
      "A sequential process with distinct phases",
      "A test-only model",
      "A database model"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Waterfall proceeds through ordered phases.",
      "whyIncorrect": {
        "0": "Iteration is Agile.",
        "2": "Testing is one phase.",
        "3": "It is a process model."
      }
    }
  },
  {
    "id": "0e6a1e8c-85bb-5c32-8512-7c5d95f8f1ec",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "4cfef052-718d-5aa1-8834-d682e0124629",
    "topicName": "Software Security Engineering",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Authentication verifies:",
    "options": [
      "User identity",
      "Data integrity",
      "Network speed",
      "Code size"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Authentication proves identity.",
      "whyIncorrect": {
        "1": "Integrity is separate.",
        "2": "Network speed is separate.",
        "3": "Code size is separate."
      }
    }
  },
  {
    "id": "0f722f3f-76c4-525c-ae9a-ecca9cc61087",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "a1902657-572d-57a2-9b0d-87919f1acb13",
    "topicName": "Software Implementation & Coding",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Pair programming is a practice where:",
    "options": [
      "Two developers write code on separate projects",
      "Two developers collaborate at one workstation, one writing and one reviewing",
      "One developer writes all code",
      "Tests are skipped"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Pair programming pairs driver and reviewer roles.",
      "whyIncorrect": {
        "0": "They work on the same task.",
        "2": "Two people participate.",
        "3": "Testing is still done."
      }
    }
  },
  {
    "id": "0f81292c-a75d-5632-ba2b-bfe8abf164f7",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "9ddfee52-dcf8-597c-9d27-646ce36b58a4",
    "topicName": "Software Project Management",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Brooks's Law states that:",
    "options": [
      "Adding people to a late project makes it later",
      "More people always speed delivery",
      "Testing is unnecessary",
      "Code size predicts quality"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "New members add communication and training overhead.",
      "whyIncorrect": {
        "1": "More people can slow projects.",
        "2": "Testing remains important.",
        "3": "Size is not quality."
      }
    }
  },
  {
    "id": "0fbec7b3-6223-5839-b7c2-8d82050f36bd",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "4cfef052-718d-5aa1-8834-d682e0124629",
    "topicName": "Software Security Engineering",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Threat modeling is performed to:",
    "options": [
      "Identify potential security threats early",
      "Replace testing",
      "Increase code size",
      "Remove authentication"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Threat modeling finds risks during design.",
      "whyIncorrect": {
        "1": "Testing remains.",
        "2": "Code size is not the goal.",
        "3": "Authentication is important."
      }
    }
  },
  {
    "id": "117e54de-b234-548d-9282-2b3703f8a950",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "e9484c3a-9f37-5009-b04a-52a8b0a58645",
    "topicName": "Software Risk Management",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why should high-probability, high-impact risks be addressed first?",
    "options": [
      "They pose the greatest potential threat to project success",
      "They are always cheapest",
      "They never occur",
      "They are not risks"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Prioritization targets the biggest exposures.",
      "whyIncorrect": {
        "1": "Cost varies.",
        "2": "They can occur.",
        "3": "They are risks."
      }
    }
  },
  {
    "id": "11ae6458-9732-5395-85c9-616e2db49795",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "cf28a788-6e1c-5764-b279-f3d518d11658",
    "topicName": "Software Quality Assurance",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A quality management system provides:",
    "options": [
      "A framework of processes and standards for quality",
      "A programming language",
      "A database engine",
      "A network protocol"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "QMS organizes quality processes.",
      "whyIncorrect": {
        "1": "Languages are tools.",
        "2": "Database engines are software.",
        "3": "Protocols are networking."
      }
    }
  },
  {
    "id": "12128165-a722-5f83-b376-feda8613ea9e",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "c7be337d-a3a4-56cb-b0cb-ddb5bc209ceb",
    "topicName": "Introduction to Software Engineering",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "A key reason software projects fail is:",
    "options": [
      "Too much stakeholder involvement",
      "Poor requirements and unrealistic planning",
      "Excessive testing",
      "Clear communication"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Poor requirements and planning are common failure causes.",
      "whyIncorrect": {
        "0": "Stakeholder involvement helps.",
        "2": "Testing reduces failure.",
        "3": "Communication helps."
      }
    }
  },
  {
    "id": "147bdd96-23d6-5bf7-95f7-18b114a1c04c",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "f141f836-aa0f-5af9-86cb-3f2e3ddb2a33",
    "topicName": "Software Design",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Coupling refers to:",
    "options": [
      "Dependencies between modules",
      "Internal focus of a module",
      "Code size",
      "Testing depth"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Coupling measures inter-module dependencies.",
      "whyIncorrect": {
        "1": "That is cohesion.",
        "2": "Size is separate.",
        "3": "Testing is separate."
      }
    }
  },
  {
    "id": "1a6d295b-89ec-5d54-b550-c28e09fabdbb",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "1006e304-0b28-5ea6-90d0-61092dfe1897",
    "topicName": "Software Maintenance & Evolution",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Perfective maintenance aims to:",
    "options": [
      "Improve performance or maintainability",
      "Fix crashes only",
      "Adapt to new OS only",
      "Remove all documentation"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Perfective maintenance improves quality attributes.",
      "whyIncorrect": {
        "1": "Fixes are corrective.",
        "2": "Adaptation is adaptive.",
        "3": "Documentation removal is not maintenance."
      }
    }
  },
  {
    "id": "1a84c435-2ae5-51e2-b1e2-72f436e99982",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "5a73a43c-daa2-5d2e-a372-d64d4d312591",
    "topicName": "Software Requirements Engineering",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A requirements traceability matrix helps to:",
    "options": [
      "Link requirements to design, code and tests",
      "Encrypt requirements",
      "Delete requirements",
      "Compile requirements"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Traceability shows coverage and impact.",
      "whyIncorrect": {
        "1": "Encryption is security.",
        "2": "Deletion is not traceability.",
        "3": "Compilation is build."
      }
    }
  },
  {
    "id": "1f949771-d167-5c93-be71-ce2fbb6900e8",
    "subjectId": "software-engineering",
    "subjectName": "Software Engineering",
    "topicId": "f141f836-aa0f-5af9-86cb-3f2e3ddb2a33",
    "topicName": "Software Design",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Dependency inversion recommends that high-level modules depend on:",
    "options": [
      "Abstractions rather than concrete implementations",
      "Hardware only",
      "Global variables",
      "Random modules"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Abstractions decouple policy from implementation.",
      "whyIncorrect": {
        "1": "Hardware is not the target.",
        "2": "Globals increase coupling.",
        "3": "Random dependencies are poor design."
      }
    }
  },
  {
    "id": "02561eeb-d8cb-5915-b737-cfaafa35c287",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "abb8b5e1-8aca-5bc8-934f-23c97298350c",
    "topicName": "Security Monitoring & Auditing",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "An audit trail records:",
    "options": [
      "Activities for accountability",
      "CSS styles",
      "Network routes",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Audit trails record activities.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Routes are networking.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "025765fd-58de-5c82-95ef-156827c76b35",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "387ec542-6226-54d8-bfd6-0b4f19251672",
    "topicName": "Incident Response & Management",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Incident response playbooks provide:",
    "options": [
      "Step-by-step guidance",
      "Encryption keys",
      "Network routes",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Playbooks guide response.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Routes are networking.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "02ef25ee-0b87-5056-b4cd-17440ac6fd14",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "27c50f1f-6c9d-5527-b0c7-3b478d0620ed",
    "topicName": "Cyber Laws & Ethics",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Incident notification laws require:",
    "options": [
      "Reporting certain breaches to authorities or affected parties",
      "Encrypting CSS",
      "Styling pages",
      "Routing packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Breach notification laws require reporting.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "0301d5be-980c-5fd8-bec0-49a6075ab729",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "20886cb4-6bf3-5ba8-9b87-6c1d86b4275a",
    "topicName": "Introduction to Cyber Security",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Availability ensures:",
    "options": [
      "Authorized users can access resources when needed",
      "Data is never read",
      "Passwords are shared",
      "Firewalls are disabled"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Availability ensures timely access.",
      "whyIncorrect": {
        "1": "Reads are allowed.",
        "2": "Passwords should not be shared.",
        "3": "Firewalls should be enabled."
      }
    }
  },
  {
    "id": "030ba3b7-1c5d-59f5-be73-6850c008b5e3",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "a981438c-cc50-57ac-a3cc-05c63605be83",
    "topicName": "Emerging Trends in Cyber Security",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "IoT security focuses on:",
    "options": [
      "Securing connected devices",
      "Encrypting CSS",
      "Styling pages",
      "Routing emails"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "IoT security secures devices.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Styling is CSS.",
        "3": "Email routing is separate."
      }
    }
  },
  {
    "id": "034472f3-e993-59cd-b9a8-b004c13fb00b",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "a981438c-cc50-57ac-a3cc-05c63605be83",
    "topicName": "Emerging Trends in Cyber Security",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is secure AI deployment important?",
    "options": [
      "Models can be attacked or leak sensitive data",
      "It encrypts CSS",
      "It removes authentication",
      "It disables TLS"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "AI introduces security risks.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Authentication remains.",
        "3": "TLS remains."
      }
    }
  },
  {
    "id": "0483a282-ef63-57b1-b880-262374dc8eda",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "9d522872-6eb8-5841-86ec-107d65841dc3",
    "topicName": "Wireless & Mobile Security",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "EAP-TLS provides:",
    "options": [
      "Certificate-based wireless authentication",
      "Password-only auth",
      "CSS styling",
      "Network routing"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "EAP-TLS uses certificates.",
      "whyIncorrect": {
        "1": "Passwords are weaker.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "05271a13-a835-5207-a83b-1a6fe29ba745",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "f6da15fe-26cf-5fc1-af93-0eea159f3909",
    "topicName": "Cryptography Basics",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Asymmetric encryption uses:",
    "options": [
      "A public key and a private key",
      "Only one shared key",
      "No keys",
      "Only hashes"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Asymmetric uses key pairs.",
      "whyIncorrect": {
        "1": "Symmetric uses one key.",
        "2": "Keys are used.",
        "3": "Hashes are not encryption."
      }
    }
  },
  {
    "id": "05670c84-aea6-5a37-b587-c3dcf83e2159",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "abb8b5e1-8aca-5bc8-934f-23c97298350c",
    "topicName": "Security Monitoring & Auditing",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A SIEM system is used to:",
    "options": [
      "Aggregate and correlate security events",
      "Encrypt CSS",
      "Style pages",
      "Route packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "SIEM correlates events.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "06278b7b-fbfa-57e9-b0d4-1bf4c63a2525",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "9d522872-6eb8-5841-86ec-107d65841dc3",
    "topicName": "Wireless & Mobile Security",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is network segmentation useful for IoT devices?",
    "options": [
      "It limits the impact of compromised devices",
      "It encrypts CSS",
      "It removes authentication",
      "It disables TLS"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Segmentation contains IoT risks.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Authentication remains.",
        "3": "TLS remains."
      }
    }
  },
  {
    "id": "07437338-b497-543e-811d-3b3c50193337",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "20886cb4-6bf3-5ba8-9b87-6c1d86b4275a",
    "topicName": "Introduction to Cyber Security",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A security awareness program helps employees:",
    "options": [
      "Recognize and report threats",
      "Encrypt CSS",
      "Design CPUs",
      "Route packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Awareness programs improve threat recognition.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "CPUs are hardware.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "07f344e2-0d01-5029-b7c6-ca9e8d4b542c",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "1e2bd0c8-415f-5655-bc49-b5b49d9bd7d8",
    "topicName": "Network Security",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is network segmentation useful?",
    "options": [
      "It limits lateral movement after a compromise",
      "It encrypts CSS",
      "It removes firewalls",
      "It disables routing"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Segmentation contains breaches.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Firewalls remain.",
        "3": "Routing remains."
      }
    }
  },
  {
    "id": "09635fd3-bef2-59a3-be8d-bc1662abaa73",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "abb8b5e1-8aca-5bc8-934f-23c97298350c",
    "topicName": "Security Monitoring & Auditing",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Security monitoring involves:",
    "options": [
      "Continuously observing systems for suspicious activity",
      "Encrypting CSS",
      "Styling pages",
      "Routing packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Monitoring observes activity.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "0c56558b-61b6-5163-b441-6c59b8d395f5",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "2da02593-f1a1-5e30-bc3f-da79f78a8a93",
    "topicName": "Web Application Security",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A secure login form should:",
    "options": [
      "Use HTTPS and rate limiting",
      "Store passwords in plaintext",
      "Disable validation",
      "Share credentials"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "HTTPS and rate limiting secure logins.",
      "whyIncorrect": {
        "1": "Plaintext is unsafe.",
        "2": "Validation is needed.",
        "3": "Sharing is unsafe."
      }
    }
  },
  {
    "id": "0cbcddd9-960e-50ae-8323-0900fc9791a2",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "00e9bcda-4f0e-5f61-b905-a179999cb12e",
    "topicName": "Cloud & Virtualization Security",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Cloud secret management helps:",
    "options": [
      "Store and rotate secrets securely",
      "Encrypt CSS",
      "Style pages",
      "Route packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Secret management secures credentials.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "0e1b8d85-2d4e-57f6-93d6-cfd851309891",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "a981438c-cc50-57ac-a3cc-05c63605be83",
    "topicName": "Emerging Trends in Cyber Security",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "AI in cybersecurity can help with:",
    "options": [
      "Detecting anomalies and threats",
      "Encrypting CSS",
      "Styling pages",
      "Routing packets"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "AI aids threat detection.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "108602c0-a941-50ce-b480-fc43f441ebb7",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "1e2bd0c8-415f-5655-bc49-b5b49d9bd7d8",
    "topicName": "Network Security",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "An IPS differs from an IDS because it can:",
    "options": [
      "Actively block detected threats",
      "Only log traffic",
      "Only encrypt traffic",
      "Only style traffic"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "IPS can block threats.",
      "whyIncorrect": {
        "1": "Logging is IDS-like.",
        "2": "Encryption is separate.",
        "3": "Styling is CSS."
      }
    }
  },
  {
    "id": "11e67250-5384-5baf-af83-3a4739a13539",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "00e9bcda-4f0e-5f61-b905-a179999cb12e",
    "topicName": "Cloud & Virtualization Security",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is identity management critical in cloud environments?",
    "options": [
      "Misconfigured identities can grant broad access to resources",
      "It encrypts CSS",
      "It removes authentication",
      "It disables TLS"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Identity controls cloud access.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Authentication remains.",
        "3": "TLS remains."
      }
    }
  },
  {
    "id": "12593726-c4f0-5358-8030-c87405dab55f",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "22e8099c-9485-5eed-9b5f-b93870df53d3",
    "topicName": "Malware & Attack Techniques",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A backdoor provides:",
    "options": [
      "Unauthorized remote access",
      "Encryption",
      "CSS styling",
      "Network routing"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Backdoors provide unauthorized access.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "Styling is CSS.",
        "3": "Routing is networking."
      }
    }
  },
  {
    "id": "12a8ed7c-d0e8-5db8-a56a-8d0bd91f3fdd",
    "subjectId": "cyber-security",
    "subjectName": "Cyber Security",
    "topicId": "27c50f1f-6c9d-5527-b0c7-3b478d0620ed",
    "topicName": "Cyber Laws & Ethics",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Copyright law protects:",
    "options": [
      "Original creative works",
      "Encryption keys",
      "CSS rules",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Copyright protects creative works.",
      "whyIncorrect": {
        "1": "Encryption is separate.",
        "2": "CSS rules style.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "0052c1c5-26d9-50ae-b752-07b5464543ba",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "a4b55114-18a1-5777-8f73-fef5c811afbf",
    "topicName": "Deployment & Hosting",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is monitoring essential after deployment?",
    "options": [
      "It detects runtime issues and performance regressions",
      "It encrypts CSS",
      "It removes tests",
      "It disables HTTPS"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Monitoring catches production issues.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Tests remain.",
        "3": "HTTPS remains."
      }
    }
  },
  {
    "id": "00beb126-d037-5d23-9cde-81631440219e",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "4a177bb9-124f-5581-8084-e71208137e6e",
    "topicName": "CSS Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The margin property controls:",
    "options": [
      "Space outside an element's border",
      "Text color",
      "Database rows",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Margin is outer spacing.",
      "whyIncorrect": {
        "1": "Color is CSS color.",
        "2": "Rows are data.",
        "3": "Registers are hardware."
      }
    }
  },
  {
    "id": "00e1fb45-a1e1-5228-aace-c29f36d9f08b",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "23a25941-c735-51e0-8736-47a2995be02a",
    "topicName": "Web Architecture & Protocols",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Which HTTP method is intended to replace a resource entirely and is idempotent?",
    "options": [
      "POST",
      "PATCH",
      "CONNECT",
      "PUT"
    ],
    "correctOptionIndex": 3,
    "explanation": {
      "whyCorrect": "PUT replaces the target resource; repeating it yields the same state.",
      "whyIncorrect": {
        "0": "POST typically creates resources and is not idempotent.",
        "1": "PATCH applies partial changes and is not guaranteed idempotent.",
        "2": "CONNECT establishes a tunnel."
      }
    }
  },
  {
    "id": "014b8d8d-cb1a-569b-b36c-fe521f59af27",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "d5de18f2-bbda-5979-876e-16ff86c24d76",
    "topicName": "Server-Side Programming",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is server-side rendering (SSR) useful for SEO?",
    "options": [
      "It delivers fully rendered HTML that crawlers can index",
      "It removes HTTP",
      "It disables CSS",
      "It encrypts content"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "SSR provides indexable HTML.",
      "whyIncorrect": {
        "1": "HTTP remains.",
        "2": "CSS remains.",
        "3": "Encryption is TLS."
      }
    }
  },
  {
    "id": "03709c79-b584-593c-9a95-6a29c15c95b8",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "d5de18f2-bbda-5979-876e-16ff86c24d76",
    "topicName": "Server-Side Programming",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Which of the following is a runtime for executing JavaScript on the server?",
    "options": [
      "Node.js",
      "Bootstrap",
      "jQuery",
      "Sass"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Node.js runs JavaScript outside the browser, on the server.",
      "whyIncorrect": {
        "1": "Bootstrap is a CSS framework.",
        "2": "jQuery is a browser-side library.",
        "3": "Sass is a CSS preprocessor."
      }
    }
  },
  {
    "id": "03d2303e-604f-5221-bd0d-3c271a3621e7",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "23a25941-c735-51e0-8736-47a2995be02a",
    "topicName": "Web Architecture & Protocols",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "A WebSocket provides:",
    "options": [
      "Full-duplex communication over a persistent connection",
      "Only one-way requests",
      "Only file transfer",
      "Only DNS lookups"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "WebSockets enable real-time bidirectional communication.",
      "whyIncorrect": {
        "1": "It is bidirectional.",
        "2": "FTP handles file transfer.",
        "3": "DNS is name resolution."
      }
    }
  },
  {
    "id": "04724003-6ea9-50f7-b869-46affb04d05a",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "90504d33-26f0-58bd-a966-050f87ea6fba",
    "topicName": "Backend Development Fundamentals",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is idempotency desirable for certain API operations?",
    "options": [
      "Repeating the request has the same effect, improving reliability on retries",
      "It encrypts responses",
      "It removes authentication",
      "It disables HTTP"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Idempotent operations are retry-safe.",
      "whyIncorrect": {
        "1": "Encryption is TLS.",
        "2": "Authentication remains.",
        "3": "HTTP remains."
      }
    }
  },
  {
    "id": "04e8ca14-7960-5c35-b695-3d6c121ebc83",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "744815b2-5011-5e2e-9235-a292df4ff6e2",
    "topicName": "Advanced JavaScript",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A JavaScript Promise represents:",
    "options": [
      "An eventual result of an asynchronous operation",
      "A CSS rule",
      "A database table",
      "A network cable"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Promises model async completion.",
      "whyIncorrect": {
        "1": "CSS rules style.",
        "2": "Tables store data.",
        "3": "Cables are physical."
      }
    }
  },
  {
    "id": "052befa7-a45b-55a1-97c1-aa0495467020",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "4a177bb9-124f-5581-8084-e71208137e6e",
    "topicName": "CSS Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A CSS selector targets:",
    "options": [
      "Elements to style",
      "Database rows",
      "Network packets",
      "CPU registers"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Selectors choose elements.",
      "whyIncorrect": {
        "1": "Rows are data.",
        "2": "Packets are networking.",
        "3": "Registers are CPU."
      }
    }
  },
  {
    "id": "0594dd5c-44e7-5bdb-af1d-184d96424756",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "abf7dc1d-6bb7-5a73-bfe8-7ef2760cacbf",
    "topicName": "Web APIs & Integration",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why should API pagination be used for large collections?",
    "options": [
      "It limits response size and improves performance",
      "It encrypts responses",
      "It removes authentication",
      "It disables HTTP"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Pagination bounds payloads.",
      "whyIncorrect": {
        "1": "Encryption is TLS.",
        "2": "Authentication remains.",
        "3": "HTTP remains."
      }
    }
  },
  {
    "id": "06c67d37-42ee-5b0b-830e-ee58d02002aa",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "57b49550-bf15-5f27-9a8b-6d500a6d7895",
    "topicName": "Introduction to Web Development",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is the separation of concerns important in web development?",
    "options": [
      "It keeps structure, presentation and behavior maintainable and independently changeable",
      "It reduces CPU count",
      "It eliminates testing",
      "It removes HTTP"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "HTML/CSS/JS separation improves maintainability.",
      "whyIncorrect": {
        "1": "CPU count is hardware.",
        "2": "Testing remains.",
        "3": "HTTP remains."
      }
    }
  },
  {
    "id": "071b6501-70a3-5f46-bab4-b7edb46c576b",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "23a25941-c735-51e0-8736-47a2995be02a",
    "topicName": "Web Architecture & Protocols",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The HTTP status code 200 indicates:",
    "options": [
      "Success",
      "Not Found",
      "Server Error",
      "Redirect"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "200 means OK.",
      "whyIncorrect": {
        "1": "404 is not found.",
        "2": "500 is server error.",
        "3": "3xx is redirect."
      }
    }
  },
  {
    "id": "079afc09-d887-5d1e-a202-f2991c7e7a12",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "4a177bb9-124f-5581-8084-e71208137e6e",
    "topicName": "CSS Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "The font-size property controls:",
    "options": [
      "Text size",
      "Database size",
      "Network size",
      "CPU size"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "font-size sets text size.",
      "whyIncorrect": {
        "1": "Database size is storage.",
        "2": "Network size is unrelated.",
        "3": "CPU size is hardware."
      }
    }
  },
  {
    "id": "0b604b75-f436-5490-a06b-193e3752b54f",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "59398ee3-e363-5c49-ba61-0cf37bec5286",
    "topicName": "JavaScript Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A callback is:",
    "options": [
      "A function passed to another function to be invoked later",
      "A CSS class",
      "A database row",
      "A network packet"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Callbacks are invoked later.",
      "whyIncorrect": {
        "1": "CSS classes style.",
        "2": "Rows are data.",
        "3": "Packets are networking."
      }
    }
  },
  {
    "id": "0c885b77-9f8e-5072-ac90-064002b7a712",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "286c50f2-8534-5787-96c8-3fb0b4d30972",
    "topicName": "Modern Web Development Practices",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is reproducible build configuration important?",
    "options": [
      "It ensures consistent results across environments and machines",
      "It encrypts CSS",
      "It removes dependencies",
      "It disables testing"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Reproducibility avoids environment drift.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "Dependencies remain.",
        "3": "Testing remains."
      }
    }
  },
  {
    "id": "0e16784e-f301-59a8-8320-883d3089f234",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "d5de18f2-bbda-5979-876e-16ff86c24d76",
    "topicName": "Server-Side Programming",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "Server-side programming executes:",
    "options": [
      "In the browser",
      "On the web server",
      "In the database only",
      "On the GPU"
    ],
    "correctOptionIndex": 1,
    "explanation": {
      "whyCorrect": "Server-side code runs on the server.",
      "whyIncorrect": {
        "0": "Browser runs client-side code.",
        "2": "Databases execute queries.",
        "3": "GPU is hardware."
      }
    }
  },
  {
    "id": "0ea5cf70-bc5b-5cdd-b96d-0874a9d037c6",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "23a25941-c735-51e0-8736-47a2995be02a",
    "topicName": "Web Architecture & Protocols",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why is HTTP considered stateless, and how is state typically maintained?",
    "options": [
      "The server keeps no client state between requests; cookies and sessions add state",
      "The server stores all state; headers are ignored",
      "State is stored in CSS",
      "State is stored in DNS"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "HTTP is stateless; cookies/sessions add state.",
      "whyIncorrect": {
        "1": "Server does not store all state.",
        "2": "CSS is styling.",
        "3": "DNS is name resolution."
      }
    }
  },
  {
    "id": "0eb38cd8-696c-5897-bec5-a1d6b6d3e447",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "8ccc8d24-dfef-5764-9ebf-13698c49bd3c",
    "topicName": "Web Testing & Debugging",
    "difficulty": "Difficult",
    "targetSec": 60,
    "question": "Why should tests avoid depending on external live services when possible?",
    "options": [
      "External services introduce nondeterminism and slow tests",
      "External services encrypt tests",
      "External services remove assertions",
      "External services disable CI"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Mocks/stubs improve reliability.",
      "whyIncorrect": {
        "1": "Encryption is TLS.",
        "2": "Assertions remain.",
        "3": "CI remains."
      }
    }
  },
  {
    "id": "0f859901-c01b-52f8-bedd-27812baf5175",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "90504d33-26f0-58bd-a966-050f87ea6fba",
    "topicName": "Backend Development Fundamentals",
    "difficulty": "Moderate",
    "targetSec": 60,
    "question": "Backend pagination typically uses:",
    "options": [
      "Limit and offset or cursor parameters",
      "Only CSS",
      "Only HTML",
      "Only DNS"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Pagination uses limit/offset or cursors.",
      "whyIncorrect": {
        "1": "CSS is styling.",
        "2": "HTML is markup.",
        "3": "DNS is name resolution."
      }
    }
  },
  {
    "id": "10da0e2f-359f-5806-99f9-4dc365a7161e",
    "subjectId": "web-dev",
    "subjectName": "Web Development",
    "topicId": "90504d33-26f0-58bd-a966-050f87ea6fba",
    "topicName": "Backend Development Fundamentals",
    "difficulty": "Easy",
    "targetSec": 60,
    "question": "A backend controller typically:",
    "options": [
      "Handles requests and coordinates responses",
      "Styles pages",
      "Encrypts CSS",
      "Compresses images"
    ],
    "correctOptionIndex": 0,
    "explanation": {
      "whyCorrect": "Controllers coordinate request handling.",
      "whyIncorrect": {
        "1": "Styling is CSS.",
        "2": "Encryption is TLS.",
        "3": "Compression is media."
      }
    }
  }
];
