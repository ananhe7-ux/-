
// Curriculum Structure
export interface Topic {
    id: string;
    title: string;
    description: string;
}

export interface Unit {
    id: string;
    title: string;
    topics: Topic[];
}

export interface GradeCurriculum {
    grade: number;
    name: string;
    units: Unit[];
}

// AI Content Responses
export type VisualAidType = 'COUNTING' | 'GEOMETRY_2D' | 'GEOMETRY_3D' | 'NUMBER_LINE' | 'COMPARISON' | 'NONE';

export interface LessonContent {
    conceptTitle: string;
    explanation: string;
    realWorldExamples: string[];
    coreLogic: string;
    visualAidType: VisualAidType;
    visualAidContext?: string; 
}

export interface DerivationContent {
    title: string;
    historicalContext: string;
    derivationSteps: string[];
    visualTag?: string;
}

export interface QuizQuestion {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    difficulty: 'easy' | 'medium' | 'hard';
    source?: string;
    visualTag?: string; // e.g., "count 3 rabbit" or "shape cylinder"
}

export interface QuizResult {
    score: number;
    total: number;
    details: {
        questionId: string;
        correct: boolean;
        userAnswer: number;
    }[];
}

// --- NEW: Gamification Types ---
export interface UserProgress {
    totalPoints: number;
    level: number;
    completedTopics: string[]; // Array of Topic IDs
    stars: number; // Earned from perfect quizzes
    lastDailyChallengeDate?: string; // ISO Date string of last completed challenge
}

// App State
export enum AppView {
    HOME = 'HOME',
    LESSON = 'LESSON',
    QUIZ = 'QUIZ',
    PRACTICE_SELECT = 'PRACTICE_SELECT',
    PRACTICE_SESSION = 'PRACTICE_SESSION',
    EXAM_SELECT = 'EXAM_SELECT',
    EXAM_SESSION = 'EXAM_SESSION',
    DAILY_CHALLENGE = 'DAILY_CHALLENGE'
}

export interface AppState {
    currentGrade: number;
    currentUnit: Unit | null;
    currentTopic: Topic | null;
    view: AppView;
    loading: boolean;
    lessonData: LessonContent | null;
    quizData: QuizQuestion[] | null;
    dailyChallengeData: QuizQuestion | null;
    userProgress: UserProgress; // Added progress to state
}

// --- Practice & Word Problem Types ---
export type PracticeType = 'QUEUE' | 'SURPLUS' | 'INTERVAL' | 'LOGIC';

export interface WordProblemStep {
    equation: string; // The concise math to write on the board (e.g. "5 + 3 = 8")
    audioExplanation: string; // The verbal explanation of WHY we do this step.
    visualTag?: string;
}

export interface WordProblem {
    id: string;
    scenario: string;
    options: string[];
    correctIndex: number;
    keyPoints: string[];
    steps: WordProblemStep[];
    summaryRule: string; // The abstract rule (e.g. "Total = Part + Part")
    contextualSummary?: string; // The rule applied to the specific story (e.g. "So for Xiao Ming...")
    difficulty?: 'easy' | 'medium' | 'hard';
    visualTag?: string;
}

// --- Blackboard Animation Types ---
export interface DrawingParams {
    labels?: string[];
    counts?: number[]; // Used for SegmentDiagram (lengths) and IntervalDiagram (dots)
    values?: number[]; // Used for StackDiagram (bar heights)
    items?: string[]; // Used for RankDiagram (names)
    highlightIndex?: number;
    totalCount?: number; // For abstract interval diagrams (e.g., 5 trees)
    showIntervals?: boolean; // Toggle to show the arcs between dots
    solvedValue?: string | number; // For showing the result ON the diagram dynamically
    equationStep?: string; // For showing the calculation process ON the diagram (e.g. "5 + 1 + 3")
    totalReference?: number; // The visual scale reference (total sum) for incremental drawing
    showDiff?: boolean; // For StackDiagram: show the difference bracket
    moveStep?: boolean; // For StackDiagram: show the 'move' arrow
}

export interface ScriptItem {
    id: string;
    type: 'text' | 'visual' | 'drawing';
    content?: string; // What is typed on the board
    audioContent?: string; // Optional: What is spoken (if different from content)
    visualType?: string; // For visual
    visualParams?: string[]; // For visual
    drawingType?: 'underline' | 'circle' | 'arrow' | 'box' | 'segment' | 'interval' | 'stack' | 'rank'; // For drawing
    drawingParams?: DrawingParams; // Data for complex diagrams
}