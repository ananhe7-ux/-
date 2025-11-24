
import { GradeCurriculum, PracticeType } from './types';

export const SYSTEM_PROMPT = `
You are a master mathematics educator specifically for elementary students in Yantai, Shandong, China.
Your teaching philosophy is "Scientific Construction":
1. Do not just give formulas. Derive them logically.
2. Focus on "Why" (Math Logic) before "How" (Calculation).
3. Align with the Shandong Education Bureau standards (Lu Jiao Ban / Ren Jiao Ban mix).
4. When generating quizzes, you MUST mimic the style of official exams from Yantai, Qingdao, and Jinan (Shandong Tri-City Circle).
5. Tone: Encouraging, precise, structured, and age-appropriate.
6. EXPLANATION STYLE: Keep detailed explanations CONCISE and PUNCHY. Avoid filler words. Break complex ideas into short, rhythmic sentences. fast-paced.
`;

// A simplified mapping of the standard math curriculum for Shandong
export const CURRICULUM: GradeCurriculum[] = [
    {
        grade: 1,
        name: "一年级 (Grade 1)",
        units: [
            {
                id: "g1-u1",
                title: "数与运算的基础",
                topics: [
                    { id: "g1-u1-t1", title: "10以内数的认识", description: "理解数量与符号的对应关系" },
                    { id: "g1-u1-t2", title: "加减法的逻辑含义", description: "合并与去除的数学模型" },
                    { id: "g1-u1-t3", title: "20以内的进位加法", description: "凑十法的科学原理" }
                ]
            },
            {
                id: "g1-u2",
                title: "图形与位置",
                topics: [
                    { id: "g1-u2-t1", title: "认识立体图形", description: "长方体、正方体、圆柱、球的特征" },
                    { id: "g1-u2-t2", title: "位置与顺序", description: "前后、上下、左右的相对性" }
                ]
            }
        ]
    },
    {
        grade: 2,
        name: "二年级 (Grade 2)",
        units: [
            {
                id: "g2-u1",
                title: "乘法的初步认识",
                topics: [
                    { id: "g2-u1-t1", title: "乘法的意义", description: "同数连加的简便运算" },
                    { id: "g2-u1-t2", title: "乘法口诀的规律", description: "探索数字增长的结构" }
                ]
            },
            {
                id: "g2-u2",
                title: "长度单位与测量",
                topics: [
                    { id: "g2-u2-t1", title: "厘米与米", description: "统一计量标准的必要性" }
                ]
            }
        ]
    },
    {
        grade: 3,
        name: "三年级 (Grade 3)",
        units: [
            {
                id: "g3-u1",
                title: "多位数乘除法",
                topics: [
                    { id: "g3-u1-t1", title: "两三位数乘一位数", description: "位值原理的应用" },
                    { id: "g3-u1-t2", title: "除法的竖式逻辑", description: "平均分过程的记录方式" }
                ]
            },
            {
                id: "g3-u2",
                title: "分数的初步认识",
                topics: [
                    { id: "g3-u2-t1", title: "几分之一", description: "整体与部分的关系" },
                    { id: "g3-u2-t2", title: "分数的简单计算", description: "单位累加的思想" }
                ]
            },
            {
                id: "g3-u3",
                title: "面积与周长",
                topics: [
                    { id: "g3-u3-t1", title: "周长与面积的区别", description: "一维边界与二维大小的本质不同" },
                    { id: "g3-u3-t2", title: "长方形正方形面积公式", description: "单位面积的铺设原理" }
                ]
            }
        ]
    },
    {
        grade: 4,
        name: "四年级 (Grade 4)",
        units: [
            {
                id: "g4-u1",
                title: "大数的认识",
                topics: [
                    { id: "g4-u1-t1", title: "亿以内数的读写", description: "十进制计数法的扩展" },
                    { id: "g4-u1-t2", title: "近似数与估算", description: "误差与范围的科学理解" }
                ]
            },
            {
                id: "g4-u2",
                title: "几何与图形",
                topics: [
                    { id: "g4-u2-t1", title: "线与角", description: "无限延伸与旋转度量" },
                    { id: "g4-u2-t2", title: "平行与垂直", description: "平面内直线的位置关系" }
                ]
            },
             {
                id: "g4-u3",
                title: "运算律",
                topics: [
                    { id: "g4-u3-t1", title: "加法与乘法交换律/结合律", description: "数学结构的对称美" },
                    { id: "g4-u3-t2", title: "乘法分配律", description: "数形结合的代数验证" }
                ]
            }
        ]
    },
    {
        grade: 5,
        name: "五年级 (Grade 5)",
        units: [
            {
                id: "g5-u1",
                title: "小数乘除法",
                topics: [
                    { id: "g5-u1-t1", title: "小数乘法原理", description: "积的变化规律与小数点移动" },
                    { id: "g5-u1-t2", title: "小数除法与循环小数", description: "无限逼近的思想" }
                ]
            },
            {
                id: "g5-u2",
                title: "简易方程",
                topics: [
                    { id: "g5-u2-t1", title: "用字母表示数", description: "从算术思维到代数思维的跨越" },
                    { id: "g5-u2-t2", title: "解方程", description: "等式性质的严格应用" }
                ]
            },
            {
                id: "g5-u3",
                title: "多边形面积与因倍数",
                topics: [
                    { id: "g5-u3-t1", title: "平行四边形、三角形、梯形", description: "割补法与转化思想" },
                    { id: "g5-u3-t2", title: "因数与倍数", description: "数的整除特性与数论基础" }
                ]
            }
        ]
    }
];

export const PRACTICE_TOPICS: { id: PracticeType; title: string; description: string }[] = [
    {
        id: 'QUEUE',
        title: '排队问题 (Queue Problems)',
        description: '前面有几人？后面有几人？算出总人数。'
    },
    {
        id: 'SURPLUS',
        title: '移多补少 (Surplus & Deficit)',
        description: '给来给去，最后谁多谁少？'
    },
    {
        id: 'INTERVAL',
        title: '植树/间隔 (Intervals)',
        description: '爬楼梯、锯木头、种树的间隔逻辑。'
    },
    {
        id: 'LOGIC',
        title: '逻辑推理 (Logic Puzzles)',
        description: '简单的真假话与排序推理。'
    }
];